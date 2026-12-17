'use strict';
function growthKikleContent(){
 return `<section class="ge-intro"><p class="gr-kicker">키클한마당 · 활동 후 설문</p><h2>내가 고르고, 도전하고, 함께 즐긴 시간</h2><p>줄넘기와 딱지치기, 독서퀴즈를 경험한 아이들에게 참여한 이유와 기억에 남는 순간을 물었어요.</p><p class="ge-meta">3학년 3반 22장 · 3학년 4반 22장 · 5학년 1반 23장<br>응답 설문 67장 기준 · 전체 68장 중 전 문항 빈칸 1장 제외</p></section>
 <div class="ge-cards"><article><p class="gr-kicker">스스로 선택한 참여</p><h3>참여할 날을<br>스스로 정했어요</h3><strong class="ge-number">50.7<small>%</small></strong><p>34 / 67명</p><p>‘내가 가고 싶어서 스스로 정했어요’를 선택했어요.</p></article><article><p class="gr-kicker">새로운 활동에 도전</p><h3>생각하지 않았던<br>활동에도 도전했어요</h3><strong class="ge-number">46.3<small>%</small></strong><p>31 / 67명</p><p>스티커 3개를 모으려고 다른 활동에도 도전했다고 응답했어요.</p></article><article class="ge-quote-card"><p class="gr-kicker">아이의 말로 만나는 성취</p><h3>성공했을 때<br>뿌듯했어요</h3><blockquote>“뿌듯했다. 왜냐하면 성공하지 못하던 걸 성공했기 때문입니다.”</blockquote><p>줄넘기 2분 뛰기를 성공한 경험에 남긴 소감이에요.</p></article></div>
 <section class="ge-voices"><p class="gr-kicker">아이들이 남긴 이야기</p><h2>함께한 즐거움과 새로운 경험</h2><div class="ge-voice-grid"><blockquote>“재미있었다. 왜냐하면 친구랑 딱지를 칠 수 있어서”<cite>친구와 함께하는 즐거움</cite></blockquote><blockquote>“좋았어요, 새로운 경험을 해서”<cite>새로운 활동을 만난 기쁨</cite></blockquote></div><p class="gr-note">서술형 응답 중 일부를 소개했어요. 전체 학생의 의견을 대표하는 비율은 아니에요.</p></section>
 <section class="ge-next"><p class="gr-kicker">다음 한마당에 바라는 점</p><h2>아이들의 의견을 다음 활동으로 이어요</h2><div class="ge-next-grid"><article><h3>활동을 더 다양하게</h3><p>“예술 활동이 더 많아지면 좋을 거 같습니다.”</p><p class="gr-note">독서·예술·스포츠의 선택 폭을 넓히는 방향을 살펴봐요.</p></article><article><h3>다시 도전할 기회</h3><p>“독서퀴즈 기회를 2번으로 늘리면 좋겠다.”</p><p class="gr-note">한 번의 결과보다 다시 해 보는 경험을 생각해요.</p></article><article><h3>난이도와 시간 살피기</h3><p>줄넘기가 힘들었다는 의견과 키클타임 외의 시간을 바라는 의견도 있었어요.</p><p class="gr-note">학생의 체력과 쉬는 시간을 함께 고려해요.</p></article></div></section>
 <details class="gr-details ge-details"><summary><span>키클한마당 설문 결과 자세히 보기</span><small>선택형 5문항 · 모든 응답 보기</small></summary><div class="gr-details-body"><h2>키클한마당에 이렇게 응답했어요</h2><p>모든 비율은 응답 설문 67장을 기준으로 계산했어요. 무응답과 판독이 어려운 표시도 별도로 표시했어요.</p>${kikleSurvey.map(item=>`<article class="gr-question"><h4>${item.id}. ${item.q}</h4><table><caption class="gr-caption">${item.id===1?'복수선택 · 비율의 합계가 100%를 넘을 수 있어요.':item.id===3||item.id===4?'두 항목을 표시한 설문 1장의 선택을 모두 보존했어요.':'응답 설문 67장 기준'}</caption><thead><tr><th scope="col">응답</th><th scope="col">응답 수 · 비율</th></tr></thead><tbody>${item.rows.map(([label,n])=>`<tr><th scope="row">${label}</th><td>${n}건 <span>(${(n/67*100).toFixed(1)}%)</span></td></tr>`).join('')}</tbody></table></article>`).join('')}<p class="gr-note">4번은 한 가지를 고르는 문항이지만 두 항목을 표시한 응답도 원자료대로 포함했어요. 반올림으로 비율의 합에 차이가 생길 수 있어요.</p><button class="gr-close-details ge-close" type="button">설문 결과 접기</button></div></details>`;
}
function bindGrowthTabs(){
 const tabs=[...growthScreen.querySelectorAll('[role="tab"]')];
 const select=tab=>tabs.forEach(t=>{const active=t===tab;t.setAttribute('aria-selected',String(active));t.tabIndex=active?0:-1;document.getElementById(t.getAttribute('aria-controls')).hidden=!active;});
 tabs.forEach((tab,i)=>{tab.addEventListener('click',()=>select(tab));tab.addEventListener('keydown',e=>{let next;if(e.key==='ArrowRight'||e.key==='ArrowLeft')next=tabs[1-i];if(e.key==='Home')next=tabs[0];if(e.key==='End')next=tabs[1];if(next){e.preventDefault();select(next);next.focus();}});});
 growthScreen.querySelector('.ge-close')?.addEventListener('click',()=>{const d=growthScreen.querySelector('.ge-details');d.open=false;d.querySelector('summary').focus();d.scrollIntoView({block:'center'});});
 tabs.forEach((tab,i)=>tab.addEventListener('click',()=>{location.hash=i?'growth/events':'growth';}));
 if(location.hash.startsWith('#growth/events'))select(tabs[1]);
}

const growthActivities=[
 {id:'kikle',name:'키클한마당',label:'선택하고 도전한 시간',description:'스스로 선택한 참여와 새로운 도전, 친구와 함께한 즐거움을 살펴봐요.',photo:'kikle-rope-1.webp',alt:'키클한마당 줄넘기 활동'},
 {id:'concert',name:'찾아가는 음악회',label:'음악으로 만난 즐거움',description:'공연을 만난 아이들의 느낌과 기억에 남는 경험을 담아요.',photo:'concert-20261110_115958.webp',alt:'찾아가는 음악회 공연 현장'},
 {id:'campaign',name:'폰 OFF! 라스 ON! 캠페인',label:'함께 시작한 실천',description:'캠페인에 참여한 아이들의 생각과 생활 속 실천 이야기를 담아요.',photo:'campaign-20261104_083232.webp',alt:'폰 OFF! 라스 ON! 등굣길 캠페인'}
];
function growthEventsContent(){
 const activity=growthActivities.find(a=>location.hash==='#growth/events/'+a.id);
 if(activity){
  const back='<a class="ge-back" href="#growth/events">세 활동 목록으로 돌아가기</a>';
  const content=activity.id==='kikle'?growthKikleContent():activity.id==='concert'?growthConcertContent():growthCampaignContent();
  return back+content+'<div class="ge-bottom-back">'+back+'</div>';
 }
 return `<section class="ge-list-intro"><p class="gr-kicker">행사 후 아이들의 이야기</p><h2>어떤 활동의 이야기를 살펴볼까요?</h2><p>활동을 누르면 각 행사의 설문과 아이들의 이야기를 만날 수 있어요.</p></section><div class="ge-activity-grid">${growthActivities.map(a=>`<a class="ge-activity-card" href="#growth/events/${a.id}"><img src="./assets-${a.photo}" alt="${a.alt}" loading="lazy"><div><p class="gr-kicker">${a.label}</p><h3>${a.name}</h3><p>${a.description}</p><span class="ge-card-action">설문과 이야기 보기</span></div></a>`).join('')}</div>`;
}
