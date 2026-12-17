 'use strict';
const concertScenes=[
 ['20261110_121052','악기의 소리를 알아봐요','현악기 소개 화면과 함께 악기 설명을 듣는 학생들','바이올린·비올라·첼로 등 현악기의 모습을 살펴보고, 무대 위 악기들의 소리에 귀를 기울입니다.'],
 ['20261110_115958','눈앞에서 만나는 클래식','라데츠키 행진곡 화면을 배경으로 연주하는 공연팀과 관람하는 학생들','「라데츠키 행진곡」이 소개된 무대. 현악기와 건반, 드럼이 어우러지는 연주를 가까이에서 만납니다.'],
 ['20261110_124612','친숙한 노래로 더 가까이','문어의 꿈 가사 화면 앞에서 학생들과 소통하는 진행자와 공연팀','「문어의 꿈」 가사가 펼쳐진 화면과 학생들 곁으로 다가온 진행자. 익숙한 노래가 무대와 객석을 이어 줍니다.']
];
function renderConcert(){
 practiceScreen.hidden=false;
 practiceScreen.innerHTML=`<header class="direction-header"><a href="#practice/whole-person">← 전인화 활동</a><span>02 · 필봉에서 펼치는 실천</span></header><main class="direction-main mp-main concert-main"><nav class="direction-tabs" aria-label="실천 경로"><a href="#practice">실천 한눈에 보기</a><a href="#practice/whole-person">전인화</a><a href="#practice/whole-person/concert" aria-current="page">찾아가는 음악회</a></nav><div class="direction-title"><p>문화예술의 달 · 학교에서 만나는 공연</p><h1 tabindex="-1">우리 학교에 찾아온<br><em>살아 있는 음악</em></h1><p class="mp-subtitle">필봉 RAS 찾아가는 음악회</p></div><div class="mp-facts"><div><span>공연일</span><b>2026. 11. 10. (화)</b></div><div><span>함께하는 학생</span><b>3~6학년</b></div><div><span>공연 장소</span><b>필봉초 체육관</b></div></div>${tigerGuide('악기를 가까이에서 만나고, 해설과 함께 음악을 들어요.<br><strong>감상에서 참여로 이어지는 음악회</strong>에서 문화예술을 즐기는 마음을 키웁니다.')}<section class="mp-section" aria-labelledby="concert-program"><p class="mp-eyebrow">음악과 가까워지는 네 걸음</p><h2 id="concert-program">듣고, 알아보고, 함께하는 음악회</h2><p class="mp-intro">생활 가까이에서 공연을 감상하며 문화예술 감수성을 기르는 시간입니다. 현악 프로그램을 중심으로 다음과 같이 구성했습니다.</p><ol class="concert-program">${[
 ['마음열기','오프닝 연주와 함께 클래식 음악회 관람 예절을 알아봅니다.'],
 ['다가가기','바이올린, 비올라, 첼로, 피아노, 드럼을 소개하고 연주를 듣습니다.'],
 ['감상하기','곡 해설과 함께 클래식 명곡을 감상합니다.'],
 ['함께하기','지휘 체험, 교가 등 학생 참여형 연주로 구성한 프로그램입니다.']
 ].map(([title,body],i)=>`<li><span>0${i+1}</span><h3>${title}</h3><p>${body}</p></li>`).join('')}</ol><p class="concert-note">운영계획에 따른 프로그램이며, 교육 내용은 학년에 따라 달라질 수 있습니다.</p><div class="concert-sessions" aria-label="학년군별 공연 시간"><div><b>3~4학년</b><span>12:00~12:50 · 50분</span></div><div><b>5~6학년</b><span>13:30~14:20 · 50분</span></div></div></section><section class="mp-section concert-promotion" aria-labelledby="concert-promotion-title"><div><p class="mp-eyebrow">음악회를 알린 홍보물</p><h2 id="concert-promotion-title">우리 학교에서 만나는<br>클래식 공연</h2><p class="mp-intro">음악회 안내에 사용한 홍보물입니다. 학년별 공연 시간과 ‘마음 열기 · 악기 만나기 · 음악 감상 · 함께 하기’ 프로그램을 한눈에 소개합니다.</p><a class="concert-poster-original" href="./assets-concert-poster.png" target="_blank" rel="noopener">홍보물 원본 크게 보기 ↗</a></div><figure><button type="button" data-concert-poster aria-label="찾아가는 음악회 홍보물 크게 보기"><img src="./assets-concert-poster.png" alt="필봉 RAS 찾아가는 음악회 홍보물. 11월 10일 화요일, 3~4학년 12:00~12:50, 5~6학년 13:30~14:20. 마음 열기, 악기 만나기, 음악 감상, 함께 하기 프로그램 안내." loading="lazy"><span>홍보물 확대 보기 ↗</span></button></figure></section><section class="mp-section" aria-labelledby="concert-scenes"><p class="mp-eyebrow">사진으로 만나는 공연 현장</p><h2 id="concert-scenes">음악이 채운 우리들의 시간</h2><div class="mp-album concert-gallery"><button class="mp-photo" type="button" data-concert-gallery aria-label="공연 사진 크게 보기"><img src="./assets-concert-${concertScenes[0][0]}.webp" alt="${concertScenes[0][2]}" loading="lazy" draggable="false"><span>눌러서 크게 보기 ↗</span></button><div class="mp-controls"><button type="button" data-concert-prev aria-label="이전 공연 사진">←</button><p class="mp-caption">${concertScenes[0][1]}</p><span class="mp-count" aria-live="polite">1 / 3</span><button type="button" data-concert-next aria-label="다음 공연 사진">→</button></div></div></section><div class="mp-ending">무대와 객석이 가까워질수록,<br><strong>음악을 즐기는 마음도 자랍니다.</strong></div><a class="direction-next" href="#practice/whole-person">← 전인화 활동으로 돌아가기</a><footer class="page-home-footer"><a class="page-home-link" href="#stories">⌂ 홈으로 돌아가기</a></footer></main><dialog class="photo-dialog mp-dialog" aria-label="찾아가는 음악회 사진 크게 보기"><button type="button" data-concert-close>닫기 ×</button><img alt=""><p></p></dialog>`;
 practiceScreen.querySelectorAll('.mp-album').forEach(album=>{
  const photo=album.querySelector('.mp-photo'),prev=album.querySelector('[data-concert-prev]'),next=album.querySelector('[data-concert-next]');
  const stage=document.createElement('div');stage.className='side-photo-stage';photo.before(stage);stage.append(prev,photo,next);
  prev.classList.add('side-photo-arrow');next.classList.add('side-photo-arrow');
 });
 const dialog=practiceScreen.querySelector('dialog');
 practiceScreen.querySelector('[data-concert-poster]').addEventListener('click',()=>{dialog.querySelector('img').src='./assets-concert-poster.png';dialog.querySelector('img').alt='필봉 RAS 찾아가는 음악회 홍보물';dialog.querySelector('p').textContent='음악회 안내에 사용한 홍보물';dialog.showModal();});
 practiceScreen.querySelector('[data-concert-close]').addEventListener('click',()=>dialog.close());
 let index=0,gesture=null,suppressClick=false;
 const gallery=practiceScreen.querySelector('.concert-gallery'),photo=gallery.querySelector('[data-concert-gallery]');
 const update=next=>{index=(next+concertScenes.length)%concertScenes.length;const [file,title,alt]=concertScenes[index];photo.querySelector('img').src=`./assets-concert-${file}.webp`;photo.querySelector('img').alt=alt;gallery.querySelector('.mp-caption').textContent=title;gallery.querySelector('.mp-count').textContent=`${index+1} / ${concertScenes.length}`;syncThumbs(index);};
 const syncThumbs=bindAlbumThumbnails(gallery,concertScenes.map(p=>[`./assets-concert-${p[0]}.webp`,p[1]]),i=>update(i),0);
 gallery.querySelector('[data-concert-prev]').addEventListener('click',()=>update(index-1));
 gallery.querySelector('[data-concert-next]').addEventListener('click',()=>update(index+1));
 photo.addEventListener('pointerdown',e=>{if(!e.isPrimary||e.button!==0)return;suppressClick=false;gesture={id:e.pointerId,x:e.clientX,y:e.clientY};photo.setPointerCapture(e.pointerId);});
 photo.addEventListener('pointerup',e=>{if(!gesture||gesture.id!==e.pointerId)return;const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y;gesture=null;if(Math.abs(dx)>=45&&Math.abs(dx)>Math.abs(dy)*1.5){suppressClick=true;update(index+(dx<0?1:-1));}});
 ['pointercancel','lostpointercapture'].forEach(name=>photo.addEventListener(name,()=>gesture=null));
 photo.addEventListener('dragstart',e=>e.preventDefault());
 photo.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();update(index+(e.key==='ArrowRight'?1:-1));}});
 photo.addEventListener('click',e=>{if(suppressClick&&e.detail!==0){suppressClick=false;return;}const [file,title,alt]=concertScenes[index];dialog.querySelector('img').src=`./assets-concert-${file}.webp`;dialog.querySelector('img').alt=alt;dialog.querySelector('p').textContent=title;dialog.showModal();});
 window.scrollTo(0,0);practiceScreen.querySelector('h1').focus({preventScroll:true});document.title='찾아가는 음악회 · 필봉초 RAS';
}
