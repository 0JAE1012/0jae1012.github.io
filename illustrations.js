function fig(n,en,kr){
 const label=t(en,kr)
 return `<figure class="paperFig"><button class="enlarge" aria-label="${t('Enlarge','확대')} ${n}"><img style="aspect-ratio:${[0,1210/550,1225/560,1210/240,1210/565,1210/515,2510/650,2525/510,2315/725,1210/1020,0,2520/815,2520/815,2520/810,2520/810][n]}" loading="lazy" src="figures/${n}.png" alt="${label}"><span aria-hidden="true">⤢</span></button><figcaption><b>${t('Fig. ','그림 ')}${n}</b>　${label}</figcaption></figure>`
}
function sim(type){
 const p=type==='PBR'
 return `<section class="sim" data-type="${type}">
 <div class="simhead"><b>${type}</b> ${p?t('Phase-based ranging','위상 기반 거리 측정'):t('Round-trip time','왕복 시간 측정')}</div>
 <svg viewBox="0 0 560 306" role="img" aria-label="${p?t('Frequency sweep and unwrapped phase','주파수와 누적 위상 변화'):t('Packet round trip with reply delay','응답 대기 시간을 포함한 패킷 왕복')}"></svg>
 <div class="step"></div>
 <div class="controls"><button class="play"></button><input class="time" type="range" value="0" min="0" max="1000" aria-label="${t('Playback position','재생 위치')}"><button class="reset">${t('Replay','다시 보기')} ↺</button></div>
 <label class="controls">${t('Distance','거리')}<input class="distance" type="range" value="5" min="1" max="10" step=".5"><output>5 m</output></label>
 <div class="formula"></div>
 <small>${t('Idealized example · c ≈ 3 × 10⁸ m/s. Timing is illustrative.','원리 설명용 예시 | 빛의 속도 ≈ 3 × 10⁸ m/s. 재생 시간은 실제와 다릅니다.')}</small></section>`
}
const line=(x,y,a,b,c='#527092',w=2,d='')=>`<line x1="${x}" y1="${y}" x2="${a}" y2="${b}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${d}"/>`
const txt=(x,y,s,c='#d9eaff',z=19,align='middle')=>`<text x="${x}" y="${y}" fill="${c}" font-size="${z}" text-anchor="${align}">${s}</text>`
const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
const blue='#79b7ff', mint='#54e5cd', gold='#ffce75'
function pbr(d,u){
 const a=Math.min(1,u/.76),b=Math.min(1,Math.max(0,(u-.76)/.24)),df=40*a,deg=2.4*d*df,rad=Math.PI*deg/180
 const x=198+326*a,y=245-deg*.185
 let s=txt(88,31,t('Relative phase','상대 위상'))+txt(350,31,t('Unwrapped phase','누적 위상'))+
 '<circle cx="87" cy="145" r="60" stroke="#6488ac" stroke-width="2" fill="none"/>'
 for(let k=0;k<24;k++){let q=k*Math.PI/12;s+=line(87+54*Math.cos(q),145+54*Math.sin(q),87+60*Math.cos(q),145+60*Math.sin(q))}
 s+=line(87,145,147,145,gold,3,'4 3')+line(87,145,87+55*Math.cos(rad),145-55*Math.sin(rad),mint,4)+dot(87,145,5,'white')+dot(87+55*Math.cos(rad),145-55*Math.sin(rad),6,mint)+txt(87,242,Math.floor(deg%360+1e-7)+'°',mint,23)
 for(let k of [0,360,720])s+=line(198,245-k*.185,524,245-k*.185,'#426181',1.4,'5 4')+txt(190,251-k*.185,k+'°','#a8bdd5',16,'end')
 s+=line(198,53,198,245)+line(198,245,524,245)+line(198,245,x,y,mint,4)+line(x,y,x,245,blue,2,'5 6')
 for(let k=0;k<=df;k+=5)s+=dot(198+326*k/40,245-2.4*d*k*.185,4,blue)
 s+=dot(x,y,6,mint)+txt(Math.min(507,x+15),y-12,Math.round(deg)+'°',mint,19)+txt(355,285,'Δf = '+df.toFixed(1)+' MHz',blue,20)
 if(b)s+=line(198,245,x,245,gold,3)+line(x,245,x,y,gold,3)
 return [s,a<.38?t('1 / 3　Sweep the frequency and watch the phase rotate.','1 / 3　주파수가 바뀌면 위상도 회전합니다.'):a<1?t('2 / 3　Count full turns to recover the continuous phase.','2 / 3　한 바퀴를 돌 때마다 360°를 더해 위상을 이어 줍니다.'):t('3 / 3　A steeper slope indicates a longer distance.','3 / 3　기울기가 클수록 거리가 멉니다.'),'d = c Δθ / (4π Δf) = '+d.toFixed(1)+' m']
}
function rtt(d,u){
 const one=d/.3,wait=40,all=2*one+wait,now=u*all,A=125,B=423,Y=n=>55+212*n/all
 const y1=Y(one),y2=Y(one+wait),out=now<one,pause=!out&&now<one+wait
 let s=txt(A,30,'Initiator',blue,21)+txt(B,30,'Reflector',mint,21)+line(A,47,A,277)+line(B,47,B,277)
 s+=line(A,55,B,y1,'#61809c',2,'6 6')+line(B,y1,B,y2,gold,5)+line(B,y2,A,267,'#61809c',2,'6 6')
 s+=txt(28,155,t('Time','시간'),'#b5c6df',17)+txt(28,184,'↓')+txt(273,161,t('Reply delay','응답 대기'),gold)+txt(273,187,'40 ns',gold,20)
 for(const [x,y,v] of [[A,55,'t₁'],[B,y1,'t₂'],[B,y2,'t₃'],[A,267,'t₄']])s+=dot(x,y,5,'white')+txt(x+(x===A?-24:24),y+6,v)
 const x=out?A+(B-A)*now/one:pause?B:B-(B-A)*(now-one-wait)/one
 s+=line(A,55,out?x:B,out?Y(now):y1,blue,4)
 if(!out&&!pause)s+=line(B,y2,x,Y(now),mint,4)
 s+=dot(x,Y(now),12,'#ffffff40')+dot(x,Y(now),6,'white')+txt(274,295,now.toFixed(1)+' / '+all.toFixed(1)+' ns')
 return [s,out?t('1 / 3　The request travels to the reflector.','1 / 3　요청 패킷이 Reflector로 이동합니다.'):pause?t('2 / 3　The reflector prepares its response.','2 / 3　Reflector가 응답을 준비합니다.'):t('3 / 3　Subtract the reply delay and halve the travel time.','3 / 3　전체 시간에서 응답 대기를 빼고 2로 나눕니다.'),'d = c × ('+all.toFixed(2)+' − 40) ns / 2 ≈ '+d.toFixed(1)+' m']
}
let stopAnimations=()=>{}
function wire(){
 stopAnimations()
 let cleanup=[]
 stopAnimations=()=>cleanup.forEach(f=>f())
 // Use source images for both inline and full-size views, after interactive regions bind.
 const assets={frame:'jpg',window:'jpg',bank:'jpg',desktop:'png',edge:'png',gan:'jpg'}
 document.querySelectorAll('main img[src^="studies/"]').forEach(img=>{
  const key=img.getAttribute('src').split('/').pop().split('.')[0]
  const format=assets[key]||(key.startsWith('sharp_')?'jpg':null)
  if(format)img.src='originals/'+key+'.'+format
  if(key==='gan')img.style.maxWidth='541px'
 })
 document.querySelectorAll('.enlarge').forEach(btn=>btn.onclick=()=>{
  const img=btn.querySelector('img'),modal=document.createElement('dialog')
  modal.className='sourceView'
  modal.setAttribute('aria-label',t('Figure viewer','그림 보기'))
  modal.innerHTML=`<div><button class="zoom">${t('Zoom','확대')} +</button><output></output><button class="close">${t('Close','닫기')} ×</button></div><section><img></section><p></p>`
  const full=modal.querySelector('img'),zoom=modal.querySelector('.zoom'),panel=modal.querySelector('section')
  full.alt=img.alt
  modal.querySelector('p').textContent=img.alt
  if(img.src.endsWith('/gan.jpg')){
   const legend=document.createElement('aside')
   legend.textContent=t('Input images and labels → Pix2Pix generates synthetic images → Real and synthetic data train U-Net → Compare the predicted tumor region with the reference mask.','실제 영상과 정답 마스크 → Pix2Pix로 합성 영상 생성 → 실제 영상과 합성 영상으로 U-Net 학습 → 예측한 종양 영역과 정답 마스크 비교')
   modal.append(legend)
  }
  full.onload=()=>{
   modal.style.width=Math.max(360,full.naturalWidth+32)+'px'
   modal.querySelector('output').textContent=full.naturalWidth+' × '+full.naturalHeight+' px'
  }
  full.src=img.src
  document.body.append(modal);modal.showModal()
  modal.onclick=e=>{
   if(e.target===modal||e.target.matches('.close'))return modal.close()
   if(e.target!==zoom&&e.target!==full)return
   const big=modal.classList.toggle('detail')
   modal.style.width=(big?Math.max(360,full.naturalWidth*1.5+32):Math.max(360,full.naturalWidth+32))+"px"
   zoom.textContent=big?t('Fit −','화면 맞춤 −'):t('Zoom +','확대 +')
   full.style.width=big?Math.max(full.naturalWidth,Math.min(full.naturalWidth*1.5,full.clientWidth*2))+'px':''
   panel.scrollTo(0,0)
  }
  modal.onclose=()=>modal.remove()
 })
 document.querySelectorAll('.sim').forEach(el=>{
 const q=s=>el.querySelector(s),slider=q('.time'),dist=q('.distance'),play=q('.play')
 let u=0,visible=false,running=!matchMedia('(prefers-reduced-motion: reduce)').matches,last=0,frame
 const paint=()=>{
 const d=+dist.value,[svg,step,formula]=(el.dataset.type==='PBR'?pbr:el.dataset.type==='RTT'?rtt:carFrame(el.dataset.type))(d,Math.min(1,u*1.13))
 q('svg').innerHTML=svg;q('.step').textContent=step;q('output').textContent=d.toFixed(1)+' m';q('.formula').textContent=formula;slider.value=u*1000
 play.textContent=running?t('Ⅱ Pause','Ⅱ 정지'):t('▶ Play','▶ 재생')
 }
 function tick(now){if(last)u=(u+Math.min(now-last,90)/11000)%1;last=now;paint();frame=requestAnimationFrame(tick)}
 function update(){cancelAnimationFrame(frame);last=0;paint();if(visible&&running)frame=requestAnimationFrame(tick)}
 const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting;update()},{threshold:.15});io.observe(el)
 cleanup.push(()=>{io.disconnect();cancelAnimationFrame(frame)})
 play.onclick=()=>{running=!running;update()}
 q('.reset').onclick=()=>{u=0;running=true;update()}
 slider.oninput=()=>{running=false;u=+slider.value/1000;update()}
 dist.oninput=paint;paint()
 })
}
