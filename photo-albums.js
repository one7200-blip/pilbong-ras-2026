'use strict';
function bindAlbumThumbnails(album, photos, select, initial=0){
 const strip=document.createElement('div');strip.className='mp-thumbs';
 strip.setAttribute('aria-label','사진 미리보기');
 const buttons=photos.map(([src,caption],i)=>{
  const button=document.createElement('button');button.type='button';
  button.setAttribute('aria-label',`${i+1}. ${caption}`);
  const img=document.createElement('img');img.src=src;img.alt='';img.loading='lazy';img.draggable=false;
  button.append(img);button.addEventListener('click',()=>select(i));strip.append(button);return button;
 });
 album.append(strip);
 const photo=album.querySelector('.mp-photo');
 let hint=photo.querySelector('span');if(!hint){hint=document.createElement('span');photo.append(hint);}
 hint.textContent='눌러서 크게 보기 ↗';
 const sync=index=>buttons.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));
 sync(initial);return sync;
}
