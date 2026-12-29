function projectView(i,name,org,role,story,notes,titlesById,refs){
 const [summary,work,outcome]=story
 const period=projectData[i][0],year=period.match(/\d{4}/)[0],brief=story.length===1
 const pictures={'video-benchmark':'originals/edge.png',sharp:'originals/sharp_ben_scene.jpg','digital-key-survey':'studies/ksae3.png','keyless-entry':i===3?'csur/2.png':'csur/3.png',sendmessage:'studies/lab.jpg','iot-delay':'studies/delay.jpg','patent-iot':'patents/iot.png','can-intervals':'originals/frame.jpg','channel-sounding':'figures/4.png'}
 const link=(id,label)=>`<button data-project="${id}">${label}</button>`
 const all=t('All projects','연구 과제 목록')
 const contribution=t('My contribution','수행 내용'),results=t('Research outcomes','연구 성과')
 const menu=brief?'':link('project-work',contribution)+link('project-results',results)+(notes.length?link('project-notes',t('Related research','관련 연구')):'')
 return `<div class="csPaper studyPaper projectPaper">
 <section class="csLead"><div class="csVenue"><b>${t('Research project','연구 과제')}</b>${period}${i===0?' / RS-2026-25616457':''}</div>
 <h1>${name}</h1>${brief?'':`<p>${summary}</p>`}
 <div class="prBy">${org}<span>${role}</span></div>
 <div class="csLinks"><a href="#projects">← ${all}</a>${menu}</div></section>
 <div class="layout"><aside><strong>${year} / ${t('Projects','연구 과제')}</strong>${menu}<a href="#projects">← ${all}</a></aside>
 <article class="page projectStory">
 ${brief?`<h2 class="studyOverview">${t('Research goal','연구 목표')}</h2><p>${summary}</p>
 <div class="prRef">${refs?refs.map(([url,title])=>`<a class="blue" href="${url}">${title} ↗</a>`).join('　'):t('Scope summarized from the project title.','과제명을 바탕으로 연구 범위를 요약했습니다.')}</div>`:
 `<section id="project-work"><h2 class="studyOverview">${contribution}</h2><p>${work}</p></section>
 <section id="project-results"><h2>${results}</h2><p>${outcome}</p></section>`}
 ${notes.length?`<h2 id="project-notes">${t('Related research','관련 연구')}</h2>
 <div class="prResearch">${notes.map(key=>`<figure><button class="enlarge" aria-label="${t('Enlarge','그림 확대')} ${titlesById[key]}"><img src="${pictures[key]}" alt="${titlesById[key]}"><span>⤢</span></button><figcaption><a class="blue" href="#${key}">${titlesById[key]} →</a></figcaption></figure>`).join('')}</div>`:''}
 <div class="prEnd"><a href="#projects">← ${all}</a></div></article></div></div>`
}
function wireProject(){
 document.querySelectorAll('.projectPaper [data-project]').forEach(b=>b.onclick=()=>jumpTo(document.getElementById(b.dataset.project)))
}
