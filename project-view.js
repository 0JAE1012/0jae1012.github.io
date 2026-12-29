function projectView(i,name,org,role,story,notes,titlesById,refs){
 const [summary,work,outcome]=story
 const period=projectData[i][0],year=period.match(/\d{4}/)[0],brief=story.length===1
 const pictures={'iot-apps':'studies/apps.jpg','can-dataset':'studies/state.jpg','medical-gan':'originals/gan.jpg','video-benchmark':'originals/edge.png',sharp:'originals/sharp_ben_scene.jpg','digital-key-survey':'studies/ksae3.png','keyless-entry':i===3?'csur/2.png':'csur/3.png',sendmessage:'studies/lab.jpg','iot-delay':'studies/delay.jpg','patent-iot':'patents/iot.png','can-intervals':'originals/frame.jpg','channel-sounding':'figures/4.png'}
 const link=(id,label)=>`<button data-project="${id}">${label}</button>`
 const all=t('All projects','연구 과제 목록')
 const contribution=t('My contribution','수행 내용'),results=t('Research outcomes','연구 성과')
 const related=brief?t('Related work in my portfolio','관련 연구 경험'):t('Related research','관련 연구')
 const menu=(brief?'':link('project-work',contribution)+link('project-results',results))+(notes.length?link('project-notes',related):'')
 const context={
  10:t('In a separate study at Hallym University, I implemented a classifier using CAN identifiers and frame arrival intervals. Combining both features produced the highest AUC across three types of anomalies. The paper received an Outstanding Paper Award at the 2022 KIISC Winter Conference.','한림대학교에서 진행한 별도 연구에서 CAN 식별자의 순서와 프레임 도착 간격을 이용한 분류기를 구현했습니다. 세 가지 이상 유형을 평가한 결과 두 특징을 함께 사용했을 때 AUC가 가장 높았습니다. 이 논문은 2022년 한국정보보호학회 동계학술대회 우수논문상을 받았습니다.'),
  12:t('In a separate first-author survey, I compared automotive digital key generations by wireless technology and access procedure. I presented the review at the 2025 KSAE Spring Conference.','별도의 제1저자 논문에서 자동차 디지털 키 세대별로 사용하는 무선 기술과 차량 출입 절차를 비교했습니다. 키의 유효성 확인과 거리 측정을 구분해 정리하고 2025년 한국자동차공학회 춘계학술대회에서 발표했습니다.'),
  13:t('In separate work on in-vehicle communications, I co-authored a study on building and analyzing a CAN dataset. We examined how the mix of periodic and event-driven messages affects evaluation. The paper received the Best Poster Award at MobiSec 2023.','차량 내부 통신을 다룬 별도 연구에서 CAN 데이터셋 구축과 분석에 공저자로 참여했습니다. 주기적으로 전송되는 메시지와 특정 상황에서만 발생하는 메시지를 함께 고려해 탐지 성능을 평가할 수 있도록 데이터셋을 확장했습니다. 이 연구는 MobiSec 2023 최우수 포스터상을 받았습니다.')
 }[i]
 return `<div class="csPaper studyPaper projectPaper">
 <section class="csLead"><div class="csVenue"><b>${t('Research project','연구 과제')}</b>${period}${i===0?' / RS-2026-25616457':''}</div>
 <h1>${name}</h1>${brief?'':`<p>${summary}</p>`}
 <div class="prBy">${org}<span>${role}</span></div>
 <div class="csLinks"><a href="#projects">← ${all}</a>${menu}</div></section>
 <div class="layout"><aside><strong>${year} / ${t('Projects','연구 과제')}</strong>${menu}<a href="#projects">← ${all}</a></aside>
 <article class="page projectStory">
 ${brief?`<h2 class="studyOverview">${t('Research goal','연구 목표')}</h2><p>${summary}</p>`:
 `<section id="project-work"><h2 class="studyOverview">${contribution}</h2><p>${work}</p></section>
 <section id="project-results"><h2>${results}</h2><p>${outcome}</p></section>`}
 ${notes.length?`<h2 id="project-notes">${related}</h2>${context?`<p>${context}</p>`:''}
 <div class="prResearch">${notes.map(key=>`<figure><button class="enlarge" aria-label="${t('Enlarge','그림 확대')} ${titlesById[key]}"><img src="${pictures[key]}" alt="${titlesById[key]}"><span>⤢</span></button><figcaption><a class="blue" href="#${key}">${titlesById[key]} →</a></figcaption></figure>`).join('')}</div>`:''}
 ${refs?`<div class="prRef">${refs.map(([url,title])=>`<a class="blue" href="${url}">${title} ↗</a>`).join("　")}</div>`:""}
 <div class="prEnd"><a href="#projects">← ${all}</a></div></article></div></div>`
}
function wireProject(){
 document.querySelectorAll('.projectPaper [data-project]').forEach(b=>b.onclick=()=>jumpTo(document.getElementById(b.dataset.project)))
}
