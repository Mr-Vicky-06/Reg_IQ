import argparse
import asyncio
import os
import tempfile
from dotenv import load_dotenv
from indexers.mongo_tracker import MongoTracker
from indexers.vector_indexer import vector_indexer

load_dotenv()

async def download_from_s3(s3_client, bucket, s3_path, local_path):
    """Downloads a file from MinIO/S3 to a local path."""
    print(f"  -> Downloading from S3: {s3_path} to {local_path}")
    s3_client.download_file(bucket, s3_path, local_path)

async def main():
    parser = argparse.ArgumentParser(description="RegIQ Data Pipeline Orchestrator")
    parser.add_argument("--authority", type=str, choices=["ich", "fda", "ema", "all"], default="all", help="Which regulatory authority to crawl")
    parser.add_argument("--skip-crawl", action="store_true", help="Skip the crawling phase and only index pending docs")
    args = parser.parse_args()

    tracker = MongoTracker()
    
    # 1. Crawling Phase
    if not args.skip_crawl:
        authorities_to_crawl = ["ich", "fda", "ema"] if args.authority == "all" else [args.authority]
        
        for auth in authorities_to_crawl:
            print(f"Starting {auth.upper()} crawling...")
            if auth == "ich":
                from crawlers.ich_crawler import crawl_ich
                await crawl_ich()
            elif auth == "fda":
                from crawlers.fda_crawler import crawl_fda
                await crawl_fda()
            elif auth == "ema":
                from crawlers.ema_crawler import crawl_ema
                await crawl_ema()

    # 2. Indexing Phase
    print("\nStarting processing and indexing of pending documents...")
    from crawlers.ich_crawler import s3_client, BUCKET_NAME
    
    pending_docs = tracker.get_pending_indexing()
    print(f"Found {len(pending_docs)} documents pending indexing.")

    with tempfile.TemporaryDirectory() as tmp_dir:
        for doc in pending_docs:
            s3_path = doc['s3_path']
            authority = doc['authority']
            url = doc['url']
            filename = os.path.basename(s3_path)
            local_path = os.path.join(tmp_dir, filename)
            
            try:
                # Download from S3 to temp local file
                await download_from_s3(s3_client, BUCKET_NAME, s3_path, local_path)
                
                # Index using VectorIndexer
                await vector_indexer.index_document(
                    local_pdf_path=local_path,
                    doc_id=filename,
                    authority=authority
                )
                
                # Mark as indexed in Mongo
                tracker.mark_indexed(url)
            except Exception as e:
                print(f"Error indexing document {filename}: {e}")

    print("\nPipeline execution complete!")

if __name__ == "__main__":
    asyncio.run(main())
