const carIds=['keys-history','keys-range','keys-layers','keys-share','keys-cite','keys-map','keys-intro']
const carTitle=()=>t('When Should a Car Trust a Phone?','자동차는 언제 스마트폰을 믿고 문을 열어야 할까?')
const carMeta=()=>'<div class="meta"><b>ACM Computing Surveys</b>'+t('December 28, 2026','2026년 12월 28일')+'</div>'
function keyCard(){return `<a class="post" href="#keyless-entry"><img class="cover" src="csur/cover.svg" alt=""><div>${carMeta()}<h3>${carTitle()}</h3><p>${t('A shared key expires at noon. The phone is still beside the car. What changes in the next minute?','친구에게 빌려준 디지털 키가 정오에 만료됩니다. 스마트폰은 그대로 차 옆에 있는데, 1분 사이에 무엇이 달라질까요?')}</p><span class="more">${t('Read article','글 읽기')} →</span></div></a>`}
function carSim(share){
 const name=share?t('A shared key at noon','정오에 만료되는 공유 키'):t('Approaching the car','차량에 다가가는 과정')
 return `<section class="sim" data-type="${share?'share':'walk'}"><div class="simhead"><b>${share?'02':'01'}</b>${name}</div><svg viewBox="0 0 560 250" role="img" aria-label="${name}"></svg><div class="step"></div>
 <div class="controls"><button class="play"></button><input class="time" type="range" value="0" min="0" max="1000" aria-label="${t('Playback position','재생 위치')}"><button class="reset">${t('Replay','다시 보기')} ↺</button></div>
 <label class="controls">${t('Distance limit','허용 거리')}<input class="distance" type="range" value="2" min="0.5" max="4" step=".5"><output>2 m</output></label><div class="formula"></div><small>${t('Illustrative policy for a new unlock request. All other checks pass. The distance limit is adjustable.','매번 새로 문 열기를 요청한다고 가정한 예시입니다. 나머지 인증 조건은 모두 충족하며 허용 거리는 바꿀 수 있습니다.')}</small></section>`
}
function carFrame(type){return (limit,u)=>{
 const share=type==='share',d=share?1:Math.round((6-5.5*u)*10)/10,x=437-d*63,b=437-limit*63,valid=!share||u<.5,near=d<=limit,ok=valid&&near,c=ok?mint:gold
 const time=share?['11:58','11:59','12:00','12:01'][Math.min(3,Math.floor(4*u))]:t('Approach','차량 접근')
 const phone=`<g transform="translate(${x} 117)" stroke="${blue}" fill="#101e37" stroke-width="3"><rect x="-18" y="-34" width="36" height="68" rx="7"/><path d="M-6 26h12"/><circle cy="-9" r="6" stroke="${valid?mint:gold}"/><path d="M0 -3v15h6" stroke="${valid?mint:gold}"/></g>`
 const car=`<g transform="translate(487 117)" stroke="${c}" stroke-width="3" fill="#101e37" stroke-linejoin="round"><path d="M-46 25v-24l9-9 9-22h56l9 22 9 9v24zM-37-8h74M-39 5l18 4M39 5L21 9M-35 25v9h12v-9M35 25v9H23"/><rect x="-10" y="1" width="20" height="15" rx="3"/><path d="M-6 1v-6a6 6 0 0 1 12 0v${ok?0:6}"/></g>`
 return [`<rect x="${b}" y="60" width="${437-b}" height="115" fill="#54e5cd" opacity=".12"/>`+line(b,57,b,182,mint,2,'6 5')+txt(68,32,time)+txt(282,32,d.toFixed(1)+' m',blue)+txt(478,32,ok?t('Allow','허용'):t('Deny','거부'),c)+line(x,117,437,117,blue,2,'5 6')+dot(x+(437-x)*((u*5)%1),117,5,mint)+phone+car+line(59,189,437,189)+Array.from({length:7},(_,i)=>line(437-63*i,184,437-63*i,195)+txt(437-63*i,220,i+' m')).join(''),
 !valid?t('The shared key has expired. A new request is denied.','공유 키가 만료되어 새 요청을 거부합니다.'):near?t('The key is valid and the phone is in range.','키가 유효하고 스마트폰이 허용 범위 안에 있습니다.'):t('The key is valid but the phone is too far away.','키는 유효하지만 스마트폰이 허용 범위 밖에 있습니다.'),
 (near?'✓ ':'× ')+t('In range','거리 조건')+'　'+(valid?'✓ ':'× ')+t('Key valid','키 유효성')]
}}
function surveyIntro(f){
 const slides=[
 [3,t('Digital Key','디지털 키'),'The owner and the friend use separate devices and services to share access to one vehicle.','소유자와 친구는 서로 다른 기기와 서비스를 통해 한 차량의 접근 권한을 공유합니다.'],
 [2,t('Legacy keys','기존 키'),'Compare how the immobilizer, RKE and PKES exchanges begin.','이모빌라이저, RKE, PKES에서 통신을 시작하는 주체와 운전자의 동작을 비교해 보세요.'],
 [5,t('Publications','연구 동향'),'Research on automotive keyless entry from 2003 to 2026.','2003년부터 2026년까지 차량 키 보안 연구의 연도별 추이입니다.']]
 return `<section class="csLead">
 <div class="csVenue"><b>ACM Computing Surveys</b> Survey &nbsp; / &nbsp; 2026</div>
 <h1>Security of Keyless Entry Systems <span>in Modern Automobiles</span></h1>
 <p>${t('A phone can be close to the car even after its digital key expires. What should the car check before it unlocks?','공유 키의 유효기간이 끝나도 스마트폰은 차량 바로 옆에 있습니다. 차는 문을 열기 전에 무엇을 확인해야 할까요?')}</p>
 <div class="csAuthors ksAuthors"><span>${t('Kyungho Joo','주경호')}<sup>¹*†</sup></span><a href="#about"><strong>${t('Yeongjae Seo','서영재')}</strong><sup>¹*</sup></a><span>${t('Wonsuk Choi','최원석')}<sup>²</sup></span></div>
 <div class="csAff">¹ ${t('Soongsil University','숭실대학교')} &emsp; ² ${t('Korea University','고려대학교')}<br>* ${t('Equal contribution','공동 제1저자')} &emsp; † ${t('Corresponding author','교신저자')}</div>
 <div class="csLinks"><a href="https://doi.org/10.1145/3863940">${t('Paper','논문 원문')} ↗︎</a><a href="#keys-history">${t('Key types','키 비교')}</a><a href="#keys-layers">${t('Trends','연구 동향')}</a><a href="#keys-map">${t('Taxonomy','계층 분류')}</a><a href="#keys-share">${t('Sharing','키 공유')}</a><a href="#keys-cite">BibTeX</a></div></section>
 <section class="csGallery" aria-label="${t('Survey figures','논문 그림')}">
 <div class="csSwitch">${slides.map(([n,name],i)=>`<button aria-pressed="${i===0}" aria-controls="keySlide${n}">${name}</button>`).join('')}</div>
 ${slides.map(([n,,en,kr],i)=>`<div id="keySlide${n}" ${i?'hidden':''}>${f(n,en,kr)}</div>`).join('')}
 </section>
 <div class="csResults">${[[103,'Publications reviewed','분석 문헌'],[44,'Attack studies','공격 연구'],[59,'Defense studies','방어 연구']].map(([n,en,kr])=>`<a href="#keys-layers">${t(en,kr)}<strong>${n}${t('','편')}</strong></a>`).join('')}</div>`
}
// Fig. 5, left to right from 2003. Each pair is [attack studies, defense studies].
const surveyCounts=[[1,0],[0,0],[2,0],[0,0],[1,1],[3,1],[2,1],[2,0],[3,0],[2,2],[0,3],[0,0],[2,2],[4,2],[3,3],[2,5],[1,6],[2,9],[2,1],[4,9],[3,5],[3,7],[1,2],[1,0]]
function surveyYears(){
 const select=(id,label,year)=>`<label>${label} <select id="${id}">${surveyCounts.map((_,i)=>`<option ${2003+i===year?'selected':''}>${2003+i}</option>`).join('')}</select></label>`
 return `<div class="ksYears">${select('ksFrom',t('From','시작'),2003)}${select('ksTo',t('To','종료'),2026)}<button class="blue" id="ksAll">${t('All years','전체 기간')}</button></div><div class="exRead" id="ksTotals" aria-live="polite"></div>`
}
function surveyLayers(){
 const items=[
 [0,35.5,'Physical','물리','Can the receiver trust its distance estimate? Compare phase and time measurements in Figure 4.','측정한 거리를 신뢰할 수 있을까요? 그림 4에서 위상과 시간을 이용한 두 거리 측정 방식을 비교해 보세요.'],
 [35.5,71,'Protocol','프로토콜','Does the response belong to this request? Figure 2 shows who starts each exchange and how a key is verified.','지금 받은 응답은 이번 요청에 대한 것일까요? 그림 2에서 통신을 시작하는 주체와 키를 확인하는 순서를 살펴보세요.'],
 [71,86.5,'Context','상황','Does being nearby mean the user wants to enter? Compare a button press with a passive approach.','가까이 있다는 사실만으로 탑승 의도를 알 수 있을까요? 버튼을 누른 경우와 차 옆을 지나가는 경우를 비교해 보세요.'],
 [86.5,100,'Application','애플리케이션','Is the shared permission still valid? Watch the clock cross noon while the phone stays one meter away.','공유 권한이 아직 유효할까요? 스마트폰을 1 m 거리에 둔 채 정오 전후의 판정이 어떻게 달라지는지 확인해 보세요.']]
 const links=['keys-range','keys-history','keys-history','keys-share']
 return `<div class="exButtons" id="ksTabs">${items.map((v,i)=>`<button aria-pressed="${i===0}" aria-controls="ksAnswer${i}" data-top="${v[0]}" data-bottom="${v[1]}">${t(v[2],v[3])}</button>`).join('')}</div><div aria-live="polite">${items.map((v,i)=>`<div class="exRead" id="ksAnswer${i}" ${i?'hidden':''}>${t(v[4],v[5])} <a class="blue" href="#${links[i]}">${t('Explore','관련 설명')} →</a></div>`).join('')}</div>`
}
function wireSurvey(saved){
 const from=$('#ksFrom'),to=$('#ksTo')
 function mark(n){
  const button=$('article.keys img[src="csur/'+n+'.png"]').closest('button')
  const area=document.createElement('span')
  area.className='ksMark'
  area.setAttribute('aria-hidden','true')
  button.append(area)
  return area
 }
 const band=mark(5),branch=mark(6)
 function update(){
  const a=from.selectedIndex,b=to.selectedIndex
  const [x,y]=surveyCounts.slice(a,b+1).reduce(([x,y],[u,v])=>[x+u,y+v],[0,0])
  $('#ksTotals').textContent=(a===b?from.value:from.value+'–'+to.value)+'　'+t(x+y+' papers / '+x+' attack studies / '+y+' defense studies','총 '+(x+y)+'편 / 공격 연구 '+x+'편 / 방어 연구 '+y+'편')
  band.hidden=a===0&&b===surveyCounts.length-1
  Object.assign(band.style,{left:7.1+90.1*a/24+'%',width:90.1*(b-a+1)/24+'%',top:'4%',height:'77%'})
 }
 from.onchange=()=>{if(+from.value>+to.value)to.value=from.value;update()}
 to.onchange=()=>{if(+to.value<+from.value)from.value=to.value;update()}
 $('#ksAll').onclick=()=>{from.selectedIndex=0;to.selectedIndex=surveyCounts.length-1;update()}
 if(saved){from.value=saved.from;to.value=saved.to}
 update()
 const buttons=[...document.querySelectorAll('#ksTabs button')]
 function choose(b){
  buttons.forEach(v=>{v.setAttribute('aria-pressed',String(v===b));document.getElementById(v.getAttribute('aria-controls')).hidden=v!==b})
  Object.assign(branch.style,{top:b.dataset.top+'%',height:b.dataset.bottom-b.dataset.top+'%',left:'29%',width:'70%'})
 }
 buttons.forEach(b=>b.onclick=()=>choose(b))
 choose(buttons[saved?.layer]||buttons[0])
}
function keyNote(){
 const titles=ko?['버튼에서 스마트폰까지','거리 측정의 두 가지 단서','연도별 연구 동향','정오에 만료되는 키','출처와 인용']:['From fob to phone','Two clues to distance','Publication trends','A key that expires at noon','Sources and citation']
 titles.push(t('Four security layers','네 가지 보안 계층'),t('Overview','연구 개요'))
 const h=i=>`<h2 id="${carIds[i]}">${titles[i]}</h2>`
 const f=(n,en,kr)=>fig(n,en,kr).replace('figures/','csur/').replace(/aspect-ratio:[^"]+/, 'aspect-ratio:'+({1:214/95,2:456/111,3:406/149,4:455/115,5:350/162,6:300/394,8:224/100,10:174/133})[n])
 const p=(en,kr)=>'<p>'+t(en,kr)+'</p>'
 return `<div class="csPaper ksPaper">${surveyIntro(f)}<div class="layout"><aside><strong>${t('On this page','목차')}</strong>${[6,0,1,2,5,3,4].map(i=>'<a href="#'+carIds[i]+'">'+titles[i]+'</a>').join('')}</aside><article class="page keys">${h(6)}
${p('At 11:59 a friend can open your car with a borrowed digital key. At noon the key expires. The same phone sits one meter from the same door. What should the car check before granting the next request?','오전 11시 59분, 친구가 빌린 디지털 키로 차 문을 엽니다. 정오가 되면 키의 사용 기한이 끝납니다. 스마트폰은 여전히 운전석 문에서 1 m 떨어져 있습니다. 친구가 다시 문을 열려고 할 때 차는 무엇을 확인해야 할까요?')}
${p('We reviewed 103 publications on automotive keyless entry. Following one unlock request from radio signal to app helps explain why we organized the evidence into four layers.','저희는 자동차 키리스 엔트리 보안을 다룬 논문 103편을 검토했습니다. 문 열기 요청 한 건을 무선 신호부터 앱의 권한 관리까지 따라가 보면, 저희가 연구를 네 계층으로 나눈 이유가 드러납니다.')}

${h(0)}
${f(1,'The body controller communicates with the fob and sends separate commands to the doors and engine controller.','차체 제어기는 키와 통신하고 도어와 엔진 제어기에 각각 잠금 제어 명령과 시동 명령을 보냅니다.')}
${p('An immobilizer checks a key before starting the engine. In remote keyless entry (RKE), a button press sends an explicit command. With passive entry and start (PKES), a person can leave the fob in a pocket. Now the car has to work out whether the key is close enough.','이모빌라이저는 시동 전에 키를 확인합니다. 원격 키(RKE)는 사용자가 버튼을 눌러 명령을 보냅니다. 스마트키(PKES)는 주머니에 넣어 둔 채로 문을 열 수 있습니다. 그만큼 차량이 직접 판단할 일이 늘어납니다. 키가 문을 열어도 될 만큼 가까운지 확인해야 합니다.')}
${f(2,'Follow the first message in each exchange. Who initiates communication, and what did the driver do?','각 흐름의 첫 화살표를 보세요. 통신을 먼저 시작하는 쪽과 운전자의 행동이 어떻게 달라지나요?')}
${carSim(false)}
${p('Move the distance limit. The phone follows the same path, but the point at which access is allowed moves. The measurement and the decision use different inputs.','허용 거리 슬라이더를 움직여 보세요. 스마트폰은 같은 경로를 따라가도 문 열기를 허용하는 지점은 달라집니다. 측정한 거리를 실제 판단에 쓰려면 기준이 필요합니다.')}
${h(1)}
${f(4,'Left, phase changes with frequency. Right, two-way ranging uses transmission and reception times.','왼쪽은 주파수에 따른 위상 변화, 오른쪽은 송수신 시각을 이용하는 양방향 거리 측정입니다.')}
${p('Phase-based ranging compares the phase of radio signals across frequencies. In two-way ranging, devices timestamp messages so the time spent waiting for a reply can be separated from travel time. In an ideal exchange, a 1 m change adds about 6.7 ns to the round trip.','위상 기반 거리 측정은 여러 주파수에서 신호의 위상을 비교합니다. 양방향 거리 측정은 송수신 시각을 기록해 상대 기기가 응답을 준비한 시간과 신호가 이동한 시간을 구분합니다. 이상적인 환경에서 거리가 1 m 늘면 왕복 전파 시간은 약 6.7 ns 늘어납니다.')}
<div class="actions"><a href="#pbr">${t('Explore phase','위상 변화 보기')} →</a><a href="#rtt">${t('Explore timing','왕복 시간 보기')} →</a></div>
${f(8,'The dashed line marks a decision threshold. Estimates to its left are classified as near.','점선은 판정 기준입니다. 거리 추정값이 왼쪽에 있으면 가까운 것으로 분류됩니다.')}
${p('Look at the area under each curve to the left of the line. For a distant key, that area represents the chance of a false acceptance based on distance alone. A mean error cannot tell us how often a decision crosses this boundary.','실제로 멀리 있는 키를 생각해 보세요. 각 곡선에서 점선 왼쪽의 면적은 거리만으로 판단할 때 그 키를 가깝다고 잘못 받아들일 확률입니다. 평균 오차만으로는 이런 일이 얼마나 자주 생기는지 알 수 없습니다.')}
${f(10,'A channel impulse response shows received power across delays. The two panels show different peak patterns.','채널 임펄스 응답(CIR)은 지연 시간에 따른 수신 전력을 보여 줍니다. 두 조건에서 봉우리의 분포가 다릅니다.')}
${p('The receiver must identify the first arrival among several peaks. A useful evaluation also counts how often no reliable estimate is available and records what the car does next.','수신기는 여러 봉우리 중 처음 도착한 경로를 찾아야 합니다. 그래서 평가할 때는 신뢰할 거리값을 얻지 못한 횟수와 그때 차량이 내린 결정도 함께 기록할 필요가 있습니다.')}
${h(2)}
${surveyYears()}
${f(5,'Annual publication counts in our selection. The two colors distinguish studies of attacks and defenses.','선정한 문헌의 연도별 편수입니다. 색상은 공격 연구와 방어 연구를 구분합니다.')}
${p('Of the 103 papers, 44 focused on attacks and 59 on defenses. Defense studies became more frequent from 2018 onward. These counts describe research activity. They cannot tell us how often incidents occur on the road.','103편 중 공격을 중심으로 다룬 논문은 44편, 방어를 다룬 논문은 59편이었습니다. 2018년부터는 대체로 방어 연구가 더 많았습니다. 이 그래프는 연구 동향을 보여 주므로 실제 차량에서 발생한 사고 빈도로 해석할 수는 없습니다.')}
${h(5)}
${surveyLayers()}
${f(6,'The taxonomy connects each layer to the security questions examined in the literature. Select the figure to zoom.','계층별로 문헌에서 다룬 보안 문제를 분류했습니다. 그림을 누르면 세부 항목을 확대할 수 있습니다.')}


${h(3)}
${f(3,'The owner and friend have separate devices and services. The vehicle sits between them in the Digital Key framework.','디지털 키 구조에서 중앙은 차량, 왼쪽은 소유자 기기와 서버, 오른쪽은 키를 공유받은 친구의 기기와 서버입니다.')}
${p('A friend can receive a key with a time limit. The vehicle needs a way to enforce that limit when the friend returns. Keep the limit at 2 m for the first run, then drag the timeline across noon.','친구에게 정오까지만 차를 쓰도록 권한을 줬다면 차량도 그 기한을 적용할 수 있어야 합니다. 먼저 허용 거리를 2 m로 두고 재생 막대를 정오 앞뒤로 움직여 보세요.')}
${carSim(true)}
${p('At noon the distance check still passes, but the next unlock request is denied. This example says nothing about automatically relocking a door that is already open. Try a 0.5 m limit. Now even a valid key fails the distance check.','정오에도 거리 조건은 충족하지만 새 문 열기 요청은 거부됩니다. 이미 열린 문이 자동으로 잠긴다는 뜻은 아닙니다. 허용 거리를 0.5 m로 줄이면 기한이 남아 있어도 거리 조건에서 거부됩니다.')}
${p('A harder case is early revocation. If the owner cancels access at 11:30 while the car is offline, when does that change take effect? A useful system test records when the owner requested cancellation, when the vehicle learned about it and when it first denied access.','만약 소유자가 11시 30분에 공유를 취소했는데 차량이 오프라인이라면 어떨까요? 미리 정해 둔 만료 시각과 달리 취소 사실은 차량에 전달되어야 합니다. 이때는 소유자가 취소한 시각, 차량이 이를 확인한 시각, 실제로 요청을 처음 거부한 시각을 따로 기록하면 지연이 생긴 지점을 찾을 수 있습니다.')}
<a class="blue" href="#channel-sounding">${t('Related experiment — Bluetooth Channel Sounding','관련 실험 보기 — Bluetooth Channel Sounding')} →</a>
${h(4)}
<p><a class="blue" href="https://doi.org/10.1145/3863940">Security of Keyless Entry Systems in Modern Automobiles ↗</a><br>Kyungho Joo*, Yeongjae Seo*, Wonsuk Choi<br>ACM Computing Surveys, 2026<br><small>* ${t('Equal contribution','공동 제1저자')}</small></p>
<p class="credit">${t('Figures 1–6, 8 and 10 were cropped from the accepted manuscript. Captions and animations were created for this note.','게재 승인본에서 그림 1~6, 8, 10을 발췌했습니다. 그림 설명과 애니메이션은 이 글을 위해 새로 만들었습니다.')} © 2026 Kyungho Joo, Yeongjae Seo &amp; Wonsuk Choi. <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></p>
<pre>@article{joo2026keyless,
  title = {Security of Keyless Entry Systems in Modern Automobiles},
  author = {Joo, Kyungho and Seo, Yeongjae and Choi, Wonsuk},
  journal = {ACM Computing Surveys},
  year = {2026},
  doi = {10.1145/3863940}
}</pre><button class="blue" id="copy">${t('Copy BibTeX','BibTeX 복사')}</button></article></div></div>`
}
