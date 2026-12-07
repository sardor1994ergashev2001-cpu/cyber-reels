"""Qiziqarli ma'lumotlar uslubidagi reel (namuna: videos/2026-12-06-1900-avlodlar-ovozli.mp4).

Ishlatish:
  python3 engine/fakt/fakt.py SPEC.json OUT.mp4 [--voice ovoz.mp3] [--preview] [--cover covers/NOM.jpg]
SPEC tuzilishi: engine/fakt/namuna-avlodlar.json ga qarang.
--voice berilsa: ovozdagi pauzalar bo'yicha sahnalar ovozga moslanadi (ovozda har bo'lak orasida ~0.6 s pauza bo'lsin:
  hook, har bir sahna, outro — jami len(scenes)+2 bo'lak).
--preview: OUT.mp4_<n>.png kadrlarini chiqaradi (hook, 2 ta sahna, outro), video yasalmaydi.
"""
import sys, os, math, json, subprocess, tempfile, re
from PIL import Image, ImageChops, ImageDraw, ImageFont

W, H, FPS = 1080, 1920, 30
HERE = os.path.dirname(os.path.abspath(__file__))
FD = "/usr/share/fonts/truetype/google-fonts/ofl/"
ANTON = FD + "anton/Anton-Regular.ttf"
BLACK = FD + "firasans/FiraSans-Black.ttf"
BOLD = FD + "firasans/FiraSans-Bold.ttf"
MED = FD + "firasans/FiraSans-Medium.ttf"
for p in (ANTON, BLACK, BOLD, MED):
    if not os.path.exists(p):
        sys.exit(f"Shrift topilmadi: {p}")
_fc = {}
def F(p, s):
    k = (p, int(s))
    if k not in _fc: _fc[k] = ImageFont.truetype(p, int(s))
    return _fc[k]
def hx(c): return tuple(int(c[i:i+2], 16) for i in (1, 3, 5))
def mix(a, b, t):
    t = max(0, min(1, t)); return tuple(int(a[i] + (b[i]-a[i])*t) for i in range(3))
def eo(t):
    t = max(0, min(1, t)); return 1 - (1-t)**3
def prog(t, start, dur=0.5): return eo((t-start)/dur)
def ctext(d, y, s, font, fill, x=W//2, anchor="mm"): d.text((x, y), s, font=font, fill=fill, anchor=anchor)
def fit(d, s, path, size, maxw):
    while size > 30 and d.textlength(s, font=F(path, size)) > maxw: size -= 4
    return F(path, size)

PALETTE = [("#B83A26", "#FFF3E0", "#FFC94D"), ("#1F3A5F", "#F1F5F9", "#4FD1C5"), ("#5B2A86", "#FBF5FF", "#FF8AD8"),
           ("#0E0E10", "#FFFFFF", "#B6FF3B"), ("#0B4F8A", "#EFFBFF", "#5CE1FF"), ("#14532D", "#F0FFF4", "#FDE047"),
           ("#7C2D12", "#FFF7ED", "#FDBA74")]

# Rolik ranglari: nom -> (hook/outro foni, sahna fonlari, yozuv, urg'u ranglari). Har rolik boshqa mavzu oladi (series/ranglar.md).
THEMES = {
 "kok":       ("#0A1F44", ["#123C7A", "#0F4C9A", "#16326B", "#1A5AA8"], "#F1F7FF", ["#FFD34D", "#6FE3FF"]),
 "yashil":    ("#06281C", ["#0F5A3C", "#14532D", "#0B6B4A", "#1B6336"], "#F0FFF6", ["#FFE05C", "#8CFFB5"]),
 "binafsha":  ("#210B3D", ["#4B1F82", "#5B2A86", "#3B1D63", "#6A2C91"], "#FBF5FF", ["#FF9DE0", "#FFD34D"]),
 "toq-sariq": ("#4A1D04", ["#A8480C", "#9A3F0E", "#B45309", "#8A3A0A"], "#FFF7ED", ["#FFE08A", "#FFFFFF"]),
 "feruza":    ("#042F33", ["#0B5F66", "#0E7076", "#0A4F5C", "#127A78"], "#EFFFFE", ["#FFE05C", "#9CFFF0"]),
 "pushti":    ("#3D0A26", ["#8E1B57", "#A3225F", "#7A174D", "#9B2A68"], "#FFF1F8", ["#FFD34D", "#FFC2E2"]),
 "qora-oltin":("#0B0B0D", ["#16161A", "#1C1A14", "#121216", "#201C12"], "#FFFFFF", ["#FFC94D", "#FFE9A8"]),
 "qizil":     ("#5A0E12", ["#A3241C", "#8A1A22", "#B0301F", "#7D1519"], "#FFF6F0", ["#FFE08A", "#FFD9B8"]),
 "kulrang":   ("#14181F", ["#2E3744", "#37414F", "#28303C", "#414B5A"], "#F5F8FC", ["#7CF5BE", "#FFD34D"]),
 "jigarrang": ("#24130A", ["#5A3418", "#6B3F1D", "#4A2A14", "#74481F"], "#FFF8EE", ["#FFCF87", "#FFF0C2"]),
 "osmon":     ("#CFEAFF", ["#BFE3FF", "#D6EEFF", "#AEDBFF", "#C9E9FF"], "#0B2A4A", ["#C2185B", "#0B4F8A"]),
 "krem":      ("#FFF1D6", ["#FFE8BF", "#FFF3DC", "#FFE0AE", "#FFEDCC"], "#3A2208", ["#B83A26", "#0F5A3C"]),
 "yalpiz":    ("#D5F7E6", ["#C2F2DA", "#DAF9EA", "#B0ECCF", "#CBF5E0"], "#08342A", ["#7A174D", "#0B5F66"]),
}

def draw_icon(d, kind, cx, cy, s, col, t):
    lw = int(14*s)
    if kind == "house":
        d.polygon([(cx-170*s, cy-10*s), (cx, cy-160*s), (cx+170*s, cy-10*s)], outline=col, width=lw)
        d.rectangle([cx-130*s, cy-10*s, cx+130*s, cy+150*s], outline=col, width=lw)
        d.rectangle([cx-35*s, cy+50*s, cx+35*s, cy+150*s], fill=col)
        d.ellipse([cx+55*s, cy+20*s, cx+105*s, cy+70*s], outline=col, width=int(10*s))
    elif kind == "tv":
        d.line([(cx-70*s, cy-190*s), (cx, cy-120*s), (cx+70*s, cy-190*s)], fill=col, width=lw)
        d.rounded_rectangle([cx-190*s, cy-120*s, cx+190*s, cy+140*s], radius=int(30*s), outline=col, width=lw)
        d.rounded_rectangle([cx-150*s, cy-85*s, cx+90*s, cy+105*s], radius=int(20*s), outline=col, width=int(10*s))
        for i in range(2): d.ellipse([cx+115*s, cy-60*s+i*70*s, cx+160*s, cy-15*s+i*70*s], fill=col)
        for i in range(5):
            yy = cy-60*s + i*35*s; off = math.sin(t*20+i)*40*s
            d.line([(cx-125*s, yy), (cx+60*s+off*0.3, yy)], fill=col, width=int(6*s))
    elif kind == "laptop":
        d.rounded_rectangle([cx-170*s, cy-150*s, cx+170*s, cy+70*s], radius=int(18*s), outline=col, width=lw)
        d.polygon([(cx-230*s, cy+90*s), (cx+230*s, cy+90*s), (cx+200*s, cy+140*s), (cx-200*s, cy+140*s)], fill=col)
        for i, r in enumerate([110, 75, 40]):
            if (t*2) % 1.5 > i*0.3:
                d.arc([cx-r*s, cy-60*s-r*s, cx+r*s, cy-60*s+r*s], 225, 315, fill=col, width=int(12*s))
        d.ellipse([cx-14*s, cy-34*s, cx+14*s, cy-6*s], fill=col)
    elif kind == "phone":
        d.rounded_rectangle([cx-115*s, cy-210*s, cx+115*s, cy+210*s], radius=int(40*s), outline=col, width=lw)
        d.rounded_rectangle([cx-35*s, cy-185*s, cx+35*s, cy-170*s], radius=int(8*s), fill=col)
        p = 1 + 0.08*math.sin(t*6)
        d.polygon([(cx-40*s*p, cy-60*s*p), (cx-40*s*p, cy+60*s*p), (cx+60*s*p, cy)], fill=col)
        for i in range(3):
            ph = (t*0.8 + i/3) % 1; yy = cy+150*s - ph*330*s; rr = 14*s*(1-ph)+4
            d.ellipse([cx+150*s-rr, yy-rr, cx+150*s+rr, yy+rr], fill=col)
    elif kind == "tablet":
        d.rounded_rectangle([cx-220*s, cy-160*s, cx+220*s, cy+160*s], radius=int(36*s), outline=col, width=lw)
        ctext(d, cy-5*s, "AI", F(ANTON, 170*s), col, x=cx)
        for i in range(8):
            a = t*1.5 + i*math.pi/4; x = cx + math.cos(a)*285*s; y = cy + math.sin(a)*215*s
            d.ellipse([x-10*s, y-10*s, x+10*s, y+10*s], fill=col)
    elif kind == "heart":
        p = 1 + 0.07*abs(math.sin(t*3.2))
        r = 85*s*p
        d.ellipse([cx-2*r, cy-120*s*p-r*0.2, cx, cy-120*s*p+1.8*r], fill=col)
        d.ellipse([cx, cy-120*s*p-r*0.2, cx+2*r, cy-120*s*p+1.8*r], fill=col)
        d.polygon([(cx-2*r+8, cy-120*s*p+1.05*r), (cx+2*r-8, cy-120*s*p+1.05*r), (cx, cy+150*s*p)], fill=col)
    elif kind == "brain":
        for i, (dx, dy, r) in enumerate([(-80, -60, 95), (60, -70, 100), (-110, 50, 85), (100, 45, 90), (0, 80, 85), (-10, -110, 80)]):
            rr = r*s*(1+0.03*math.sin(t*3+i))
            d.ellipse([cx+dx*s-rr, cy+dy*s-rr, cx+dx*s+rr, cy+dy*s+rr], outline=col, width=lw)
        for i in range(4):
            a = t*2 + i*1.6; x = cx + math.cos(a)*230*s; y = cy + math.sin(a)*170*s
            d.line([(x-18*s, y), (x+18*s, y)], fill=col, width=int(8*s)); d.line([(x, y-18*s), (x, y+18*s)], fill=col, width=int(8*s))
    elif kind == "globe":
        r = 180*s
        d.ellipse([cx-r, cy-r, cx+r, cy+r], outline=col, width=lw)
        for k in (-0.5, 0, 0.5): d.line([(cx-r*math.cos(math.asin(k)), cy+k*r), (cx+r*math.cos(math.asin(k)), cy+k*r)], fill=col, width=int(8*s))
        for k in range(3):
            w = abs(math.cos(t*0.8 + k*math.pi/3))*r
            if w > 8: d.ellipse([cx-w, cy-r, cx+w, cy+r], outline=col, width=int(8*s))
    elif kind == "clock":
        r = 180*s
        d.ellipse([cx-r, cy-r, cx+r, cy+r], outline=col, width=lw)
        for k in range(12):
            a = k*math.pi/6; d.line([(cx+math.cos(a)*r*0.82, cy+math.sin(a)*r*0.82), (cx+math.cos(a)*r*0.92, cy+math.sin(a)*r*0.92)], fill=col, width=int(8*s))
        a1 = t*2 - math.pi/2; a2 = t*0.3 - math.pi/2
        d.line([(cx, cy), (cx+math.cos(a1)*r*0.75, cy+math.sin(a1)*r*0.75)], fill=col, width=int(10*s))
        d.line([(cx, cy), (cx+math.cos(a2)*r*0.5, cy+math.sin(a2)*r*0.5)], fill=col, width=int(16*s))
    elif kind == "bulb":
        r = 140*s
        d.ellipse([cx-r, cy-r-60*s, cx+r, cy+r-60*s], outline=col, width=lw)
        d.rectangle([cx-60*s, cy+90*s, cx+60*s, cy+150*s], fill=col)
        for k in range(8):
            a = k*math.pi/4 + t*0.5; L = 40*s*(0.6+0.4*abs(math.sin(t*4+k)))
            x0, y0 = cx+math.cos(a)*(r+30*s), cy-60*s+math.sin(a)*(r+30*s)
            d.line([(x0, y0), (x0+math.cos(a)*L, y0+math.sin(a)*L)], fill=col, width=int(10*s))
    elif kind == "star":
        p = 1 + 0.06*math.sin(t*4); pts = []
        for k in range(10):
            a = -math.pi/2 + k*math.pi/5 + t*0.3; r = (190 if k % 2 == 0 else 80)*s*p
            pts.append((cx+math.cos(a)*r, cy+math.sin(a)*r))
        d.polygon(pts, fill=col)
    # "none" -> hech narsa

_fr = {}
def paste_frames(im, folder, t, p=1.0, cy=555):
    """3D model kadrlari (engine/fakt/anatomiya/render.py chiqargan shaffof PNG lar)."""
    if folder not in _fr: _fr[folder] = sorted(os.path.join(folder, f) for f in os.listdir(folder) if f.endswith(".png"))
    fs = _fr[folder]; k = int(t*FPS) % (2*len(fs)-2); k = k if k < len(fs) else 2*len(fs)-2-k
    a = Image.open(fs[k]).convert("RGBA")
    if "mask" not in _fr or _fr["mask"].size != a.size:
        m = Image.new("L", a.size, 255); md = ImageDraw.Draw(m)
        for y in range(130): md.line([(0, a.height-1-y), (a.width, a.height-1-y)], fill=int(255*max(0, y-15)/115))
        e = Image.new("L", a.size, 255); ed = ImageDraw.Draw(e)
        for x in range(90):
            for xx in (x, a.width-1-x): ed.line([(xx, 0), (xx, a.height)], fill=int(255*x/90))
        _fr["mask"] = ImageChops.multiply(m, e)
    a.putalpha(ImageChops.multiply(a.getchannel("A"), _fr["mask"].point(lambda v: int(v*p))))
    im.paste(a, (W//2-a.width//2, int(cy-a.height//2+(1-p)*80)), a)

class Reel:
    def __init__(self, spec):
        self.s = spec
        if spec.get("theme"):
            base, bgs, fg, acs = THEMES[spec["theme"]]
            for part in (spec["hook"], spec["outro"]):
                part["bg"] = bgs[0] if part is spec["hook"] else base; part["fg"] = fg; part["ac"] = acs[0]
            for i, sc in enumerate(spec["scenes"]): sc.update(bg=bgs[i % len(bgs)], fg=fg, ac=acs[i % len(acs)])
            for i, row in enumerate(spec["outro"].get("rows") or []): row[2] = acs[i % len(acs)]
        for x in [spec["hook"]] + spec["scenes"]:
            if x.get("model3d"): x["frames"] = "/tmp/fakt3d/" + x["model3d"]
        self.handle = spec.get("handle", "@press.sardor.uz")
        self.rubric = spec.get("rubric", "QIZIQARLI").upper()
        self.n = len(spec["scenes"]) + 2
        for i, sc in enumerate(spec["scenes"]):
            pal = PALETTE[i % len(PALETTE)]
            sc.setdefault("bg", pal[0]); sc.setdefault("fg", pal[1]); sc.setdefault("ac", pal[2])

    def chrome(self, d, fg, idx):
        ctext(d, 150, self.rubric, F(BOLD, 40), fg)
        gap = 34; x0 = W//2 - gap*(self.n-2)/2
        for i in range(self.n-1):
            r = 9 if i == idx else 6
            c = fg if i <= idx else (mix(fg, (0, 0, 0), 0.6) if sum(fg) > 380 else mix(fg, (255, 255, 255), 0.6))
            d.ellipse([x0+i*gap-r, 215-r, x0+i*gap+r, 215+r], fill=c)
        ctext(d, H-140, self.handle, F(MED, 40), fg)

    def hook(self, t):
        h = self.s["hook"]; bg = hx(h.get("bg", "#111114")); fg = hx(h.get("fg", "#FFFFFF")); ac = hx(h.get("ac", "#FFC94D"))
        im = Image.new("RGB", (W, H), bg); d = ImageDraw.Draw(im)
        self.chrome(d, fg, -1)
        tk = h.get("ticker") or []
        if h.get("frames"): paste_frames(im, h["frames"], t, prog(t, 0, 0.4), cy=560)
        elif tk:
            s = str(tk[int(t*8) % len(tk)])
            ctext(d, 560, s, fit(d, s, ANTON, 300, 900), mix(bg, ac, 0.35 + 0.15*math.sin(t*8)))
        p = prog(t, 0.2, 0.5); ctext(d, int(880 + (1-p)*150), h["line1"], fit(d, h["line1"], ANTON, 200, 980), mix(bg, fg, p))
        p = prog(t, 0.6, 0.5); ctext(d, int(1090 + (1-p)*150), h["line2"], fit(d, h["line2"], ANTON, 200, 980), mix(bg, ac, p))
        p = prog(t, 1.2, 0.5)
        if p > 0 and h.get("pill"):
            sc = 0.8 + 0.2*p + 0.03*math.sin(t*7); f = F(BOLD, 56*sc); tw = d.textlength(h["pill"], font=f)
            d.rounded_rectangle([W/2-tw/2-50*sc, 1330-55*sc, W/2+tw/2+50*sc, 1330+55*sc], radius=55, fill=mix(bg, ac, p))
            ctext(d, 1330, h["pill"], f, bg)
        return im

    def scene(self, i, t):
        g = self.s["scenes"][i]; bg, fg, ac = hx(g["bg"]), hx(g["fg"]), hx(g["ac"])
        im = Image.new("RGB", (W, H), bg); d = ImageDraw.Draw(im)
        wm = g.get("watermark", re.split(r"[–\-+ ]", g["big"])[0])
        ctext(d, 960 + 30*math.sin(t*0.5), wm, fit(d, wm, ANTON, 620, 1300), mix(bg, fg, 0.04))
        self.chrome(d, fg, i)
        icon = g.get("icon", "none")
        if g.get("frames"): icon = "3d"
        top = 0 if icon != "none" else -120
        p = prog(t, 0.1, 0.6)
        if g.get("frames"): paste_frames(im, g["frames"], t, p)
        else: draw_icon(d, icon, W//2, int(560 + (1-p)*80), 0.7+0.3*p, mix(bg, ac, p), t)
        p = prog(t, 0.5, 0.6)
        ctext(d, int(930 + top*0.5 + (1-p)*120), g["big"], fit(d, g["big"], ANTON, 190 if icon != "none" else 260, 980), mix(bg, ac, p))
        p = prog(t, 0.9, 0.6)
        ctext(d, int(1095 + (1-p)*80), g["name"], fit(d, g["name"], BLACK, 96, 980), mix(bg, fg, p))
        p = prog(t, 1.5, 0.6)
        d.multiline_text((W//2, int(1180 + (1-p)*50)), g.get("desc", ""), font=F(MED, 50), fill=mix(bg, mix(fg, bg, 0.15), p),
                         anchor="ma", align="center", spacing=14)
        for k, c in enumerate(g.get("chips", [])[:3]):
            p = prog(t, self.s.get("chip_t", 2.6) + k*self.s.get("chip_step", 0.7), 0.45)
            if p <= 0: continue
            f = fit(d, c, BOLD, 52, 860); tw = d.textlength(c, font=f)
            y = 1420 + k*125; x = W//2 + (1-p)*W*(1 if k % 2 else -1)
            d.rounded_rectangle([x-tw/2-48, y-50, x+tw/2+48, y+50], radius=50, fill=ac)
            ctext(d, y, c, f, bg, x=x)
        return im

    def outro(self, t):
        o = self.s["outro"]; bg = hx(o.get("bg", "#111114")); fg = hx(o.get("fg", "#FFFFFF")); ac = hx(o.get("ac", "#FFC94D"))
        im = Image.new("RGB", (W, H), bg); d = ImageDraw.Draw(im)
        self.chrome(d, fg, self.n-2)
        rows = o.get("rows") or [[sc["name"].capitalize(), sc["big"], sc["ac"]] for sc in self.s["scenes"]]
        rows = rows[:6]; lx = 170; step = 165 if len(rows) > 4 else 200
        p = prog(t, 0.0, 2.5); d.line([(lx, 330), (lx, 330 + p*step*(len(rows)-0.6))], fill=mix(bg, fg, 0.3), width=6)
        for k, (n, sub, c) in enumerate(rows):
            p = prog(t, 0.2 + k*0.35, 0.5)
            if p <= 0: continue
            y = 360 + k*step; x = lx + 70 + (1-p)*200; col = hx(c)
            d.ellipse([lx-20, y-20, lx+20, y+20], fill=mix(bg, col, p))
            d.text((x, y-28), n, font=fit(d, n, BLACK, 64, 760), fill=mix(bg, fg, p), anchor="lm")
            d.text((x, y+38), sub, font=fit(d, sub, MED, 44, 760), fill=mix(bg, col, p), anchor="lm")
        p = prog(t, 2.6, 0.6); ctext(d, int(1400 + (1-p)*100), o["question"], fit(d, o["question"], BLACK, 76, 980), mix(bg, fg, p))
        p = prog(t, 3.1, 0.5)
        if p > 0:
            cta = o.get("cta", "Izohlarda yoz!"); f = F(BOLD, 60); tw = d.textlength(cta, font=f); sc = 1 + 0.04*math.sin(t*6)
            d.rounded_rectangle([W/2-(tw/2+55)*sc, 1545-58*sc, W/2+(tw/2+55)*sc, 1545+58*sc], radius=58, fill=mix(bg, ac, p))
            ctext(d, 1545, cta, f, bg)
        p = prog(t, 3.8, 0.6); ctext(d, 1680, o.get("sub", "Obuna bo'lishni unutma"), F(MED, 48), mix(bg, fg, p*0.8))
        return im

    def frame(self, idx, t):
        if idx == 0: return self.hook(t)
        if idx == self.n-1: return self.outro(t)
        return self.scene(idx-1, t)

def voice_bounds(voice, nseg):
    out = subprocess.run(["ffmpeg", "-i", voice, "-af", "silencedetect=noise=-35dB:d=0.3", "-f", "null", "-"],
                         capture_output=True, text=True).stderr
    dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", voice],
                               capture_output=True, text=True).stdout)
    st = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", out)]
    en = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", out)]
    sil = [(e-s, (s+e)/2) for s, e in zip(st, en) if s > 0.5 and e < dur-0.3]
    if len(sil) < nseg-1:
        print(f"OGOHLANTIRISH: ovozda {nseg-1} ta pauza kerak, {len(sil)} ta topildi — teng bo'lib taqsimlanadi")
        return dur, [dur*(k+1)/nseg for k in range(nseg-1)]
    cuts = sorted(m for _, m in sorted(sil, reverse=True)[:nseg-1])
    return dur, cuts

def main():
    a = sys.argv[1:]
    spec = json.load(open(a[0])); out = a[1]
    voice = a[a.index("--voice")+1] if "--voice" in a else None
    need = sorted({x["model3d"] for x in [spec["hook"]] + spec["scenes"] if x.get("model3d") and not (
        os.path.isdir("/tmp/fakt3d/"+x["model3d"]) and len(os.listdir("/tmp/fakt3d/"+x["model3d"])) >= 170)})
    if need:
        rp = os.path.join(HERE, "..", "3d", "render.py")
        ps = [subprocess.Popen([sys.executable, rp, ",".join(g), "6"]) for g in (need[::2], need[1::2]) if g]
        if any(p.wait() for p in ps): sys.exit("3D render xatosi")
    r = Reel(spec)
    if "--preview" in a:
        for k, (idx, t) in enumerate([(0, 2.0), (1, 5.0), (r.n-2, 5.0), (r.n-1, 6.0)]):
            r.frame(idx, t).save(f"{out}_{k}.png")
        print("preview tayyor"); return
    if "--cover" in a:
        cv = a[a.index("--cover")+1]; r.frame(0, float(spec.get("cover_t", 2.5))).convert("RGB").save(cv, quality=92)
    if spec.get("edges"): edges = spec["edges"]  # aniq sahna chegaralari (soniya), ovoz shunga moslab tayyorlangan bo'lsa
    elif voice:
        vdur, cuts = voice_bounds(voice, r.n)
        edges = [0] + cuts + [vdur + 1.4]
    else:
        lens = [4] + [sc.get("dur", 8) for sc in spec["scenes"]] + [8]
        edges = [0]
        for L in lens: edges.append(edges[-1] + L)
    total = edges[-1]
    tmp = tempfile.mkdtemp()
    procs = []
    files = []
    # har sahnani alohida jarayonda render qilish
    for idx in range(r.n):
        f = os.path.join(tmp, f"s{idx:02d}.mp4"); files.append(f)
        procs.append(subprocess.Popen([sys.executable, os.path.abspath(__file__), "--scene", a[0], str(idx),
                                       str(edges[idx+1]-edges[idx]), f]))
    music = os.path.join(tmp, "music.wav")
    procs.append(subprocess.Popen([sys.executable, os.path.join(HERE, "music.py"), f"{total:.2f}", music, str(spec.get("seed", 0))]))
    if any(p.wait() != 0 for p in procs): sys.exit("render xatosi")
    lst = os.path.join(tmp, "list.txt"); open(lst, "w").write("".join(f"file '{f}'\n" for f in files))
    vid = os.path.join(tmp, "video.mp4")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", lst, "-c", "copy", vid], check=True)
    part = out + ".part.mp4"
    if voice:
        fc = ("[2:a]aresample=44100,aformat=channel_layouts=stereo,loudnorm=I=-15:TP=-1.5,apad[v];[1:a]volume=0.22[m];"
              "[m][v]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.95[a]")
        cmd = ["ffmpeg", "-y", "-loglevel", "error", "-i", vid, "-i", music, "-i", voice, "-filter_complex", fc]
    else:
        cmd = ["ffmpeg", "-y", "-loglevel", "error", "-i", vid, "-i", music, "-filter_complex", "[1:a]volume=0.8[a]"]
    subprocess.run(cmd + ["-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-shortest", part], check=True)
    os.replace(part, out)
    print(f"tayyor: {out} ({total:.1f} s)")

def scene_worker(spec_path, idx, dur, out):
    r = Reel(json.load(open(spec_path))); n = int(round(dur*FPS)); tmp = out + ".part.mp4"
    p = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}",
        "-r", str(FPS), "-i", "-", "-vf", "fade=in:st=0:d=0.25", "-c:v", "libx264", "-crf", "20", "-preset", "veryfast",
        "-pix_fmt", "yuv420p", "-r", str(FPS), tmp], stdin=subprocess.PIPE)
    for k in range(n): p.stdin.write(r.frame(idx, k/FPS).tobytes())
    p.stdin.close()
    if p.wait() != 0: sys.exit(1)
    os.replace(tmp, out)

if __name__ == "__main__":
    if sys.argv[1] == "--scene":
        scene_worker(sys.argv[2], int(sys.argv[3]), float(sys.argv[4]), sys.argv[5])
    else:
        main()
