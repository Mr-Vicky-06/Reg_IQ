import os
import json
import asyncio
from typing import AsyncGenerator
import ollama

class OllamaService:
    def __init__(self):
        # We use the sync client here as the ollama python package has a specific way 
        # of handling async streams. We instantiate it via ollama.AsyncClient
        host = os.getenv("OLLAMA_BASE_URL", "http://localhost:11434")
        self.client = ollama.AsyncClient(host=host)
        self.primary_model = os.getenv("OLLAMA_PRIMARY_MODEL", "llama3.1:8b")
        self.embed_model = os.getenv("OLLAMA_EMBED_MODEL", "nomic-embed-text")

    async def generate_stream(
        self, 
        system_prompt: str,
        user_prompt: str,
        temperature: float = 0.1
    ) -> AsyncGenerator[str, None]:
        """Stream tokens for real-time display in frontend."""
        try:
            stream = await self.client.chat(
                model=self.primary_model,
                messages=[
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": user_prompt}
                ],
                stream=True,
                options={
                    "temperature": temperature,
                    "num_predict": 4096,
                    "top_p": 0.9,
                    "repeat_penalty": 1.1
                }
            )
            async for chunk in stream:
                if 'message' in chunk and 'content' in chunk['message']:
                    yield chunk['message']['content']
        except Exception as e:
            yield f"\n[Error communicating with local Ollama: {str(e)}]"

    async def generate_json(self, system_prompt: str, user_prompt: str) -> dict:
        """Generate structured JSON output."""
        response = await self.client.chat(
            model=self.primary_model,
            messages=[
                {"role": "system", "content": system_prompt + "\nRespond ONLY with valid JSON."},
                {"role": "user", "content": user_prompt}
            ],
            format="json",
            options={"temperature": 0.0}
        )
        try:
            return json.loads(response['message']['content'])
        except json.JSONDecodeError:
            return {"error": "Failed to parse JSON response"}

    async def embed(self, text: str) -> list[float]:
        """Generate embedding vector for text."""
        response = await self.client.embeddings(
            model=self.embed_model,
            prompt=text
        )
        return response['embedding']

    async def health_check(self) -> dict:
        """Check which models are available."""
        try:
            models_response = await self.client.list()
            # Ollama's list response structure: {'models': [{'name': 'llama3.1:8b', ...}]}
            available_models = [m['name'] for m in models_response.get('models', [])]
            return {
                "status": "ok",
                "available_models": available_models,
                "primary_available": any(self.primary_model in m for m in available_models),
                "embed_available": any(self.embed_model in m for m in available_models)
            }
        except Exception as e:
            return {
                "status": "error",
                "message": str(e)
            }

# Singleton instance
ollama_service = OllamaService()
