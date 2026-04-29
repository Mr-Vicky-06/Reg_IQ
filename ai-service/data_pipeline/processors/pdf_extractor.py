import fitz  # PyMuPDF
from dataclasses import dataclass
from typing import List, Dict, Optional
import os

@dataclass
class Section:
    number: str
    title: str
    level: int
    text: str
    parent_number: Optional[str]

@dataclass
class ExtractedDocument:
    doc_id: str
    title: str
    authority: str
    sections: List[Section]
    metadata: Dict

def extract_pdf_hierarchy(pdf_path: str, doc_id: str, authority: str) -> ExtractedDocument:
    """Extracts text and section hierarchy from a regulatory PDF."""
    if not os.path.exists(pdf_path):
        raise FileNotFoundError(f"PDF not found: {pdf_path}")
        
    doc = fitz.open(pdf_path)
    sections = []
    
    current_section = None
    current_text = []
    
    # Very simplified heuristic for finding section headers (e.g. "4.8.2 Written Consent")
    # In a full production system, we'd use font-size analysis.
    import re
    section_pattern = re.compile(r'^(\d+(?:\.\d+)*)\s+(.+)$')
    
    for page in doc:
        blocks = page.get_text("dict")["blocks"]
        for block in blocks:
            if block.get("type") == 0:  # text block
                for line in block.get("lines", []):
                    for span in line.get("spans", []):
                        text = span["text"].strip()
                        if not text:
                            continue
                            
                        # Check if it looks like a section header
                        match = section_pattern.match(text)
                        # Assume larger font sizes or specific patterns denote headers
                        is_header = match and span["size"] > 10
                        
                        if is_header:
                            # Save previous section if it exists
                            if current_section:
                                current_section.text = " ".join(current_text)
                                sections.append(current_section)
                                
                            sec_num = match.group(1)
                            sec_title = match.group(2)
                            level = len(sec_num.split('.'))
                            
                            current_section = Section(
                                number=sec_num,
                                title=sec_title,
                                level=level,
                                text="",
                                parent_number=".".join(sec_num.split('.')[:-1]) if level > 1 else None
                            )
                            current_text = []
                        else:
                            current_text.append(text)
                            
    # Add final section
    if current_section:
        current_section.text = " ".join(current_text)
        sections.append(current_section)
        
    # Fallback if no sections were parsed cleanly
    if not sections:
        full_text = []
        for page in doc:
            full_text.append(page.get_text())
        sections.append(Section(
            number="1",
            title="Full Document",
            level=1,
            text="\n".join(full_text),
            parent_number=None
        ))
        
    return ExtractedDocument(
        doc_id=doc_id,
        title=doc_id.replace("_", " "),
        authority=authority,
        sections=sections,
        metadata={"pages": len(doc)}
    )
