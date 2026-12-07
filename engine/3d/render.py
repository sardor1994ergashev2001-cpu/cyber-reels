"""3D model kadrlari: python3 engine/3d/render.py MODEL[,MODEL2] SONIYA [--test] -> /tmp/fakt3d/MODEL/*.png (shaffof, 30 fps)"""
import sys, os, base64, subprocess, threading, http.server, time, shutil
HERE = os.path.dirname(os.path.abspath(__file__)); NM = os.path.expanduser("~/.cache/reels3d"); OUT = "/tmp/fakt3d"
def main(models, sec, test):
    if not os.path.isdir(NM + "/node_modules/three"):
        os.makedirs(NM, exist_ok=True); subprocess.run(["npm", "i", "--silent", "--prefix", NM, "three"], check=True)
    try: from playwright.sync_api import sync_playwright
    except ImportError:
        subprocess.run([sys.executable, "-m", "pip", "install", "-q", "--break-system-packages", "playwright"], check=True)
        from playwright.sync_api import sync_playwright
    class Hd(http.server.SimpleHTTPRequestHandler):
        def translate_path(self, p):
            p = p.split("?")[0]
            return NM + "/node_modules" + p if p.startswith("/three/") else HERE + p[2:] if p.startswith("/e/") else "/nonexistent"
        def log_message(self, *a): pass
    Hd.extensions_map = {**Hd.extensions_map, ".js": "text/javascript"}
    srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), Hd); threading.Thread(target=srv.serve_forever, daemon=True).start()
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox", "--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"])
        for k in models:
            pg = b.new_page(); pg.on("pageerror", lambda e: print("XATO", k, e))
            pg.goto(f"http://127.0.0.1:{srv.server_port}/e/page.html?k={k}"); pg.wait_for_function("window.ready", timeout=60000)
            d = f"{OUT}/{k}"; shutil.rmtree(d, ignore_errors=True); os.makedirs(d); s = time.time()
            ts = [0.8, 2.4, 4.2] if test else [i/30 for i in range(int(float(sec)*30))]
            for i, t in enumerate(ts):
                open(f"{d}/{i:04d}.png", "wb").write(base64.b64decode(pg.evaluate(f"shot({t})").split(",")[1]))
            print(k, len(ts), f"{(time.time()-s)/len(ts):.2f} s/kadr", flush=True); pg.close()
if __name__ == "__main__": main(sys.argv[1].split(","), sys.argv[2], "--test" in sys.argv)
