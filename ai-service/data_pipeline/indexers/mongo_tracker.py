import os
import datetime
from pymongo import MongoClient

class MongoTracker:
    def __init__(self):
        uri = os.getenv("MONGODB_URI", "mongodb://localhost:27017/regiq_corpus")
        self.client = MongoClient(uri)
        self.db = self.client.get_database()
        self.collection = self.db.get_collection("crawled_docs")

    def log_document(self, authority: str, title: str, url: str, sha256: str, file_size: int, s3_path: str):
        """Logs a crawled document to prevent duplicate processing"""
        doc = {
            "authority": authority,
            "title": title,
            "url": url,
            "sha256": sha256,
            "file_size_bytes": file_size,
            "s3_path": s3_path,
            "downloaded_at": datetime.datetime.utcnow(),
            "status": "downloaded"
        }
        
        # Upsert based on URL
        self.collection.update_one(
            {"url": url},
            {"$set": doc},
            upsert=True
        )

    def is_already_downloaded(self, url: str, current_sha256: str = None) -> bool:
        """Check if a document is already downloaded and unchanged"""
        record = self.collection.find_one({"url": url})
        if not record:
            return False
            
        if current_sha256 and record.get("sha256") == current_sha256:
            return True
            
        # If we have a record but no hash provided, assume we need to download it to check the hash
        return False

    def get_pending_indexing(self):
        """Retrieves documents that have been downloaded but not yet indexed."""
        return list(self.collection.find({"status": "downloaded"}))

    def mark_indexed(self, url: str):
        """Marks a document as successfully indexed in ChromaDB."""
        self.collection.update_one(
            {"url": url},
            {"$set": {"status": "indexed", "indexed_at": datetime.datetime.utcnow()}}
        )
