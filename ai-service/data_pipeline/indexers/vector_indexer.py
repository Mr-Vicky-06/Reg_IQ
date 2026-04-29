import os
import asyncio
from data_pipeline.processors.pdf_extractor import extract_pdf_hierarchy
from data_pipeline.processors.chunker import DocumentChunker
from data_pipeline.indexers.chroma_indexer import collection
from app.services.ollama_service import ollama_service

class VectorIndexer:
    def __init__(self):
        self.chunker = DocumentChunker()

    async def index_document(self, local_pdf_path: str, doc_id: str, authority: str):
        """
        Orchestrates the extraction, chunking, and indexing of a single regulatory PDF.
        """
        print(f"[{authority}] Starting processing for {doc_id}...")
        
        # 1. Extract
        try:
            doc = extract_pdf_hierarchy(local_pdf_path, doc_id, authority)
            print(f"  -> Extracted {len(doc.sections)} sections from PDF.")
        except Exception as e:
            print(f"  -> Failed to extract PDF: {e}")
            return

        # 2. Chunk
        chunks = self.chunker.chunk_document(doc)
        print(f"  -> Generated {len(chunks)} contextual chunks.")

        # 3. Embed & Index (Batching for performance)
        batch_size = 50
        for i in range(0, len(chunks), batch_size):
            batch = chunks[i:i + batch_size]
            
            ids = []
            texts = []
            metadatas = []
            embeddings = []
            
            print(f"  -> Embedding batch {i // batch_size + 1}...")
            for chunk in batch:
                # In a real cluster we'd use aiohttp asyncio.gather for parallel embeddings
                emb = await ollama_service.embed(chunk["text"])
                ids.append(chunk["id"])
                texts.append(chunk["text"])
                metadatas.append(chunk["metadata"])
                embeddings.append(emb)
            
            # Insert to Chroma
            try:
                collection.add(
                    ids=ids,
                    embeddings=embeddings,
                    documents=texts,
                    metadatas=metadatas
                )
            except Exception as e:
                print(f"  -> Failed to insert batch to ChromaDB: {e}")
                
        print(f"[{authority}] Successfully indexed {doc_id}!")

# Singleton
vector_indexer = VectorIndexer()
