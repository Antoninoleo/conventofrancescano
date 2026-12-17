import json,csv
from pathlib import Path
from bs4 import BeautifulSoup,NavigableString
root=Path(__file__).resolve().parents[2]
pages=json.loads((root/'migration/editor/manifest.json').read_text());templates=json.loads((root/'migration/tools/templates.json').read_text())
registry={k:[{'key':i['key'],'id':i['id']} for i in v['sections']] for k,v in pages.items()};seo={}
for key,tpl in templates.items():
 s=BeautifulSoup(tpl['html'],'html.parser');blocks=[];slotmap={(x.get('node'),x.get('index')):x for x in tpl['slots'] if x['kind']=='text'}
 for el in s.find_all(['h1','h2','h3','h4','p','figcaption','img','a']):
  if el.find_parent(['a','button']) and el.name!='img':continue
  if el.find_parent(attrs={'hidden':True}):continue
  if el.name=='img':
   ident=el.get('data-cf-image');x=next((x for x in tpl['slots'] if x['id']==ident and x['kind']=='image'),None)
   if x:blocks.append({'tag':'img','slot':ident,'asset':x['asset'],'alt':x['alt']})
   continue
  parts=[]
  for n in el.find_all(string=True):
   if not str(n).strip() or n.find_parent('svg'):continue
   parent=n.parent;children=[x for x in parent.children if isinstance(x,NavigableString)];index=next((i for i,x in enumerate(children) if x is n),0);x=slotmap.get((parent.get('data-cf-node'),index));parts.append({'text':str(n),'slot':x['id']} if x else {'text':str(n)})
  if not parts:continue
  tag='p' if el.name=='figcaption' else el.name
  block={'tag':tag,'parts':parts}
  if tag=='a':
   href=el.get('href','');block['route']=(href[2:] or 'home') if href.startswith('#/') else '';block['link']=el.get('data-cf-link','')
  blocks.append(block)
 seo[key]=blocks
(root/'src/public/cf-registry.js').write_text('// Generated from source templates.\nexport const PAGE_SECTIONS = '+json.dumps(registry,ensure_ascii=False,separators=(',',':'))+';\nexport const SEO_OUTLINE = '+json.dumps(seo,ensure_ascii=False,separators=(',',':'))+';\n')
snippets=root/'migration/editor/page-code';snippets.mkdir(exist_ok=True)
for k,v in pages.items():
 (snippets/(k.replace('/','-')+'.js')).write_text("// Paste into the actual Wix page's Velo file. Merge with existing logic.\nimport { wirePage } from 'public/cf-content.js';\n$w.onReady(async function () {\n  await wirePage($w, "+json.dumps(k)+", { header: false, footer: false });\n});\n")
# CSV with one optional image field for overrides, friendly grouping and exact keys.
p=root/'migration/cms/CFContent.csv';rows=list(csv.DictReader(p.open(encoding='utf-8-sig')))
with p.open('w',encoding='utf-8-sig',newline='') as f:
 w=csv.DictWriter(f,fieldnames=list(dict.fromkeys([*rows[0],'imageValue'])));w.writeheader();w.writerows(rows)
