import json,csv,re,sys
from pathlib import Path
from bs4 import BeautifulSoup, NavigableString
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2]
assets=root/'site/hotel/assets'
page_map=json.loads((root/'docs/wix/page-map.json').read_text())
routes=[(x['prototypeRoute'][2:] or 'home',x['page']) for x in page_map if x['prototypeRoute']]+[('journal/people','Journal — People'),('journal/destination','Journal — Destination')]
sections={}; pages={}; rows=[]; all_assets=set(); media={};
def add_row(key,slot,kind,label,default='',asset=''):
 rows.append(dict(slotKey=key+':'+slot,sectionKey=key,kind=kind,label=label,textValue=default,assetKey=asset))
def convert(key,raw,scope):
 s=BeautifulSoup(raw,'html.parser'); el=s.find(); slots=[]; counter=0; used=set()
 for tag in s.find_all(['script','iframe','object','embed']):tag.decompose()
 for tag in s.find_all(True):
  for a in list(tag.attrs):
   if a.startswith('on'):del tag[a]
 # Individual text nodes, preserve line breaks and emphasis; replace via TreeWalker offsets on parent.
 for tag in list(s.find_all(True)):
  if tag.name in ['svg','path','style','script','input','source','option'] or tag.find_parent('svg'):continue
  nodes=[n for n in tag.children if isinstance(n,NavigableString) and not isinstance(n, __import__('bs4').Comment)]
  meaningful=[(i,n) for i,n in enumerate(nodes) if str(n).strip() and str(n).strip() not in ['/','·','×','+','−','–','—','→']]
  if meaningful:
   ident='n'+str(counter);counter+=1;tag['data-cf-node']=ident
   for i,n in meaningful:
    slot=ident+'t'+str(i);value=str(n);slots.append({'id':slot,'kind':'text','node':ident,'index':i,'value':value})
    add_row(key,slot,'text',f'{tag.name}: {value.strip()[:70]}',value)
 # Image and source nodes; no external preview origin in output.
 for tag in s.find_all(['img','source']):
  attr='src' if tag.name=='img' else 'srcset'; value=tag.get(attr,''); match=re.search(r'(?:hotel/assets/|/assets/)([^/?#\s]+)',value)
  if not match: continue
  filename=match.group(1); ident='i'+str(counter);counter+=1;tag['data-cf-image']=ident;tag.attrs.pop(attr,None)
  if not (assets/filename).is_file():print('Missing asset',filename);continue
  used.add(filename);all_assets.add(filename);slot={'id':ident,'kind':'image','asset':filename,'attr':attr,'alt':tag.get('alt','')};slots.append(slot)
  add_row(key,ident,'image',f'{tag.name}: {filename}',asset=filename)
  if tag.name=='img':
   slots.append({'id':ident+'alt','kind':'alt','node':ident,'value':tag.get('alt','')});add_row(key,ident+'alt','alt',f'Alt: {filename}',tag.get('alt',''))
 for tag in s.select('.family-placeholder'):
  ident='family'+str(counter);counter+=1;tag['data-cf-family']=ident;slots.append({'id':ident,'kind':'family','asset':''});add_row(key,ident,'image','Authentic family portrait (replace placeholder)')
 # Links retain original data attributes for runtime routing; store a per-link optional override.
 for tag in s.find_all(['a','button']):
  if tag.has_attr('href') or any(tag.has_attr(a) for a in ['data-open','data-book','data-room','data-master-reserve','data-menu','data-press-article']):
   ident='l'+str(counter);counter+=1;tag['data-cf-link']=ident;slots.append({'id':ident,'kind':'link','value':''});add_row(key,ident,'link',f'Link: {tag.get_text(" ",strip=True)[:70]}')
 sections[key]={'html':str(s),'scope':scope,'slots':slots,'assets':sorted(used)}
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']);page=browser.new_page(viewport={'width':1440,'height':900}); page.route('https://**/*',lambda route:route.abort())
 doc=BeautifulSoup((root/'site/index.html').read_text(),'html.parser'); scripts=[x.get('src') for x in doc.find_all('script') if x.get('src')]; [x.decompose() for x in doc.find_all(['script','link'])];page.set_content(str(doc));
 for script in [x for x in scripts if not x.endswith('/site.js')]:page.add_script_tag(content=(root/'site'/script).read_text())
 convert('shared-header',page.locator('header.site-header').evaluate('(e)=>e.outerHTML'),'shared');convert('shared-footer',page.locator('footer.footer').evaluate('(e)=>e.outerHTML'),'shared')
 for route,title in routes:
  page.evaluate('(r)=>{location.hash="#/"+r}', '' if route=='home' else route);page.wait_for_timeout(60)
  scope='home' if route=='home' else 'sub';locator=page.locator('#main' if scope=='home' else '#subpage');
  if locator.get_attribute('hidden') is not None:raise RuntimeError('No rendered route: '+route)
  # Keep each direct module together; editorial articles retain their internal structure (chapter navigation).
  items=locator.evaluate('(e)=>Array.from(e.children).map(x=>({html:x.outerHTML,cls:x.className,tag:x.tagName}))'); keys=[]
  for i,item in enumerate(items):
   key=route.replace('/','-')+'-'+str(i+1).zfill(2);convert(key,item['html'],scope);keys.append({'key':key,'id':'cf'+str(i+1).zfill(2),'label':str(item['cls'] or item['tag'])})
  pages[route]={'title':title,'sections':keys}; print(route,len(keys))
 browser.close()
# Additional assets used by carousel/gallery not initially rendered.
for f in assets.iterdir():
 if f.is_file():all_assets.add(f.name)
for name in sorted(all_assets):media[name]={'assetKey':name,'filename':name,'imageValue':'','httpsUrl':'','status':'REVIEW — source illustrative or approval required'}
(root/'migration/editor/manifest.json').write_text(json.dumps(pages,ensure_ascii=False,indent=2))
(root/'migration/tools/templates.json').write_text(json.dumps(sections,ensure_ascii=False,separators=(',',':')))
for name,data in [('CFContent',rows),('CFMedia',list(media.values())),('CFRoutes',[{'routeKey':k,'title':v['title'],'url':''} for k,v in pages.items()]+[{'routeKey':k,'title':k,'url':''} for k in ['booking','restaurant-booking','privacy','cookies','language']])]:
 with (root/f'migration/cms/{name}.csv').open('w',encoding='utf-8-sig',newline='') as f:w=csv.DictWriter(f,fieldnames=list(data[0]));w.writeheader();w.writerows(data)
print('Sections',len(sections),'slots',len(rows),'assets',len(media),'pages',len(pages))
