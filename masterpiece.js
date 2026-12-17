'use strict';
const masterpieceGrades = [
 ['아름다운 우리나라 이야기','통합 · 창의적 체험활동',['명절·음식·한복·문양·놀이로 우리 문화 알아보기','우리나라 풍속화를 통해 전통문화 만나기','작품 전시회와 오카리나 발표회로 나누기']],
 ['필봉 미술가가 되어 명화 그리기','즐거운 생활 · 창의적 체험활동',['필봉 행복 미술관을 둘러보며 감상 태도 익히기','고흐의 삶과 작품을 살펴보고 작품 액자 만들기','명화 작품과 생활소품을 만들고 전시·소감 나누기']],
 ['명화와 함께 놀아요','미술 · 창의적 체험활동',['학교 명화를 감상하고 미술작품 기억하기 챌린지에 도전하기','관찰과 상상으로 나만의 명화를 재구성하고 전시하기','선택한 명화로 보석 십자수를 만들고 서로 감상하기']],
 ['행복미술관과 함께 떠나는 미술여행!','미술 · 국어',['필봉 행복 미술관에서 관심 있는 작품과 미술가 찾아보기','작품에 대한 느낌과 생각을 다양하게 표현하고 전시하기','작품 속 주인공을 상상하며 역할극 하기']],
 ['명화 탐험','미술 · 자율활동',['명화 이야기를 조사하고 도슨트가 되어 소개하기','명화를 넣어 물건을 디자인하고 새로운 방식으로 표현하기','우리 옛 그림과 수묵 담채화를 탐색하고 미술 문화 경험 나누기']],
 ['명화와 만나다','미술 · 국어 · 창의적 체험활동',['학교 명화를 작가·시대적 배경과 연결해 조사하고 발표하기','자신의 경험을 떠올려 명화 소개 글쓰기','다양한 재료로 명화를 재구성하고 함께 전시·감상하기']]
];
const masterpieceAlbums = {
 learning: [['learning-1','복도 미술관에서 명화를 살펴보고 기록해요'],['learning-2','친구들과 작품을 감상하며 생각을 나눠요'],['learning-3','작품 앞에서 친구들에게 설명해요'],['learning-4','내가 알아본 명화 이야기를 발표해요'],['creating','명화를 관찰하며 나만의 색으로 표현해요']],
 exhibit: [['exhibit-1','명화 곁에 우리의 작품을 전시해요'],['exhibit-2','학교 복도가 학생들의 전시장이 되었어요'],['exhibit-3','다양한 표현으로 채운 우리들의 미술관'],['exhibit-4','친구들의 작품을 함께 감상해요'],['exhibit-5','서로 다른 색과 모양으로 완성한 명화 작품들']]
};
const masterpieceAsset = name => `./assets-masterpiece-${name}`;
function masterpieceAlbum(key, label) {
 const photos = masterpieceAlbums[key];
 return `<section class="mp-album" data-album="${key}" aria-label="${label}"><button class="mp-photo" type="button" aria-label="${label} 사진 크게 보기"><img src="${masterpieceAsset(photos[0][0]+'.webp')}" alt="${photos[0][1]}" loading="lazy" draggable="false"><span>눌러서 크게 보기 ↗</span></button><div class="mp-controls"><button type="button" data-mp-prev aria-label="${label} 이전 사진">←</button><p class="mp-caption">${photos[0][1]}</p><span class="mp-count" aria-live="polite">1 / ${photos.length}</span><button type="button" data-mp-next aria-label="${label} 다음 사진">→</button></div><div class="mp-thumbs">${photos.map(([file,caption],i)=>`<button type="button" data-mp-index="${i}" aria-label="${i+1}. ${caption}" aria-pressed="${i===0}"><img src="${masterpieceAsset(file+'.webp')}" alt="" loading="lazy" draggable="false"></button>`).join('')}</div></section>`;
}
function renderMasterpiece() {
 practiceScreen.hidden=false;
 practiceScreen.innerHTML=`<header class="direction-header"><a href="#practice/whole-person">← 전인화 활동</a><span>02 · 필봉에서 펼치는 실천</span></header><main class="direction-main mp-main"><nav class="direction-tabs" aria-label="실천 경로"><a href="#practice">실천 한눈에 보기</a><a href="#practice/whole-person">전인화</a><a href="#practice/whole-person/masterpiece" aria-current="page">명화 프로젝트</a></nav><div class="direction-title"><p>매년 이어가는 필봉초 문화예술교육</p><h1 tabindex="-1">명화를 만나는 우리,<br><em>예술가가 되는 시간</em></h1><p class="mp-subtitle">필봉 미술관 명화 프로젝트</p></div><div class="mp-facts"><div><span>활동 기간</span><b>2026. 11. 2. ~ 11. 20.</b></div><div><span>함께하는 학생</span><b>1~6학년 전체</b></div><div><span>교육과정 연계</span><b>학년별 10차시 이상</b></div></div>${tigerGuide('매일 지나던 복도가 우리의 배움터가 됩니다!<br><strong>명화를 감상하고, 나만의 작품을 만들고, 함께 전시하는</strong> 필봉초의 해마다 이어지는 프로젝트를 만나 보세요.')}<div class="mp-journey" aria-label="활동 흐름"><a href="#mp-learning" data-mp-scroll="mp-learning"><b>01</b> 명화를 만나다</a><a href="#mp-grades" data-mp-scroll="mp-grades"><b>02</b> 나만의 작품으로 표현하다</a><a href="#mp-exhibition" data-mp-scroll="mp-exhibition"><b>03</b> 함께 전시하고 나누다</a></div><section id="mp-learning" class="mp-section"><p class="mp-eyebrow">01 · 감상과 탐색</p><h2>필봉 미술관이 배움터로</h2><p class="mp-intro">교실을 나와 학교 곳곳의 명화를 자세히 살펴봅니다. 작품에 대한 생각을 기록하고, 조사한 이야기를 친구들에게 들려주며 배움을 이어 갑니다.</p>${masterpieceAlbum('learning','수업과 표현 활동')}</section><section id="mp-grades" class="mp-section"><p class="mp-eyebrow">02 · 교육과정과 만나는 예술</p><h2>학년별 명화 프로젝트</h2><p class="mp-intro">같은 미술관에서 시작해도 배움의 모습은 다양해요. 학년을 선택해 주제와 주요 활동을 살펴보세요.</p><div class="mp-grade-tabs" role="tablist" aria-label="학년별 활동">${masterpieceGrades.map((g,i)=>`<button type="button" role="tab" id="mp-tab-${i}" aria-controls="mp-grade-panel" aria-selected="${i===0}" tabindex="${i===0?0:-1}" data-grade="${i}">${i+1}학년</button>`).join('')}</div><article class="mp-grade-panel" id="mp-grade-panel" role="tabpanel" aria-labelledby="mp-tab-0" tabindex="0"></article></section><section class="mp-challenge"><div><span class="mp-badge">3학년 활용 사례</span><h2>복도에서 만난 명화,<br>얼마나 기억하고 있나요?</h2><p>3학년을 위해 만든 ‘우리 학교 명화 챌린지’ 웹앱입니다. 학교에 전시된 그림을 살펴보고 작품 제목 맞히기에 도전해요.</p><div class="mp-quiz-facts"><span><b>10</b>개의 문제</span><span><b>3</b>개의 보기</span><span><b>6</b>개 이상 정답이면 성공</span></div><a class="mp-app-link" href="https://one7200-blip.github.io/art-challenge/" target="_blank" rel="noopener">3학년 명화 챌린지 체험하기 ↗</a><small>새 탭에서 열려요. 체험 후 이 화면으로 돌아와 주세요.</small></div><img src="${masterpieceAsset('learning-1.webp')}" alt="학교 복도에서 명화를 살펴보며 기록하는 학생들" loading="lazy"></section><section id="mp-exhibition" class="mp-section"><p class="mp-eyebrow">03 · 전시와 나눔</p><h2>우리의 작품으로 채운 학교</h2><p class="mp-intro">명화에서 얻은 영감을 각자의 색과 표현으로 풀어냅니다. 완성한 작품은 복도에 전시하고, 친구의 작품을 감상하며 느낌과 생각을 나눕니다.</p>${masterpieceAlbum('exhibit','작품과 복도 전시')}</section><div class="mp-ending">명화를 감상하던 우리가,<br><strong>학교 미술관의 작가가 됩니다.</strong></div><a class="direction-next" href="#practice/whole-person">← 전인화 활동으로 돌아가기</a><footer class="page-home-footer"><a class="page-home-link" href="#stories">⌂ 홈으로 돌아가기</a></footer></main><dialog class="photo-dialog mp-dialog" aria-label="명화 프로젝트 사진 크게 보기"><button type="button" data-mp-close>닫기 ×</button><img alt=""><p></p></dialog>`;
 const setGrade = index => {
  const [title,subjects,items]=masterpieceGrades[index];
  practiceScreen.querySelectorAll('[data-grade]').forEach((b,i)=>{b.setAttribute('aria-selected',i===index);b.tabIndex=i===index?0:-1;});
  const panel=practiceScreen.querySelector('#mp-grade-panel');
  panel.setAttribute('aria-labelledby',`mp-tab-${index}`);
  panel.innerHTML=`<span>${index+1}학년 · ${subjects}</span><h3>${title}</h3><ul>${items.map(t=>`<li>${t}</li>`).join('')}</ul>`;
 };
 setGrade(0);
 practiceScreen.querySelectorAll('[data-grade]').forEach(button=>{
  button.addEventListener('click',()=>setGrade(Number(button.dataset.grade)));
  button.addEventListener('keydown',event=>{const i=Number(button.dataset.grade);const next=event.key==='ArrowRight'?(i+1)%6:event.key==='ArrowLeft'?(i+5)%6:event.key==='Home'?0:event.key==='End'?5:null;if(next===null)return;event.preventDefault();setGrade(next);practiceScreen.querySelector(`[data-grade="${next}"]`).focus();});
 });
 practiceScreen.querySelectorAll('[data-mp-scroll]').forEach(a=>a.addEventListener('click',event=>{event.preventDefault();practiceScreen.querySelector('#'+a.dataset.mpScroll).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});}));
 practiceScreen.querySelectorAll('.mp-album').forEach(album=>{
  const photo=album.querySelector('.mp-photo'),prev=album.querySelector('[data-mp-prev]'),next=album.querySelector('[data-mp-next]');
  const stage=document.createElement('div');stage.className='side-photo-stage';photo.before(stage);stage.append(prev,photo,next);
  prev.classList.add('side-photo-arrow');next.classList.add('side-photo-arrow');
 });
 const dialog=practiceScreen.querySelector('.mp-dialog');
 practiceScreen.querySelector('[data-mp-close]').addEventListener('click',()=>dialog.close());
 practiceScreen.querySelectorAll('[data-album]').forEach(album=>{
  let index=0,gesture=null,suppressClick=false;
  const photos=masterpieceAlbums[album.dataset.album],button=album.querySelector('.mp-photo');
  const update=next=>{index=(next+photos.length)%photos.length;const [file,caption]=photos[index];const img=button.querySelector('img');img.src=masterpieceAsset(file+'.webp');img.alt=caption;album.querySelector('.mp-caption').textContent=caption;album.querySelector('.mp-count').textContent=`${index+1} / ${photos.length}`;album.querySelectorAll('[data-mp-index]').forEach((b,i)=>b.setAttribute('aria-pressed',i===index));};
  album.querySelector('[data-mp-prev]').addEventListener('click',()=>update(index-1));album.querySelector('[data-mp-next]').addEventListener('click',()=>update(index+1));
  album.querySelectorAll('[data-mp-index]').forEach(b=>b.addEventListener('click',()=>update(Number(b.dataset.mpIndex))));
  button.addEventListener('pointerdown',e=>{if(!e.isPrimary||e.button!==0)return;suppressClick=false;gesture={id:e.pointerId,x:e.clientX,y:e.clientY};button.setPointerCapture(e.pointerId);});
  button.addEventListener('pointerup',e=>{if(!gesture||gesture.id!==e.pointerId)return;const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y;gesture=null;if(Math.abs(dx)>=45&&Math.abs(dx)>Math.abs(dy)*1.5){suppressClick=true;update(index+(dx<0?1:-1));}});
  ['pointercancel','lostpointercapture'].forEach(name=>button.addEventListener(name,()=>{gesture=null;}));
  button.addEventListener('dragstart',e=>e.preventDefault());
  button.addEventListener('click',e=>{if(suppressClick&&e.detail!==0){suppressClick=false;return;}const [file,caption]=photos[index];dialog.querySelector('img').src=masterpieceAsset(file+'.webp');dialog.querySelector('img').alt=caption;dialog.querySelector('p').textContent=caption;dialog.showModal();});
 });
 window.scrollTo(0,0);practiceScreen.querySelector('h1').focus({preventScroll:true});document.title='필봉 미술관 명화 프로젝트 · 필봉초 RAS';
}
