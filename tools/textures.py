# Regenerates styles/textures.css: python3 tools/textures.py
from pathlib import Path
from urllib.parse import quote
u=lambda s:"url(\"data:image/svg+xml,"+quote(s,safe=" =:/'(),;.-")+"\")"
X="xmlns='http://www.w3.org/2000/svg'"
damask=u(f"<svg {X} width='120' height='180' viewBox='0 0 120 180'><g fill='none' stroke='#fff' stroke-opacity='.05' stroke-width='1.4'><path id='a' d='M60 6c14 22 34 26 34 52 0 20-16 30-34 44-18-14-34-24-34-44C26 32 46 28 60 6zM60 30c6 12 16 16 16 30 0 10-8 16-16 24-8-8-16-14-16-24 0-14 10-18 16-30zM60 102v24M60 112c-10 0-18 6-18 14M60 112c10 0 18 6 18 14'/><g transform='translate(-60 90)'><path d='M60 6c14 22 34 26 34 52 0 20-16 30-34 44-18-14-34-24-34-44C26 32 46 28 60 6z'/></g><g transform='translate(60 90)'><path d='M60 6c14 22 34 26 34 52 0 20-16 30-34 44-18-14-34-24-34-44C26 32 46 28 60 6z'/></g><g transform='translate(-60 -90)'><path d='M60 6c14 22 34 26 34 52 0 20-16 30-34 44-18-14-34-24-34-44C26 32 46 28 60 6z'/></g><g transform='translate(60 -90)'><path d='M60 6c14 22 34 26 34 52 0 20-16 30-34 44-18-14-34-24-34-44C26 32 46 28 60 6z'/></g></g></svg>")
def noise(f,oct,rgb,k,b,s=400): return u(f"<svg {X} width='{s}' height='{s}'><filter id='n' x='0' y='0' width='100%' height='100%'><feTurbulence type='fractalNoise' baseFrequency='{f}' numOctaves='{oct}' stitchTiles='stitch' seed='4'/><feColorMatrix values='0 0 0 0 {rgb[0]} 0 0 0 0 {rgb[1]} 0 0 0 0 {rgb[2]} {k} 0 0 0 {b}'/></filter><rect width='{s}' height='{s}' filter='url(%23n)'/></svg>".replace('%23','#'))
stain=noise('.006 .009',5,(.45,.28,.1),.9,-.36,1000)
fibre=noise('.9 .5',2,(.3,.18,.06),.55,-.2,300)
veil=noise('.004 .006',5,(.36,.3,.25),.8,-.3,1000)
grain=noise('.8',2,(.1,.09,.07),.5,-.2,300)
rule=u(f"<svg {X} viewBox='0 0 300 16' preserveAspectRatio='none'><path d='M0 8h300' stroke='#000'/></svg>")
fleuron=u(f"<svg {X} viewBox='0 0 60 20'><path d='M0 10h18M42 10h18' stroke='#000' stroke-width='1.2'/><path d='M30 1l6 9-6 9-6-9zM20 10l3-3 3 3-3 3zM34 10l3-3 3 3-3 3z'/></svg>")
clip=u(f"<svg {X} viewBox='0 0 40 110'><path d='M12 30v52a9 9 0 0 0 18 0V22a13 13 0 0 0-26 0v62' fill='none' stroke='#5d646b' stroke-width='3.4' stroke-linecap='round'/><path d='M11 30v52a9 9 0 0 0 18 0V22a13 13 0 0 0-26 0v62' fill='none' stroke='#c9ced3' stroke-width='1.4' stroke-linecap='round'/></svg>")
drop=lambda fill,line,shine: u(f"<svg {X} viewBox='0 0 14 20'><path d='M7 1.2C8.6 5.6 12.6 9 12.6 13.2A5.6 5.6 0 0 1 1.4 13.2C1.4 9 5.4 5.6 7 1.2z' fill='{fill}' stroke='{line}' stroke-width='1'/>{shine}</svg>")
dropon=drop('#8e0f1a','#4d070d',"<path d='M4.2 13.4a3 3 0 0 0 2 2.8' fill='none' stroke='#fff' stroke-opacity='.7' stroke-width='1.1' stroke-linecap='round'/>")
dropoff=drop('none','#3a2c22','')
corner="<g fill='none' stroke='#b08d4f'><path d='M6 60V6H60' stroke-width='2'/><path d='M12 60V22Q12 12 22 12H60' stroke-width='1'/><path d='M12 44C26 40 40 26 44 12M20 60C22 40 40 22 60 20' stroke-width='.9' stroke-opacity='.75'/><path d='M12 30c8 0 18-10 18-18M24 24l9 9' stroke-width='.9'/></g><path d='M6 1l5 5-5 5-5-5zM35 30l4 5-4 5-4-5z' fill='#c9a662'/>"
frame=u(f"<svg {X} viewBox='0 0 180 180' width='180' height='180'>"+''.join(f"<g transform='{t}'>{corner}</g>" for t in ('','translate(180) scale(-1 1)','translate(0 180) scale(1 -1)','translate(180 180) scale(-1 -1)'))+"<g fill='none' stroke='#b08d4f'><path d='M60 6h60M60 174h60M6 60v60M174 60v60' stroke-width='2'/><path d='M60 12h60M60 168h60M12 60v60M168 60v60' stroke-width='1'/></g></svg>")
box="<path d='M3 24V14h7V3h14' fill='none' stroke='#2b211a' stroke-width='1.2'/><path d='M7 24V18Q18 18 18 7h6' fill='none' stroke='#8a6a3a' stroke-width='.9'/><circle cx='6' cy='6' r='1.6' fill='#8a6a3a'/>"
boxframe=u(f"<svg {X} viewBox='0 0 72 72' width='72' height='72'>"+''.join(f"<g transform='{t}'>{box}</g>" for t in ('','translate(72) scale(-1 1)','translate(0 72) scale(1 -1)','translate(72 72) scale(-1 -1)'))+"<g fill='none' stroke-width='1.2' stroke='#2b211a'><path d='M24 3h24M24 69h24M3 24v24M69 24v24'/><path d='M24 7h24M24 65h24M7 24v24M65 24v24' stroke='#8a6a3a' stroke-width='.9'/></g></svg>")
arrow=u(f"<svg {X} viewBox='0 0 60 12'><path d='M0 6h46M46 2.5q3 3.5 0 7M50 6l-5-2.6v5.2z' stroke='#000' stroke-width='.9' fill='#000'/><path d='M55 3.6L57.4 6 55 8.4 52.6 6z'/></svg>")
melt=u(f"<svg {X} viewBox='0 0 440 900' preserveAspectRatio='none' width='440' height='900'><defs><linearGradient id='g'><stop offset='.58' stop-color='#fff'/><stop offset='.72' stop-color='#fff' stop-opacity='.72'/><stop offset='.84' stop-color='#fff' stop-opacity='.25'/><stop offset='.97' stop-color='#fff' stop-opacity='0'/></linearGradient><filter id='f' x='-20%' y='-10%' width='140%' height='120%'><feTurbulence type='fractalNoise' baseFrequency='.007 .006' numOctaves='6' seed='11'/><feDisplacementMap in='SourceGraphic' scale='120' xChannelSelector='R' yChannelSelector='G'/></filter></defs><rect x='-120' y='-80' width='560' height='1060' fill='url(%23g)' filter='url(%23f)'/></svg>".replace('%23','#'))
open(Path(__file__).resolve().parent.parent/'styles/textures.css','w').write(f"""/* Generated textures: no image file, everything is drawn here. */
[data-ornatus] {{
  --or-tex-damask: {damask};
  --or-tex-stain: {stain};
  --or-tex-fibre: {fibre};
  --or-tex-grain: {grain};
  --or-shape-fleuron: {fleuron};
  --or-shape-clip: {clip};
  --or-shape-drop: {dropon};
  --or-shape-drop-empty: {dropoff};
  --or-shape-frame: {frame};
  --or-shape-box: {boxframe};
  --or-shape-arrow: {arrow};
  --or-tex-veil: {veil};
  --or-shape-melt: {melt};
}}
""")
