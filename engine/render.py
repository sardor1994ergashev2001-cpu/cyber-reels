#!/usr/bin/env python3
# Usage: render.py page.html out.mp4 duration [--frames t1,t2,...]
import sys, subprocess, asyncio
from playwright.async_api import async_playwright

page_path, out, dur = sys.argv[1], sys.argv[2], float(sys.argv[3])
frames = None
if len(sys.argv) > 5 and sys.argv[4] == "--frames":
    frames = [float(x) for x in sys.argv[5].split(",")]
FPS = 30

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--allow-file-access-from-files", "--disable-web-security"])
        pg = await b.new_page(viewport={"width": 1080, "height": 1920})
        await pg.goto("file://" + page_path)
        await pg.evaluate("document.fonts.ready")
        if frames:
            for t in frames:
                await pg.evaluate(f"render({t})")
                await pg.screenshot(path=f"{out}_{t}.jpg", type="jpeg", quality=92)
            await b.close(); return
        tmp = out[:-4] + ".tmp.mp4"
        ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", str(FPS), "-c:v", "mjpeg", "-i", "-",
                               "-c:v", "libx264", "-preset", "veryfast", "-crf", "18", "-pix_fmt", "yuv420p", tmp], stdin=subprocess.PIPE)
        n = int(dur * FPS)
        for i in range(n):
            await pg.evaluate(f"render({i / FPS})")
            ff.stdin.write(await pg.screenshot(type="jpeg", quality=92))
        ff.stdin.close(); ff.wait(); await b.close()
        if ff.returncode == 0:
            import os; os.replace(tmp, out)

asyncio.run(main())
