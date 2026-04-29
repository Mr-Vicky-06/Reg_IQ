import asyncio

async def crawl_ema():
    print("EMA Crawler (Mock): Crawling EMA Guidelines...")
    await asyncio.sleep(1)
    print("EMA Crawler (Mock): Complete.")

if __name__ == "__main__":
    asyncio.run(crawl_ema())
