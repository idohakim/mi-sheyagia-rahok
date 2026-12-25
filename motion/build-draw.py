# Extracts the game's drawing code (characters, items, worlds) from index.html
# into motion/game-draw.js so the music video reuses the exact same characters.
import pathlib,re
root=pathlib.Path(__file__).resolve().parent.parent
L=(root/'index.html').read_text(encoding='utf-8').split('\n')
def idx(pat): return next(i for i,l in enumerate(L) if pat in l)
A=L[idx('// ---------- worlds & levels'):idx('// ---------- players')]
B=L[idx('// ---------- drawing helpers'):idx('function draw(){')]
out=["// AUTO-GENERATED from index.html by build-draw.py – do not edit",
     "let ctx=null;const W=800,H=500;const G={t:0,state:'play',level:0,clouds:[]};"]+A+B
(root/'motion'/'game-draw.js').write_text('\n'.join(out),encoding='utf-8')
print('ok',len(out),'lines')
