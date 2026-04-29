from typing import List, Dict
import uuid
from langchain.text_splitter import RecursiveCharacterTextSplitter
from .pdf_extractor import ExtractedDocument

class DocumentChunker:
    def __init__(self):
        # We use standard langchain recursive splitter for paragraph level (Level 2)
        self.splitter = RecursiveCharacterTextSplitter(
            chunk_size=512,
            chunk_overlap=64,
            separators=["\n\n", "\n", ". ", " "]
        )

    def chunk_document(self, doc: ExtractedDocument) -> List[Dict]:
        """
        Splits sections into chunks and prepends hierarchical context
        so embeddings capture the semantic location of the text.
        """
        chunks = []
        
        for section in doc.sections:
            # Generate raw text chunks
            raw_chunks = self.splitter.split_text(section.text)
            
            for i, raw_chunk in enumerate(raw_chunks):
                # Critical Step: Prepend context to improve RAG precision
                context_prefix = f"[{doc.authority} {doc.doc_id} §{section.number}: {section.title}] "
                contextualized_text = context_prefix + raw_chunk
                
                chunk_id = f"{doc.doc_id.lower().replace('-', '_')}_{section.number.replace('.', '_')}_{i:03d}"
                
                metadata = {
                    "chunk_id": chunk_id,
                    "authority": doc.authority,
                    "document_id": doc.doc_id,
                    "document_title": doc.title,
                    "section_number": section.number,
                    "section_title": section.title,
                    "level": 2, # Paragraph level chunking
                }
                
                # Merge document-level metadata
                metadata.update(doc.metadata)
                
                chunks.append({
                    "id": chunk_id,
                    "text": contextualized_text,
                    "metadata": metadata
                })
                
        return chunks
