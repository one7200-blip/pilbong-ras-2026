'use strict';
function renderOurStage(){
 practiceScreen.hidden=false;
 const photos=[['함께 무대에 선 친구들','KakaoTalk_20261116_230110802'],['나의 재능을 펼치는 무대','KakaoTalk_20261116_230053217'],['건반 연주로 전하는 나의 음악','performance-03'],['친구와 함께 호흡을 맞추는 연주','performance-04']];
 practiceScreen.innerHTML=`<header class="direction-header"><a href="#practice/everyday">← 일상화 활동</a><span>02 · 필봉에서 펼치는 실천</span></header>
 <main class="direction-main mp-main kk-main our-stage"><nav class="direction-tabs" aria-label="실천 경로"><a href="#practice">실천 한눈에 보기</a><a href="#practice/everyday">일상화</a><a href="#practice/everyday/our-stage" aria-current="page">우리끼리 공연</a></nav>
 <div class="direction-title"><p>키클타임에 이어 온 · 우리들의 공연 문화</p><h1 tabindex="-1">무대도, 객석도<br><em>우리 스스로</em></h1><p class="mp-subtitle">필봉 RAS 우리끼리 공연</p></div>
 <div class="mp-facts"><div><span>함께하는 시간</span><b>키클타임 · 10:15~10:35</b></div><div><span>무대의 주인공</span><b>공연을 희망하는 학생</b></div><div><span>참여 방식</span><b>개인 또는 팀으로 신청</b></div></div>
 ${tigerGuide('우리끼리 공연은 몇 년 전부터 키클타임에 이어 온 활동이에요.<br><strong>무대에 서는 친구도, 공연을 보러 오는 친구도</strong> 함께 공연 문화를 만들어 갑니다.')}
 <section class="mp-section"><p class="mp-eyebrow">자발적인 참여 · 나의 재능을 나누는 시간</p><h2>“우리도 무대에 서고 싶어요!”</h2><p class="mp-intro">공연에 참여하고 싶은 학생들이 신청서를 내고 무대를 준비합니다. 노래, 춤, 악기 연주, 태권도 등 자신의 취미와 소질을 살려 친구들 앞에서 꿈과 끼를 펼치는 시간입니다.</p>
 <ol class="kk-process"><li><b>01</b><h3>직접 신청해요</h3><p>혼자 또는 친구들과 팀을 이루어 참가 신청서를 냅니다.</p></li><li><b>02</b><h3>무대를 준비해요</h3><p>보여 주고 싶은 공연을 정하고 필요한 준비를 함께합니다.</p></li><li><b>03</b><h3>재능을 나눠요</h3><p>키클타임에 친구들 앞에서 준비한 공연을 선보입니다.</p></li><li><b>04</b><h3>박수로 응원해요</h3><p>관객은 무대에 선 친구들에게 칭찬과 격려의 박수를 보냅니다.</p></li></ol></section>
 <section class="mp-section"><p class="mp-eyebrow">공연 사진 · 무대와 객석이 함께</p><h2>친구의 무대가 우리의 즐거움으로</h2>
 <div class="kk-gallery mp-album" aria-label="우리끼리 공연 사진 갤러리"><div class="side-photo-stage"><button class="side-photo-arrow" type="button" data-our-prev aria-label="이전 우리끼리 공연 사진">←</button><button class="mp-photo" type="button" data-our-photo aria-label="우리끼리 공연 사진 크게 보기"><img src="./assets-our-stage-${photos[0][1]}.webp" alt="${photos[0][0]} — 공연을 관람하는 학생들" loading="lazy"></button><button class="side-photo-arrow" type="button" data-our-next aria-label="다음 우리끼리 공연 사진">→</button></div><div class="mp-controls"><p class="mp-caption">${photos[0][0]}</p><span class="mp-count" aria-live="polite">1 / ${photos.length}</span></div></div></section>
 <section class="mp-section"><p class="mp-eyebrow">학생 자치 · 일상에 자리 잡아 가는 질서</p><h2>공연을 보는 문화도 스스로 만들어요</h2><p class="mp-intro">공연을 보러 오는 학생들은 학급회장의 인솔로 체육관에 모입니다. 스스로 질서를 지켜 관람하고, 공연이 끝나면 질서 있게 학급으로 돌아갑니다. 여러 해 이어진 경험 속에서 이러한 관람 문화가 어느 정도 자리 잡았습니다.</p>
 <ol class="our-culture"><li><span>모일 때</span><h3>학급회장과 함께 이동</h3><p>친구들과 발걸음을 맞추며 질서 있게 공연 장소로 갑니다.</p></li><li><span>관람할 때</span><h3>집중과 응원으로 함께</h3><p>공연하는 친구를 존중하며 관람하고 박수로 마음을 전합니다.</p></li><li><span>돌아갈 때</span><h3>마지막까지 질서 있게</h3><p>공연 후에도 안전하게 걸어서 학급으로 돌아갑니다.</p></li></ol></section>
 <section class="mp-section our-plan"><p class="mp-eyebrow">2026 운영계획</p><h2>올해의 우리끼리 공연</h2><div class="our-dates"><div><b>11. 6. (금)</b><h3>공연 전야제</h3><p>라온밴드 공연 · 1층 시청각실</p></div><div><b>11. 9. (월)~11. 13. (금)</b><h3>우리끼리 공연</h3><p>키클타임 · 본관 2층 체육관</p></div></div><p class="mp-intro">학생자치회와 방송부 등 학생 중심 조직이 공연의 준비와 진행에 참여하도록 계획했습니다. 학생들의 자발적인 참여를 바탕으로 서로 존중하고 배려하는 문화예술 활동을 이어 갑니다.</p></section>
 <div class="mp-ending">친구의 도전을 응원하고, 함께 질서를 지키며<br><strong>우리의 공연 문화를 이어 갑니다.</strong></div><a class="direction-next" href="#practice/everyday">← 일상화 활동으로 돌아가기</a><footer class="page-home-footer"><a class="page-home-link" href="#stories">⌂ 홈으로 돌아가기</a></footer></main>
 <dialog class="photo-dialog mp-dialog" aria-label="우리끼리 공연 사진 크게 보기"><button type="button" data-our-close>닫기 ×</button><img alt=""><p></p></dialog>`;
 const album=practiceScreen.querySelector('.mp-album'),img=album.querySelector('img'),dialog=practiceScreen.querySelector('dialog');let n=0;
 const update=step=>{n=(n+step+photos.length)%photos.length;img.src='./assets-our-stage-'+photos[n][1]+'.webp';img.alt=photos[n][0]+' — 공연을 관람하는 학생들';album.querySelector('.mp-caption').textContent=photos[n][0];album.querySelector('.mp-count').textContent=(n+1)+' / '+photos.length;syncThumbs(n);};
 const syncThumbs=bindAlbumThumbnails(album,photos.map(p=>[`./assets-our-stage-${p[1]}.webp`,p[0]]),i=>update(i-n),0);
 album.querySelector('[data-our-prev]').onclick=()=>update(-1);album.querySelector('[data-our-next]').onclick=()=>update(1);
 album.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();update(e.key==='ArrowLeft'?-1:1);}});
 album.querySelector('[data-our-photo]').onclick=()=>{dialog.querySelector('img').src=img.src;dialog.querySelector('img').alt=img.alt;dialog.querySelector('p').textContent=photos[n][0];dialog.showModal();};
 dialog.querySelector('[data-our-close]').onclick=()=>dialog.close();dialog.onclick=e=>{if(e.target===dialog)dialog.close();};
 window.scrollTo(0,0);practiceScreen.querySelector('h1').focus({preventScroll:true});document.title='우리끼리 공연 · 필봉초 RAS';
}

