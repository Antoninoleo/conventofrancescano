# Additional CMS fields for content introduced by carousel/lightbox interactions.
from pathlib import Path
import json,csv
root=Path(__file__).resolve().parents[2];tp=root/'migration/tools/templates.json';cp=root/'migration/cms/CFContent.csv';templates=json.loads(tp.read_text());rows=list(csv.DictReader(cp.open(encoding='utf-8-sig')));fields=list(rows[0]);
if 'imageValue' not in fields:fields.append('imageValue')
seen={r['slotKey'] for r in rows}
def add(key,slot,kind,label,text='',asset=''):
 full=key+':'+slot
 if full in seen:return
 seen.add(full);rows.append(dict(slotKey=full,sectionKey=key,kind=kind,label=label,textValue=text,assetKey=asset,imageValue=''))
rooms=['Suite dell’Abate','Junior Suite del Priore','Signature Affresco Room','Deluxe Rooms','Deluxe Campanaro'];ra=['room-abate','room-priore','room-affresco','room-deluxe','room-campanaro'];arc=['cloister','fresco','coast','stay','bath','sub-olive','dining','regola','heritage','journal-cilento','abate-detail','wellbeing','sub-cooking','sub-heritage-exterior','abate-main'];titles=['The Cloister','Fragments of history','Between mountains and sea','Spaces of silence','A moment of stillness','The olive grove','From the land','An evening at the Convent','Stone and light','Cilento','Quiet details','By the water','Hands and traditions','The Convent','A place to stay'];rk=['suite-dell-abate','junior-suite-del-priore','signature-affresco-room','deluxe-rooms','deluxe-campanaro']
for i,(name,asset) in enumerate(zip(rooms,ra)):
 add('home-06',f'room{i}title','dynamicText',f'Room carousel {i+1}: title',name);add('home-06',f'room{i}image','dynamicImage',f'Room carousel {i+1}: photo',asset=asset+'.webp')
for key,t in templates.items():
 if key.startswith('gallery-') and ('data-f-photo' in t['html'] or 'data-f-current' in t['html']):
  for i,(name,asset) in enumerate(zip(titles,arc)):
   add(key,f'archive{i}title','dynamicText',f'Gallery archive {i+1}: title',name);add(key,f'archive{i}image','dynamicImage',f'Gallery archive {i+1}: photo',asset=asset+'.webp')
 if 'data-sub-gallery' in t['html']:
  ix=next((i for i,r in enumerate(rk) if key.startswith('stay-'+r+'-')),0)
  aa=['abate-main','abate-bath','abate-view','abate-detail','abate-window','abate-lounge'] if ix==0 else [ra[ix],'bath','coast',ra[ix],'cloister','fresco']
  for i,a in enumerate(aa):add(key,f'gallery{i}image','dynamicImage',f'Room gallery {i+1}: photo',asset=a+'.webp')
with cp.open('w',encoding='utf-8-sig',newline='') as f:w=csv.DictWriter(f,fieldnames=fields);w.writeheader();w.writerows(rows)
print('CMS rows',len(rows))
