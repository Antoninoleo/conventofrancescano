/* Source for generated Velo custom element. No runtime requests to GitHub. */
(() => {
  'use strict';
  const TEMPLATES = __CF_TEMPLATES__;
  const CSS = __CF_CSS__;
  const FALLBACK = __CF_FALLBACK__;
  const ROOM_NAMES = ['Suite dell’Abate','Junior Suite del Priore','Signature Affresco Room','Deluxe Rooms','Deluxe Campanaro'];
  const ROOM_ASSETS = ['room-abate.webp','room-priore.webp','room-affresco.webp','room-deluxe.webp','room-campanaro.webp'];
  const ROOM_KEYS = ['suite-dell-abate','junior-suite-del-priore','signature-affresco-room','deluxe-rooms','deluxe-campanaro'];
  const ARCHIVE = ['cloister','fresco','coast','stay','bath','sub-olive','dining','regola','heritage','journal-cilento','abate-detail','wellbeing','sub-cooking','sub-heritage-exterior','abate-main'].map(x=>x+'.webp');
  const ARCHIVE_TITLES = ['The Cloister','Fragments of history','Between mountains and sea','Spaces of silence','A moment of stillness','The olive grove','From the land','An evening at the Convent','Stone and light','Cilento','Quiet details','By the water','Hands and traditions','The Convent','A place to stay'];
  const EXP_DETAIL = ['A hands-on experience exploring fresh pasta and local cooking traditions. Dates and availability will be confirmed by the team.','Explore local olive oil traditions with a curated visit. Seasonal options and availability will be confirmed.','Explore the coastline around Scario, the Masseta coast or Palinuro. Itineraries depend on availability and sea conditions.','Discover the paths and villages of Cilento. Specific routes and arrangements are to be confirmed.','Enjoy the slower rhythm of the Convent, its outdoor spaces and moments of relaxation. Treatments and sessions are subject to availability.','Discover a curated selection of wines in the intimate setting of the Convent. Selections and availability will be confirmed.'];
  const OPEN = {heritage:'heritage/history',rooms:'stay',curated:'experiences/curated',cilento:'experiences/discover-cilento',wellbeing:'experiences/wellbeing',family:'heritage/story',architecture:'heritage/architecture',regola:'dining/regola',garden:'dining/orto',lunch:'dining/orto',aperitivo:'dining/orto','gallery-page':'gallery',press:'press',contact:'contact',weddings:'weddings',journal:'journal','article-heritage':'journal/heritage','article-people':'journal/people','article-destination':'journal/destination',slh:'press',tl:'press',privacy:'privacy',cookies:'cookies',language:'language'};
  const own=(o,k)=>Object.prototype.hasOwnProperty.call(o||{},k);
  const mod=(a,n)=>((a%n)+n)%n;
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function safeLink(s) { if(typeof s!=='string') return ''; s=s.trim(); if(/^\/(?![\/\\])[^\s\\]*$/.test(s)||/^https:\/\/[^\s]+$/i.test(s)||/^mailto:[^\s]+$/i.test(s)||/^tel:\+?[\d ()-]+$/i.test(s))return s;return ''; }
  function safeImage(s) { if(typeof s!=='string')return ''; try{const u=new URL(s);return u.protocol==='https:'&&u.hostname==='static.wixstatic.com'?u.href:'';}catch{return '';} }
  function cssFont(){ if(document.querySelector('link[data-cf-fonts]'))return; const l=document.createElement('link'); l.rel='stylesheet'; l.href='https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Manrope:wght@400;500;600;700&display=swap'; l.setAttribute('data-cf-fonts',''); document.head.append(l); }
  class CFSection extends HTMLElement {
    static get observedAttributes(){return ['section-key','content'];}
    constructor(){super();this.attachShadow({mode:'open'});this.room=0;this.archive=0;this.galleryOffset=3;this.model={};this.queued=false;this.bound=e=>this.handle(e);this.boundKey=e=>this.handleKey(e);this.boundSubmit=e=>{e.preventDefault();this.notice('Contact form not connected','Use the native Wix Forms integration before publishing. No message was sent.');};}
    connectedCallback(){cssFont();this.shadowRoot.addEventListener('click',this.bound);this.shadowRoot.addEventListener('keydown',this.boundKey);this.shadowRoot.addEventListener('submit',this.boundSubmit);this.schedule();}
    disconnectedCallback(){this.shadowRoot.removeEventListener('click',this.bound);this.shadowRoot.removeEventListener('keydown',this.boundKey);this.shadowRoot.removeEventListener('submit',this.boundSubmit);this.dialog?.close();}
    attributeChangedCallback(){this.schedule();}
    schedule(){if(!this.isConnected||this.queued)return;this.queued=true;queueMicrotask(()=>{this.queued=false;if(this.isConnected)this.render();});}
    q(s){return this.shadowRoot.querySelector(s)} qa(s){return [...this.shadowRoot.querySelectorAll(s)]}
    media(asset){return safeImage(this.model.assets?.[asset])||FALLBACK[asset]||'';}
    value(slot){return this.model.values?.[slot];}
    dynamicText(slot, fallback){const v=this.value(slot);return typeof v?.text==='string'?v.text:fallback;}
    dynamicImage(slot, asset){const v=this.value(slot);return safeImage(v?.image)||this.media(v?.asset||asset);}
    route(key){return safeLink(this.model.routes?.[key]);}
    go(url){url=safeLink(url);if(!url){this.notice('Link not configured','Configure the destination in the Wix CMS (CFRoutes or CFContent).');return;} this.dispatchEvent(new CustomEvent('cf-navigate',{detail:{url},bubbles:true,composed:true}));}
    getTemplate(){return TEMPLATES[this.getAttribute('section-key')];}
    render(){
      try{this.model=JSON.parse(this.getAttribute('content')||'{}')||{};}catch{this.model={};}
      const tpl=this.getTemplate(); const root=this.shadowRoot;
      if(!tpl){root.innerHTML='<style>:host{display:block;font:14px Arial}</style><p>Convento Francescano — set section-key / connect Velo.</p>';return;}
      const id=tpl.scope==='home'?'main':tpl.scope==='sub'?'subpage':'cf-shared';
      root.innerHTML='<style>'+CSS+'</style><div class="cf-body"><div id="'+id+'">'+tpl.html+'</div><dialog class="cf-dialog" aria-label="Preview"><div class="cf-dialog-inner"><button type="button" class="cf-close" data-cf-close aria-label="Close">×</button><h2 class="cf-dialog-title"></h2><p class="cf-dialog-text"></p><img class="cf-dialog-img" alt="" hidden><div class="cf-dialog-controls" hidden><button type="button" data-cf-move="-1" aria-label="Previous">←</button><span class="cf-counter"></span><button type="button" data-cf-move="1" aria-label="Next">→</button></div><div class="cf-dialog-list"></div></div></dialog></div>';
      this.dialog=this.q('.cf-dialog'); this.room=0;this.archive=0;this.galleryOffset=3;
      for(const slot of tpl.slots){const v=this.value(slot.id);
        if(slot.kind==='text' && typeof v?.text==='string'){
          const el=this.q('[data-cf-node="'+slot.node+'"]'); const n=el&&[...el.childNodes].filter(x=>x.nodeType===3)[slot.index]; if(n)n.nodeValue=v.text;
        }else if(slot.kind==='image'){
          const el=this.q('[data-cf-image="'+slot.id+'"]'); const url=safeImage(v?.image)||this.media(v?.asset||slot.asset);if(el&&url)el.setAttribute(slot.attr,url);
        }else if(slot.kind==='alt'&&typeof v?.text==='string'){
          this.q('[data-cf-image="'+slot.node+'"]')?.setAttribute('alt',v.text);
        }else if(slot.kind==='family'){
          const url=safeImage(v?.image)||this.media(v?.asset);const el=this.q('[data-cf-family="'+slot.id+'"]');if(el&&url){const img=document.createElement('img');img.src=url;img.alt='Convento Francescano family';el.replaceChildren(img);el.classList.remove('family-placeholder');el.removeAttribute('role');el.removeAttribute('aria-label');}
        }
      }
      for(const a of this.qa('a[href]')){const old=a.getAttribute('href');const route=old.startsWith('#/')?(old.slice(2)||'home'):null; const override=safeLink(this.value(a.dataset.cfLink)?.text); if(route||override){a.dataset.cfOriginalRoute=route||''; const target=override||this.route(route);a.setAttribute('href',target||'#');if(!target)a.setAttribute('aria-disabled','true');}}
      if(this.getAttribute('section-key')==='home-06'&&(this.value('room0title')||this.value('room0image'))){this.selectRoom(0);}
      this.q('#mobile-nav')?.setAttribute('hidden','');this.q('.m-menu')?.setAttribute('aria-expanded','false');
      // Stop an unconfigured HTML form from submitting to the current page.
      this.qa('form').forEach(f=>f.removeAttribute('action'));
      // Public URL is set only by CMS. All interactions remain scoped to this element.
    }
    notice(title,text){this.openPhotos([],0,title,text);}
    openPhotos(list,index=0,title='Gallery',text=''){this.photos=list;this.photoIndex=list.length?mod(index,list.length):0;this.q('.cf-dialog-title').textContent=title;this.q('.cf-dialog-text').textContent=text;this.q('.cf-dialog-list').replaceChildren();this.q('.cf-dialog-controls').hidden=list.length<2;this.showPhoto();if(!this.dialog.open){try{this.dialog.showModal()}catch{this.dialog.setAttribute('open','');}}}
    showPhoto(){const im=this.q('.cf-dialog-img');const photo=this.photos?.[this.photoIndex];im.hidden=!photo;if(photo){im.src=photo.src;im.alt=photo.alt||'';}else im.removeAttribute('src');this.q('.cf-counter').textContent=photo?`${this.photoIndex+1} / ${this.photos.length}`:'';}
    photoItems(selector){return this.qa(selector).map(x=>x.matches('img')?x:x.querySelector('img')).filter(x=>x?.getAttribute('src')).map(x=>({src:x.getAttribute('src'),alt:x.alt}));}
    archiveList(){return ARCHIVE.map((asset,i)=>({src:this.dynamicImage('archive'+i+'image',asset),alt:this.dynamicText('archive'+i+'title',ARCHIVE_TITLES[i])}));}
    roomGallery(){const key=this.getAttribute('section-key')||'';const ix=ROOM_KEYS.findIndex(r=>key.startsWith('stay-'+r+'-'));const assets=ix===0?['abate-main','abate-bath','abate-view','abate-detail','abate-window','abate-lounge']: [ROOM_ASSETS[Math.max(0,ix)].replace('.webp',''),'bath','coast',ROOM_ASSETS[Math.max(0,ix)].replace('.webp',''),'cloister','fresco'];return assets.map((a,i)=>({src:this.dynamicImage('gallery'+i+'image',a+'.webp'),alt:'Illustrative room photograph'}));}
    selectRoom(delta){this.room=mod(this.room+delta,ROOM_NAMES.length);const img=this.q('#room-image'),title=this.q('#room-title'),index=this.q('#room-index');if(img)img.src=this.dynamicImage('room'+this.room+'image',ROOM_ASSETS[this.room]);if(title){const n=[...title.childNodes].find(x=>x.nodeType===3);if(n)n.nodeValue=this.dynamicText('room'+this.room+'title',ROOM_NAMES[this.room])+' ';}if(index)index.textContent=String(this.room+1).padStart(2,'0')+' / 05';}
    selectArchive(delta,absolute=false){this.archive=mod(absolute?delta:this.archive+delta,ARCHIVE.length);const img=this.q('#f-main-img'),caption=this.q('#f-caption'),index=this.q('#f-index');if(img)img.src=this.dynamicImage('archive'+this.archive+'image',ARCHIVE[this.archive]);if(caption)caption.textContent=this.dynamicText('archive'+this.archive+'title',ARCHIVE_TITLES[this.archive]);if(index)index.textContent=String(this.archive+1).padStart(2,'0')+' / '+ARCHIVE.length;this.qa('[data-f-select]').forEach(x=>x.setAttribute('aria-pressed',String(Number(x.dataset.fSelect)===this.archive)));}
    moveGallery(index){this.galleryOffset=mod(index,6);const list=this.roomGallery();this.qa('.room-gallery-grid [data-sub-gallery]').forEach((b,i)=>{const ix=mod(this.galleryOffset+i,list.length);b.dataset.subGallery=String(ix);const im=b.querySelector('img');if(im){im.src=list[ix].src;im.alt=list[ix].alt;}});this.qa('[data-gallery-dot]').forEach(x=>x.setAttribute('aria-pressed',String(Number(x.dataset.galleryDot)===Math.floor(this.galleryOffset/2)*2)));}
    handleKey(e){if(this.dialog?.open && ['ArrowLeft','ArrowRight'].includes(e.key)&&this.photos?.length){e.preventDefault();this.photoIndex=mod(this.photoIndex+(e.key==='ArrowRight'?1:-1),this.photos.length);this.showPhoto();}if(e.key==='Escape'){this.q('#mobile-nav')?.setAttribute('hidden','');this.q('.m-menu')?.setAttribute('aria-expanded','false');}}
    handle(e){const b=e.target.closest?.('button,a');if(!b){if(e.target===this.dialog)this.dialog.close();return;}const d=b.dataset;
      const override=safeLink(this.value(d.cfLink)?.text);if(override){e.preventDefault();this.go(override);return;}
      if(d.cfClose!==undefined){this.dialog.close();return;}if(d.cfMove!==undefined&&this.photos?.length){this.photoIndex=mod(this.photoIndex+Number(d.cfMove),this.photos.length);this.showPhoto();return;}
      if(b.classList.contains('m-menu')){const nav=this.q('#mobile-nav'),open=nav.hidden;nav.hidden=!open;b.setAttribute('aria-expanded',String(open));return;}if(b.classList.contains('m-expand')){const nav=b.parentElement.querySelector('.m-subnav'),open=nav.hidden;nav.hidden=!open;b.setAttribute('aria-expanded',String(open));return;}if(b.classList.contains('nav-toggle')){const nav=b.parentElement.querySelector('.dropdown'),open=nav.hidden;this.qa('.dropdown').forEach(x=>x.hidden=true);this.qa('.nav-toggle').forEach(x=>x.setAttribute('aria-expanded','false'));nav.hidden=!open;b.setAttribute('aria-expanded',String(open));return;}
      if(b.id==='room-prev'||b.id==='room-next'){this.selectRoom(b.id==='room-prev'?-1:1);return;}
      if(d.cfOriginalRoute!==undefined){e.preventDefault();const url=this.route(d.cfOriginalRoute);this.go(url);return;}
      if(d.book!==undefined||d.masterReserve!==undefined){e.preventDefault();this.go(this.route(d.book!==undefined?'booking':'restaurant-booking'));return;}
      if(d.room!==undefined||d.open==='room-current'){e.preventDefault();this.go(this.route('stay/'+ROOM_KEYS[d.room!==undefined?Number(d.room):this.room]));return;}
      if(d.open){e.preventDefault();const key=OPEN[d.open]||(d.open.startsWith('press-')?'press':'');this.go(this.route(key));return;}
      for(const kind of ['room','exp']){if(d[kind+'Filter']!==undefined){const val=d[kind+'Filter'];this.qa('[data-'+kind+'-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset[kind+'Filter']===val)));this.qa('[data-'+kind+'-type]').forEach(x=>x.hidden=val!=='all'&&x.dataset[kind+'Type']!==val);return;}}
      if(d.gallery!==undefined){const items=this.photoItems('[data-gallery]');this.openPhotos(items,Number(d.gallery));return;}
      if(d.ePhoto!==undefined){this.openPhotos(this.photoItems('[data-e-photo]'),Number(d.ePhoto));return;}
      if(d.eChapter!==undefined){this.q('#e-'+d.eChapter)?.scrollIntoView({block:'start'});return;}
      if(d.fPhoto!==undefined||d.fCurrent!==undefined){this.openPhotos(this.archiveList(),d.fPhoto!==undefined?Number(d.fPhoto):this.archive);return;}
      if(d.fStep!==undefined||d.fSelect!==undefined){this.selectArchive(Number(d.fStep??d.fSelect),d.fSelect!==undefined);return;}
      if(d.fAll!==undefined){this.openPhotos(this.archiveList(),this.archive);return;}
      if(d.subGallery!==undefined){this.openPhotos(this.roomGallery(),Number(d.subGallery));return;}
      if(d.galleryMove!==undefined||d.galleryDot!==undefined){this.moveGallery(d.galleryDot!==undefined?Number(d.galleryDot):this.galleryOffset+Number(d.galleryMove));return;}
      if(d.expDetail!==undefined){const im=b.querySelector('img');this.openPhotos(im?[{src:im.src,alt:im.alt}]:[],0,b.querySelector('h2,h3')?.textContent||'Experience',EXP_DETAIL[Number(d.expDetail)]||'Details to be confirmed.');return;}
      if(d.menu!==undefined||d.pressArticle!==undefined){this.notice('Destination not configured','Enter the verified destination in CFContent.');return;}
      if(b.tagName==='A'){const href=b.getAttribute('href')||'';if(href==='#top'){e.preventDefault();this.dispatchEvent(new CustomEvent('cf-top',{bubbles:true,composed:true}));return;}if(href.startsWith('#')){e.preventDefault();if(/^#[A-Za-z][\w-]*$/.test(href))this.q(href)?.scrollIntoView();return;}const url=safeLink(href);if(url){e.preventDefault();this.go(url);}}
    }
  }
  if(!customElements.get('cf-section'))customElements.define('cf-section',CFSection);
})();
