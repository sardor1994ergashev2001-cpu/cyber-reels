#!/usr/bin/env python3
# Usage: python3 reel.py content.json out.mp4
# content.json: {"hook":"...","title":"...","tips":["...","...","..."],"cta":"...","handle":"@press.sardor.uz"}
import json, sys, math, random, subprocess, textwrap
from PIL import Image, ImageDraw, ImageFont, ImageFilter

W, H, FPS = 1080, 1920, 30
C = json.load(open(sys.argv[1], encoding="utf-8")); OUT = sys.argv[2]
FB = "/usr/share/fonts/opentype/inter/Inter-Black.otf"
FBo = "/usr/share/fonts/opentype/inter/Inter-Bold.otf"
FM = "/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf"
def F(p, s): return ImageFont.truetype(p, s)
CY, RED, WH, GR = (0, 229, 255), (255, 59, 92), (240, 246, 255), (120, 140, 170)
BG1, BG2 = (6, 10, 24), (10, 22, 48)

# scenes: (kind, payload, seconds)
scenes = [("hook", C["hook"], 3.0), ("title", C["title"], 3.0)]
for i, t in enumerate(C["tips"]): scenes.append(("tip", (i + 1, t), 4.0))
scenes.append(("cta", C["cta"], 4.0))
TOTAL = sum(s[2] for s in scenes)

random.seed(7)
cols = [(x, random.random() * H, random.uniform(4, 12)) for x in range(20, W, 36)]
grad = Image.new("RGB", (W, H))
gd = ImageDraw.Draw(grad)
for y in range(H):
    k = y / H; gd.line([(0, y), (W, y)], fill=tuple(int(BG1[j] + (BG2[j] - BG1[j]) * k) for j in range(3)))

def ease(x): x = max(0, min(1, x)); return 1 - (1 - x) ** 3

def wrap(d, text, font, maxw):
    words, lines, cur = text.split(), [], ""
    for w in words:
        t = (cur + " " + w).strip()
        if d.textlength(t, font=font) <= maxw: cur = t
        else: lines.append(cur); cur = w
    if cur: lines.append(cur)
    return lines

def block(d, text, font, y, color, a, maxw=900, gap=1.18, center=True):
    lines = wrap(d, text, font, maxw); lh = font.size * gap
    for i, ln in enumerate(lines):
        tw = d.textlength(ln, font=font); x = (W - tw) / 2 if center else 90
        d.text((x, y + i * lh), ln, font=font, fill=color + (int(255 * a),))
    return y + len(lines) * lh

def background(t):
    img = grad.copy().convert("RGBA")
    ov = Image.new("RGBA", (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(ov)
    fm = F(FM, 26)
    for x, y0, sp in cols:  # falling binary rain
        y = (y0 + t * sp * 40) % (H + 400) - 400
        for k in range(10):
            ch = "01"[(int(t * 8) + k + x) % 2]
            d.text((x, y - k * 32), ch, font=fm, fill=CY + (max(0, 70 - k * 7),))
    off = (t * 30) % 90  # perspective grid
    for gy in range(int(H * 0.72), H, 1):
        pass
    for i in range(14):
        yy = H * 0.74 + ((i * 90 + off) ** 1.35) / 12
        if yy < H: d.line([(0, yy), (W, yy)], fill=CY + (35,), width=2)
    for i in range(-10, 11):
        d.line([(W / 2 + i * 40, H * 0.74), (W / 2 + i * 260, H)], fill=CY + (30,), width=2)
    sy = (t * 500) % H  # scanline
    d.rectangle([0, sy, W, sy + 6], fill=CY + (40,))
    return Image.alpha_composite(img, ov)

def shield(d, cx, cy, s, a, color=CY):
    pts = [(cx, cy - s), (cx + s * .85, cy - s * .6), (cx + s * .75, cy + s * .35), (cx, cy + s), (cx - s * .75, cy + s * .35), (cx - s * .85, cy - s * .6)]
    d.polygon(pts, outline=color + (int(255 * a),), width=10)
    d.line([(cx - s * .35, cy), (cx - s * .05, cy + s * .3), (cx + s * .4, cy - s * .3)], fill=color + (int(255 * a),), width=14)

def frame(t):
    img = background(t)
    ov = Image.new("RGBA", (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(ov)
    acc = 0
    for kind, p, dur in scenes:
        if t < acc + dur: break
        acc += dur
    lt = t - acc; a = ease(lt / 0.5) * (1 - ease((lt - dur + 0.35) / 0.35)); slide = (1 - ease(lt / 0.6)) * 120
    # top bar
    d.text((90, 110), "KIBERXAVFSIZLIK", font=F(FBo, 34), fill=CY + (230,))
    d.rectangle([90, 160, 90 + 260, 166], fill=CY + (230,))
    # progress bar
    d.rectangle([0, H - 14, W * t / TOTAL, H], fill=CY + (220,))
    if kind == "hook":
        pulse = 0.5 + 0.5 * math.sin(lt * 10)
        d.text((W / 2, 640), "⚠", font=F("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 220), fill=RED + (int(255 * a * (0.6 + 0.4 * pulse)),), anchor="mm")
        block(d, p, F(FB, 92), 820 + slide, WH, a)
    elif kind == "title":
        shield(d, W / 2, 620, 170 * (0.8 + 0.2 * ease(lt / 0.6)), a)
        block(d, p, F(FB, 84), 900 + slide, WH, a)
    elif kind == "tip":
        n, txt = p
        d.rounded_rectangle([90 - slide, 560, W - 90 - slide, 1380], 40, fill=(12, 30, 60, int(200 * a)), outline=CY + (int(200 * a),), width=4)
        d.ellipse([140 - slide, 610, 300 - slide, 770], fill=CY + (int(255 * a),))
        d.text((220 - slide, 690), str(n), font=F(FB, 100), fill=BG1 + (int(255 * a),), anchor="mm")
        chars = int(len(txt) * ease(lt / 1.6))  # typewriter
        block(d, txt[:chars], F(FBo, 64), 830, WH, a, maxw=820)
    else:
        shield(d, W / 2, 600, 150, a)
        y = block(d, p, F(FB, 76), 860 + slide, WH, a)
        block(d, C.get("handle", ""), F(FBo, 58), y + 60, CY, a)
        block(d, "Obuna bo'ling • Ulashing", F(FBo, 44), y + 160, GR, a)
    glow = ov.filter(ImageFilter.GaussianBlur(8))
    img = Image.alpha_composite(img, glow); img = Image.alpha_composite(img, ov)
    return img.convert("RGB")

n = int(TOTAL * FPS)
audio = (f"aevalsrc='0.05*sin(2*PI*55*t)+0.035*sin(2*PI*82.4*t)*(0.6+0.4*sin(2*PI*0.25*t))+0.02*sin(2*PI*110*t)"
         f"+0.06*sin(2*PI*880*t)*exp(-30*mod(t,1))':s=44100:d={TOTAL}")
p = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
                      "-f", "lavfi", "-i", audio, "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-pix_fmt", "yuv420p",
                      "-c:a", "aac", "-b:a", "128k", "-shortest", "-movflags", "+faststart", OUT], stdin=subprocess.PIPE)
for i in range(n): p.stdin.write(frame(i / FPS).tobytes())
p.stdin.close(); p.wait(); print("done", OUT, TOTAL, "s")
