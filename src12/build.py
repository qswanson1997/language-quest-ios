#!/usr/bin/env python3
"""build.py <src dir> <out.html>  — joins src/*.css and src/*.js in the order listed in src/ORDER.json into src/index.tpl.html.
New files: add them to ORDER.json where they must load (later files can wrap earlier globals)."""
import sys,os,json
src,out=sys.argv[1],sys.argv[2]
o=json.load(open(os.path.join(src,'ORDER.json'))); rd=lambda f: open(os.path.join(src,f),encoding='utf8').read()
t=rd('index.tpl.html').replace('/*__CSS__*/',''.join(rd(f) for f in o['css'])).replace('/*__JS__*/',''.join(rd(f) for f in o['js']))
open(out,'w',encoding='utf8').write(t); print('built',out,len(t),'chars')
