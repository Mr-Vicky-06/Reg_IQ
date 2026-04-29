import os
import hashlib
import asyncio
import httpx
import boto3
from urllib.parse import urljoin
from playwright.async_api import async_playwright
from indexers.mongo_tracker import MongoTracker

# MinIO (S3) configuration
s3_client = boto3.client(
    's3',
    endpoint_url=os.getenv("S3_ENDPOINT", "http://localhost:9000"),
    aws_access_key_id=os.getenv("S3_ACCESS_KEY", "regiq_minio"),
    aws_secret_access_key=os.getenv("S3_SECRET_KEY", "regiq_minio_secret"),
    region_name=os.getenv("S3_REGION", "us-east-1")
)
BUCKET_NAME = os.getenv("S3_BUCKET", "regiq-docs")

async def download_pdf(url: str) -> bytes:
    """Downloads a PDF securely using httpx"""
    async with httpx.AsyncClient(follow_redirects=True, timeout=60.0) as client:
        response = await client.get(url)
        response.raise_for_status()
        return response.content

def calculate_sha256(content: bytes) -> str:
    return hashlib.sha256(content).hexdigest()

def upload_to_s3(content: bytes, filename: str) -> str:
    """Uploads bytes to MinIO/S3 and returns the path"""
    s3_path = f"raw-docs/ich/{filename}"
    # Ensure bucket exists
    try:
        s3_client.head_bucket(Bucket=BUCKET_NAME)
    except:
        s3_client.create_bucket(Bucket=BUCKET_NAME)
        
    s3_client.put_object(
        Bucket=BUCKET_NAME,
        Key=s3_path,
        Body=content,
        ContentType='application/pdf'
    )
    return s3_path

async def crawl_ich():
    print("Starting ICH Guideline Crawler...")
    tracker = MongoTracker()
    
    # We will target the Q, S, E, and M series pages
    base_url = "https://www.ich.org"
    guideline_sections = [
        "/page/quality-guidelines",
        "/page/safety-guidelines",
        "/page/efficacy-guidelines",
        "/page/multidisciplinary-guidelines"
    ]
    
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        page = await browser.new_page()
        
        total_downloaded = 0
        
        for section in guideline_sections:
            target_url = urljoin(base_url, section)
            print(f"Crawling section: {target_url}")
            await page.goto(target_url, wait_until="networkidle")
            
            # Find all links that end in .pdf
            pdf_links = await page.evaluate('''() => {
                const links = Array.from(document.querySelectorAll('a'));
                return links
                    .filter(a => a.href.toLowerCase().endsWith('.pdf'))
                    .map(a => ({ url: a.href, title: a.innerText.trim() }));
            }''')
            
            print(f"Found {len(pdf_links)} PDF links in this section.")
            
            for item in pdf_links:
                pdf_url = item['url']
                title = item['title'] or pdf_url.split('/')[-1]
                
                if tracker.is_already_downloaded(pdf_url):
                    print(f"Skipping already downloaded: {title}")
                    continue
                    
                print(f"Downloading: {title}...")
                try:
                    content = await download_pdf(pdf_url)
                    sha256 = calculate_sha256(content)
                    file_size = len(content)
                    
                    # Store in S3 (MinIO)
                    safe_filename = pdf_url.split('/')[-1]
                    s3_path = upload_to_s3(content, safe_filename)
                    
                    # Log to MongoDB
                    tracker.log_document(
                        authority="ICH",
                        title=title,
                        url=pdf_url,
                        sha256=sha256,
                        file_size=file_size,
                        s3_path=s3_path
                    )
                    total_downloaded += 1
                except Exception as e:
                    print(f"Failed to process {pdf_url}: {str(e)}")
                    
        await browser.close()
        print(f"ICH Crawl complete! Successfully downloaded {total_downloaded} new guidelines.")

if __name__ == "__main__":
    asyncio.run(crawl_ich())
