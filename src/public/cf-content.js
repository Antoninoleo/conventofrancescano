/* Velo page adapter. Only reads public content; never writes CMS data. */
import wixData from 'wix-data';
import wixLocation from 'wix-location-frontend';
import wixWindow from 'wix-window-frontend';
import { PAGE_SECTIONS, SEO_OUTLINE } from 'public/cf-registry.js';

const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
function safeLink(value){if(typeof value!=='string')return '';const s=value.trim();return (/^\/(?![\/\\])[^\s\\]*$/.test(s)||/^https:\/\/[^\s]+$/i.test(s)||/^mailto:[^\s]+$/i.test(s)||/^tel:\+?[\d ()-]+$/i.test(s))?s:'';}
// Wix Media public URI, not a temporary signed download URL. For SVGs that do not
// resolve this way, use the HTTPS URL copied from Media Manager in httpsUrl.
export function mediaUrl(value){
  if(typeof value==='object'&&value)value=value.src||value.url||'';
  if(typeof value!=='string')return '';
  const match=value.match(/^wix:image:\/\/v1\/([A-Za-z0-9_.~%-]+)\//);
  if(match)return 'https://static.wixstatic.com/media/'+match[1];
  if(/^https:\/\/static\.wixstatic\.com\/[^\s]+$/i.test(value))return value;
  return '';
}
async function read(query,label){try{let result=await query.limit(1000).find();const items=[...result.items];while(result.hasNext()){result=await result.next();items.push(...result.items);}return items;}catch(e){console.warn('[CF] '+label+' unavailable; using preview defaults.',e);return [];}}
const escapeHtml=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function seo(key,values,assets,routes){
  return (SEO_OUTLINE[key]||[]).map(block=>{
    if(block.tag==='img'){const v=values[block.slot]||{};const src=mediaUrl(v.image)||assets[v.asset||block.asset];return src?`<img src="${escapeHtml(src)}" alt="${escapeHtml(values[block.slot+'alt']?.text??block.alt)}">`:'';}
    const text=block.parts.map(p=>p.slot&&typeof values[p.slot]?.text==='string'?values[p.slot].text:p.text).join(' ');
    if(block.tag==='a'){const url=safeLink(values[block.link]?.text)||routes[block.route];return url?`<a href="${escapeHtml(url)}">${escapeHtml(text)}</a>`:'';}
    return `<${block.tag}>${escapeHtml(text)}</${block.tag}>`;
  }).join('');
}
// IDs in this registry must be inserted in the Wix editor; missing elements are
// deliberately ignored to keep existing pages untouched until you opt in.
export async function wirePage($w,pageKey,{header=false,footer=false}={}){
  const rows=[...(PAGE_SECTIONS[pageKey]||[])];
  if(header)rows.unshift({id:'cfHeader',key:'shared-header'});
  if(footer)rows.push({id:'cfFooter',key:'shared-footer'});
  const mounted=[];
  for(const row of rows){try{const element=$w('#'+row.id);if(!element||typeof element.setAttribute!=='function'||typeof element.on!=='function')continue;element.setAttribute('section-key',row.key);mounted.push({...row,element});}catch(e){/* expected until editor element is installed */}}
  if(!mounted.length)return;
  const keys=mounted.map(x=>x.key);
  const [content,media,routing]=await Promise.all([
    read(wixData.query('CFContent').hasSome('sectionKey',keys),'CFContent'),
    read(wixData.query('CFMedia'),'CFMedia'),
    read(wixData.query('CFRoutes'),'CFRoutes')
  ]);
  const assets=Object.create(null),routes=Object.create(null),bySection=Object.create(null);
  for(const row of media){const url=mediaUrl(row.imageValue)||mediaUrl(row.httpsUrl);if(row.assetKey&&url)assets[row.assetKey]=url;}
  for(const row of routing){const url=safeLink(row.url);if(row.routeKey&&url)routes[row.routeKey]=url;}
  for(const row of content){if(typeof row.slotKey!=='string'||typeof row.sectionKey!=='string'||!row.slotKey.startsWith(row.sectionKey+':'))continue;const id=row.slotKey.slice(row.sectionKey.length+1);if(!/^[a-z0-9]+$/i.test(id))continue;const group=bySection[row.sectionKey]||(bySection[row.sectionKey]=Object.create(null));const value={};if(typeof row.textValue==='string')value.text=row.textValue;const image=mediaUrl(row.imageValue);if(image)value.image=image;if(typeof row.assetKey==='string'&&row.assetKey)value.asset=row.assetKey;group[id]=value;}
  for(const {element,key} of mounted){
    const values=bySection[key]||{};
    try{
      element.on('cf-navigate',event=>{const url=safeLink(event.detail?.url);if(url)wixLocation.to(url);});
      element.on('cf-top',()=>wixWindow.scrollTo(0,0));
      element.setAttribute('content',JSON.stringify({values,assets,routes}));
      // Text/image/link outline for SEO. Does not expose unapproved private media.
      element.seoMarkup=seo(key,values,assets,routes);
    }catch(error){console.warn('[CF] Could not configure '+key,error);}
  }
}
