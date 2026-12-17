'use strict';
const campaignAlbums={
 welcome:{name:'즐거운 등굣길',photos:[['20261104_083232','비눗방울과 풍선이 반겨 주는 아침'],['20261104_082758','캠페인에 참여하며 학교로 향하는 학생들']]},
 leaders:{name:'학생자치회 홍보',photos:[['20261104_081530','피켓을 들고 등굣길에서 만나는 학생자치회'],['20261104_082101','독서·예술문화·스포츠를 알리는 피켓'],['20261104_084519','함께 전하는 폰 OFF! 라스 ON!']]},
 pledge:{name:'서약과 나눔',photos:[['20261104_081723','참여 방법을 안내하는 학생자치회'],['20261104_083510','참여한 친구에게 건네는 기념품'],['20261104_084200','학생들의 다짐과 생각을 기다리는 자리']]}
};
function campaignGallery(key){
 const a=campaignAlbums[key],p=a.photos[0];
 return `<div class="kk-gallery mp-album" data-campaign-album="${key}" aria-label="${a.name} 사진 갤러리"><div class="side-photo-stage"><button class="side-photo-arrow" type="button" data-prev aria-label="이전 ${a.name} 사진">←</button><button class="mp-photo" type="button" data-photo aria-label="${a.name} 사진 크게 보기"><img src="./assets-campaign-${p[0]}.webp" alt="${p[1]}" loading="lazy"></button><button class="side-photo-arrow" type="button" data-next aria-label="다음 ${a.name} 사진">→</button></div><div class="mp-controls"><p class="mp-caption">${p[1]}</p><span class="mp-count" aria-live="polite">1 / ${a.photos.length}</span></div></div>`;
}
function renderCampaign(){
 practiceScreen.hidden=false;
 const activities=[['버블 환영','비눗방울 속에서 즐겁게 등교해요.'],['풍선 나눔','풍선을 나누며 라스 활동을 소개해요.'],['폰프리 서약','스스로 폰프리 실천을 약속해요.'],['기념품 증정','다짐에 참여한 친구에게 기념품을 건네요.'],['라스 소통함','학교에서 하고 싶은 라스 활동을 제안해요.'],['피켓·머리띠 홍보','폰 OFF! 라스 ON!을 함께 알려요.']];
 practiceScreen.innerHTML=`<header class="direction-header"><a href="#practice/everywhere">← 전면화 활동</a><span>02 · 필봉에서 펼치는 실천</span></header>
 <main class="direction-main mp-main kk-main campaign-main"><nav class="direction-tabs" aria-label="실천 경로"><a href="#practice">실천 한눈에 보기</a><a href="#practice/everywhere">전면화</a><a href="#practice/everywhere/campaign" aria-current="page">등굣길 캠페인</a></nav>
 <div class="direction-title"><p>학생자치회와 함께 · 등굣길에서 시작하는 실천</p><h1 tabindex="-1">폰 OFF!<br><em>라스 ON!</em></h1><p class="mp-subtitle">필봉 RAS 등굣길 캠페인</p></div>
 <div class="mp-facts"><div><span>캠페인 날짜</span><b>2026. 11. 4. (수)</b></div><div><span>함께하는 시간</span><b>아침 등교 시간</b></div><div><span>만나는 곳</span><b>정문~중앙현관 등굣길</b></div></div>
 ${tigerGuide('즐거운 등굣길에서 <strong>스마트폰을 내려놓고 R·A·S를 즐기는 약속</strong>을 나눴어요.<br>필봉라스자치회와 학생자치회가 함께 캠페인을 이끌었습니다.')}
 <section class="mp-section"><p class="mp-eyebrow">안내장 · 여섯 가지 참여 활동</p><h2>등굣길에 함께 외쳐요</h2><p class="mp-intro">버블 환영과 풍선 나눔으로 친구들을 맞이하고, 폰프리 서약과 라스 활동 제안을 받았습니다. 안내장을 통해 부모님도 함께 등교하며 캠페인에 참여할 수 있도록 알렸습니다.</p>
 <div class="campaign-overview"><button type="button" class="campaign-poster" data-campaign-enlarge aria-label="등굣길 캠페인 안내장 크게 보기"><img src="./assets-campaign-poster.webp" alt="폰 OFF! 라스 ON! 등굣길 캠페인 안내장. 11월 4일 수요일 8:20~8:50, 정문부터 중앙현관. 버블 환영, 풍선 나눔, 폰프리 서약, 기념품 증정, 라스 소통함, 피켓 홍보." loading="lazy"><span>캠페인 안내장 ↗</span></button><div class="campaign-activities">${activities.map(([title,body],i)=>`<article><b>0${i+1}</b><h3>${title}</h3><p>${body}</p></article>`).join('')}</div></div></section>
 <section class="mp-section"><p class="mp-eyebrow">환영 · 학교에 오는 즐거움</p><h2>비눗방울과 풍선으로 반기는 아침</h2><p class="mp-intro">등굣길에 펼쳐진 비눗방울과 알록달록한 풍선. 친구들과 함께 즐기는 경험으로 하루를 열며 라스 활동에 대한 관심을 나눴습니다.</p>${campaignGallery('welcome')}</section>
 <section class="mp-section"><p class="mp-eyebrow">학생 주도 · 우리가 전하는 라스</p><h2>학생자치회가 앞장서서 알려요</h2><p class="mp-intro">학생들이 피켓과 머리띠로 ‘폰 OFF! 라스 ON!’을 알렸습니다. 독서, 그림 그리기와 악기 연주, 운동장에서의 스포츠처럼 학교 일상에서 즐길 수 있는 활동을 소개했습니다.</p>${campaignGallery('leaders')}</section>
 <section class="mp-section"><p class="mp-eyebrow">다짐과 나눔 · 스스로 선택하는 실천</p><h2>폰프리를 약속하고, 마음을 나눠요</h2><p class="mp-intro">폰프리 서약을 통해 실천을 다짐하고, 참여한 학생들에게 기념품을 나누었습니다. 학생자치회는 참여 방법을 안내하며 친구들의 다짐과 생각을 모았습니다.</p>${campaignGallery('pledge')}</section>
 <section class="mp-section campaign-ideas"><p class="mp-eyebrow">라스 소통함 · 다음 활동의 시작</p><h2>“학교에서 이런 활동을 하고 싶어요!”</h2><p class="mp-intro">학생들이 하고 싶은 라스 활동을 포스트잇에 적어 독서·예술문화·스포츠 영역에 붙였습니다. 책 읽기, 그림 그리기, 축구와 수영 등 다양한 바람이 소통함에 모였습니다.</p>
 <figure class="campaign-board"><button type="button" data-campaign-enlarge aria-label="라스 소통함 사진 크게 보기"><img src="./assets-campaign-20261104_102507.webp" alt="독서·예술문화·스포츠 영역에 학생들의 활동 제안 포스트잇이 붙은 필봉 라스 소통함" loading="lazy"></button><figcaption>하고 싶은 라스 활동을 직접 적어 모은 학생들의 제안</figcaption></figure>
 <p class="campaign-note">운영계획에서는 모인 학생 건의를 다음 폰프리·라스 활동 기획에 반영하도록 했습니다.</p></section>
 <div class="mp-ending">등굣길에서 나눈 작은 약속이<br><strong>일상 속 라스 활동으로 이어지도록.</strong></div><section class="mp-section kk-press campaign-news" aria-labelledby="campaign-news-title"><div><p class="mp-eyebrow">언론에 소개된 캠페인</p><h2 id="campaign-news-title">폰 OFF! 라스 ON! 캠페인 이야기</h2><p class="mp-intro">폰 OFF! 라스 ON! 캠페인의 이야기를 신문기사로도 만나 보세요.</p></div><a href="https://www.hsj.co.kr/news/articleView.html?idxno=56885" target="_blank" rel="noopener noreferrer">화성저널 기사 보기 ↗</a></section><a class="direction-next" href="#practice/everywhere">← 전면화 활동으로 돌아가기</a><footer class="page-home-footer"><a class="page-home-link" href="#stories">⌂ 홈으로 돌아가기</a></footer></main>
 <dialog class="photo-dialog mp-dialog" aria-label="캠페인 자료 크게 보기"><button type="button" data-campaign-close>닫기 ×</button><img alt=""><p></p></dialog>`;
 const dialog=practiceScreen.querySelector('dialog');
 const enlarge=(src,alt)=>{dialog.querySelector('img').src=src;dialog.querySelector('img').alt=alt;dialog.querySelector('p').textContent=alt;dialog.showModal();};
 dialog.querySelector('[data-campaign-close]').onclick=()=>dialog.close();dialog.onclick=e=>{if(e.target===dialog)dialog.close();};
 practiceScreen.querySelectorAll('[data-campaign-enlarge]').forEach(b=>b.onclick=()=>{const img=b.querySelector('img');enlarge(img.src,img.alt);});
 practiceScreen.querySelectorAll('[data-campaign-album]').forEach(album=>{
  const a=campaignAlbums[album.dataset.campaignAlbum],img=album.querySelector('img');let n=0;
  const update=step=>{n=(n+step+a.photos.length)%a.photos.length;img.src='./assets-campaign-'+a.photos[n][0]+'.webp';img.alt=a.photos[n][1];album.querySelector('.mp-caption').textContent=a.photos[n][1];album.querySelector('.mp-count').textContent=(n+1)+' / '+a.photos.length;syncThumbs(n);};
 const syncThumbs=bindAlbumThumbnails(album,a.photos.map(p=>[`./assets-campaign-${p[0]}.webp`,p[1]]),i=>update(i-n),0);
  album.querySelector('[data-prev]').onclick=()=>update(-1);album.querySelector('[data-next]').onclick=()=>update(1);album.querySelector('[data-photo]').onclick=()=>enlarge(img.src,img.alt);
  album.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();update(e.key==='ArrowLeft'?-1:1);}});
 });
 window.scrollTo(0,0);practiceScreen.querySelector('h1').focus({preventScroll:true});document.title='등굣길 캠페인 · 필봉초 RAS';
}

