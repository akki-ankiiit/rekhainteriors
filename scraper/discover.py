
import asyncio
import json
from pathlib import Path
from urllib.parse import urljoin, urlparse
from playwright.async_api import async_playwright

BASE = "https://panacheproperties.com"
ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "research"
OUT.mkdir(exist_ok=True)

visited = set()
pages = []
MAX_PAGES = 60

def internal(url):
    p = urlparse(url)
    return p.netloc in {
        urlparse(BASE).netloc,
        "www." + urlparse(BASE).netloc
    } and p.scheme in ("http", "https")

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page(
            viewport={"width": 1440, "height": 1000},
            device_scale_factor=1
        )

        queue = [BASE]

        while queue and len(visited) < MAX_PAGES:
            url = queue.pop(0).split("#")[0].rstrip("/")
            if url in visited:
                continue

            visited.add(url)
            try:
                response = await page.goto(
                    url,
                    wait_until="domcontentloaded",
                    timeout=45000
                )
                await page.wait_for_timeout(2500)

                data = await page.evaluate("""() => ({
                  title: document.title,
                  url: location.href,
                  description:
                    document.querySelector(
                      'meta[name="description"]'
                    )?.content || '',
                  headings: [...document.querySelectorAll(
                    'h1,h2,h3'
                  )].map(e => e.innerText.trim()),
                  links: [...document.querySelectorAll('a[href]')]
                    .map(a => a.href),
                  images: [...document.images].map(i => ({
                    src: i.currentSrc || i.src,
                    alt: i.alt,
                    width: i.naturalWidth,
                    height: i.naturalHeight
                  })),
                  videos: [...document.querySelectorAll('video')]
                    .map(v => ({
                      src: v.currentSrc || v.src,
                      poster: v.poster,
                      sources: [...v.querySelectorAll('source')]
                        .map(s => s.src)
                    })),
                  fonts: [...document.fonts].map(f => ({
                    family: f.family,
                    weight: f.weight
                  }))
                })""")

                data["status"] = response.status if response else None
                pages.append(data)

                await page.screenshot(
                    path=str(
                        ROOT / "screenshots/original/desktop" /
                        f"{len(pages):03}.png"
                    ),
                    full_page=True
                )

                for link in data["links"]:
                    if internal(link):
                        clean = link.split("#")[0].rstrip("/")
                        if clean not in visited:
                            queue.append(clean)

                print("CAPTURED", url)

            except Exception as e:
                print("FAILED", url, str(e))

        (OUT / "pages.json").write_text(
            json.dumps(pages, indent=2),
            encoding="utf-8"
        )
        await browser.close()

asyncio.run(main())
