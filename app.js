const $=s=>document.querySelector(s), paper='On the Performance and Security of Bluetooth Channel Sounding',doi='https://doi.org/10.1109/ACCESS.2026.3711332'
let ko=localStorage.lang==='ko'
const t=(a,b)=>ko?b:a
document.documentElement.classList.toggle('dark',localStorage.theme==='dark')
function wave(){
 const c=$('#wave');if(!c)return
 const g=c.getContext('2d'),w=c.clientWidth,h=c.clientHeight;c.width=w*2;c.height=h*2;g.scale(2*w/550,2*h/350)
 const grad=g.createLinearGradient(0,0,550,0)
 for(const [x,a] of [[0,0],[.14,.5],[.42,.96],[.7,1],[.88,.45],[1,0]])grad.addColorStop(x,document.documentElement.classList.contains('dark')?'rgba(120,178,255,'+a+')':'rgba(28,94,247,'+a+')')
 g.strokeStyle=grad
 for(let j=0;j<55;j++){
 let v=j/54;g.beginPath()
 for(let x=0;x<=550;x++){
 let u=x/550,env=Math.sin(Math.PI*u)**1.4
 let y=180+(v-.5)*100+env*(99*Math.sin(11*u+3.9*v-3.6)+45*Math.sin(6*u-4*v+1.4))+17*Math.sin(14*u+v*4)
 g.lineTo(x,165+(y-180)*.89)
 }g.lineWidth=1.14;g.stroke()
 }
}
const meta=()=>'<div class="meta"><b>IEEE Access</b>'+t('December 28, 2026','2026년 12월 28일')+'</div>'
const cover='<img class="cover" src="cover.svg" alt="Bluetooth Channel Sounding">'
function csurCoverage(onHome=false){
 const url='https://news.unn.net/news/articleView.html?idxno=603347'
 const heading=onHome?t('News','언론 소식'):t('Media Coverage','언론 보도')
 const title=t('Automotive smart key and digital key security research featured in UNN','차량 스마트키와 디지털 키 보안 연구, 한국대학신문에 소개')
 return `<section style="margin-bottom:${onHome?'48px':'0'}">
 <h2 class="label">${heading}</h2>
 <div class="pub" style="padding:20px 0;border:0">
 <div class="meta" style="flex-wrap:wrap"><time datetime="2026-12-28">2026.12.28</time><b>${t('University News (UNN)','한국대학신문')}</b></div>
 <h3 style="font-size:clamp(21px,2vw,26px);line-height:1.35"><a href="${url}" target="_blank" rel="noopener noreferrer" hreflang="ko">${title} ↗</a></h3>
 ${onHome?t('As joint first authors, Kyungho Joo and I analyzed 44 attacks and 59 countermeasures in our ACM Computing Surveys paper.','주경호 교수와 공동 제1저자로 참여한 ACM Computing Surveys 논문에서 공격 기법 44개와 대응 기법 59개를 분석했습니다.'):t('Article in Korean','김연주 기자')}
 <div class="actions"><a href="${url}" target="_blank" rel="noopener noreferrer" hreflang="ko">${t('Read coverage in Korean','기사 원문')} ↗</a>${onHome?`<a href="#keyless-entry">${t('Research note','논문 상세')} →</a>`:''}</div>
 </div></section>`
}
function home(){return `<section class="hero"><canvas id="wave" aria-hidden="true"></canvas><h1>0JAE</h1><p>${t('I’m <strong>Yeongjae Seo</strong>, a PhD student at Soongsil University’s COMMSEC Lab. I study wireless security, secure ranging, and automotive digital keys.','숭실대학교 COMMSEC Lab 박사과정 서영재입니다. 무선 통신 보안과 안전한 거리 측정, 자동차 디지털 키를 연구합니다.')}</p><div class="actions"><a href="#about">${t('About me','연구자 소개')} →</a><a href="#publications">${t('Publications','논문 목록')} →</a></div></section>
${csurCoverage(true)}
<h2 class="label">${t('Research notes','연구 노트')}</h2>
${keyCard()}
<a class="post" href="#channel-sounding">${cover}<div>${meta()}<h3>${t('How Accurate and Secure Is Bluetooth Channel Sounding?','Bluetooth Channel Sounding은 얼마나 정확하고 안전할까?')}</h3><p>${t('We tested four devices to see how location and motion affect distance estimates, and when a security check can miss a misleading signal.','네 기기에서 장소와 움직임에 따라 거리 오차가 어떻게 달라지는지, 어떤 조건에서 이상 신호를 구별하기 어려운지 살펴봤습니다.')}</p><span class="more">${t('Read article','글 읽기')} →</span></div></a><div class="actions"><a href="#publications">${t('Explore all 12 papers and research notes','논문 12편과 연구 노트 전체 보기')} →</a></div>${patentIndex()}${highlights()}`}
function pubs(){return `<section class="page"><h1>${t('Publications','논문 목록')}</h1>${pubNav()}${pubHead(0,2)}<div class="pub"><small>IEEE Access, 2026　${t('First author','제1저자')}</small><h3><a href="#channel-sounding">${paper}</a></h3>Yeongjae Seo, Kyungho Joo<div class="actions"><a href="${doi}">${t('Paper','논문')} ↗</a><a href="#channel-sounding">${t('Research note','연구 노트')} →</a><a href="#citation">BibTeX</a></div></div>
<div class="pub"><small>ACM Computing Surveys, 2026　${t("Joint first author","공동 제1저자")}</small><h3><a href="#keyless-entry">Security of Keyless Entry Systems in Modern Automobiles</a></h3>Kyungho Joo, Yeongjae Seo, Wonsuk Choi<div class="actions"><a href="https://doi.org/10.1145/3863940">${t('Paper','논문')} ↗</a><a href="#keyless-entry">${t('Research note','연구 노트')} →</a><a href="#keys-cite">BibTeX</a></div></div>${morePapers()}</section>`}
function about(){return `<section class="page"><div class="profileIntro"><div><h1>Yeongjae Seo</h1><p>${t('I’m a PhD student in AI Convergence Security at Soongsil University in Seoul, South Korea. I work with Prof. Kyungho Joo in the COMMSEC Lab.','숭실대학교 AI융합보안학과 박사과정 서영재입니다. 주경호 교수님의 지도를 받으며 COMMSEC Lab에서 연구하고 있습니다.')}</p></div><img src="yeongjae-seo.svg" width="180" height="240" alt="${t('Yeongjae Seo','서영재')}"></div><h2>${t('Research interests','연구 관심사')}</h2><p>${t('When a car decides that a phone is close enough to unlock a door, how much should it trust the radio measurement? This question connects my work on Bluetooth Channel Sounding, ultra-wideband ranging, and automotive digital keys. I’m also exploring how robots can use proximity information as they move.','차량이 스마트폰과의 거리를 근거로 문을 열 때, 그 측정값을 어디까지 신뢰할 수 있을까요? 이 질문에서 출발해 Bluetooth Channel Sounding과 UWB 거리 측정, 차량 디지털 키의 보안성을 연구합니다. 이동 중인 로봇이 근접 정보를 활용하는 방법에도 관심이 있습니다.')}</p><h2>${t('Education','학력')}</h2><p>${t('2025 — MS in Software, Soongsil University<br>2023 — BS in Contents IT, Hallym University','2025년 숭실대학교 소프트웨어학과 석사<br>2023년 한림대학교 콘텐츠IT학과 학사')}</p><a class="blue" href="#publications">${t('View publications','논문 목록 보기')} →</a><div class="actions"><a href="#cv">CV →</a><a href="https://github.com/0JAE1012">GitHub ↗</a></div></section>`}
const ids=['ranging','site','motion','security','lessons','citation','setup','pbr','rtt','overview']
function accessIntro(){
 const slides=[
  [4,t('Hardware','실험 장비'),'Four commercial platforms and the GWEn gimbal used to vary antenna orientation.','실험에 사용한 상용 기기 4종과 안테나 방향을 조절하는 GWEn 짐벌.'],
  [5,t('Setup','측정 환경'),'The initiator and reflector on tripods for static measurements.','정적 측정을 위해 삼각대에 고정한 Initiator와 Reflector.'],
  [8,t('Motion','이동 결과'),'Distance estimates at one-meter intervals. The dashed line shows the reference distance.','1 m씩 이동하며 기록한 거리 추정값. 점선은 기준 거리입니다.']
 ]
 return `<section class="csLead">
 <div class="csVenue"><b>IEEE Access</b> Vol. 14 &nbsp; / &nbsp; <time datetime="2026-07-08">${t('8 July 2026','2026년 7월 8일')}</time></div>
 <h1>On the Performance and Security of <span>Bluetooth Channel Sounding</span></h1>
 <p>${t('How accurately do commercial devices measure distance, and how reliably can a receiver detect misleading signals?','상용 기기는 거리를 얼마나 정확히 측정하고, 수신기는 이상 신호를 얼마나 잘 구별할까요?')}</p>
 <div class="csAuthors" style="display:flex;justify-content:center;align-items:center;gap:18px;margin-bottom:8px"><a href="#about" style="display:inline-flex;align-items:center;gap:10px"><strong>${t('Yeongjae Seo','서영재')}</strong></a><span>${t('Kyungho Joo','주경호')}<sup>†</sup></span></div>
 <div class="csAff">${t('Soongsil University','숭실대학교')} &nbsp; / &nbsp; COMMSEC Lab <span>† ${t('Corresponding author','교신저자')}</span></div>
 <div class="csLinks"><a href="${doi}">${t('Paper','논문 원문')} ↗︎</a><a href="#pbr">PBR</a><a href="#rtt">RTT</a><a href="#site">${t('Results','실험 결과')}</a><a href="#security">${t('Security','보안 평가')}</a><a href="#citation">BibTeX</a></div>
 </section>
 <section class="csGallery" aria-label="${t('Figures from the paper','논문 원본 그림')}">
 <div class="csSwitch">${slides.map(([n,name],i)=>`<button aria-pressed="${i===0}" aria-controls="csSlide${n}">${name}</button>`).join('')}</div>
 ${slides.map(([n,,en,kr],i)=>`<div id="csSlide${n}" ${i?'hidden':''}>${fig(n,en,kr)}</div>`).join('')}
 </section>
 <div class="csResults">
 ${[['site','1.946 m',t('Pixel 9 in the corridor','Pixel 9 복도')],['site','0.101 m',t('Pixel 9 in the garage','Pixel 9 지하주차장')],['motion','0.97 m',t('Pixel 9 in motion','Pixel 9 이동 실험')]].map(([id,value,name],i)=>`<a href="#${id}">${name}<strong>${value}</strong>${i===2?t('90th percentile absolute error','절대 오차 90백분위수'):t('Mean absolute error at 5 m','5 m에서 평균 절대 오차')} ↘</a>`).join('')}
 </div>`
}
function selectPaperSlide(index){
 document.querySelectorAll('.csSwitch button').forEach((button,i)=>{
  button.setAttribute('aria-pressed',String(i===index))
  document.getElementById(button.getAttribute('aria-controls')).hidden=i!==index
  button.onclick=()=>selectPaperSlide(i)
 })
}
function note(){
const titles=ko?['거리 측정 원리','장소별 오차','움직임의 영향','이상 신호 탐지','설계에 주는 시사점','논문 인용','실험 장비','PBR','RTT']:['How ranging works','Location matters','Moving in steps','Detecting anomalies','Design takeaways','Citation','Test setup','PBR','RTT']
const h=i=>'<h2 id="'+ids[i]+'">'+titles[i]+'</h2>'
return `<div class="csPaper">${accessIntro()}<div class="layout"><aside><strong>${t('On this page','목차')}</strong><a href="#overview">${t('Overview','연구 개요')}</a>${[0,7,8,6,1,2,3,4,5].map(i=>'<a href="#'+ids[i]+'">'+titles[i]+'</a>').join('')}</aside><article class="page">
<h2 id="overview">${t('Overview','연구 개요')}</h2>
<p>${t('We evaluated Bluetooth Channel Sounding on three development kits and a Pixel 9. At the same 5 m distance, the phone’s mean absolute error changed from 1.946 m in a corridor to 0.101 m in an underground garage. We also measured how antenna orientation and movement affected the estimates.','개발보드 세 종류와 Pixel 9에서 Bluetooth Channel Sounding의 거리 측정 성능을 평가했습니다. 기기 사이 거리를 5 m로 고정해도 Pixel 9의 평균 절대 오차는 복도에서 1.946 m, 지하주차장에서 0.101 m로 달랐습니다. 안테나 방향과 움직임이 측정값에 미치는 영향도 살펴봤습니다.')}</p>
<p>${t('In separate simulations, we evaluated how well a receiver could distinguish genuine signals from altered ones. Accurate ranging alone did not establish that a proximity decision was trustworthy.','수신기가 정상 신호와 변형된 신호를 얼마나 잘 구분하는지는 별도 시뮬레이션으로 평가했습니다. 거리 오차가 작더라도 신호를 신뢰할 수 있는지는 따로 확인해야 합니다.')}</p>
${h(0)}
<details open><summary>${t('Protocol structure and timing diagrams','프로토콜 구조와 신호 교환 도식')}</summary>
${fig(1,'Procedures, events, subevents and steps in Channel Sounding.','Channel Sounding의 Procedure, Event, Subevent와 Step 구조.')}
${fig(2,'RTT timestamps and phase measurements at different frequencies.','RTT의 송수신 시각과 주파수별 위상 측정.')}
</details><h3 id="pbr">PBR</h3><p>${t('Imagine watching the hands of several clocks ticking at slightly different speeds. After the same delay, each hand has turned through a different angle. Phase-based ranging (PBR) uses a similar idea. Devices exchange tones at several frequencies and use the change in phase across frequencies to estimate distance.','서로 조금씩 다른 속도로 도는 시곗바늘을 상상해 보세요. 같은 시간이 지나도 각 바늘이 돌아간 각도는 다릅니다. 위상 기반 거리 측정(PBR)도 비슷합니다. 두 기기가 여러 주파수에서 톤 신호를 주고받고, 주파수에 따라 위상이 얼마나 달라지는지로 거리를 추정합니다.')}</p>
${sim('PBR')}
<p>${t('Set the distance to 5 m. Across a 40 MHz frequency change, the round-trip phase advances by 480°. The dial shows just 120° because it has already completed one turn. The graph keeps that extra 360°. Here Δθ in the distance equation is in radians.','거리를 5m로 설정해 보세요. 주파수가 40MHz 변할 때 왕복 위상은 480° 변합니다. 왼쪽 바늘은 한 바퀴를 돌고 120°를 가리키지만 오른쪽 그래프는 그 한 바퀴까지 포함합니다. 거리 식의 Δθ에는 위상 변화를 라디안으로 환산해 넣습니다.')}</p>
${fig(3,'Wrapped phase on the left and the continuous phase used to estimate the slope on the right.','왼쪽은 주기마다 접히는 위상, 오른쪽은 기울기를 구하기 위해 펼친 위상입니다.')}
<h3 id="rtt">RTT</h3><p>${t('Round-trip time (RTT) uses a different observable. It measures how long a packet exchange takes, accounts for the responder’s turnaround time, and divides the remaining travel time by two to estimate the one-way delay.','왕복 시간(RTT) 방식은 패킷을 주고받는 데 걸린 시간을 이용합니다. 전체 시간에서 상대 기기가 응답을 준비한 시간을 빼고 절반으로 나누면 신호가 한쪽으로 이동한 시간을 추정할 수 있습니다.')}</p>
${sim('RTT')}
<p>${t('At 5 m, the signal spends about 33.3 ns in flight over both legs. The illustrative 40 ns reply delay belongs to the reflector. Subtracting t₃ − t₂ from t₄ − t₁ leaves just the travel time.','5m에서 신호가 두 기기 사이를 왕복하는 시간은 약 33.3ns입니다. 그림에서 가정한 40ns는 Reflector가 응답을 준비한 시간입니다. 전체 경과 시간(t₄ − t₁)에서 응답 준비 시간(t₃ − t₂)을 빼면 전파가 이동한 시간만 남습니다.')}</p>
${h(6)}
<p>${t('We compared three development kits (Silicon Labs xG24, Nordic nRF54L15 and TI CC2745R10-Q1) with a Google Pixel 9. We used the phone only as an initiator. For static measurements, we mounted both devices at a height of 1.2 m.','Silicon Labs xG24, Nordic nRF54L15, TI CC2745R10-Q1 개발 키트와 Google Pixel 9을 비교했습니다. Pixel 9은 Initiator로만 사용했습니다. 정적 측정에서는 두 기기를 높이 1.2m에 고정했습니다.')}</p>
${fig(5,'Static measurements with the initiator and reflector on tripods.','삼각대에 고정된 Initiator와 Reflector의 실제 배치.')}
<p>${t('We then rotated the initiator on the gimbal while keeping the reflector fixed. Each direction on the sphere corresponds to a different antenna orientation. The color shows the absolute error at the same five-meter separation.','다음에는 Reflector를 고정한 채 짐벌로 Initiator를 회전시켰습니다. 아래 구면의 각 방향은 안테나 방향에 대응합니다. 색상은 동일한 거리 5m에서 측정한 절대 오차를 나타냅니다.')}</p>
${fig(6,'Absolute error by orientation at 5 m. Select any figure to enlarge it.','5m에서 방향별 절대 오차. 그림을 누르면 확대할 수 있습니다.')}
${h(1)}
${fig(7,'Corridor, underground garage, terrace and open-air parking lot, from left to right.','왼쪽부터 복도, 지하주차장, 테라스, 야외주차장입니다.')}<p>${t('We fixed both devices on tripods at the same height and collected 100 samples per setting. Select a site to compare mean absolute error (MAE). Shorter bars mean estimates closer to five meters on average.','두 기기를 같은 높이의 삼각대에 고정하고 환경별로 100개씩 표본을 수집했습니다. 아래에서 장소를 바꿔 평균 절대 오차(MAE)를 비교해 보세요. 막대가 짧을수록 평균적으로 실제 거리인 5m에 가깝게 측정했다는 뜻입니다.')}</p>
<figure><label>${t('Location','측정 장소')} &nbsp;<select id="place">${(ko?['복도','지하주차장','테라스','야외주차장']:['Corridor','Underground garage','Terrace','Open-air parking lot']).map(a=>'<option>'+a+'</option>').join('')}</select></label>
<div id="bars" aria-live="polite">${['Nordic','Silicon Labs','Pixel 9','TI'].map(n=>'<div class="row">'+n+'<div><i></i></div><span></span></div>').join('')}</div><figcaption>${t('Table 6 · Mean absolute error, fixed scale from 0 to 2 m','논문 표 6 | 평균 절대 오차, 가로축 범위 0~2m 고정')}</figcaption></figure>
<p>${t('Compare the two indoor sites. Silicon Labs went from 1.523 m in the corridor to 0.090 m in the garage. TI moved in the opposite direction, from 0.551 m to 1.307 m. Calling a site “indoors” tells us too little to predict which device will perform best.','실내 두 곳을 비교해 볼까요? 복도에서 지하주차장으로 옮기자 Silicon Labs의 오차는 1.523m에서 0.090m로 줄었습니다. 반대로 TI의 오차는 0.551m에서 1.307m로 늘었습니다. 실내라는 정보만으로는 어느 기기가 가장 정확할지 예측하기 어렵습니다.')}</p>
${h(2)}<p>${t('Next, we kept one device fixed in the corridor and moved the other in one-meter steps from 1 to 10 m, pausing at each point. This let us see whether the estimate caught up after each move. It does not tell us how a continuously moving robot would behave.','다음에는 복도에서 한쪽 기기를 고정하고 다른 쪽을 1m부터 10m까지 1m 간격으로 옮기며 각 지점에서 멈췄습니다. 이동 후 추정 거리가 실제 거리를 따라가는지 살펴볼 수 있는 조건입니다. 계속 주행하는 로봇에서도 같은 결과가 나올지는 별도로 검증해야 합니다.')}</p>
<p>${t('For Pixel 9, 90% of absolute errors were at or below 0.97 m. Nordic was very close at 0.98 m, yet it tended to overestimate distance over much of the route. For a digital key, the direction of the error matters. An overestimate could keep the owner waiting, while an underestimate could make a distant phone appear nearby.','Pixel 9은 절대 오차의 90%가 0.97m 이내였습니다. Nordic도 0.98m로 비슷했지만, 이동 구간 상당 부분에서 실제보다 거리를 길게 추정했습니다. 디지털 키에서는 오차의 방향도 중요합니다. 거리를 길게 추정하면 사용자가 문 앞에서 기다릴 수 있고, 짧게 추정하면 멀리 있는 휴대폰이 가까이 있다고 판단할 수 있습니다.')}</p>
${fig(8,'Each plateau represents at least 100 samples. The dashed line is the measured reference distance.','각 계단에서 100개 이상의 표본을 수집했습니다. 점선은 기준 거리입니다.')}
<details><summary>${t('How much do radio settings matter?','무선 설정에 따라서도 측정 오차가 달라질까?')}</summary>
${fig(9,'Sensitivity to channel count, PHY and channel selection at 5 m under line of sight.','가시선이 확보된 5m 환경에서 채널 수, PHY, 채널 선택 방식에 따른 오차.')}
</details>
${h(3)}<p>${t('We evaluated the normalized attack detector metric (NADM) separately in MATLAB simulations. These results describe the simulated detector, not the security of the four devices we measured.','정규화된 공격 탐지 지표(NADM)는 별도의 MATLAB 시뮬레이션에서 평가했습니다. 아래 수치는 시뮬레이션에서 구현한 탐지기의 성능이며 앞서 측정한 네 기기의 보안 성적과는 구분해야 합니다.')}</p>
<p>${t('At the equal error rate (EER), the detector flags genuine signals and misses manipulated signals at the same rate. Lower is better. For the normalized cross-correlation (NCC) metric, EER was below 11% for the baseline early-detect/late-commit scenario. When the signal maintained phase consistency, EER rose to 43–49%, close to the 50% level of random guessing.','정상 신호를 이상으로 판단하는 비율과 이상 신호를 놓치는 비율이 같아지는 지점의 오류율이 EER입니다. 이 값이 작을수록 구별을 잘합니다. 정규화 상호상관(NCC) 지표로 평가한 기본 ED/LC 시나리오에서 EER은 11% 미만이었지만 위상 일관성이 유지되는 조건에서는 43~49%로 높아졌습니다. 무작위로 추측할 때의 50%에 가까운 수치입니다.')}</p>
${fig(11,'Baseline NCC scores in eight channel conditions. The two distributions are usually distinct.','기본 시나리오에서 8가지 채널 조건별 NCC 점수입니다. 대부분의 조건에서 두 분포가 구분됩니다.')}
${fig(13,'Under phase consistency the distributions overlap. NCC EER ranges from 43.06% to 48.88%.','위상 일관성이 유지되면 분포가 겹칩니다. NCC의 EER은 43.06~48.88%입니다.')}
<details><summary>${t('Compare the phase error metric','위상 오차 기반 지표도 비교하기')}</summary>
${fig(12,'Baseline phase error distributions.','기본 시나리오의 위상 오차 분포.')}
${fig(14,'Phase-MSE in the second scenario. EER ranges from 25.06% to 38.18%.','두 번째 시나리오에서 Phase-MSE의 EER은 25.06~38.18%입니다.')}
</details>
${h(4)}<p>${t('If I were selecting a radio for a proximity decision, I would first repeat the measurements where the system will operate. I would plot signed errors near the decision threshold, then evaluate the detector separately. A small average distance error alone cannot establish that a proximity decision is trustworthy.','근접 여부를 판단할 무선 기기를 고른다면 실제 사용할 장소에서 먼저 측정해 보겠습니다. 허용 거리 경계에서 오차가 어느 방향으로 발생하는지 살펴보고, 이상 신호 탐지 성능도 별도로 평가하겠습니다. 평균 거리 오차가 작다는 사실만으로 근접 판단을 신뢰하기는 어렵기 때문입니다.')}</p>
${h(5)}<p class="credit">${t('Figures 1–9 and 11–14 extracted from the paper below. Captions rewritten for this article. Animations are independent illustrations.','아래 논문의 그림 1~9와 11~14를 발췌하고 설명을 새로 작성했습니다. 애니메이션은 원리 설명을 위해 별도로 제작했습니다.')} © 2026 Yeongjae Seo &amp; Kyungho Joo · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></p><a class="blue" href="${doi}">${paper} ↗</a><pre>@article{seo2026channel,
  author = {Seo, Yeongjae and Joo, Kyungho},
  title = {On the Performance and Security of {Bluetooth Channel Sounding}},
  journal = {IEEE Access},
  volume = {14},
  pages = {109726--109741},
  year = {2026},
  doi = {10.1109/ACCESS.2026.3711332}
}</pre><button class="blue" id="copy">${t('Copy BibTeX','BibTeX 복사')}</button></article></div></div>`}
function chart(){let vals=[[805,1523,1946,551],[383,90,101,1307],[29,28,190,484],[39,33,238,617]][$('#place').selectedIndex];document.querySelectorAll('.row').forEach((r,i)=>{r.querySelector('i').style.width=vals[i]/20+'%';r.querySelector('span').textContent=(vals[i]/1000).toFixed(3)+' m'})}
function render(keep=false){
 const surveyState=keep&&$('#ksFrom')?{from:$('#ksFrom').value,to:$('#ksTo').value,layer:[...document.querySelectorAll('#ksTabs button')].findIndex(b=>b.getAttribute('aria-pressed')==='true')}:null
 const activeSlide=keep?Math.max(0,[...document.querySelectorAll('.csSwitch button')].findIndex(b=>b.getAttribute('aria-pressed')==='true')):0
let id=location.hash.slice(1),study=studyRoutes.indexOf(id),proj=projectRoutes.indexOf(id),pin=patentRoutes.indexOf(id),group=pubIds.includes(id),k=carIds.includes(id)||id==='keyless-entry',a=ids.includes(id)||id==='channel-sounding',place=$('#place')?.selectedIndex||0
 if(!keep&&((a&&$('article:not(.keys):not(.patent):not(.study)'))||(k&&$('article.keys')))){if(ids.includes(id)||carIds.includes(id))$('#'+id).scrollIntoView();else scrollTo(0,0);return}
let anchor=keep&&[...document.querySelectorAll('article [id]')].map(e=>e.id).filter(i=>ids.includes(i)||carIds.includes(i)).filter(i=>$('#'+i)?.getBoundingClientRect().top<120).pop()
let delta=anchor?$('#'+anchor).getBoundingClientRect().top:0
document.documentElement.lang=ko?'ko':'en'
$('#lang').textContent=ko?'EN':'한국어'
const sub=['patents','awards','skills'].includes(id)
const kNoteActive=k;const page=proj>=0?'projects':study>=0||group?'publications':sub?'cv':id
$('#links').innerHTML=navItems.map(([k,en,kr])=>'<a href="#'+k+'" class="'+(k===(a||kNoteActive?'publications':pin>=0?'':page)?'on':'')+'">'+t(en,kr)+'</a>').join('')
$('main').innerHTML=study>=0?studyNote(study):pin>=0?patentNote(pin):k?keyNote():a?note():page==='about'?about():page==='publications'?pubs():page==='projects'?projects(proj):page==='disclosures'?disclosures():page==='cv'?cv():home()
if(k){
 $('article.keys').insertAdjacentHTML('beforeend',csurCoverage())
 if(typeof wireSurvey==='function'){selectPaperSlide(activeSlide);wireSurvey(surveyState)}
}
if(page==='cv')$('#printCV').onclick=()=>window.print()
document.title=$('h1').textContent+' | '+(id?'0JAE':'Wireless Security')
if(a){selectPaperSlide(activeSlide);$('#place').selectedIndex=place;$('#place').onchange=chart;chart()}if(a||k){$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText($('pre').textContent);$('#copy').textContent=t('Copied!','복사 완료')}catch{getSelection().selectAllChildren($('pre'));$('#copy').textContent=t('Press Ctrl/Cmd + C','Ctrl/Cmd + C로 복사하세요')}}}
if(pin>=0||study===7||study===9)patentControls()
exploreNote(a?"channel-sounding":k?"keyless-entry":id)
wire();wave()
if(sub||group)$('#'+id).scrollIntoView();else if(keep){if(anchor)scrollBy(0,$('#'+anchor).getBoundingClientRect().top-delta)}
else if(ids.includes(id)||carIds.includes(id))$('#'+id).scrollIntoView();else scrollTo(0,0)
}
$('#theme').onclick=()=>{localStorage.theme=document.documentElement.classList.toggle('dark')?'dark':'light';wave()}
$('#lang').onclick=()=>{ko=!ko;localStorage.lang=ko?'ko':'en';render(true)}
onresize=wave;onhashchange=()=>render();render()
