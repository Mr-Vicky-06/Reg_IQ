import chromadb
import os
import json
from typing import AsyncGenerator
from app.services.ollama_service import ollama_service

# Define the RegDraft System Prompt
REGDRAFT_SYSTEM_PROMPT = """
You are RegIQ's regulatory writing specialist for {target_market} submissions.
Your task is to draft Section {section_code} of the eCTD dossier.

ABSOLUTE RULES — NEVER VIOLATE:
1. Only write content directly supported by the REGULATORY CONTEXT provided below.
2. After every factual sentence, add a citation tag: [CITE:chunk_id]
   where chunk_id comes from the SOURCE ID in the context.
3. If you need to state something with NO supporting chunk, prefix with:
   UNVERIFIED: [your statement]
4. Write in formal regulatory prose: passive voice, hedged claims, precise technical language.

SECTION TO WRITE: {section_code}
DRUG: {drug_name} | CLASS: {drug_class} | INDICATION: {indication}
MARKET: {target_market}

REGULATORY CONTEXT (use ONLY these for factual claims):
{retrieved_context}
"""

class DraftPipeline:
    def __init__(self):
        # Connect to local ChromaDB
        host = os.getenv("CHROMA_HOST", "localhost")
        port = int(os.getenv("CHROMA_PORT", 8000))
        self.chroma_client = chromadb.HttpClient(host=host, port=port)
        self.collection = self.chroma_client.get_or_create_collection("regiq_corpus")

    async def _retrieve_context(self, query: str, target_market: str) -> str:
        """Retrieves and formats context from ChromaDB using RAG."""
        try:
            # Embed the query
            query_embedding = await ollama_service.embed(query)
            
            # Query ChromaDB (filter by target market authority)
            # For FDA submissions, we check both FDA and ICH guidelines
            authorities = ["ICH"]
            if target_market.upper() == "FDA":
                authorities.append("FDA")
            elif target_market.upper() == "EMA":
                authorities.append("EMA")
                
            results = self.collection.query(
                query_embeddings=[query_embedding],
                n_results=5,
                where={"authority": {"$in": authorities}}
            )
            
            # Format context
            context_parts = []
            if results and results["documents"] and results["documents"][0]:
                for i in range(len(results["documents"][0])):
                    doc = results["documents"][0][i]
                    meta = results["metadatas"][0][i]
                    chunk_id = meta.get("chunk_id", "unknown_id")
                    
                    part = f"SOURCE ID: {chunk_id}\nCONTENT:\n{doc}\n---"
                    context_parts.append(part)
                    
            return "\n".join(context_parts) if context_parts else "No specific regulatory guidance found."
            
        except Exception as e:
            print(f"RAG Retrieval Error: {e}")
            return "Error retrieving regulatory context."

    async def generate_draft(self, request_data: dict) -> AsyncGenerator[str, None]:
        """Runs the RAG pipeline and streams the generated draft."""
        
        # 1. Build the RAG Query
        rag_query = f"{request_data['section_code']} requirements for {request_data['drug_class']} treating {request_data['indication']}"
        
        # 2. Retrieve Context
        context_text = await self._retrieve_context(rag_query, request_data['target_market'])
        
        # 3. Format System Prompt
        system_prompt = REGDRAFT_SYSTEM_PROMPT.format(
            target_market=request_data['target_market'],
            section_code=request_data['section_code'],
            drug_name=request_data['drug_name'],
            drug_class=request_data['drug_class'],
            indication=request_data['indication'],
            retrieved_context=context_text
        )
        
        # 4. Define the User Prompt
        user_prompt = f"Please draft section {request_data['section_code']} now, ensuring you cite your sources."
        
        # 5. Stream from Ollama
        async for token in ollama_service.generate_stream(system_prompt, user_prompt):
            # Format as Server-Sent Events (SSE)
            yield f"data: {json.dumps({'type': 'token', 'content': token})}\n\n"
            
        yield f"data: {json.dumps({'type': 'complete'})}\n\n"

# Singleton instance
draft_pipeline = DraftPipeline()
