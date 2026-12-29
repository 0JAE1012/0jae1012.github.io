const patentRoutes=['patent-ecu','patent-iot','patent-packets']
function patentIndex(full=false){
 const names=[t('Reading an ECU’s error history from CAN','CAN 신호로 ECU의 전송 오류를 추정하는 법'),t('How do we test an IoT device from the outside?','기기 내부를 볼 수 없을 때 IoT 동작을 어떻게 평가할까?'),t('Which app actions send a packet?','앱에서 어떤 동작이 패킷을 만들까?')]
 return sectionTitle(full?'Granted Korean patents (3)':'Patent notes',full?'국내 등록 특허 3건':'특허 연구 노트')+recordList(patents.map(([date,en,kr,n],i)=>{
 const label=`<a href="#${patentRoutes[i]}">${full?t(en,kr):names[i]} →</a><br><small>${t('Granted','등록')} KR ${n}</small>`
 return [date,label,label]}))
}
function patentNote(index){
 if(index===1)return iotPatent()
 const [date,en,kr,num]=patents[index],url='https://patents.google.com/patent/KR'+num.replace('-','')+'B1/'+t('en','ko')
 const data=[
 {title:t('Can we estimate an ECU’s error counter from the bus?','CAN 신호만으로 ECU의 전송 오류를 추정할 수 있을까?'),
 lead:t('A vehicle’s control units share a CAN bus, but each maintains its own transmit error counter (TEC). The device in this patent listens to the shared bus and keeps an external estimate for each transmitter.','차량 안의 여러 전자제어장치(ECU)는 하나의 CAN 버스를 공유하지만 전송 오류 카운터(TEC)는 각자 관리합니다. 이 특허의 모듈은 공통 배선에서 관찰한 신호로 각 송신기의 카운터를 따로 추정합니다.'),
 figs:[[1,'tec1.png',1148,436,t('ECUs A and B share two bus lines with the observation module (200).','ECU A와 B가 연결된 두 신호선에 에뮬레이션 모듈(200)도 연결됩니다.')],[2,'tec2.png',581,231,t('Block 201 initializes the tracking state. Block 203 classifies incoming frames.','초기 설정부(201)가 추정에 필요한 기준과 표를 준비하고 프레임 감지부(203)가 신호를 구분합니다.')],[3,'tec3.png',1471,182,t('The identifier field in a data frame helps associate traffic with a transmitter using a known mapping.','데이터 프레임의 식별자를 미리 준비한 대응표와 비교하면 어느 ECU의 전송인지 판단하는 데 도움이 됩니다.')],[4,'tec4.png',933,182,t('Two forms of error flag. An error frame alone does not name the transmitting ECU.','두 종류의 오류 플래그입니다. 오류 프레임 자체에는 송신 ECU의 이름이 담겨 있지 않습니다.')]],
 steps:[[t('Observe','관찰'),t('The module observes bus traffic without reading an ECU’s internal registers.','모듈은 ECU 내부 레지스터를 직접 읽지 않고 버스의 신호를 관찰합니다.')],[t('Associate','대응'),t('The module uses the frame context and identifier mapping to track the relevant ECU.','프레임의 맥락과 식별자 대응표를 함께 사용해 추정 대상 ECU를 구분합니다.')],[t('Update','갱신'),t('The module updates the relevant entry in its table as transmission outcomes accumulate.','전송 결과와 오류 발생 기록을 바탕으로 해당 ECU의 추정값을 갱신합니다.')]],
 end:t('One shared bus does not imply one shared counter. A useful validation compares each estimated trace with the corresponding ECU’s internal log over the same time window.','같은 버스를 쓴다고 카운터까지 같은 것은 아닙니다. 추정이 얼마나 잘 맞는지 확인하려면 같은 시간 구간에서 ECU별 내부 기록과 추정값의 변화를 각각 비교해야 합니다.')},
 null,
 {title:t('Which app actions send a packet?','앱에서 어떤 동작이 패킷을 만들까?'),
 lead:t('Opening a menu and changing a thermostat setting both change the screen. Only one may require the phone to contact another device. The invention connects visible app actions with observed network activity.','설정 메뉴를 열 때도, 희망 온도를 바꿀 때도 화면이 바뀝니다. 두 동작 모두 기기와 통신해야 할까요? 이 특허는 앱에서 일어난 동작과 그때 관찰된 네트워크 통신을 연결합니다.'),
 figs:[[1,'app1.png',1372,1197,t('The phone (3) runs the app. The automation device (100) observes how it communicates with the IoT device (1).','단말기(3)가 앱을 실행합니다. 자동생성장치(100)는 앱을 통한 IoT 기기(1) 제어 과정에서 통신을 관찰합니다.')],[2,'app2.jpg',815,601,t('The four blocks connect screen recognition, interaction and traffic observation.','통신부, 식별부, UI 트래버싱부, 패킷 스니퍼가 화면 인식과 동작, 통신 관찰을 연결합니다.')],[3,'app3.jpg',834,601,t('The incoming screen image and the outgoing action are distinct. Screen elements have a type and position.','단말기에서 받은 화면 이미지와 단말기로 보내는 동작을 구분해 보세요. 화면 요소마다 종류와 위치가 있습니다.')],[6,'app6.jpg',1015,601,t('In this example, events 1 and 4 lead to communication. Events 2 and 3 do not.','이 예에서 1번과 4번은 통신으로 이어집니다. 2번과 3번은 화면 동작에 그칩니다.')]],
 steps:[[t('Screen','화면'),t('The system identifies controls and text in the current screen image.','현재 화면 이미지에서 버튼이나 텍스트 같은 요소와 그 위치를 구분합니다.')],[t('Action','동작'),t('The app responds to an interaction. The system records how the screen changes.','앱이 화면 동작에 반응하면 화면이 어떻게 바뀌었는지 기록합니다.')],[t('Traffic','통신'),t('A record links the action with any observed network traffic. Some actions stay local.','동작에 따라 통신이 발생했는지 기록합니다. 일부 동작은 앱 안에서 끝납니다.')]],
 end:t('Here, generation means letting the companion app produce its own traffic. The useful result is a record of which interactions were associated with communication. Background updates can coincide with the same action, so timing alone does not establish cause.','여기서 자동생성은 앱 자체가 동작에 따라 통신하도록 한다는 뜻입니다. 어떤 화면 동작에서 통신이 관찰됐는지 연결한 기록이 남습니다. 백그라운드 갱신도 같은 시점에 일어날 수 있어 시간만으로 인과관계를 단정할 수는 없습니다.')}
 ][index]
 const figAt=([n,path,w,h,label])=>`<figure class="paperFig"><button class="enlarge" aria-label="${t('Enlarge figure ','도면 확대 ')}${n}"><img loading="lazy" width="${w}" height="${h}" style="height:auto;max-width:${Math.min(w,655)}px;margin:auto" src="patents/${path}" alt="${label}"><span aria-hidden="true">⤢</span></button><figcaption><b>${t('Fig. ','도 ')}${n}</b>　${label}</figcaption></figure>`
 return `<div class="layout"><aside><strong>${t('Patent notes','특허 연구 노트')}</strong>${patentRoutes.map((r,i)=>`<a href="#${r}" class="${i===index?'blue':''}">${[t('ECU error counters','ECU 오류 카운터'),t('IoT safety tests','IoT 안전성 시험'),t('IoT packet generation','IoT 패킷 자동생성')][i]}</a>`).join('')}<a href="#patents">← ${t('All patents','전체 특허')}</a></aside>
 <article class="page patent"><div class="meta"><b>KR ${num}</b>${date}</div><h1>${data.title}</h1><p>${data.lead}</p>${figAt(data.figs[0])}
 <h2>${t('How it works','동작 원리')}</h2>
 <section class="walkthrough"><div>${data.steps.map(([s],i)=>`<button aria-pressed="${!i}">${i+1}　${s}</button>`).join('')}</div>${data.steps.map(([,body],i)=>`<p ${i?'hidden':''}>${body}</p>`).join('')}</section>
 ${data.figs.slice(1).map(figAt).join('')}<h2>${t('Reading the result','결과를 해석할 때')}</h2><p>${data.end}</p>
 ${index===2?`<p class="credit">${t('Funding listed in the patent — Robust AI and distributed attack detection for edge AI security','등록공보에 기재된 지원 과제 — 엣지 AI 보안을 위한 Robust AI 및 분산 공격탐지기술 개발')} (2021-0-00511-003)</p>`:''}
 <h2>${t('Patent record','등록공보')}</h2><p>${t(en,kr)}</p><p class="credit">${t('Original drawings from','도면 출처')} KR ${num} B1. ${t('Explanations and examples are written for this note.','해설과 사례는 이 글을 위해 별도로 작성했습니다.')}</p>
 <div class="actions"><a href="${url}">${t('Patent text','명세서 원문')} ↗</a>${'<a href="https://patentimages.storage.googleapis.com/'+(index===0?'d1/37/46/d3cae0a373f64b/KR103053832B1':'18/e9/7e/64e7768c21ca39/KR102942868B1')+'.pdf">PDF ↗</a>'}<a href="#patents">${t('All patents','전체 특허')} →</a></div></article></div>`
}
function patentControls(){
 if(document.querySelector('.iotNote'))return bindIot()
 const segment=document.querySelectorAll('.walkthrough button')
 segment.forEach((button,i)=>button.onclick=()=>{
 segment.forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
 document.querySelectorAll('.walkthrough p').forEach((p,j)=>p.hidden=i!==j)
 })
}
function iotPatent(){
 const [date,,name,num]=patents[1]
 const roles=[
 [3,t('Phone','사용자 단말기'),t('The companion app is the interface a person uses. A switch moving to ON shows what the app displays. The device may still be responding.','사용자는 단말기에서 기기 제어 앱을 조작합니다. 스위치가 켜짐으로 바뀌었다는 사실은 앱 화면에서 확인할 수 있습니다. 실제 기기는 아직 응답하는 중일 수 있습니다.')],
 [1,t('Device','IoT 기기'),t('The drawing groups several connected appliances under a single label. Each has its own observable outcome. A lamp emits light, while a thermostat may accept a new setting well before the temperature changes.','그림에서는 여러 가전제품을 하나의 번호로 묶었습니다. 동작을 판단하는 기준은 기기마다 다릅니다. 조명은 불이 들어오는지 보면 되지만, 온도 조절기는 설정값이 바뀌어도 실내 온도가 곧바로 변하지 않습니다.')],
 [100,t('Test system','퍼징 장치'),t('The patent places the testing role in a separate component. It relates activity in the app to communication with the device. The arrows show communication relationships, not a fixed order of events.','특허는 제어 앱과 별도로 시험을 담당하는 장치를 둡니다. 이 장치는 앱에서 일어난 동작과 기기가 주고받는 통신을 연결해 살펴봅니다. 도면의 양방향 화살표는 구성 요소 간 통신 관계를 나타냅니다.')]]
 const source='https://patents.google.com/patent/KR103017221B1/'+t('en','ko')
 return `<div class="layout"><aside><strong>${t('Patent notes','특허 연구 노트')}</strong><a href="#patent-ecu">${t('ECU error counters','ECU 오류 카운터')}</a><a href="#patent-iot" aria-current="page" class="blue">${t('IoT device testing','IoT 기기 시험')}</a><a href="#patent-packets">${t('IoT packet generation','IoT 패킷 자동생성')}</a><a href="#patents">← ${t('All patents','전체 특허')}</a></aside>
 <article class="page patent iotNote">
 <div class="meta"><b>KR ${num}</b>${t('Granted','등록')} ${date}</div>
 <h1>${t('How do we test an IoT device from the outside?','기기 내부를 볼 수 없을 때 IoT 동작을 어떻게 평가할까?')}</h1>
 <p>${t('You tap the switch in a smart home app. The screen says ON. The lamp is still dark. What, exactly, has happened so far?','스마트홈 앱에서 조명 스위치를 눌렀습니다. 화면에는 벌써 ‘켜짐’이 표시됐는데 방은 아직 어둡습니다. 지금까지 확인된 사실은 어디까지일까요?')}</p>
 <p>${t('Our patent looks at a connected device through the companion app that controls it. It links a user action to the communication that follows, so that testing can draw on observable behavior even when the app’s internal names have been obscured.','이 특허는 기기를 제어하는 컴패니언 앱에 주목했습니다. 사용자가 앱에서 한 동작과 그에 따라 발생한 통신을 연결하면, 앱의 내부 이름이 난독화된 환경에서도 외부에서 관찰한 동작을 바탕으로 기기를 평가할 수 있습니다.')}</p>
 <div class="actions"><a href="${source}">${t('Patent text','등록 명세서')} ↗</a><a href="#project-monitoring">${t('Research project','관련 과제')} →</a></div>
 <h2>${t('What the three numbers mean','도면 속 세 번호는 무엇을 가리킬까?')}</h2>
 <p>${t('Select a component in the drawing or use the buttons below.','도면에서 궁금한 부분을 누르거나 아래에서 구성 요소를 선택해 보세요.')}</p>
 <figure class="paperFig ioFigure">
 <div class="ioMap"><img src="patents/iot.png" width="688" height="601" alt="${t('Patent figure 1 shows the phone above the connected devices and test apparatus.','도 1. 위쪽은 사용자 단말기, 왼쪽 아래는 IoT 기기, 오른쪽 아래는 퍼징 장치입니다.')}">
 ${roles.map(([n,label],j)=>`<button class="ioHot io${n}" data-role="${j}" aria-label="${label} (${n})" aria-pressed="${j===0}"></button>`).join('')}</div>
 <figcaption><b>${t('Fig. 1','도 1')}</b>　${t('System architecture, KR 10-3017221','KR 10-3017221 시스템 구성도')} <button class="enlarge ioZoom"><img hidden style="display:none" src="patents/iot.png" alt="${t('Original figure 1','도 1 원본')}">${t('Enlarge original','원본 확대')} ⤢</button></figcaption></figure>
 <section class="walkthrough ioRoles"><div>${roles.map(([n,label],j)=>`<button data-role="${j}" aria-pressed="${j===0}">${label} (${n})</button>`).join('')}</div><section aria-live="polite">${roles.map(([,label,body],j)=>`<p ${j?'hidden':''}>${body}</p>`).join('')}</section></section>
 <h2>${t('Three moments in a single tap','한 번의 터치, 서로 다른 세 시점')}</h2>
 <p>${t('In this illustration the interface updates immediately. Change the lamp’s response delay to see how long the two states disagree.','아래 예시에서는 사용자가 누르는 순간 앱 화면이 먼저 바뀝니다. 조명이 켜지는 시간을 바꾸면 화면과 실제 상태가 얼마나 오래 다른지 볼 수 있습니다.')}</p>
 <section class="ioDemo">
 <div class="ioRow"><b>${t('Smart light','스마트 조명')}</b><output class="ioClock">0.0 s</output></div>
 <svg viewBox="0 0 560 222" role="img" aria-label="${t('A phone switch, a message in transit and a lamp','스마트폰 스위치와 메시지 전달, 조명 상태를 보여 주는 예시')}">
 <defs><radialGradient id="lampGlow"><stop stop-color="#ffc959" stop-opacity=".63"/><stop offset="1" stop-color="#ffcf74" stop-opacity="0"/></radialGradient></defs>
 <g stroke="#aec9f9" stroke-width="3" fill="none"><rect x="48" y="14" width="106" height="160" rx="18"/><path d="M90 26h22M89 160h24" stroke-linecap="round"/></g>
 <rect x="67" y="58" width="68" height="36" rx="18" fill="#415675" class="ioSwitch"/><circle cx="85" cy="76" r="13" fill="white" class="ioKnob"/>
 <path d="M180 88H394" stroke="#6384ad" stroke-dasharray="4 7" stroke-width="2"/><circle cx="180" cy="88" r="7" fill="#57dfc9" class="ioMsg"/>
 <circle cx="459" cy="78" r="93" fill="url(#lampGlow)" class="ioGlow"/>
 <path d="M442 116C442 96 420 97 420 68a39 39 0 0 1 78 0c0 29-22 28-22 48Z" fill="#293d58" stroke="#bccfea" stroke-width="3" class="ioBulb"/>
 <path d="M454 114L445 70l14 9 14-9-9 44M444 126h30m-28 9h26m-20 9h14" fill="none" stroke="#dce7fc" stroke-linecap="round" stroke-width="4"/>
 <g font-size="21" text-anchor="middle" fill="#e1eeff"><text x="101" y="133" class="ioValue">OFF</text><text x="101" y="209">${t('App','앱 화면')}</text><text x="283" y="209">${t('Message','통신')}</text><text x="459" y="209">${t('Lamp','실제 조명')}</text></g></svg>
 <div class="ioRow"><label for="ioWait">${t('Response delay','반응 시간')}</label><input type="range" min="0.5" max="4" step="0.5" value="2" id="ioWait"><output for="ioWait">2.0 s</output></div>
 <div class="ioRow"><button class="ioPlay"></button><input type="range" min="0" max="3500" value="0" id="ioTime" aria-label="${t('Playback position','재생 위치')}"><button class="ioReset">${t('Reset','처음으로')} ↺</button></div>
 <div class="ioStatus" role="status"></div>
 <small>${t('Illustration of normal operation. Timing is hypothetical and does not represent patent measurements.','정상 동작을 설명하기 위해 만든 예시입니다. 시간은 임의로 설정했으며 특허의 실측값이 아닙니다.')}</small></section>
 <h2>${t('Where fuzzing fits','이 특허에서 퍼징은 어떤 역할을 할까?')}</h2>
 <p>${t('Fuzzing examines how software behaves when it encounters unexpected input. A black-box assessment draws conclusions from what can be observed outside a system. Here, the app gives the evaluator context for interpreting the device’s communication.','퍼징은 소프트웨어가 예상하지 못한 입력을 받았을 때 어떻게 동작하는지 살펴보는 시험입니다. 블랙박스 평가는 시스템 외부에서 관찰한 정보를 근거로 삼습니다. 이 특허에서 앱은 기기의 통신이 어떤 사용자 동작과 관련되는지 이해하는 단서를 제공합니다.')}</p>
 <p>${t('The lamp example shows why interpretation matters. A screen that changes first may simply reflect an optimistic interface update. That observation alone cannot establish a security issue or locate the source of a delay.','앞의 조명 예시처럼 앱이 동작 완료를 기다리지 않고 예상 상태를 먼저 표시할 수도 있습니다. 화면과 조명이 잠시 달랐다는 관찰만으로 보안 문제를 단정하거나 지연이 발생한 위치를 특정할 수는 없습니다.')}</p>
 <h2>${t('Related research','함께 읽는 연구')}</h2>
 <p>${t('The packet generation patent asks which interactions lead to communication. The delay survey asks when information reaches its destination. Together they explain why both the meaning and the timing of a message matter.','패킷 자동생성 특허에서는 어떤 화면 동작이 통신으로 이어지는지 살펴봅니다. 지연 동향 논문에서는 정보가 언제 전달되는지를 다룹니다. 두 연구를 함께 읽으면 같은 통신 기록에서도 동작의 의미와 시점을 구분해야 하는 이유가 드러납니다.')}</p>
 <div class="actions"><a href="#patent-packets">${t('IoT packet generation','IoT 패킷 자동생성 특허')} →</a><a href="#iot-delay">${t('IoT delay survey','IoT 지연 동향 논문')} →</a></div>
 <h2>${t('Patent record','등록 정보')}</h2><p><strong>${t('Fuzzing system, fuzzing method and recording medium for detecting vulnerabilities in IoT devices',name)}</strong></p>
 ${recordList([['2023.10.27','Filed in Korea, 10-2023-0145380','국내 출원 10-2023-0145380'],[date,'Granted, KR '+num,'국내 등록 '+num],['2026.09.09','Published, KR103017221B1','등록공보 발행 KR103017221B1']])}
 <a class="blue" href="#project-monitoring">${t('Project — Vulnerability monitoring for secure smart home IoT services','관련 과제 — 안전한 스마트홈 IoT 서비스를 위한 취약점 모니터링 연구')} →</a>
 <p class="credit">${t('Figure 1 is from the patent via PatSnap. The highlights, captions and interactive lamp example were created for this note.','도 1은 PatSnap에 수록된 특허 원본입니다. 강조 표시, 해설과 조명 애니메이션은 이 노트를 위해 만들었습니다.')}</p>
 <div class="actions"><a href="${source}">Google Patents ↗</a><a href="https://eureka.patsnap.com/patent/KR103017221B1">PatSnap ↗</a><a href="#patents">${t('All patents','특허 목록')} →</a></div></article></div>`
}
function bindIot(){
 const root=$('.iotNote'),q=s=>root.querySelector(s)
 const buttons=root.querySelectorAll('[data-role]')
 buttons.forEach(b=>b.onclick=()=>{
 buttons.forEach(el=>el.setAttribute('aria-pressed',el.dataset.role===b.dataset.role))
 root.querySelectorAll('.ioRoles p').forEach((el,i)=>el.hidden=i!==Number(b.dataset.role))
 })
 const pos=q('#ioTime'),lag=q('#ioWait'),play=q('.ioPlay')
 let running=false,frame,start=0,prev=-1
 function draw(){
 const ms=+pos.value,end=500+1000*lag.value,stage=ms<500?0:ms<end?1:2
 q('.ioClock').textContent=(ms/1000).toFixed(1)+' s'
 q('.ioMsg').setAttribute('cx',180+214*Math.max(0,Math.min(1,(ms-500)/(end-500))))
 if(stage!==prev){
 prev=stage
 q('.ioMsg').style.opacity=stage===1?1:0
 q('.ioSwitch').setAttribute('fill',stage?'#1cb39c':'#415675')
 q('.ioKnob').setAttribute('cx',stage?117:85)
 q('.ioValue').textContent=stage?'ON':'OFF'
 q('.ioBulb').setAttribute('fill',stage===2?'#ffdc86':'#293d58')
 q('.ioGlow').style.opacity=stage===2?1:0
 q('.ioStatus').textContent=[t('Before the tap. The app and lamp are both off.','터치 전입니다. 앱과 조명이 모두 꺼져 있습니다.'),t('The app shows ON. The lamp has not lit up yet.','앱은 켜짐으로 바뀌었지만 조명은 아직 꺼져 있습니다.'),t('The lamp is on. Its state now matches the screen.','조명이 켜졌습니다. 이제 화면과 실제 상태가 일치합니다.')][stage]
 }
 play.textContent=running?t('Ⅱ Pause','Ⅱ 정지'):+pos.value===+pos.max?t('↺ Replay','↺ 다시 보기'):t('▶ Play','▶ 재생')
 }
 function stop(){cancelAnimationFrame(frame);running=false;draw()}
 function tick(now){
 if(!root.isConnected)return
 pos.value=Math.min(+pos.max,Math.max(0,now-start))
 
 if(+pos.value>=+pos.max)return stop()
 draw();frame=requestAnimationFrame(tick)
 }
 play.onclick=()=>{if(running)return stop();if(+pos.value===+pos.max)pos.value=0;start=performance.now()-Number(pos.value);running=true;draw();frame=requestAnimationFrame(tick)}
 pos.oninput=stop
 q('.ioReset').onclick=()=>{pos.value=0;stop()}
 lag.oninput=()=>{q('output[for="ioWait"]').textContent=(+lag.value).toFixed(1)+' s';pos.max=1500+1000*lag.value;pos.value=0;stop()}
 draw()
}

function patentPage(i){
 const [date,en,kr,num]=patents[i]
 const box=document.createElement('template')
 box.innerHTML=patentNote(i)
 const article=box.content.querySelector('article'),title=article.querySelector('h1')
 const question=title.textContent,link=article.querySelector('.actions a').outerHTML
 article.querySelector('.meta').remove()
 title.outerHTML=`<h2 class="studyOverview">${t('Overview','발명 개요')}</h2>`
 const source=[...article.querySelectorAll('h2')].at(-1)
 source.className='studySource'
 if(i===1)article.querySelector('.actions').remove()
 return `<div class="csPaper studyPaper patentPaper"><section class="csLead">
 <div class="csVenue"><b>KR ${num} B1</b>${t('Granted','등록')} ${date}</div>
 <h1>${t(en,kr)}</h1><p>${question}</p>
 <div class="csLinks">${link}
 <button data-jump="figures">${t('Drawings','원본 도면')}</button>
 <button data-jump="demo">${t('Interactive','작동 예시')}</button>
 <button data-jump="check">${t('Quick check','이해 확인')}</button>
 <button data-jump="source">${t('Patent record','등록 정보')}</button></div></section>
 <section class="csGallery studyGallery" aria-label="${t('Patent drawings','특허 도면')}"></section>${box.innerHTML}</div>`
}
function wirePatentPage(i,answers,slide){
 const root=$('.patentPaper'),article=root.querySelector('article'),figures=root.querySelector('.studyGallery')
 const scene=article.querySelector('.ioDemo,.exScene')
 if(i===1){
  const f=article.querySelector('.ioFigure')
  const intro=f.previousElementSibling
  figures.append(intro.previousElementSibling,intro,f,article.querySelector('.ioRoles'))
  const controls=document.createElement('div')
  controls.className='lagPreset'
  controls.innerHTML=`<strong>${t('Compare at 1.5 seconds','1.5초 시점 비교')}</strong><div class="exButtons">${[0.5,2,4].map(v=>`<button>${t('Delay ','반응 시간 ')}${v} s</button>`).join('')}</div>`
  controls.querySelectorAll('button').forEach((b,n)=>b.onclick=()=>{
   const lag=$('#ioWait'),pos=$('#ioTime')
   lag.value=[0.5,2,4][n];lag.oninput();pos.value=1500;pos.oninput()
  })
  scene.before(controls)
 }else{
  noteGallery(root,article,-1,slide)
  const state=document.createElement('div')
  state.className='patState'
  scene.querySelector('.exNarrate').before(state)
  const labels=i===0?['ECU A','ECU B']:[t('Display','화면'),t('Message','메시지'),t('Setpoint','기기 설정')]
  const none=t('No record','기록 없음'),pending=t('Unconfirmed','미확인')
  function update(){
   const n=[...scene.querySelectorAll('svg g')].findIndex(g=>g.classList.contains('active'))
   const values=i===0?[n>0?t('Success','성공'):none,n>1?t('Error','오류'):none]:
    [n>0?'23 °C':t('Menu','메뉴'),n>1?t('Sent','전송됨'):t('None','없음'),n>2?'23 °C':pending]
   state.innerHTML=labels.map((label,j)=>`<div>${label}<b>${values[j]}</b></div>`).join('')
  }
  new MutationObserver(update).observe(scene.querySelector('.exPhase'),{childList:true})
  update()
 }
 const q=noteQuestion
 const questions=[
 [
 q(t('Do A and B share a single counter?','A와 B가 카운터 하나를 공유할까요?'),t('One per ECU','ECU별로 따로 관리'),t('One per bus','버스마다 하나'),t('The bus is shared, but each controller keeps its own history.','같은 버스에 연결해도 전송 이력은 제어기마다 다릅니다.'),1),
 q(t('After B’s error, what is A’s last result?','B에 오류가 생긴 직후 A의 마지막 결과는 무엇일까요?'),t('Success','전송 성공'),t('Error','오류'),t('Only B’s record changes in the third step.','세 번째 단계에서는 B의 기록만 바뀝니다.'),0,'note-demo'),
 q(t('How can you validate an estimate?','추정값을 어떻게 검증할 수 있을까요?'),t('Compare synchronized ECU logs','같은 시각의 해당 ECU 로그와 비교'),t('Count the connected devices','기기 수 확인'),t('Match the controller and time interval before comparing values.','제어기와 관측 구간을 일치시켜 내부 기록과 비교합니다.'),1,'note-demo')],
 [
 q(t('Which number labels the phone?','도면에서 사용자 단말기의 번호는 무엇일까요?'),'3','1',t('The phone is 3 and the connected appliance is 1.','단말기는 3번이고 제어 대상인 IoT 기기는 1번입니다.'),0,'note-figures'),
 q(t('With a 2 s delay, what is on at 1.5 s?','반응 시간이 2초라면 1.5초에 켜진 것은 무엇일까요?'),t('Only the app switch','앱 스위치만'),t('Both switch and lamp','스위치와 조명 모두'),t('The tap occurs at 0.5 s. The lamp lights at 2.5 s.','0.5초에 화면을 누르고 2초 뒤인 2.5초에 조명이 켜집니다.'),1,'note-demo'),
 q(t('What confirms the physical result?','실제 동작을 확인하려면 무엇을 봐야 할까요?'),t('Light from the lamp','실제 조명의 점등'),t('The app label','앱 표시'),t('The screen can change before the device responds.','화면은 기기가 반응하기 전에 먼저 바뀔 수 있습니다.'),0,'note-demo')],
 [
 q(t('Which action sends the new value in this example?','예시에서 새 설정값이 전송되는 시점은 언제일까요?'),t('Save','저장'),t('Open menu','메뉴 열기'),t('Editing changes the local display until Save is selected.','저장하기 전까지는 화면에만 변경값이 표시됩니다.'),1,'note-demo'),
 q(t('Is a setpoint of 23 °C the measured room temperature?','희망 온도 23°C가 현재 실내 온도일까요?'),t('No, it is the target','아니요, 목표 온도입니다'),t('Yes','예'),t('The room can still be at 21 °C after confirmation.','설정이 반영돼도 실내 온도는 여전히 21°C일 수 있습니다.'),0,'note-demo'),
 q(t('Does coincident timing establish the cause?','동작과 통신 시점이 같으면 원인이 확정될까요?'),t('Check background activity too','백그라운드 동작도 확인'),t('Timing is sufficient','시점만으로 충분'),t('An unrelated update can occur at the same time.','다른 업데이트가 같은 시점에 발생할 수도 있습니다.'),0,'note-demo')]
 ][i]
 figures.id='note-figures'
 setupNote(root,{figures,demo:i===1?$('.lagPreset'):scene,source:article.querySelector('.studySource')},questions,answers)
}

