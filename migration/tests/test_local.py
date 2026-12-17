import json,base64,re,time
from pathlib import Path
from playwright.sync_api import sync_playwright
from bs4 import BeautifulSoup
root=Path(__file__).resolve().parents[2]
templates=json.loads((root/'migration/tools/templates.json').read_text());pages=json.loads((root/'migration/editor/manifest.json').read_text());bundle=(root/'src/public/custom-elements/cf-section.js').read_text()
results={};errors=[]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']);page=b.new_page(viewport={'width':1440,'height':900});page.on('pageerror',lambda e:errors.append(str(e)));page.route('https://**/*',lambda r:r.abort())
 page.set_content('<html><head><style>body{margin:0}</style></head><body></body></html>');page.add_script_tag(content=bundle)
 # Test every extracted section; CMS values are synthetic, proving text updates stay text.
 all_results=page.evaluate('''async (templates)=>{let issues=[],count=0,images=0,texts=0;for(const [key,t] of Object.entries(templates)){
 const el=document.createElement('cf-section');el.setAttribute('section-key',key);const values={};for(const slot of t.slots){if(slot.kind==='text')values[slot.id]={text:'<b>TEST '+slot.id+'</b>'};}
 el.setAttribute('content',JSON.stringify({values,assets:{},routes:{}}));document.body.append(el);await Promise.resolve();let r=el.shadowRoot;
 if(!r.querySelector('.cf-body'))issues.push(key+': no render');
 for(const slot of t.slots){if(slot.kind==='text'){const node=r.querySelector('[data-cf-node="'+slot.node+'"]');const text=node&&[...node.childNodes].filter(n=>n.nodeType===3)[slot.index];if(!text||text.nodeValue!=='<b>TEST '+slot.id+'</b>')issues.push(key+': missing text '+slot.id);else texts++;}if(slot.kind==='image'){const n=r.querySelector('[data-cf-image="'+slot.id+'"]');if(!n||!n.getAttribute(slot.attr)?.startsWith('data:image/'))issues.push(key+': no fallback '+slot.id);else images++;}}
 for(const im of r.querySelectorAll('img[src]')){try{await im.decode();if(!im.naturalWidth)issues.push(key+': broken image');}catch{issues.push(key+': decode failure '+im.getAttribute('data-cf-image'));}}
 el.remove();count++;
 }return {count,images,texts,issues};}''',templates)
 results['all_sections']=all_results
 # Desktop/mobile original versus converted homepage, local DOM-only.
 # No external navigation; all media are bundled preview images.
 measurements=[]
 for width in [1920,1440,1280,1024,768,430,390,360]:
  page.set_viewport_size({'width':width,'height':900});page.evaluate('''keys=>{document.body.replaceChildren();for(const key of keys){let el=document.createElement('cf-section');el.setAttribute('section-key',key);document.body.append(el);}}''',['shared-header',*[x['key'] for x in pages['home']['sections']],'shared-footer'])
  page.wait_for_timeout(80)
  dims=page.evaluate('''()=>{let all=[...document.querySelectorAll('cf-section')],hero=all[1].shadowRoot.querySelector('.hero');let box=hero.getBoundingClientRect();return {width:innerWidth,scrollWidth:document.documentElement.scrollWidth,heroWidth:box.width,heroHeight:box.height,sectionHeights:all.map(e=>Math.round(e.getBoundingClientRect().height)),overflow:all.filter(e=>{let b=e.shadowRoot.querySelector('.cf-body');return b.scrollWidth>b.clientWidth+2}).map(e=>e.getAttribute('section-key'))};}''');measurements.append(dims)
  if width in [1440,390]:page.screenshot(path=str(root/f'migration/tests/home-{width}.png'),full_page=True,animations='disabled')
 results['responsive']=measurements
 # Interactions, local runtime. Route URL captured without actual navigation.
 page.set_viewport_size({'width':1440,'height':900})
 results['interactions']=page.evaluate('''async()=>{let keys=['home-06','home-10','stay-03','shared-header'];document.body.replaceChildren();let m={};for(let k of keys){let e=document.createElement('cf-section');e.setAttribute('section-key',k);e.setAttribute('content',JSON.stringify({routes:{'stay/junior-suite-del-priore':'/test-priore'},values:{},assets:{}}));document.body.append(e);m[k]=e;}await Promise.resolve();let a=m['home-06'],r=a.shadowRoot;a.addEventListener('cf-navigate',e=>window.__cfNav=e.detail.url);r.querySelector('#room-next').click();let carousel=r.querySelector('#room-title').textContent.includes('Junior Suite');r.querySelector('#room-title').click();let route=window.__cfNav==='/test-priore';let g=m['home-10'].shadowRoot;g.querySelector('[data-gallery="1"]').click();let gallery=g.querySelector('dialog').open&&g.querySelector('.cf-counter').textContent==='2 / 5';g.querySelector('[data-cf-close]').click();let s=m['stay-03'].shadowRoot;let btn=s.querySelector('[data-room-filter="suite"]');let filter=null;if(btn){btn.click();filter=[...s.querySelectorAll('[data-room-type="room"]')].every(x=>x.hidden);}let h=m['shared-header'].shadowRoot;h.querySelector('.nav-toggle').click();let menu=!h.querySelector('.dropdown').hidden;return {carousel,route,gallery,filter,menu};}''')
 # CMS override for hero photo validated but do not call the external URL.
 results['cms']=page.evaluate('''async()=>{document.body.replaceChildren();const e=document.createElement('cf-section');e.setAttribute('section-key','home-01');document.body.append(e);await Promise.resolve();let r=e.shadowRoot;const n=r.querySelector('h1'),id=n.dataset.cfNode;const img=r.querySelector('img'),slot=img.dataset.cfImage;e.setAttribute('content',JSON.stringify({values:{[id+'t0']:{text:'New heading'},[slot]:{image:'https://static.wixstatic.com/media/test.webp'}},assets:{},routes:{}}));await Promise.resolve();return {title:r.querySelector('h1').textContent.includes('New heading'),image:r.querySelector('img').getAttribute('src')==='https://static.wixstatic.com/media/test.webp'};}''')
 b.close()
results['pageErrors']=errors
(root/'migration/tests/results.json').write_text(json.dumps(results,indent=2,ensure_ascii=False))
print(json.dumps(results,indent=2,ensure_ascii=False)[:14000]);
