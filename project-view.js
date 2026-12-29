// The explanations describe the scope of each project, not additional reported results.
function projectConcepts(i){
 const rows=[
 [
 ['무선 접속망','Radio access network','단말과 이동통신망을 무선으로 연결하는 구간입니다.','This part of the network connects devices over the air.','연구가 다루는 통신 구간은?','Which part of the network is in scope?'],
 ['기준 신호','Reference signal','수신기가 무선 채널의 상태를 파악하는 데 쓰는 신호입니다.','A receiver uses this signal to estimate channel conditions.','수신기가 채널 상태를 파악할 때 쓰는 것은?','What helps a receiver assess channel conditions?'],
 ['보호 기술','Signal protection','위협 분석 결과를 바탕으로 기준 신호의 신뢰성을 지키는 것이 목표입니다.','The goal is to preserve signal reliability using the findings of the threat analysis.','위협 분석 이후 개발하려는 것은?','What does the project aim to develop after analyzing threats?']],
 [
 ['실행 장비','Hardware','데스크톱과 Jetson Orin Nano에서 같은 평가 방법을 비교했습니다.','The benchmark compares desktop and Jetson Orin Nano results.','데스크톱에서 Jetson으로 바꾸면 달라지는 것은?','What changes when moving from desktop to Jetson?'],
 ['연산 정밀도','Precision','FP32, FP16, INT8로 설정을 바꾸면 같은 모델도 출력이 달라질 수 있습니다.','FP32, FP16 and INT8 can produce different outputs for the same model.','FP32와 INT8은 어떤 조건의 차이일까요?','Which setting distinguishes FP32 and INT8?'],
 ['깊이 추정','Depth estimation','SHARP 연구는 단일 카메라 영상에서 차량과 배경이 얼마나 구분되는지 살폈습니다.','SHARP examines the separation of a vehicle and its background in a predicted depth map.','SHARP에서 평가한 영상 처리 과제는?','Which vision task did SHARP evaluate?']],
 [
 ['키 등록','Key enrollment','차량과 사용자의 키가 처음 연결되는 단계입니다.','Enrollment establishes the initial association with a vehicle.','키와 차량을 처음 연결하는 단계는?','Which step links a key to a vehicle for the first time?'],
 ['키 공유','Key sharing','소유자가 다른 사용자에게 사용 권한을 부여하는 과정입니다.','The owner grants another user access.','다른 사용자에게 사용 권한을 주는 단계는?','Which step grants another user access?'],
 ['차량 접근','Vehicle access','무선 거리 측정 기록과 차량 반응을 같은 시간축에서 비교했습니다.','Distance observations and vehicle reactions were compared on a common timeline.','거리 기록과 실제 차량 반응을 대조하는 단계는?','When are distance readings compared with the vehicle response?']],
 [
 ['시험 조건','Test conditions','키 위치, 차량 상태와 거리를 기록해야 차종 간 결과를 비교할 수 있습니다.','Key location, vehicle state and distance make comparisons reproducible.','다른 연구자가 재시험하기 전에 맞춰야 하는 것은?','What should another researcher match before repeating a test?'],
 ['관찰 결과','Observations','무선 기록과 실제 차량 반응을 함께 확인했습니다.','The team reviewed radio records alongside vehicle behavior.','차량의 실제 잠금 상태는 어디에 기록할까요?','Where does the observed lock state belong?'],
 ['비교표','Comparison table','같은 기준으로 차종별 결과를 정리하고 추가 검증 항목을 찾았습니다.','A common format helps identify differences and follow-up checks.','차종별 결과를 한눈에 비교하는 자료는?','Which deliverable puts results from different vehicles side by side?']],
 [
 ['표준 요구사항','Standard requirements','표준 조항에서 직접 근거를 찾을 수 있는 항목입니다.','These items have an explicit basis in the specification.','근거 조항이 명시된 항목은 어디에 속할까요?','Which category has a direct basis in the specification?'],
 ['구현 확인','Implementation checks','실제 제품에서 요구사항이 어떻게 반영됐는지 확인합니다.','These checks ask how the product implements a requirement.','제품에서 기능이 실제로 작동하는지 보는 단계는?','Which step checks behavior on the product?'],
 ['표준 범위 밖','Outside the standard','해당 표준만으로 결론을 내리기 어려운 사항은 별도로 분류합니다.','Questions beyond the specification need a separate basis for review.','표준에서 다루지 않는 항목의 분류는?','Where do questions beyond the scope of the specification belong?']],
 [
 ['버튼 위치','Button location','YOLOv5로 화면에서 버튼이 있는 영역을 찾았습니다.','YOLOv5 located controls in the interface.','화면에서 버튼이 어디에 있는지 나타내는 정보는?','What identifies where a control appears?'],
 ['버튼 문구','Button text','PaddleOCR로 버튼에 표시된 글자를 읽었습니다.','PaddleOCR read the labels on the controls.','PaddleOCR로 얻은 정보는?','What did PaddleOCR read?'],
 ['통신 기록','Communication log','화면 전환과 실제 메시지 전달을 구분하기 위해 앱 실행 시점과 대조했습니다.','The team compared message timing with app events to distinguish local changes from communication.','화면 변화 외에 메시지 발생 여부를 보여 주는 자료는?','Which record shows whether a message accompanied a screen change?']],
 [
 ['사용자 동작','User action','사용자가 앱을 조작한 시각을 관찰의 출발점으로 삼습니다.','The time of an interaction gives the observation a starting point.','앱에서 스위치를 누르는 것은?','What does tapping a switch represent?'],
 ['기록 동기화','Time alignment','Wi-Fi와 Bluetooth 기록의 시간을 맞춰 같은 동작에 대응하는 흐름을 살핍니다.','Aligning Wi-Fi and Bluetooth records connects observations across two radios.','서로 다른 통신 기록을 같은 시간축에 놓는 과정은?','What places both radio logs on a shared timeline?'],
 ['기기 응답','Device response','앱에 표시된 상태와 실제 기기 동작을 구분합니다.','A physical response can occur after the app updates.','실제 조명이 켜지는 것은 어느 단계일까요?','Which stage includes the lamp actually lighting up?']],
 [
 ['ID 순서','ID sequence','어떤 식별자가 어떤 순서로 나타났는지 기록합니다.','This feature captures the order of identifiers.','A, B, A처럼 나타나는 특징은?','Which feature can be written as A, B, A?'],
 ['도착 간격','Time gap','연속된 두 프레임이 도착한 시각의 차이입니다.','Subtract consecutive arrival times to obtain this feature.','두 프레임이 10 ms와 16 ms에 도착했다면 6 ms는 무엇일까요?','Frames arrive at 10 and 16 ms. What does 6 ms represent?'],
 ['두 특징 결합','Combined features','이 연구에서는 순서와 시간 정보를 함께 쓸 때 AUC가 가장 높았습니다.','Using order and timing together yielded the highest AUC in this study.','이 실험에서 AUC가 가장 높은 조건은?','Which setting achieved the highest AUC here?']],
 [
 ['거리 측정','Ranging','상용 플랫폼 4종의 거리 오차를 비교했습니다.','The study compared ranging errors across four commercial platforms.','IEEE Access에서 네 플랫폼으로 비교한 것은?','What was compared across four platforms in IEEE Access?'],
 ['문헌 분석','Literature review','차량 접근 시스템을 다룬 문헌 103편을 검토했습니다.','The survey examined 103 publications on vehicle access.','ACM Computing Surveys에서 103편을 검토한 방법은?','Which method examined 103 publications in ACM Computing Surveys?'],
 ['신원 확인','Identity verification','통신 상대가 누구인지와 어느 위치에 있는지는 별개의 질문입니다.','Who is communicating and where they are require different evidence.','통신 상대가 누구인지 판단하는 과정은?','What establishes who is communicating?']],
 [
 ['실험 연구','Experiments','거리와 환경, 이동 여부를 바꿔 오차를 비교했습니다.','The study varied distance, environment and movement to compare errors.','정지 상태와 이동 상태의 오차를 직접 비교한 방법은?','Which approach directly compares static and moving measurements?'],
 ['서베이 연구','Survey','기존 연구를 시스템 구조와 통신 단계별로 분류했습니다.','Prior work was organized by architecture and communication stage.','기존 문헌을 통신 단계별로 분류한 방법은?','Which approach grouped prior work by communication stage?'],
 ['공동 지원','Shared support','융합보안대학원과 V2X 과제가 두 논문을 함께 지원했습니다.','Both papers acknowledge the graduate program and the V2X project.','두 과제와 두 논문의 관계는?','How did the two projects contribute to both papers?']],
 [
 ['육상','Ground','지상에서 운용하는 무인이동체도 공통 보안 기술의 적용 대상입니다.','The scope includes unmanned systems operating on land.','지상 이동 로봇의 운용 영역은?','Where does a ground robot operate?'],
 ['해상','Maritime','수상에서 운용하는 무인 선박을 예로 들 수 있습니다.','An unmanned surface vessel is an example in this domain.','무인 선박의 운용 영역은?','Which domain includes unmanned vessels?'],
 ['공중','Air','무인 항공기도 공통 보호 및 모니터링 연구 범위에 포함됩니다.','The common protection and monitoring scope includes aerial vehicles.','무인 항공기가 속하는 영역은?','Which domain includes unmanned aircraft?']],
 [
 ['기초 이론','Foundations','정보보호의 기본 원리부터 이해합니다.','The program starts with core information security principles.','정보보호의 기본 원리를 배우는 부분은?','Which part covers basic security principles?'],
 ['보안 실습','Practical work','차량을 주제로 이론을 적용해 보는 과정입니다.','Practical exercises apply the theory to vehicles.','배운 내용을 차량 사례에 직접 적용하는 과정은?','Where do learners apply concepts to vehicle examples?'],
 ['인력 양성','Workforce development','산업 현장에서 차량 보안 문제를 다룰 전문가를 기르는 것이 목표입니다.','The goal is to prepare specialists for automotive security work.','교육과 실습을 연계하는 최종 목표는?','What is the overall aim of combining theory and practice?']],
 [
 ['연구 대상','Research subject','스스로 주행하는 차량과 그 운용 환경을 다룹니다.','The scope covers autonomous vehicles and their operating environment.','자율주행 차량은 과제에서 무엇에 해당할까요?','What role do autonomous vehicles play in the project?'],
 ['연구 수단','Approach','차세대 보안 기술을 연구합니다.','The project studies next-generation security technology.','차세대 보안 기술은 목표를 위한 무엇일까요?','How does the project use security technology?'],
 ['연구 목표','Goal','안전한 자율주행 환경을 구축하는 것이 목적입니다.','The intended outcome is a safer environment for autonomous driving.','안전한 운용 환경을 마련하는 것은 무엇일까요?','What does safer vehicle operation represent?']],
 [
 ['무선 업데이트','Wireless updates','차량이 새 소프트웨어를 전달받는 과정입니다.','This is how vehicles receive new software over the air.','차량에 새 소프트웨어를 전달하는 과정은?','Which process delivers new vehicle software?'],
 ['인공지능 모델','AI models','차량에서 사용하는 학습 모델의 보호도 연구 대상입니다.','Research also covers protection of learned models.','학습된 판단 기능과 관련된 연구 대상은?','Which topic concerns learned functions?'],
 ['차량 내부 통신','In-vehicle links','차량의 제어기들이 메시지를 주고받는 구간입니다.','Controllers communicate with each other inside the vehicle.','차량 제어기 사이의 메시지가 오가는 곳은?','Where do vehicle controllers exchange messages?']],
 [
 ['영상 기록','Video','촬영된 장면에서 당시 주변 상황을 확인하는 자료입니다.','Recorded scenes provide context around an incident.','주변 상황을 장면으로 확인할 자료는?','What shows the surrounding scene?'],
 ['운전 패턴','Driving patterns','시간에 따른 운전 동작의 변화를 살펴봅니다.','Patterns describe how driving behavior changes over time.','운전 동작의 변화를 비교할 자료는?','What describes changes in driving behavior?'],
 ['V2X 기록','V2X logs','차량 외부와 주고받은 통신 기록을 다른 자료와 함께 분석합니다.','External vehicle communications complement the other evidence.','차량 외부와 교환한 통신 내역은?','Which records capture external vehicle communication?']]
 ][i]
 return rows.map(([k,e,kd,ed,kq,eq])=>[t(e,k),t(ed,kd),t(eq,kq)])
}

function projectView(i,name,org,role,q,steps,titles,notes,titlesById,refs){
 const concepts=projectConcepts(i)
 const period=projectData[i][0],year=period.match(/\d{4}/)[0],brief=!steps.length
 const pictures={'video-benchmark':'originals/edge.png',sharp:'originals/sharp_ben_scene.jpg','digital-key-survey':'studies/ksae3.png','keyless-entry':i===3?'csur/2.png':'csur/3.png',sendmessage:'studies/lab.jpg','iot-delay':'studies/delay.jpg','patent-iot':'patents/iot.png','can-intervals':'originals/frame.jpg','channel-sounding':'figures/4.png'}
 const link=(id,label)=>`<button data-project="${id}">${label}</button>`
 const all=t('All projects','연구 과제 목록')
 const menu=link('project-map',t('Explore','핵심 개념'))+link('project-story',brief?t('Goal and role','목표와 역할'):t('Research story','연구 과정'))+(notes.length?link('project-notes',t('Related work','관련 연구')):'')+link('note-review',t('Quick check','이해 확인'))
 return `<div class="csPaper studyPaper projectPaper">
 <section class="csLead"><div class="csVenue"><b>${t('Research project','연구 과제')}</b>${period}${i===0?' / RS-2026-25616457':''}</div>
 <h1>${name}</h1><p>${q}</p>
 <div class="prBy">${org}<span>${role}</span></div>
 <div class="csLinks"><a href="#projects">← ${all}</a>${menu}</div></section>
 <section id="project-map" class="csGallery prMap">
 <div class="prMapHead"><strong>${t('Explore the project','과제 핵심 개념')}</strong><span>${t('Choose a topic','항목을 선택해 보세요')}</span></div>
 <div class="prTopics">${concepts.map(([label],n)=>`<button aria-pressed="false" aria-controls="project-read"><small>0${n+1}</small>${label}</button>`).join('')}</div>
 <div id="project-read" aria-live="polite"></div></section>
 <div class="layout"><aside><strong>${year} / ${t('Projects','연구 과제')}</strong>${menu}<a href="#projects">← ${all}</a></aside>
 <article class="page projectStory"><section id="project-story">
 ${brief?`<h2 class="studyOverview">${t('Goal and role','연구 목표와 역할')}</h2><p>${q}</p><p class="prBy">${org}<span>${role}</span></p>
 <div class="prRef">${refs?refs.map(([url,title])=>`<a class="blue" href="${url}">${title} ↗</a>`).join('　'):t('Scope summarized from the project title.','과제명을 바탕으로 연구 범위를 요약했습니다.')}</div>`:
 steps.map((v,n)=>`<section class="prMilestone"><h2><span>${'STAR'[n]}</span>${titles[n]}</h2><p>${v}</p></section>`).join('')}
 </section>
 ${notes.length?`<h2 id="project-notes">${t('Related research','관련 연구')}</h2>
 <div class="prResearch">${notes.map(key=>`<figure><button class="enlarge" aria-label="${t('Enlarge','그림 확대')} ${titlesById[key]}"><img src="${pictures[key]}" alt="${titlesById[key]}"><span>⤢</span></button><figcaption><a class="blue" href="#${key}">${titlesById[key]} →</a></figcaption></figure>`).join('')}</div>`:''}
 <div class="prEnd"><a href="#projects">← ${all}</a></div></article></div></div>`
}
function wireProject(i,answers,step){
 const root=$('.projectPaper'),concepts=projectConcepts(i)
 const tabs=[...root.querySelectorAll('.prTopics button')]
 function select(n){
  tabs.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===n)))
  $('#project-read').textContent=concepts[n][1]
 }
 tabs.forEach((b,n)=>b.onclick=()=>select(n))
 select(Math.max(0,step))
 const questions=concepts.map((_,n)=>{
  const k=(n+1+i)%3
  return ['project-map',concepts[k][2],concepts.map(v=>v[0]),k,concepts[k][1]]
 })
 renderQuestions(questions,answers,false,root.querySelector('.prEnd'))
 root.querySelectorAll('[data-project]').forEach(b=>b.onclick=()=>jumpTo(document.getElementById(b.dataset.project)))
 root.querySelector('.paperReview').addEventListener('click',e=>{
  if(e.target.closest('a'))select(([...root.querySelectorAll('fieldset')].indexOf(e.target.closest('fieldset'))+1+i)%3)
 })
}
