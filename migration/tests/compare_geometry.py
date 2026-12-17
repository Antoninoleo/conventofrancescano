from pathlib import Path
from playwright.sync_api import sync_playwright
from bs4 import BeautifulSoup
import json,base64,re
root=Path(__file__).resolve().parents[2];pages=json.loads((root/'migration/editor/manifest.json').read_text());templates=json.loads((root/'migration/tools/templates.json').read_text());bundle=(root/'src/public/custom-elements/cf-section.js').read_text();css='\n'.join((root/'site/hotel'/x).read_text() for x in ['style.css','pages.css','editorial.css','master.css','mobile.css','site.css']);css=re.sub(r'@import\s+url\([^)]*\)\s*;','',css)
soup=BeautifulSoup((root/'site/index.html').read_text(),'html.parser');[x.decompose() for x in soup.find_all(['script','link'])]
for x in soup.find_all(['img','source']):
 attr='src' if x.name=='img' else 'srcset';v=x.get(attr,'');m=re.search(r'assets/([^/?#\s]+)',v)
 if m:
  f=root/'site/hotel/assets'/m.group(1);mime='image/svg+xml' if f.suffix=='.svg' else 'image/webp';x[attr]='data:'+mime+';base64,'+base64.b64encode(f.read_bytes()).decode()
results={};heights={}
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']);page=b.new_page(viewport={'width':1440,'height':900});page.route('https://**/*',lambda r:r.abort());page.set_content('<html><body style="margin:0"></body></html>');page.add_script_tag(content=bundle)
 for w in [1440,768,390]:
  page.set_viewport_size({'width':w,'height':900});heights[str(w)]=page.evaluate('''async(keys)=>{let o={};for(let k of keys){let e=document.createElement('cf-section');e.setAttribute('section-key',k);document.body.append(e);await Promise.resolve();for(let im of e.shadowRoot.querySelectorAll('img[src]')){try{await im.decode()}catch{}}o[k]=Math.ceil(e.getBoundingClientRect().height);e.remove();}return o;}''',list(templates))
 orig=b.new_page();orig.route('https://**/*',lambda r:r.abort());orig.set_content(str(soup));orig.add_style_tag(content=css)
 for w in [1440,390]:
  orig.set_viewport_size({'width':w,'height':900});orig.wait_for_timeout(50);original=orig.evaluate('''()=>[...document.querySelectorAll('header.site-header,#main>section,footer.footer')].map(e=>Math.ceil(e.getBoundingClientRect().height))''');new=[heights[str(w)][k] for k in ['shared-header',*[x['key'] for x in pages['home']['sections']],'shared-footer']];results[str(w)]={'original':original,'converted':new,'delta':[y-x for x,y in zip(original,new)]}
 b.close()
(root/'migration/editor/heights.json').write_text(json.dumps(heights,indent=2));(root/'migration/tests/geometry.json').write_text(json.dumps(results,indent=2));print(json.dumps(results,indent=2))
