import os
import uuid
import asyncio
import chromadb
from app.services.ollama_service import ollama_service

# Connect to local ChromaDB instance
CHROMA_HOST = os.getenv("CHROMA_HOST", "localhost")
CHROMA_PORT = int(os.getenv("CHROMA_PORT", 8000))

client = chromadb.HttpClient(host=CHROMA_HOST, port=CHROMA_PORT)

# Create or get the main collection
collection = client.get_or_create_collection(
    name="regiq_corpus",
    metadata={"hnsw:space": "cosine"}
)

async def seed_mock_data():
    """Seeds the local ChromaDB with basic regulatory knowledge for testing."""
    print("Starting mock ChromaDB seeding...")
    
    mock_chunks = [
        {
            "id": str(uuid.uuid4()),
            "text": "ICH Q10 describes a model for an effective quality management system for the pharmaceutical industry.",
            "metadata": {"source": "ICH_Q10.pdf", "authority": "ICH", "category": "Quality"}
        },
        {
            "id": str(uuid.uuid4()),
            "text": "FDA 21 CFR Part 11 establishes criteria under which electronic records and electronic signatures are considered trustworthy, reliable, and equivalent to paper records.",
            "metadata": {"source": "21_CFR_Part_11.pdf", "authority": "FDA", "category": "Compliance"}
        },
        {
            "id": str(uuid.uuid4()),
            "text": "Module 3 of the eCTD contains chemical, pharmaceutical, and biological information for chemical active substances and biological medicinal products.",
            "metadata": {"source": "M4Q_R1.pdf", "authority": "ICH", "category": "Quality"}
        }
    ]
    
    print(f"Generating embeddings using Ollama (model: {ollama_service.embed_model})...")
    
    for item in mock_chunks:
        try:
            # Generate embedding using our local Ollama model
            embedding = await ollama_service.embed(item["text"])
            
            # Add to ChromaDB
            collection.add(
                ids=[item["id"]],
                embeddings=[embedding],
                documents=[item["text"]],
                metadatas=[item["metadata"]]
            )
            print(f"Indexed chunk from: {item['metadata']['source']}")
        except Exception as e:
            print(f"Error indexing {item['id']}: {str(e)}")
            
    print(f"Seed complete. ChromaDB now has {collection.count()} documents in 'regiq_corpus'.")

if __name__ == "__main__":
    asyncio.run(seed_mock_data())
