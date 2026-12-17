'use strict';
const directionScreen = document.createElement('div');
directionScreen.id = 'direction-screen';
directionScreen.hidden = true;
document.body.append(directionScreen);
const galleryPhotos = [
  [8,865,84,4007,3004,'복도를 따라 만나는 명화'],
  [7,841,36,4135,3101,'복도에서 만나는 우리 그림'],[6,1379,206,2486,2863,'계단에서도 이어지는 예술'],
  [1,523,18,4026,3019,'명화와 악기가 함께하는 공간'],[3,997,276,3632,2723,'벽면으로 이어지는 작품의 색과 모양'],
  [4,905,13,4364,3142,'액자 밖으로 이어지는 과일 그림'],[5,844,5,4267,3110,'그림과 벽화가 함께하는 전시'],
  [9,2051,422,1898,2532,'복도 벽면에 펼쳐지는 푸른 바다'],
  [2,914,426,3282,2464,'학교 안에 펼쳐진 미술관']
];
let galleryIndex = 0;
const tigerGuide = text => `<div class="tiger-guide"><svg viewBox="935 1760 880 975" aria-hidden="true"><image href="./assets-pilbong-feel-transparent.png" width="6250" height="4526"/></svg><div class="guide-bubble"><span>필봉봉과 함께 살펴봐요</span><p>${text}</p></div></div>`;
const photoSvg = (p, cls='') => `<svg class="${cls}" viewBox="${p[1]} ${p[2]} ${p[3]} ${p[4]}" role="img" aria-label="${p[5]}"><image href="./assets-gallery-${p[0]}.webp" width="6000" height="3375"/></svg>`;
const plans = [
 ['R','독서','#168aaa',[
  ['가을 길 시화전','등굣길 시화 전시회'],['나만의 독서 포트폴리오 만들기','도서관 대출 후 독서 기록·필사책 제작, 자발적 참여를 위한 보상, 초등학교 100권 책 읽기 챌린지'],['틈새 독서','쉬는 시간, 키클타임, 점심시간, 방과후 등 일상 속 독서문화 조성'],['북큐레이션 북 Talk Talk','학생·학부모·교사가 추천하는 도서 전시 코너 운영'],['학생 주도 독서 행사','9월 책약국·북처방 프로젝트, 학생 요구를 반영한 월별 도서관 행사'],['북레터 가정연계 활동','학생 독후 활동을 가정과 연결하고 가족 독서대화로 확산'],['학년별 온 책 읽기 프로젝트','학년 수준에 맞는 도서 확충, 나만의 그림책 만들기와 전시'],['사제동행 학급북콘서트','교육복지 사업과 연계한 학급별 사제동행 독서활동'],['토론 동아리','주 2회 방과후 활동, 지역 토론 리그전 참여']]],
 ['A','예술문화','#c65d4e',[
  ['필봉 미술관','복도 갤러리와 교육과정을 연계한 활동'],['필봉 우리끼리 공연','학생의 자율적 참가 신청, 전교생이 함께하는 문화예술 공연 발표회'],['인문 감성 1인 1악기','전 학년 오카리나·장구·통기타 등 악기 배우기'],['필봉라스의 달 · 11월','학년별 명화프로젝트와 복도 전시회, 한 해의 문화예술 활동을 결산하는 학급별 발표회'],['지역 전문가 연계 가죽공예','지역 인적자원과 연계한 가죽공예 활동'],['지역 전문가 연계 무용수업','지역자원을 활용한 무용융합수업'],['라온 밴드','주 1회 밴드 활동, 상호존중 캠페인송 Together 노래 부르기 챌린지, 화성오산 문화예술제 공연']]],
 ['S','스포츠','#37845b',[
  ['생존수영·물놀이 안전 교실','3·4학년 생존수영 및 안전 실천 활동'],['스포츠데이','전 학년 운영, 학년 특성과 학생 요구에 맞는 프로그램'],['오아시스 2.0 아침운동 · 키즈런','전교생 아침달리기 상시 운영'],['전 학급 스포츠클럽','학급별 클럽 구성, 키클타임과 점심시간을 활용한 지속적인 활동'],['건강 체력 교실','방과후 다양한 놀이체육 활동'],['학생자치회 주관 키클타임 한마당','학생들의 요구에 맞춘 놀이문화 확대'],['지역연계 스포츠클럽','희망 학생 대상 넷볼 활동, 배드민턴동호회 연계 교육기부 확대']]]
];
function enableGallerySwipe(button) {
 let gesture = null;
 let suppressClick = false;
 button.addEventListener('pointerdown', event => {
  if (!event.isPrimary || event.button !== 0) return;
  suppressClick = false;
  gesture = { id: event.pointerId, x: event.clientX, y: event.clientY };
  button.setPointerCapture(event.pointerId);
 });
 button.addEventListener('pointerup', event => {
  if (!gesture || gesture.id !== event.pointerId) return;
  const dx = event.clientX - gesture.x;
  const dy = event.clientY - gesture.y;
  gesture = null;
  if (Math.abs(dx) >= 45 && Math.abs(dx) > Math.abs(dy) * 1.5) {
   suppressClick = true;
   galleryIndex = (galleryIndex + (dx < 0 ? 1 : -1) + galleryPhotos.length) % galleryPhotos.length;
   updateGallery();
  }
 });
 const cancelGesture = () => { gesture = null; };
 button.addEventListener('pointercancel', cancelGesture);
 button.addEventListener('lostpointercapture', cancelGesture);
 button.addEventListener('dragstart', event => event.preventDefault());
 button.addEventListener('click', event => {
  if (!suppressClick || event.detail === 0) return;
  suppressClick = false;
  event.preventDefault();
  event.stopImmediatePropagation();
 }, true);
}
function renderDirection(route) {
 const section = route.split('/')[1] || '';
 const museum = section === 'museum', plan = section === 'plan';
 if (museum) galleryIndex = 0;
 directionScreen.hidden = false;
 directionScreen.innerHTML = `<header class="direction-header"><a href="#stories">← 네 가지 이야기</a><span>01 · 함께 그리는 방향</span></header><main class="direction-main"><nav class="direction-tabs" aria-label="방향 이야기 선택"><a href="#direction" ${!section?'aria-current="page"':''}>방향 소개</a><a href="#direction/museum" ${museum?'aria-current="page"':''}>필봉 미술관</a><a href="#direction/plan" ${plan?'aria-current="page"':''}>2학기 RAS 실천 계획</a></nav>${museum ? museumContent() : plan ? planContent() : directionContent()}<footer class="page-home-footer"><a class="page-home-link" href="#stories">⌂ 홈으로 돌아가기</a></footer></main>`;
 const museumStage=directionScreen.querySelector('.gallery-stage');
 if(museumStage){museumStage.classList.add('side-photo-stage');const prev=directionScreen.querySelector('[data-prev]'),next=directionScreen.querySelector('[data-next]');prev.classList.add('side-photo-arrow');next.classList.add('side-photo-arrow');museumStage.prepend(prev);museumStage.append(next);}
 directionScreen.querySelectorAll('[data-photo]').forEach(button=>button.addEventListener('click',()=>{galleryIndex=Number(button.dataset.photo);updateGallery();}));
 directionScreen.querySelector('[data-prev]')?.addEventListener('click',()=>{galleryIndex=(galleryIndex+galleryPhotos.length-1)%galleryPhotos.length;updateGallery();});
 directionScreen.querySelector('[data-next]')?.addEventListener('click',()=>{galleryIndex=(galleryIndex+1)%galleryPhotos.length;updateGallery();});
 const galleryButton = directionScreen.querySelector('#gallery-enlarge');
 if (galleryButton) enableGallerySwipe(galleryButton);
 galleryButton?.addEventListener('click',()=>{
  const modal=directionScreen.querySelector('#photo-dialog');
  modal.querySelector('.enlarged-photo').innerHTML=photoSvg(galleryPhotos[galleryIndex]);
  modal.querySelector('.photo-caption').textContent=galleryPhotos[galleryIndex][5];
  modal.showModal();
 });
 directionScreen.querySelector('#photo-close')?.addEventListener('click',()=>directionScreen.querySelector('#photo-dialog').close());
 window.scrollTo(0,0);
 directionScreen.querySelector('h1').focus({preventScroll:true});
 document.title=`${museum?'필봉 미술관':plan?'2학기 RAS 실천 계획':'함께 그리는 방향'} · 필봉초 RAS`;
}
function directionContent(){return `<div class="direction-title"><p>필봉의 강점에서, 우리의 다음 걸음으로</p><h1 tabindex="-1">함께 그리는 <em>방향</em></h1></div>${tigerGuide('필봉초의 RAS는 어떤 강점에서 출발하고, 어디로 나아갈까요?<br><strong>필봉 미술관과 2학기 실천 계획</strong>을 함께 살펴봐요!')}<div class="direction-choices"><a class="direction-choice museum-choice" href="#direction/museum"><div class="choice-photo">${photoSvg(galleryPhotos[0])}</div><div class="choice-copy"><span>우리 학교의 강점</span><h2>필봉 미술관</h2><p>모든 층 복도에서 만나는<br>150여 점의 명화</p><b>미술관 둘러보기 →</b></div></a><a class="direction-choice plan-choice" href="#direction/plan"><div class="plan-symbols" aria-hidden="true"><span><svg viewBox="522 468 517 652"><image href="./assets-ras-r.png" width="1563" height="1563"/></svg></span><span><svg viewBox="477 252 607 628"><image href="./assets-ras-a.png" width="1563" height="1563"/></svg></span><span><svg viewBox="624 273 403 562"><image href="./assets-ras-s.png" width="1563" height="1563"/></svg></span></div><div class="choice-copy"><span>강점을 살리고, 학생 주도성을 더하다</span><h2>2학기 RAS 실천 계획</h2><p>학생이 활동의 주체가 되는<br>필봉초의 다음 걸음</p><b>실천 계획 살펴보기 →</b></div></a></div>`;}
function museumContent(){return `<div class="direction-title"><p>우리 학교의 강점</p><h1 tabindex="-1">학교의 모든 복도가 <em>미술관</em></h1></div>${tigerGuide('필봉 미술관에 오신 것을 환영해요! 우리 학교는 <strong>모든 층 복도에 150여 점의 명화</strong>가 전시되어 있어요. 매일 오가는 학교 안에서 자연스럽게 예술을 만날 수 있답니다. 저와 함께 둘러볼까요?')}<div class="museum-facts"><span><b>150여 점</b>의 명화</span><span><b>모든 층 복도</b>에 전시</span><span><b>일상에서</b> 만나는 예술</span></div><section class="gallery" aria-label="필봉 미술관 사진 9장"><div class="gallery-stage"><button id="gallery-enlarge" aria-label="현재 사진 크게 보기">${photoSvg(galleryPhotos[galleryIndex])}<span class="zoom-hint">눌러서 크게 보기 ↗</span></button></div><div class="gallery-controls"><button data-prev aria-label="이전 사진">←</button><p id="gallery-caption">${galleryPhotos[galleryIndex][5]}</p><span id="gallery-count" aria-live="polite">${galleryIndex+1} / 9</span><button data-next aria-label="다음 사진">→</button></div><div class="gallery-thumbs">${galleryPhotos.map((p,i)=>`<button data-photo="${i}" aria-label="${i+1}. ${p[5]}" aria-pressed="${i===galleryIndex}">${photoSvg(p)}</button>`).join('')}</div></section><a class="direction-next" href="#direction/plan">이 강점에서 출발하는 2학기 계획 보기 →</a><dialog id="photo-dialog" class="photo-dialog"><button id="photo-close" aria-label="사진 닫기">닫기 ×</button><div class="enlarged-photo"></div><p class="photo-caption"></p></dialog>`;}
function updateGallery(){directionScreen.querySelector('#gallery-enlarge').innerHTML=photoSvg(galleryPhotos[galleryIndex])+'<span class="zoom-hint">눌러서 크게 보기 ↗</span>';directionScreen.querySelector('#gallery-caption').textContent=galleryPhotos[galleryIndex][5];directionScreen.querySelector('#gallery-count').textContent=`${galleryIndex+1} / 9`;directionScreen.querySelectorAll('[data-photo]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.photo)===galleryIndex));}
function planContent(){return `<div class="direction-title"><p>강점을 살리고, 학생 주도성을 더하다</p><h1 tabindex="-1">2학기 <em>RAS 실천 계획</em></h1></div>${tigerGuide('필봉초는 <strong>1인 1악기, 온 책 읽기 프로젝트, 11월 문화예술의 달</strong> 등 문화예술교육을 꾸준히 실천해 온 학교예요. RAS 실태 분석에서 <strong>학생 주도적 활동이 부족하다</strong>는 점을 발견해, 학생이 활동의 주체가 될 수 있도록 2학기 계획을 세웠답니다!')}<section class="plan-flow" aria-label="계획 수립 방향"><article><span>01 · 기존의 강점</span><h2>풍부한 문화예술 경험</h2><p>1인 1악기 · 온 책 읽기 프로젝트<br>11월 문화예술의 달</p></article><article><span>02 · 실태 분석</span><h2>학생 주도성 보완</h2><p>학생 주도적 활동이<br>부족하다는 점을 확인</p></article><article><span>03 · 2학기 방향</span><h2>학생이 활동의 주체로</h2><p>자율적 참여 · 학생 요구 반영<br>학생자치회 주관 · 상시 의견 수렴</p></article></section><section class="student-focus"><h2>학생 주도성, 이렇게 더해요</h2><div>${[['학생이 제안하는 독서','학생 요구를 반영한 월별 독서 행사와 책약국·북처방 프로젝트'],['학생이 선택하는 무대','자율적으로 참가 신청하는 필봉 우리끼리 공연'],['학생자치회가 이끄는 놀이','학생 요구에 맞춘 키클타임 한마당과 문예체 프로젝트'],['학생 의견이 이어지는 계획','필봉RAS 소통함으로 의견을 상시 수렴하고 활동에 반영']].map(([t,p])=>`<article><h3>${t}</h3><p>${p}</p></article>`).join('')}</div></section><section class="plan-details"><h2>영역별 실천 계획</h2><p>궁금한 영역을 펼쳐 자세히 살펴보세요.</p>${plans.map(([letter,title,color,items])=>`<details style="--plan-color:${color}"><summary><b>${letter}</b><span>${title}</span><small>${items.length}가지 활동</small></summary><div class="plan-activities">${items.map(([t,p])=>`<article><h3>${t}</h3><p>${p}</p></article>`).join('')}</div></details>`).join('')}<details class="fusion-plan"><summary><b>+</b><span>RAS 영역 간 융합</span><small>함께 이어가는 활동</small></summary><ul><li>키클타임 확보를 통한 문예체활동 참여 기회 제공</li><li>필봉인문소양교육을 주제로 학교 자율 시간과 자율과제 운영</li><li>학생자치회 주관의 다양한 RAS 문예체 프로젝트</li><li>필봉RAS 소통함으로 학생 의견 상시 수렴 및 반영</li><li>학생 소감문과 활동 내용을 담은 RAS소식지 발행 및 우수 사례 공유</li></ul></details></section><section class="plan-original"><h2>2학기 운영 방안 한눈에 보기</h2><p>필봉초의 2학기 전체 운영 계획을 확인할 수 있어요.</p><a href="./assets-ras-semester-plan.pdf" target="_blank" rel="noopener">계획서 PDF 열기 ↗</a><img src="./assets-ras-semester-plan.png" loading="lazy" alt="독서, 예술문화, 스포츠 및 RAS 영역 간 융합으로 구성된 2학기 운영 방안 전체표"></section><a class="direction-next" href="#direction">← 두 가지 방향 다시 보기</a>`;}
