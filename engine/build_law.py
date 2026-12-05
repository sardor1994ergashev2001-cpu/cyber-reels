#!/usr/bin/env python3
# Usage: build_law.py data.json out.html   -> writes page with DATA embedded (run from engine/)
import sys, json, os
d = json.load(open(sys.argv[1], encoding="utf-8"))
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "law.html"), encoding="utf-8").read()
import re
src = re.sub(r"/\*DATA\*/\{.*?\};", "/*DATA*/" + json.dumps(d, ensure_ascii=False) + ";", src, count=1, flags=re.S)
open(sys.argv[2], "w", encoding="utf-8").write(src)
