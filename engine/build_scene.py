#!/usr/bin/env python3
# Usage: build_scene.py scene.js out.html  (out.html must be written inside engine/ so lib.js and fonts resolve)
import sys, os
here = os.path.dirname(os.path.abspath(__file__))
tpl = open(os.path.join(here, "shelf_template.html"), encoding="utf-8").read()
open(sys.argv[2], "w", encoding="utf-8").write(tpl.replace("/*SCENE*/", open(sys.argv[1], encoding="utf-8").read()))
