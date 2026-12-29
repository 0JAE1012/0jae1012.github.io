// Each diagram keeps an unmarked copy in the existing zoom dialog.
function exploreNote(route){
 const root=$('article')
 if(!root)return
 const get=s=>root.querySelector(s)
 const picture=key=>get('img[src="'+key+'"]')?.closest('figure')
 const insert=(after,html)=>{
 const el=document.createElement('section')
 el.className='explore'
 el.innerHTML=html
 after.after(el)
 return el
 }
 const btns=names=>`<div class="exButtons">${names.map((name,i)=>`<button type="button" aria-pressed="${i===0}">${name}</button>`).join('')}</div>`
 function choice(el,show){
 const buttons=[...el.querySelectorAll('.exButtons button')]
 const pick=i=>{buttons.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));show(i)}
 buttons.forEach((b,i)=>b.onclick=()=>pick(i))
 pick(0)
 return pick
 }
 function focusFigure(key,items,onPick,start=0){
 const fig=picture(key),zoom=fig.querySelector('.enlarge'),img=zoom.querySelector('img')
 const box=document.createElement('div')
 box.className='exMap'
 box.style.maxWidth=img.style.maxWidth || '100%'
 const copy=img.cloneNode()
 copy.alt=''
 copy.removeAttribute('style')
 box.append(copy)
 fig.prepend(box)
 zoom.classList.add('exZoom')
 zoom.querySelector('span')?.remove()
 zoom.append(t('Original ↗','원본 확대 ⤢'))
 fig.querySelector('figcaption').append(zoom)
 const selector=insert(fig,`<small>${t('Select a region or a label to explore the figure.','그림의 표시 영역이나 아래 이름을 선택해 보세요.')}</small>${btns(items.map(v=>v[0]))}<div class="exRead" aria-live="polite"></div>`)
 const spots=items.map(([title,rect],i)=>{
 const b=document.createElement('button')
 b.type='button';b.className='exSpot'
 b.setAttribute('aria-label',t('In figure — ','그림에서 선택 — ')+title)
 ;['left','top','width','height'].forEach((prop,j)=>b.style[prop]=rect[j]+'%')
 box.append(b)
 return b
 })
 const select=choice(selector,i=>{
 spots.forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
 selector.querySelector('.exRead').textContent=items[i][2]
 if(onPick)onPick(i)
 })
 spots.forEach((b,i)=>b.onclick=()=>select(i))
 if(start)select(start)
 return {select,selector}
 }
 const example=t('Illustration with hypothetical times.','원리를 설명하기 위해 임의의 시간을 사용했습니다.')
 function timeline(after,title,items,caption=example){
 const el=insert(after,`<h2>${title}</h2><div class="exScene">
 <div class="exTop"><b class="exPhase"></b><output></output></div>
 <svg viewBox="0 0 540 164" role="img" aria-label="${title}">${items.map(([label],i)=>{
 const x=270+(i-(items.length-1)/2)*(510/items.length)
 return `<g transform="translate(${x},63)"><circle r="30"/><text y="8">${i+1}</text><text y="75">${label}</text></g>`
 }).join('')}<circle class="exDot" r="6" cy="63"/></svg>
 <div class="exLine"><button class="exPlay"></button><input type="range" min="0" step="1" value="0" aria-label="${t('Timeline','진행 위치')}"><button class="exReset">${t('Reset','처음으로')} ↺</button></div>
 <div class="exNarrate" role="status"></div><small>${caption}</small></div>
 ${btns(items.map(x=>x[0]))}`)
 const q=s=>el.querySelector(s),steps=[...el.querySelectorAll('g')],bs=[...el.querySelectorAll('.exButtons button')],range=q('input'),play=q('.exPlay')
 const end=items.at(-1)[1]+1500
 range.max=end
 let handle=0,base=0,prev=-1
 function draw(ms){
 const i=items.reduce((r,s,j)=>ms>=s[1]?j:r,0)
 const next=items[i+1],delta=510/items.length
 const progress=next?(ms-items[i][1])/(next[1]-items[i][1]):0
 range.value=ms
 q('output').textContent=(ms/1000).toFixed(1)+' s'
 const dot=q('.exDot')
 dot.setAttribute('cx',270+(i-(items.length-1)/2)*delta+35+progress*(delta-70))
 dot.style.visibility=next?'visible':'hidden'
 if(prev!==i){
 prev=i
 bs.forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
 steps.forEach((g,j)=>g.classList.toggle('active',i===j))
 q('.exPhase').textContent=items[i][0]
 q('.exNarrate').textContent=items[i][2]
 }
 play.textContent=handle?t('Ⅱ Pause','Ⅱ 정지'):ms>=end?t('↺ Replay','↺ 다시 보기'):t('▶ Play','▶ 재생')
 }
 function seek(ms){cancelAnimationFrame(handle);handle=0;draw(ms)}
 function tick(now){
 if(!el.isConnected)return
 const ms=Math.max(0,now-base)
 if(ms>=end)return seek(end)
 draw(ms);handle=requestAnimationFrame(tick)
 }
 play.onclick=()=>{
 if(handle)return seek(+range.value)
 const ms=+range.value===end?0:+range.value
 base=performance.now()-ms;handle=requestAnimationFrame(tick);draw(ms)
 }
 q('.exReset').onclick=()=>seek(0)
 range.oninput=()=>seek(+range.value)
 bs.forEach((b,i)=>b.onclick=()=>seek(items[i][1]))
 draw(0)
 }
 function bars(after,title,options,labels,values,interpret,source){
 const el=insert(after,`<h2>${title}</h2>${btns(options)}<div class="exPlot">${labels.map(x=>`<div><span>${x}</span><div><i></i></div><b></b></div>`).join('')}</div><div class="exRead" role="status"></div><small>${source}</small>`)
 choice(el,i=>{
 el.querySelectorAll('.exPlot>div').forEach((row,j)=>{
 const val=values[i][j]
 row.querySelector('i').style.width=val+'%'
 row.querySelector('b').textContent=val.toFixed(2)+'%'
 })
 el.querySelector('.exRead').textContent=interpret(i)
 })
 }
 function related(after,links){
 insert(after,`<div class="actions">${links.map(([r,label])=>`<a href="#${r}">${label} →</a>`).join('')}</div>`)
 }
 const packetLink=['patent-packets',t('Which actions send messages?','어떤 화면 동작이 통신으로 이어질까?')]
 const ecuLink=['patent-ecu',t('ECU error tracking','ECU 오류 추정 특허')]
 const iotLink=['patent-iot',t('Smart light example','스마트 조명 예시')]
 const delayLink=['iot-delay',t('When messages arrive late','메시지가 늦게 도착한다면')]
 const carLink=['digital-key-survey',t('Digital key generations','디지털 키 세대별 비교')]
 const record=(i,filed,no,published)=>{
 const h=root.querySelectorAll('h2')
 const number=patents[i][3]
 h[h.length-1].nextElementSibling.insertAdjacentHTML('afterend',recordList([[filed,'Filed in Korea, '+no,'국내 출원 '+no],[patents[i][0],'Granted, KR '+number,'국내 등록 '+number],[published,'Publication KR'+number.replace('-','')+'B1','등록공보 발행 KR'+number.replace('-','')+'B1']]))
 }
 if(route==='patent-ecu'){
 focusFigure('patents/tec1.png',[
 ['ECU A',[8,9,26,41],t('One transmitter on the shared bus. Its error history belongs to this controller alone.','버스를 함께 쓰는 송신기 중 하나입니다. A의 전송 오류는 A의 기록에 따로 남습니다.')],
 ['ECU B',[40,9,25,41],t('B shares the wiring with A but keeps a separate counter. An observation about A cannot simply be copied to B.','B는 A와 같은 배선을 쓰지만 별도의 카운터를 관리합니다. A에서 관찰된 변화를 B에도 그대로 적용할 수는 없습니다.')],
 [t('Module 200','모듈 200'),[73,9,25,41],t('The observer estimates the two histories from one shared stream. It does not read either ECU’s internal register.','하나의 신호 흐름에서 두 장치의 이력을 각각 추정합니다. 두 장치의 내부 레지스터를 직접 읽지는 않습니다.')],
 ['CAN',[0,73,100,26],t('The two lines represent the high and low sides of one differential bus. Both ECUs observe the same bus activity.','두 선은 하나의 차동 버스를 구성하는 CAN High와 CAN Low입니다. A와 B 모두 같은 버스의 활동을 관찰합니다.')]])
 timeline(get('.walkthrough'),t('Two records on one bus','하나의 버스에 두 개의 기록이 필요한 이유'),[
 [t('Start','시작'),0,t('The observer keeps one entry for each controller. Neither has a recorded outcome yet.','관찰 장치가 A와 B의 기록을 따로 준비합니다. 아직 어느 쪽에도 전송 결과가 없습니다.')],
 ['ECU A',1500,t('A completes a transmission. The latest observation for A is success. B still has no recorded outcome.','A가 전송을 마쳤습니다. A의 최근 기록은 성공이고 B는 아직 관찰 전입니다.')],
 ['ECU B',3100,t('An error is associated with B’s transmission. B’s record changes. A’s last recorded result remains success.','B의 전송 중 오류가 관찰됩니다. B의 기록이 바뀌고 A의 최근 기록은 성공으로 남습니다.')],
 [t('Compare','비교'),4900,t('A and B have different histories. A recorded event and the estimated counter value are different quantities.','두 장치의 전송 이력이 달라졌습니다. 관찰한 오류의 횟수와 추정한 TEC 값은 서로 다른 양입니다.')]],t('Illustrative events only. This timeline does not compute numeric TEC values.','가상의 전송 이력입니다. 실제 TEC 수치 계산은 생략했습니다.'))
 related(picture('patents/tec4.png'),[['can-intervals',t('Frame timing study','프레임 간격 연구')],['can-dataset',t('CAN dataset','CAN 데이터셋 연구')]])
 record(0,'2023.11.14','10-2023-0157552','2026.11.27')
 }
 if(route==='patent-packets'){
 focusFigure('patents/app1.png',[
 [t('App','앱 화면'),[42,5,20,45],t('A menu can open locally. An app action is useful context, even when there is no network exchange.','설정 메뉴는 단말기 안에서만 열릴 수 있습니다. 통신이 없어도 어떤 화면 동작이 있었는지는 구분할 수 있습니다.')],
 [t('Appliance','가전제품'),[0,53,33,47],t('The user expects a change at the appliance. A thermostat may accept a new setpoint long before the room warms up.','사용자가 기대하는 변화는 기기에서 일어납니다. 온도 조절기는 설정값을 바꿔도 방이 바로 따뜻해지지는 않습니다.')],
 [t('System 100','장치 100'),[70,52,30,48],t('The system relates the app action to the observed communication. The application produces the messages.','자동생성장치는 앱 동작과 관찰된 통신의 관계를 기록합니다. 메시지를 만들어 보내는 주체는 앱입니다.')]])
 timeline(get('.walkthrough'),t('A thermostat set to 23 °C','희망 온도를 23°C로 바꾼다면'),[
 [t('Menu','메뉴'),0,t('The user opens settings. The menu is stored on the phone in this example. No message is needed.','사용자가 설정을 엽니다. 이 예시에서는 메뉴가 단말기에 저장돼 있어 통신이 필요 없습니다.')],
 [t('Edit','값 변경'),1600,t('The screen now shows 23 °C. This app keeps the choice locally until the user confirms it.','화면에는 23°C가 보입니다. 이 앱은 사용자가 저장하기 전까지 변경값을 단말기에만 보관합니다.')],
 [t('Save','저장'),3200,t('The app sends the new setting. Of the three interactions, only Save required communication here.','앱이 새 희망 온도를 보냅니다. 지금까지 세 동작 중 통신이 발생한 것은 저장입니다.')],
 [t('Device','기기'),5000,t('The thermostat acknowledges the setpoint. The measured room temperature may still be 21 °C.','기기가 설정값을 확인합니다. 이때 실제 실내 온도는 여전히 21°C일 수 있습니다.')]],t('Illustrative app. Other apps may send changes immediately.','가상의 앱입니다. 실제 앱은 값을 바꾸는 즉시 전송할 수도 있습니다.'))
 related(picture('patents/app6.jpg'),[iotLink,['sendmessage',t('Companion app study','컴패니언 앱 논문')]])
 record(2,'2023.10.23','10-2023-0141820','2026.03.23')
 }

 if(route==='channel-sounding'){
 const place=get('#place')
 const values=[['0.805','1.523','1.946','0.551'],['0.383','0.090','0.101','1.307'],['0.029','0.028','0.190','0.484'],['0.039','0.033','0.238','0.617']]
 // Fig. 7 photo edges in the 2525 × 510 original, excluding gutters and captions.
 const bounds=[[6,25,608,428],[642,26,1242,428],[1278,17,1880,428],[1913,16,2516,428]]
 const regions=bounds.map(([x,y,right,bottom])=>[100*x/2525,100*y/510,100*(right-x)/2525,100*(bottom-y)/510])
 const photos=focusFigure('figures/7.png',Array.from(place.options,(o,i)=>[o.text,regions[i],t('Pixel 9 mean absolute error at 5 m','5 m 지점에서 Pixel 9의 평균 절대 오차')+' '+values[i][2]+' m. '+t('See all four devices in the chart below.','아래 그래프에서 네 기기를 비교해 보세요.')]),i=>{place.selectedIndex=i;chart()},place.selectedIndex)
 picture('figures/7.png').querySelector('.exMap').classList.add('sitePhotos')
 place.onchange=()=>photos.select(place.selectedIndex)
 related(get('#citation').previousElementSibling,[carLink,['keyless-entry',t('How a car uses distance','차량이 거리를 판단하는 방법')]])
 }
 if(route==='keyless-entry'){
 focusFigure('csur/3.png',[
 [t('Owner','소유자'),[1,22,34,55],t('The owner decides which rights to share and for how long. An expiration date can be agreed in advance.','소유자는 어떤 권한을 언제까지 공유할지 정합니다. 만료 시각은 미리 정할 수 있습니다.')],
 [t('Vehicle','차량'),[45,22,10,55],t('The car makes the local decision. A saved expiry time and a later cancellation can reach it at different times.','실제 문을 여는 판단은 차량이 내립니다. 미리 저장된 만료 시각과 나중에 결정된 취소 정보는 차량에 도달하는 시점이 다를 수 있습니다.')],
 [t('Friend','공유받은 사람'),[65,22,34,55],t('The recipient has a separate phone and key. Standing near the car does not extend a permission’s lifetime.','공유받은 사람도 자신의 기기와 키를 사용합니다. 차 옆에 계속 서 있어도 권한의 기한이 연장되지는 않습니다.')],
 [t('Services','서버'),[1,2,98,17],t('The services at the top belong to different participants. A change visible in one app need not have reached every participant yet.','위쪽에는 서로 다른 주체의 서버가 있습니다. 한 앱에 반영된 변경 사항이 모든 참여자에게 동시에 전달된다고 가정할 수 없습니다.')]])
 related(get('#keys-cite').previousElementSibling,[carLink])
 }
 if(route==='digital-key-survey'){
 const table=picture('studies/ksae3.png')
 const keys=[...get('.walkthrough').querySelectorAll('button')]
 const img=table.querySelector('img')
 const marker=document.createElement('i')
 marker.className='exRowMark';marker.setAttribute('aria-hidden','true')
 img.after(marker)
 const setRow=i=>{marker.style.top=[22,44,68][i]+'%';marker.style.height=[22,24,26][i]+'%'}
 keys.forEach((b,i)=>b.addEventListener('click',()=>setRow(i)))
 setRow(0)
 timeline(table,t('What does each check establish?','차량이 확인하는 세 가지 조건'),[
 [t('Request','요청'),0,t('A driver touches the door handle. In this example the car treats that gesture as a request to enter.','운전자가 손잡이를 잡습니다. 이 예에서는 차량이 이 행동을 문 열기 요청으로 받아들입니다.')],
 [t('Key','키'),1400,t('The car verifies the key. That tells it which credential is participating.','차량이 키를 확인합니다. 어떤 자격 증명이 사용됐는지 알 수 있습니다.')],
 [t('Location','위치'),2900,t('The vehicle considers whether the phone is close to the relevant door. This is a separate question from ownership.','스마트폰이 해당 문과 충분히 가까운지 판단합니다. 소유권을 확인하는 일과는 별개의 질문입니다.')],
 [t('Rights','권한'),4400,t('The decision also depends on whether access is still permitted at this time.','현재 시각에도 문을 열 권한이 유효한지 함께 고려합니다.')]],t('An example of a decision, not a protocol trace.','판단 기준을 설명하는 가상 사례입니다. 표준의 실제 통신 순서를 나타내지 않습니다.'))
 }
 if(route==='video-benchmark'){
 const methods=['V-BAD','H-Opt','Geo-TRAP','CLVA','C-DUP','U3D']
 const fr=[[96.03,93.06,93.06],[98.01,76.23,74.25],[82.17,80.19,80.19],[91.08,72.27,72.27],[87.12,88.11,88.11],[74.25,74.25,74.25]]
 bars(picture('studies/edge.jpg'),t('Hold the method fixed and compare precision','같은 방법에서 정밀도만 바꾸면?'),methods,['FP32','FP16','INT8'],fr,i=>{
 const delta=fr[i][2]-fr[i][0]
 return methods[i]+'  |  FP32 → INT8　'+(delta>0?'+':'')+delta.toFixed(2)+t(' percentage points. This is the change in fooling rate, not the change in ordinary video accuracy.','%p. 처음에 맞힌 영상을 잘못 분류하게 된 비율의 변화입니다. 일반 영상의 정확도 변화와 구분해 읽어야 합니다.')
 },t('Table 2, Jetson Orin Nano. All bars use the same 0–100% scale.','원문 표 2, Jetson Orin Nano. 모든 막대의 범위는 0~100%입니다.'))
 }
 if(route==='sharp'){
 const orig=get('.sharpGrid')
 const grid=insert(orig.closest('figure'),`<h2>${t('Compare the same scene','같은 장면을 겹쳐 보면')}</h2>${btns([t('Depth','깊이 지도'),t('Camera','카메라 영상')])}<div class="exWipe"><img><img><i></i></div><label class="exSplit">${t('Reference','기준 장면')}<input aria-label="${t('Comparison boundary','비교 경계')}" type="range" min="0" max="100" value="50">SHARP</label><div class="exRead"></div><small>${t('Original panels from Fig. 1(b). The slider reveals a portion of each image.','원문 그림 1(b)의 두 패널입니다. 슬라이더를 움직이면 양쪽 그림의 표시 범위가 바뀝니다.')}</small>`)
 const split=grid.querySelector('input')
 split.oninput=()=>grid.style.setProperty('--split',split.value+'%')
 split.oninput()
 choice(grid,i=>{
 const src=[...orig.querySelectorAll('img')]
 grid.querySelectorAll('img').forEach((img,j)=>{const ref=src[j*2+1-i];img.src=ref.src;img.alt=(j?'SHARP ':'Reference ')+ref.alt})
 grid.querySelector('.exRead').textContent=i?t('Find the outline of the vehicle first. Switch to Depth without moving the divider.','먼저 차량의 윤곽을 찾으세요. 경계를 그대로 둔 채 깊이 지도로 전환해 보세요.'):t('Compare the vehicle’s apparent boundary against the road behind it. The divider is a viewing aid, not a measured distance.','차량 윤곽이 뒤쪽 도로와 얼마나 구별되는지 살펴보세요. 경계선은 그림 비교용이며 측정한 거리를 나타내지 않습니다.')
 })
 }
 if(route==='medical-gan'){
 const scores=[[58.51,89.61,88.98],[85.70,88.93,91.28],[88.70,87.49,89.74],[90.73,90.76,91.41]]
 bars(get('.medical'),t('Now hold training data fixed','이번에는 학습 조건을 고정해 보면'),ko?['원본','기하 변형','합성 추가','두 방식 결합']:['Original','Geometric','Synthetic','Both'],['U-Net 1','U-Net 2','FPN'],scores,i=>i?t('Change from the original training set, in percentage points. ','원본만 쓴 조건에서 달라진 폭입니다. ')+scores[i].map((n,j)=>['U-Net 1','U-Net 2','FPN'][j]+' '+(n>=scores[0][j]?'+':'')+(n-scores[0][j]).toFixed(2)+'%p').join(' / '):t('The models start from different baselines. Compare each with its own original score.','세 모델의 출발점이 다릅니다. 증강 효과는 각 모델의 원래 점수와 비교해야 합니다.'),t('Table 2. IoU measures the intersection divided by the union of the predicted and labeled regions.','원문 표 2. IoU는 예측 영역과 정답 영역의 교집합을 합집합으로 나눈 값입니다.'))
 }
 if(route==='sendmessage'){
 focusFigure('studies/lab.jpg',[
 ['Android',[0,55,23,44],t('The phone gives an observable record of what the user chose. A screen transition can occur entirely on this device.','단말기에서는 사용자가 어떤 동작을 선택했는지 볼 수 있습니다. 화면 전환은 단말기 안에서만 끝날 수도 있습니다.')],
 [t('Server','서버'),[1,0,98,54],t('The server view describes a different part of the system. A record here does not by itself confirm that a device has acted.','서버 기록은 서비스 쪽에서 일어난 일을 보여 줍니다. 이 기록만으로 기기가 동작을 마쳤는지는 알 수 없습니다.')],
 [t('Device','기기'),[80,60,20,39],t('The appliance has its own physical state. For example, a light can take time to switch on even after a request has been accepted.','기기에는 독립적인 물리 상태가 있습니다. 예를 들어 요청이 접수된 뒤 실제 조명이 켜지기까지 시간이 걸릴 수 있습니다.')]])
 related(picture('studies/devices.jpg'),[packetLink,iotLink])
 }
 if(route==='iot-apps'){
 const {selector}=focusFigure('studies/apps.jpg',[
 [t('Interface','앱 화면'),[0,14,30,83],t('The user recognizes the shape and meaning of a control even when the underlying code has been renamed.','코드 내부의 이름이 바뀌어도 사용자는 버튼의 모양과 용도를 알아볼 수 있습니다.')],
 [t('Interaction','사용자 동작'),[67,0,33,100],t('An interaction describes what the user did. It is distinct from how the application implements that action.','사용자 동작은 화면에서 무엇을 했는지를 가리킵니다. 앱 내부에서 이를 어떻게 구현했는지는 별도의 문제입니다.')]])
 timeline(selector,t('Two views of a familiar switch','스위치 하나를 보는 두 관점'),[
 [t('Before','변경 전'),0,t('A reading lamp is off. The app shows a switch and a familiar room name.','독서등이 꺼져 있습니다. 앱에는 스위치와 익숙한 방 이름이 보입니다.')],
 [t('Update','업데이트'),1800,t('A new release changes the names used in the app’s code. The screen can still look identical.','새 버전에서 앱 내부의 이름이 달라졌습니다. 사용자가 보는 화면은 이전과 같을 수 있습니다.')],
 [t('After','변경 후'),3600,t('A person can still describe the same intended action. That distinction motivates the question studied in the poster.','사용자는 달라지지 않은 동작의 의미를 설명할 수 있습니다. 이 차이가 포스터의 연구 질문으로 이어집니다.')]],t('A fictional update illustrates the distinction between interface and implementation.','화면과 내부 구현의 차이를 설명하기 위한 가상의 업데이트입니다.'))
 }

 if(route==='iot-delay'){
 const {selector}=focusFigure('studies/delay.jpg',[
 [t('Sensor','기기'),[17,67,27,31],t('A sensor reports the room as it was at the observation time.','센서가 기록한 정보는 관측 시점의 방 상태를 나타냅니다.')],
 [t('Router','라우터'),[16,42,72,12],t('The home router connects several paths. Messages need not arrive at the same time.','홈 라우터는 여러 경로를 연결합니다. 경로에 따라 정보의 도착 시각이 달라질 수 있습니다.')],
 [t('Local','로컬 플랫폼'),[71,80,16,16],t('Some decisions are made in the home. A local service still needs to know how recent its input is.','일부 판단은 집 안에서 이루어집니다. 로컬 서비스도 전달받은 정보가 얼마나 최근 것인지 알아야 합니다.')],
 [t('Cloud','클라우드'),[20,1,65,31],t('The cloud platforms can participate in decisions about the same room. The current state may differ from the last report.','클라우드 플랫폼도 같은 방에 대한 판단에 관여할 수 있습니다. 마지막으로 보고받은 상태와 현재 상태가 다를 수 있습니다.')]])
 timeline(selector,t('An empty room that is no longer empty','빈방에 사람이 다시 들어오면'),[
 [t('Sensed','관측'),0,t('The sensor sees an empty room. Its observation is correct at this instant.','센서가 빈방을 관측합니다. 이 시점의 기록은 정확합니다.')],
 [t('Return','귀가'),1500,t('Someone walks back in. The original observation is now out of date.','사람이 다시 들어옵니다. 앞서 기록한 정보는 이제 현재 상태와 다릅니다.')],
 [t('Rule','판단'),3000,t('An automation rule receives the earlier observation. The observation time and the decision time differ.','자동화 규칙에 앞선 관측값이 도착합니다. 판단 시각과 정보가 만들어진 시각이 다릅니다.')],
 [t('Light','조명'),4500,t('The light goes out in an occupied room. A correct measurement can still lead to an unsuitable action.','사람이 있는 방에서 조명이 꺼집니다. 관측 당시에는 맞았던 정보가 뒤늦게 적용된 결과입니다.')]])
 related(selector.nextElementSibling,[iotLink])
 }
 if(route==='metaverse-finance'){
 const {selector}=focusFigure('studies/bank.jpg',[
 [t('Visitor','방문자'),[0,31,25,69],t('A virtual visit can begin with an avatar. The person behind it may need a separate identity check for a financial request.','가상 지점에는 아바타로 방문합니다. 실제 금융 요청을 처리할 때는 그 사람의 신원을 별도로 확인할 수 있습니다.')],
 [t('Bank','은행'),[25,30,48,70],t('The middle of the diagram links a request to a service provider. The specific terms that a person saw and accepted matter here.','가운데에는 요청을 처리하는 금융기관이 있습니다. 사용자가 어떤 조건을 보고 동의했는지가 중요합니다.')],
 [t('Exchange','거래'),[74,24,26,76],t('The right side shows a separate transaction between members. A transaction record and an identity record serve different purposes.','오른쪽은 회원 간 거래를 보여 줍니다. 거래 내역과 본인 확인 기록은 서로 다른 목적을 갖습니다.')]])
 timeline(selector,t('Visiting a branch and making a request','지점에 들어가는 것과 신청하는 것'),[
 [t('Visit','방문'),0,t('A visitor joins a virtual branch. No product has been requested.','사용자가 가상 지점에 들어옵니다. 아직 신청한 상품은 없습니다.')],
 [t('Review','설명 확인'),1500,t('The visitor reads the terms. Viewing information does not record agreement.','상품 설명을 읽습니다. 설명을 열어 본 것만으로 동의한 것은 아닙니다.')],
 [t('Confirm','확인'),3200,t('A separate confirmation connects the person to a specific request and its terms.','별도의 확인을 통해 누가 어떤 조건의 요청에 동의했는지 연결할 수 있습니다.')]],t('A fictional service flow based on the 2022 survey.','2022년 동향 연구의 내용을 설명하는 가상의 서비스 예시입니다.'))
 }
 if(route==='can-dataset'||route==='can-intervals'){
 const periodic=route==='can-dataset'
 const fig=picture(periodic?'studies/state.jpg':'studies/short.jpg')
 const el=insert(fig,`<h2>${periodic?t('Do all messages follow a clock?','모든 메시지는 일정한 주기로 올까?'):t('Same order, different timing','순서가 같아도 간격이 달라진다면')}</h2>
 ${btns(periodic?[t('Periodic','주기 전송'),t('Event-driven','이벤트 전송'),t('Both','함께 보기')]:[t('Even spacing','일정한 간격'),t('Uneven spacing','다른 간격')])}
 <div class="exScene"><svg viewBox="0 0 550 190" role="img" aria-label="${t('Illustrative message arrival times','메시지 도착 시점 예시')}"></svg><label class="exLine">${t('Window','관측 구간')}<input type="range" min="10" max="100" value="80"><output></output></label><div class="exNarrate" role="status"></div><small>${t('Synthetic timing diagram. A and B are example message labels. The chart does not estimate AUC.','가상의 도착 시각입니다. A와 B는 예시 메시지이며 실제 AUC를 계산하는 그래프가 아닙니다.')}</small></div>
 <div class="exRead"></div>`)
 const slices=el.querySelector('input'),svg=el.querySelector('svg')
 choice(el,i=>{
 function plot(){
 const stop=Number(slices.value)
 const times=periodic?[[5,25,45,65,85],[16,57,94]]:i?[[5,30,70],[12,61,90]]:[[5,35,65],[20,50,80]]
 const rows=times.map((arr,j)=>periodic&&i!==2&&i!==j?[]:arr)
 const seen=rows.flatMap((arr,j)=>arr.filter(x=>x<=stop).map(x=>[x,'AB'[j]])).sort((a,b)=>a[0]-b[0])
 svg.innerHTML=`<rect x="55" y="18" width="${stop*4.6}" height="116" rx="5" fill="#244364"/><path d="M55 50H515M55 104H515" stroke="#708fae"/>`+rows.map((arr,j)=>`<text x="27" y="${58+54*j}">${'AB'[j]}</text>`+arr.map(x=>`<rect x="${49+4.6*x}" y="${33+54*j}" rx="4" width="12" height="34" fill="${j?'#ffce75':'#54e5cd'}" opacity="${x<=stop?1:0.25}"/>`).join('')).join('')+[0,25,50,75,100].map(x=>`<text x="${55+4.6*x}" y="166">${x}</text>`).join('')
 el.querySelector('output').textContent=stop+' ms'
 el.querySelector('.exNarrate').textContent=(seen.map(x=>x[1]).join(' → ')||'—')+'　|　'+(periodic?t('Messages ','메시지 수 ')+seen.length:t('Gaps ','간격 ')+(seen.length>1?seen.slice(1).map(([x],j)=>x-seen[j][0]).join(', ')+' ms':'—'))
 }
 slices.oninput=plot;plot()
 el.querySelector('.exRead').textContent=periodic?t('Shorten the window. An event-driven channel may be quiet even though a periodic channel is active. Silence alone is ambiguous.','관측 구간을 줄여 보세요. 주기 메시지가 도착하는 동안에도 이벤트가 없으면 다른 줄은 비어 있을 수 있습니다. 메시지가 없다는 사실만으로 원인을 알 수 없습니다.'):t('Set the window to 100 ms and switch between patterns. The label sequence remains A–B–A–B–A–B while the gaps change.','관측 구간을 100 ms로 늘리고 두 패턴을 바꿔 보세요. A–B–A–B–A–B 순서는 그대로지만 도착 간격은 달라집니다.')
 })
 related(el,[ecuLink])
 }
}

