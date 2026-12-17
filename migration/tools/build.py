import json,re,base64,io
from pathlib import Path
from PIL import Image
root=Path(__file__).resolve().parents[2]
assets=root/'site/hotel/assets'
css='\n'.join((root/'site/hotel'/x).read_text() for x in ['style.css','pages.css','editorial.css','master.css','mobile.css','site.css'])
css=re.sub(r'@import\s+url\([^)]*\)\s*;','',css)
# Scope the original document-wide CSS inside shadow DOM. Body padding was viewport-only, not per section.
css=css.replace(':root',':host')
css=re.sub(r'(?<![\w.#-])body(?=\s*\{|\.)','.cf-body',css)
css=re.sub(r'(?<![\w.#-])html(?=\s*\{)','.cf-body',css)
css=re.sub(r'\.cf-body\{padding-bottom:[^}]*\}','',css)
css+='''\n:host{display:block;width:100%;color:var(--ink);background:var(--ivory);font:400 16px/1.65 var(--sans);min-width:0} .cf-body{display:flow-root;min-width:0;padding:0!important;margin:0!important} .cf-body>[id]{display:flow-root;min-width:0} [hidden]{display:none!important} .cf-dialog{width:min(900px,calc(100% - 24px));max-height:90vh;margin:auto;z-index:1000;border:1px solid var(--olive);padding:0} .cf-dialog::backdrop{background:#20281ed9} .cf-dialog-inner{padding:32px;position:relative;display:grid;gap:12px} .cf-dialog-title{font-size:clamp(24px,4vw,48px);padding-right:40px} .cf-close{position:absolute;right:12px;top:8px;width:44px;height:44px;font-size:30px} .cf-dialog-img{max-height:62vh;object-fit:contain} .cf-dialog-controls{display:flex;justify-content:space-between;align-items:center} .cf-dialog-controls button{min-width:44px;min-height:44px;border:1px solid var(--olive)} .cf-dialog-text:empty,.cf-dialog-list:empty{display:none} @media(max-width:760px){.cf-dialog-inner{padding:20px}}\n'''
# Bundled preview fallback: no GitHub dependency. Originals remain in site/hotel/assets and should be uploaded to Wix.
fallback={}
for f in assets.iterdir():
 if f.suffix=='.webp':
  im=Image.open(f).convert('RGB');im.thumbnail((1200,1200) if f.name=='hero.webp' else (780,1040) if 'hero-mobile' in f.name else (700,700));b=io.BytesIO();im.save(b,'WEBP',quality=72);fallback[f.name]='data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
 elif f.suffix=='.svg':
  try:
   import cairosvg
   b=cairosvg.svg2png(bytestring=f.read_bytes(),output_width=420);fallback[f.name]='data:image/png;base64,'+base64.b64encode(b).decode()
  except Exception:fallback[f.name]='data:image/svg+xml;base64,'+base64.b64encode(f.read_bytes()).decode()
js=(root/'migration/tools/runtime.js').read_text();templates=json.loads((root/'migration/tools/templates.json').read_text())
# Full semantic runtime data (static authored templates only; CMS values are always inserted as text or validated URLs).
js=js.replace('__CF_TEMPLATES__',json.dumps(templates,ensure_ascii=False,separators=(',',':'))).replace('__CF_CSS__',json.dumps(css,ensure_ascii=False)).replace('__CF_FALLBACK__',json.dumps(fallback,separators=(',',':')))
(root/'src/public/custom-elements/cf-section.js').write_text(js)
print('Bundle size',len(js.encode()),'bytes; fallback',sum(map(len,fallback.values())))
