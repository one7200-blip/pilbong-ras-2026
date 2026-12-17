'use strict';
const artsPhotos=[
 ['학교에서 배운 악기로 함께하는 무대','2학년 학생들의 강당 오카리나 합주'],
 ['같은 선율로 마음을 맞춰요','강당에서 함께 오카리나를 연주하는 2학년 학생들'],
 ['나의 연주를 친구들에게 들려줘요','교실 발표회에서 건반악기를 연주하는 학생'],
 ['차곡차곡 익힌 연주를 펼쳐요','문화예술발표회에서 건반악기를 연주하는 학생'],
 ['기타 소리와 노래가 어우러져요','기타 연주와 함께 공연하는 학생들'],
 ['훌라후프로 보여 주는 우리들의 솜씨','교실에서 훌라후프를 돌리는 학생들'],
 ['힘찬 동작으로 표현하는 자신감','교실 발표회에서 태권도 동작을 선보이는 학생들'],
 ['친구와 호흡을 맞추는 리코더 연주','교실에서 리코더를 함께 연주하는 학생들'],
 ['우리 장단으로 함께하는 장구 연주','교실에서 장구를 함께 연주하는 학생들']
];
function renderArtsFestival(){
 practiceScreen.hidden=false;
 practiceScreen.innerHTML=`<header class="direction-header"><a href="#practice/whole-person">전인화 활동으로</a><span>02 · 필봉에서 펼치는 실천</span></header><main class="direction-main mp-main arts-main"><nav class="direction-tabs" aria-label="실천 경로"><a href="#practice">실천 한눈에 보기</a><a href="#practice/whole-person">전인화</a><a href="#practice/whole-person/arts-festival" aria-current="page">문화예술발표회</a></nav><div class="direction-title"><p>필봉 RAS 페스타 · 교육활동 발표회</p><h1 tabindex="-1">다채롭게 빛나는<br><em>우리들의 무대</em></h1><p class="mp-subtitle">배운 것을 표현하고, 서로의 꿈과 끼를 나누어요.</p></div><div class="mp-facts"><div><span>운영 기간</span><b>2026. 11. 2.~11. 20.</b></div><div><span>참여 대상</span><b>1~6학년 전교생</b></div><div><span>발표 공간</span><b>강당 · 학급 교실</b></div></div>${tigerGuide('학교에서 배운 <strong>1인 1악기를 연주</strong>하고, 자신이 준비한 공연을 친구들에게 선보여요.<br>우리의 배움이 음악과 몸짓으로 펼쳐지는 문화예술발표회입니다.')}<section class="mp-section"><p class="mp-eyebrow">배움이 무대가 되는 시간</p><h2>내가 선택하고, 함께 준비해요</h2><p class="mp-intro">교과 활동과 창의적 체험활동, 방과후 교육활동에서 익힌 배움을 표현하는 자리예요. 학생마다 자신의 흥미와 소질에 맞는 발표를 선택해 참여하도록 계획했어요.</p><div class="arts-pillars"><article><h3>학교에서 배운 1인 1악기</h3><p>학교에서 익힌 악기 연주를 발표해요. 오카리나·리코더·장구의 소리가 모여 친구와 함께하는 무대를 만들어요.</p></article><article><h3>저마다 다른 꿈과 끼</h3><p>건반과 기타 연주, 노래, 훌라후프, 태권도까지. 자신이 준비한 것을 다양한 방법으로 표현해요.</p></article><article><h3>서로의 무대를 응원해요</h3><p>발표하는 친구에게 귀를 기울이고 박수와 격려를 보내요. 함께 준비하고 감상하며 배움의 즐거움을 나누어요.</p></article></div></section><section class="mp-section"><p class="mp-eyebrow">이렇게 운영해요</p><h2>선택에서 발표, 소감 나누기까지</h2><ol class="arts-steps"><li><strong>발표 선택하기</strong><p>잘하는 것, 배우고 있는 것 중 표현하고 싶은 활동을 골라요.</p></li><li><strong>함께 준비하기</strong><p>공연 내용과 준비물을 정하고 친구들과 연습해요.</p></li><li><strong>무대에서 나누기</strong><p>학년과 학급의 공간에서 연주와 공연을 선보여요.</p></li><li><strong>서로 격려하기</strong><p>친구의 발표를 감상하고 소감을 나누어요.</p></li></ol></section><section class="mp-section"><p class="mp-eyebrow">사진으로 만나는 문화예술발표회</p><h2>강당에서도, 우리 교실에서도</h2><p class="mp-intro">좌우 버튼으로 사진을 넘겨 보세요. 사진을 누르면 크게 볼 수 있어요.</p><div class="mp-album concert-gallery arts-album"><div class="side-photo-stage"><button type="button" class="side-photo-arrow" data-arts-prev aria-label="이전 발표회 사진">‹</button><button class="mp-photo" type="button" data-arts-photo aria-label="발표회 사진 크게 보기"><img src="./assets-arts-festival-1.webp" alt="${artsPhotos[0][1]}" loading="lazy" draggable="false"><span>사진 크게 보기</span></button><button type="button" class="side-photo-arrow" data-arts-next aria-label="다음 발표회 사진">›</button></div><div class="mp-controls"><p class="mp-caption">${artsPhotos[0][0]}</p><span class="mp-count" aria-live="polite">1 / ${artsPhotos.length}</span></div></div></section><div class="mp-ending">학교에서 익힌 배움이 무대 위로,<br><strong>우리 모두의 꿈과 끼가 빛나는 시간.</strong></div><a class="direction-next" href="#practice/whole-person">전인화 활동으로 돌아가기</a><footer class="page-home-footer"><a class="page-home-link" href="#stories">홈으로 돌아가기</a></footer></main><dialog class="photo-dialog mp-dialog" aria-label="문화예술발표회 사진 크게 보기"><button type="button" data-arts-close>닫기</button><img alt=""><p></p></dialog>`;
 const dialog=practiceScreen.querySelector('dialog');
 const album=practiceScreen.querySelector('.arts-album'),photo=album.querySelector('[data-arts-photo]');
 let index=0,gesture=null,suppressClick=false;
 const update=next=>{index=(next+artsPhotos.length)%artsPhotos.length;photo.querySelector('img').src=`./assets-arts-festival-${index+1}.webp`;photo.querySelector('img').alt=artsPhotos[index][1];album.querySelector('.mp-caption').textContent=artsPhotos[index][0];album.querySelector('.mp-count').textContent=`${index+1} / ${artsPhotos.length}`;syncThumbs(index);};
 const syncThumbs=bindAlbumThumbnails(album,artsPhotos.map((p,i)=>[`./assets-arts-festival-${i+1}.webp`,p[0]]),i=>update(i),0);
 album.querySelector('[data-arts-prev]').addEventListener('click',()=>update(index-1));
 album.querySelector('[data-arts-next]').addEventListener('click',()=>update(index+1));
 photo.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();update(index+(e.key==='ArrowRight'?1:-1));}});
 photo.addEventListener('pointerdown',e=>{if(!e.isPrimary||e.button!==0)return;suppressClick=false;gesture={id:e.pointerId,x:e.clientX,y:e.clientY};photo.setPointerCapture(e.pointerId);});
 photo.addEventListener('pointerup',e=>{if(!gesture||gesture.id!==e.pointerId)return;const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y;gesture=null;if(Math.abs(dx)>=45&&Math.abs(dx)>Math.abs(dy)*1.5){suppressClick=true;update(index+(dx<0?1:-1));}});
 ['pointercancel','lostpointercapture'].forEach(name=>photo.addEventListener(name,()=>gesture=null));
 photo.addEventListener('dragstart',e=>e.preventDefault());
 photo.addEventListener('click',e=>{if(suppressClick&&e.detail!==0){suppressClick=false;return;}dialog.querySelector('img').src=`./assets-arts-festival-${index+1}.webp`;dialog.querySelector('img').alt=artsPhotos[index][1];dialog.querySelector('p').textContent=artsPhotos[index][0];dialog.showModal();});
 practiceScreen.querySelector('[data-arts-close]').addEventListener('click',()=>dialog.close());
 window.scrollTo(0,0);practiceScreen.querySelector('h1').focus({preventScroll:true});document.title='문화예술발표회 · 필봉초 RAS';
}
