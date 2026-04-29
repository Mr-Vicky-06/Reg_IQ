import asyncio

async def crawl_fda():
    print("FDA Crawler (Mock): Crawling FDA Guidelines...")
    await asyncio.sleep(1)
    print("FDA Crawler (Mock): Complete.")

if __name__ == "__main__":
    asyncio.run(crawl_fda())
