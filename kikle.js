'use strict';
const kikleAlbums={
 rope:{name:'줄넘기',captions:['함께 몸을 풀며 도전을 준비해요','친구들과 함께 줄넘기 도전','체육관에 모여 힘차게 뛰어요','끝까지 함께한 줄넘기 시간','화면의 타이머와 함께 도전해요','영상을 보며 함께 몸풀기','키클 줄넘기 챌린지를 소개해요','영상으로 알아보는 독서·예술·스포츠']},
 ttakji:{name:'딱지치기',captions:['내가 꾸민 딱지를 들고 도전해요','친구들과 딱지 넘기기를 즐겨요','알록달록 딱지를 들고 함께','집중해서 딱지 넘기기에 도전','체육관에 모인 우리의 딱지']},
 reading:{name:'독서퀴즈',captions:['책 속 이야기를 떠올리며 퀴즈 도전','태블릿으로 참여하는 독서퀴즈','생각하며 O·X를 골라요','퀴즈와 생각 질문이 있는 복도','상대방을 존중하는 말을 생각해요']},
 gifts:{name:'상품 배부',captions:['지원단 학생들이 직접 건네는 상품','도전을 마친 친구들과 나누는 기쁨','상품 교환 장소에서 친구들을 맞이하는 학생들','RAS 인증 스티커와 상품을 들고 함께 기념해요','도전을 마친 기쁨을 친구와 함께 나눠요']}
};
function kikleGallery(key){const a=kikleAlbums[key];return `<div class="kk-gallery mp-album" data-kk-album="${key}" aria-label="${a.name} 사진 갤러리"><div class="side-photo-stage"><button type="button" class="side-photo-arrow" data-prev aria-label="이전 ${a.name} 사진">←</button><button type="button" class="mp-photo" data-photo aria-label="${a.name} 사진 크게 보기"><img src="./assets-kikle-${key}-1.webp" alt="${a.captions[0]}" loading="lazy"></button><button type="button" class="side-photo-arrow" data-next aria-label="다음 ${a.name} 사진">→</button></div><div class="mp-controls"><p class="mp-caption">${a.captions[0]}</p><span class="mp-count" aria-live="polite">1 / ${a.captions.length}</span></div></div>`;}
function kiklePoster(file,title){return `<button type="button" class="kk-poster" data-kk-poster="${file}" aria-label="${title} 크게 보기"><img src="./assets-kikle-${file}.webp" alt="${title}" loading="lazy"><span>${title} ↗</span></button>`;}
function kikleVideo(file,title){return `<details class="kk-video"><summary>${title} 보기 <span aria-hidden="true">▶</span></summary><video controls playsinline preload="none" poster="./assets-kikle-videos-${file}.jpg" aria-label="${title}"><source data-src="./assets-kikle-videos-${file}.mp4" type="video/mp4">영상 재생을 지원하는 브라우저에서 열어 주세요.</video><a href="./assets-kikle-videos-${file}.mp4" target="_blank" rel="noopener">영상만 크게 열기 ↗</a></details>`;}
function renderKikle(){
 practiceScreen.hidden=false;
 practiceScreen.innerHTML=`<header class="direction-header"><a href="#practice/everyday">← 일상화 활동</a><span>02 · 필봉에서 펼치는 실천</span></header>
 <main class="direction-main mp-main kk-main"><nav class="direction-tabs" aria-label="실천 경로"><a href="#practice">실천 한눈에 보기</a><a href="#practice/everyday">일상화</a><a href="#practice/everyday/kikle" aria-current="page">키클타임 한마당</a></nav>
 <div class="direction-title"><p>학생이 준비하고 · 일상에서 즐기는 RAS</p><h1 tabindex="-1">우리가 준비한,<br><em>함께 즐기는 한마당</em></h1><p class="mp-subtitle">필봉 RAS 키클타임 한마당</p></div>
 <div class="mp-facts"><div><span>활동 기간</span><b>2026. 10. 26.~11. 6.</b></div><div><span>함께한 시간</span><b>키클타임 · 중간놀이 20분</b></div><div><span>참여 대상</span><b>전 학년 희망 학생</b></div></div>
 ${tigerGuide('학생들이 회의에서 <strong>R·A·S 세 분야를 모두 즐기자</strong>고 제안했어요.<br>종목을 정하는 순간부터 상품 배부까지, 학생들이 함께 만든 한마당입니다.')}
 <nav class="kk-jump" aria-label="한마당 이야기 바로 가기"><a href="#kk-start" data-kk-jump>학생들의 준비</a><a href="#kk-rope" data-kk-jump>S 줄넘기</a><a href="#kk-ttakji" data-kk-jump>A 딱지치기</a><a href="#kk-reading" data-kk-jump>R 독서퀴즈</a><a href="#kk-finish" data-kk-jump>함께한 마무리</a></nav>
 <section class="mp-section" id="kk-start"><p class="mp-eyebrow">학생 주도 · 함께 정하고 준비하기</p><h2>학생들의 생각에서 시작했어요</h2><p class="mp-intro">6학년 활동 지원단을 모집하고 학생들과 회의를 열어 종목을 정했습니다. 독서·예술·스포츠를 모두 담고 싶다는 의견이 세 가지 도전으로 이어졌습니다.</p>
 <ol class="kk-process"><li><b>01</b><h3>지원단 모집</h3><p>행사 준비와 진행에 참여할 학생들을 모집했어요.</p></li><li><b>02</b><h3>학생 회의</h3><p>학생들이 의견을 나누며 R·A·S 종목을 정했어요.</p></li><li><b>03</b><h3>미리 알리기</h3><p>행사 일주일 전, 홍보물로 활동과 일정을 안내했어요.</p></li><li><b>04</b><h3>함께 운영하기</h3><p>안내한 일정에 따라 도전을 진행하고 상품도 직접 나누었어요.</p></li></ol>
 <div class="kk-materials kk-notices"><h3 class="kk-materials-title">키클타임 한마당 안내문</h3><div class="kk-posters">${kiklePoster('recruit','RAS 활동 지원단 모집 안내')}${kiklePoster('announcement','키클한마당 활동 안내')}${kiklePoster('rewards','키클한마당 상품 배부 안내')}</div></div></section>
 <section class="mp-section kk-activity" id="kk-rope" style="--kk-color:#318565;--kk-soft:#e9f4e8"><p class="kk-label"><b>S</b> 스포츠</p><h2>함께 뛰며 도전하는 줄넘기</h2><p class="mp-intro">RAS 활동 안내 영상을 함께 보며 독서·예술·스포츠를 이해하고, 몸풀기 후 3분 줄넘기 미션에 도전했습니다. 화면의 타이머와 함께 친구들이 힘차게 뛰었습니다.</p><p class="kk-schedule">10. 26. 1~2학년 · 10. 27. 3~4학년 · 10. 28. 5~6학년<br>체육관</p>${kikleGallery('rope')}<div class="kk-media">${kikleVideo('rope-guide','줄넘기 활동 안내 영상')}${kikleVideo('rope-timer','줄넘기 타이머 영상')}<p class="kk-small">활동 때 사용한 1학년용 영상입니다.</p></div></section>
 <section class="mp-section kk-activity" id="kk-ttakji" style="--kk-color:#c25c49;--kk-soft:#fff0e9"><p class="kk-label"><b>A</b> 예술문화</p><h2>내가 꾸민 딱지로 넘기기 도전!</h2><p class="mp-intro">교실에서 접고 꾸민 딱지를 들고 체육관에 모였습니다. 직접 만든 딱지로 넘기기에 도전하며, 예술 활동을 친구들과 즐기는 놀이로 이어 갔습니다.</p><p class="kk-schedule">10. 29. 1~3학년 · 10. 30. 4~6학년<br>체육관</p>${kikleGallery('ttakji')}<div class="kk-media">${kikleVideo('ttakji-guide','딱지치기 활동 안내 영상')}</div></section>
 <section class="mp-section kk-activity" id="kk-reading" style="--kk-color:#2686a4;--kk-soft:#e8f4fa"><p class="kk-label"><b>R</b> 독서</p><h2>읽은 이야기를 떠올리며 독서퀴즈</h2><p class="mp-intro">학년별 지정 도서를 읽고, 복도에 마련된 태블릿으로 독서퀴즈에 참여했습니다. ‘생각 질문’도 함께 제시해 책 속 이야기를 생활과 연결하고 친구와 생각을 나눌 수 있도록 했습니다.</p><p class="kk-schedule">11. 4. 1~2학년 · 11. 5. 3~4학년 · 11. 6. 5~6학년<br>각 학년 중앙 복도</p>${kikleGallery('reading')}</section>
 <section class="mp-section" id="kk-finish"><p class="mp-eyebrow">도전의 기쁨 · 학생들의 손으로 마무리</p><h2>상품 배부까지, 우리가 함께했어요</h2><p class="mp-intro">세 가지 도전에 성공하며 모은 R·A·S 인증 스티커. 스티커 3종을 모두 모은 학생들에게 라스 지원단 학생들이 직접 상품을 배부하며 한마당을 마무리했습니다.</p><div class="kk-stickers" aria-label="독서 예술 스포츠 세 가지 인증"><span class="kk-r">R 독서퀴즈</span><span class="kk-a">A 딱지치기</span><span class="kk-s">S 줄넘기</span><b>세 가지 도전 → 상품 교환</b></div><p class="kk-schedule">상품 배부 · 2026. 11. 16. (월) · 2층 중앙 복도</p>${kikleGallery('gifts')}</section>
 <section class="mp-section kk-press"><div><p class="mp-eyebrow">언론에 소개된 한마당</p><h2>학교 일상 속 RAS 이야기</h2><p class="mp-intro">학생 주도로 운영한 키클타임 한마당이 화성저널에 소개되었습니다.</p></div><a href="https://www.hsj.co.kr/news/articleView.html?idxno=56728" target="_blank" rel="noopener">화성저널 기사 보기 ↗</a></section>
 <div class="mp-ending">우리의 생각으로 준비하고, 함께 즐기고,<br><strong>마지막까지 우리 손으로.</strong></div><a class="direction-next" href="#practice/everyday">← 일상화 활동으로 돌아가기</a><footer class="page-home-footer"><a class="page-home-link" href="#stories">⌂ 홈으로 돌아가기</a></footer></main>
 <dialog class="photo-dialog mp-dialog" aria-label="키클타임 한마당 자료 크게 보기"><button type="button" data-kk-close>닫기 ×</button><img alt=""><p></p></dialog>`;
 const dialog=practiceScreen.querySelector('dialog');
 const enlarge=(src,caption)=>{dialog.querySelector('img').src=src;dialog.querySelector('img').alt=caption;dialog.querySelector('p').textContent=caption;dialog.showModal();};
 practiceScreen.querySelector('[data-kk-close]').onclick=()=>dialog.close();
 dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
 practiceScreen.querySelectorAll('[data-kk-jump]').forEach(a=>a.onclick=e=>{e.preventDefault();practiceScreen.querySelector(a.getAttribute('href')).scrollIntoView({behavior:'smooth'});});
 practiceScreen.querySelectorAll('[data-kk-poster]').forEach(b=>b.onclick=()=>enlarge(`./assets-kikle-${b.dataset.kkPoster}.webp`,b.querySelector('img').alt));
 practiceScreen.querySelectorAll('[data-kk-album]').forEach(album=>{
  const key=album.dataset.kkAlbum,a=kikleAlbums[key],photo=album.querySelector('[data-photo]'),img=photo.querySelector('img');let index=0;
  const update=step=>{index=(index+step+a.captions.length)%a.captions.length;img.src=`./assets-kikle-${key}-${index+1}.webp`;img.alt=a.captions[index];album.querySelector('.mp-caption').textContent=a.captions[index];album.querySelector('.mp-count').textContent=`${index+1} / ${a.captions.length}`;syncThumbs(index);};
 const syncThumbs=bindAlbumThumbnails(album,a.captions.map((caption,i)=>[`./assets-kikle-${key}-${i+1}.webp`,caption]),i=>update(i-index),0);
  album.querySelector('[data-prev]').onclick=()=>update(-1);album.querySelector('[data-next]').onclick=()=>update(1);photo.onclick=()=>enlarge(img.src,a.captions[index]);
  album.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();update(e.key==='ArrowLeft'?-1:1);}});
 });
 practiceScreen.querySelectorAll('.kk-video').forEach(d=>d.addEventListener('toggle',()=>{const video=d.querySelector('video'),source=video.querySelector('source');if(d.open&&!source.src){source.src=source.dataset.src;video.load();}if(!d.open)video.pause();}));
 practiceScreen.querySelectorAll('video').forEach(v=>v.addEventListener('play',()=>practiceScreen.querySelectorAll('video').forEach(other=>{if(other!==v)other.pause();})));
 window.scrollTo(0,0);practiceScreen.querySelector('h1').focus({preventScroll:true});document.title='키클타임 한마당 · 필봉초 RAS';
}
