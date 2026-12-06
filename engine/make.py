#!/usr/bin/env python3
# One-command reel builder.
#   python3 engine/make.py shelf engine/scenes/NAME.js videos/OUT.mp4
#   python3 engine/make.py law   law.json            videos/OUT.mp4
#   add --frames 4.5,9,14 to only write preview JPGs (OUT.mp4_<t>.jpg) instead of the video
#   add --cover  to only write the Instagram cover covers/<NAME>.jpg (frame at window.COVER_T, default 3.0 s)
import sys, os, json, subprocess, asyncio
from playwright.async_api import async_playwright
here = os.path.dirname(os.path.abspath(__file__))
mode, src, out = sys.argv[1], sys.argv[2], os.path.abspath(sys.argv[3])
frames = [float(x) for x in sys.argv[5].split(",")] if len(sys.argv) > 5 and sys.argv[4] == "--frames" else None
cover = len(sys.argv) > 4 and sys.argv[4] == "--cover"
page = os.path.join(here, "_build.html")
if mode == "shelf":
    subprocess.check_call([sys.executable, os.path.join(here, "build_scene.py"), src, page])
else:
    subprocess.check_call([sys.executable, os.path.join(here, "build_law.py"), src, page])

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--allow-file-access-from-files"])
        pg = await b.new_page(viewport={"width": 1080, "height": 1920}); errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("file://" + page); await pg.evaluate("document.fonts.ready")
        if errs: print("PAGE ERRORS:", errs); sys.exit(1)
        dur = await pg.evaluate("DURATION")
        if cover:
            t = await pg.evaluate("window.COVER_T || 3.0")
            cdir = os.path.join(os.path.dirname(here), "covers"); os.makedirs(cdir, exist_ok=True)
            cpath = os.path.join(cdir, os.path.basename(out)[:-4] + ".jpg")
            await pg.evaluate(f"render({t})"); await pg.screenshot(path=cpath, type="jpeg", quality=92)
            print("cover written", cpath, "t =", t); await b.close(); return
        if frames:
            for t in frames:
                await pg.evaluate(f"render({t})"); await pg.screenshot(path=f"{out}_{t}.jpg", type="jpeg", quality=90)
            print("frames written, duration", dur); await b.close(); return
        wav = out + ".wav"
        if mode == "shelf":
            sfx = await pg.evaluate("SFX")
            subprocess.check_call([sys.executable, os.path.join(here, "audio.py"), str(dur), json.dumps(sfx), wav])
        else:
            te = await pg.evaluate("T_END")
            subprocess.check_call([sys.executable, os.path.join(here, "law_audio.py"), str(dur), str(te), wav])
        tmpv = out + ".v.mp4"
        ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", "30", "-c:v", "mjpeg", "-i", "-",
                               "-c:v", "libx264", "-preset", "veryfast", "-crf", "18", "-pix_fmt", "yuv420p", tmpv], stdin=subprocess.PIPE)
        for i in range(int(dur * 30)):
            await pg.evaluate(f"render({i / 30})"); ff.stdin.write(await pg.screenshot(type="jpeg", quality=92))
        ff.stdin.close(); ff.wait(); await b.close()
        tmp = out[:-4] + ".tmp.mp4"
        subprocess.check_call(["ffmpeg", "-y", "-loglevel", "error", "-i", tmpv, "-i", wav, "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-c:a", "aac", "-b:a", "160k", "-shortest", "-movflags", "+faststart", tmp])
        os.replace(tmp, out); os.remove(tmpv); os.remove(wav); print("done", out, round(dur, 1), "s")
asyncio.run(main())
os.remove(page)
