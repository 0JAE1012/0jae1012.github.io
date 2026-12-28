const WACV='https://wacv.thecvf.com/Conferences/2027/AcceptedPapers'
const sharp='SHARP: Stealthy Adversarial Road Patch Attack on Monocular Depth Estimation'
const navItems=[['','Home','홈'],['publications','Publications','논문'],['projects','Projects','과제'],['disclosures','Disclosures','제보'],['cv','CV','이력'],['about','About','소개']]
function sectionTitle(en,kr){return '<h2 class="label">'+t(en,kr)+'</h2>'}
function recordList(items){return '<dl class="records">'+items.map(([year,en,kr])=>'<div><dt>'+year+'</dt><dd>'+t(en,kr)+'</dd></div>').join('')+'</dl>'}
function highlights(){return sectionTitle('Recent highlights','최근 소식')+recordList([
['2026.12','<a href="#disclosures">Two public disclosures</a> in Apache NimBLE and Osmocom libosmocore.','Apache NimBLE과 Osmocom libosmocore의 <a href="#disclosures">취약점 제보 2건 공개</a>'],
['WACV 2027','<a href="#publications">SHARP</a>, our study of monocular depth estimation, was accepted.','단안 깊이 추정 연구 <a href="#publications">SHARP</a> 채택'],
['2026.11','Korean <a href="#patent-ecu">patent granted</a> for estimating an ECU’s transmit error counter.','ECU 전송 오류 카운터 추정 기술 <a href="#patent-ecu">국내 특허 등록</a>'],
['2026.10','Director’s Award, National Security Research Institute, for our video recognition benchmark.','비디오 인식 모델 벤치마킹 연구로 국가보안기술연구소 소장상 수상'],
['2026.09','Second <a href="#patents">IoT patent</a> granted in Korea.','국내 <a href="#patents">IoT 특허</a> 두 번째 등록']
])}
const pubIds=['journal-intl','journal-kr','conf-intl','conf-kr']
const pubGroups=()=>ko?['국제 저널','국내 저널','국제 학술대회','국내 학술대회']:['International journals','Korean journals','International conferences','Korean conferences']
const pubHead=(i,count)=>`<h2 class="label" id="${pubIds[i]}">${pubGroups()[i]} <small>${count}</small></h2>`
const pubNav=()=>`<div class="actions pubNav">${pubGroups().map((v,i)=>`<a href="#${pubIds[i]}">${v} ↓</a>`).join('')}</div>`
const papers=[
['WACV 2027',sharp,sharp,'Co-author · Accepted','공저자 | 채택',WACV],
['KIISC 2026', 'Benchmarking Adversarial Attacks on Video Recognition Models','비디오 인식 모델에 대한 적대적 공격 벤치마킹','Co-author · Winter Conference · NSR Director’s Award','공저자 | 동계학술대회 | 국가보안기술연구소 소장상'],
['JKIISC 2025','A Methodology for Identifying SendMessages in IoT Companion Apps for Vulnerability Analysis of IoT Devices','IoT 장치 취약점 분석을 위한 IoT Companion App 기반 SendMessage 식별 방법론','First author · Journal of the Korea Institute of Information Security & Cryptology, 35(1), 119–134 · Related master’s thesis','제1저자 | 한국정보보호학회 논문지 35권 1호, 119–134쪽 | 석사학위 연구'],
['MobiSec 2023','Blackbox fuzzing approach in Obfuscated Apps for IoT Device',null,'First author | Poster','제1저자 | 포스터 발표'],
['MobiSec 2023','A New Attack Dataset for CAN Intrusion Detection Systems',null,'Co-author | Poster | Best Poster Award','공저자 | 포스터 발표 | 최우수 포스터상'],
['KIISC 2023','A Survey of Delay Attack on IoT Equipment','IoT 장비에 대한 Delay Attack 동향 분석','First author | Summer Conference | Next Generation Outstanding Woman Scientist Award','제1저자 | 하계학술대회 | 차세대 우수 여성과학자상'],
['KIISC 2022','CAN Frame Interval-Based Intrusion Detection Methods for In-Vehicle Network','CAN 프레임 간격 기반 침입 탐지 방법론','Co-author · Winter Conference · Outstanding Paper','공저자 | 동계학술대회 | 우수논문상'],
['KIPS 2022','Generative Adversarial Networks Based Data Augmentation to Address Medical Data Imbalances','의료 데이터 불균형 문제 해결을 위한 생성적 적대 신경망 기반 데이터 증강','Co-author · Fall Conference · Outstanding Paper','공저자 | 추계학술대회 | 우수논문상'],
['KCSA 2022','Financial Service Security Threats in the Metaverse Environments','메타버스 환경에서 금융서비스 보안 위협 연구','Co-author · Korea Convergence Security Association · Encouragement Award','공저자 | 한국융합보안학회 하계학술대회 | 장려상'],
['KSAE 2025','A Survey on Security in Automotive Digital Key Systems','자동차 디지털 키 시스템 대상 보안 위험 연구 동향','First author | Spring Conference | Presented | pp. 1960–1961','제1저자 | 한국자동차공학회 춘계학술대회 | 발표 완료 | 1960–1961쪽']]
function morePapers(){
return [[2],[0,3,4],[1,9,5,6,7,8]].map((rows,i)=>pubHead(i+1,rows.length)+rows.map(j=>{
 const [v,en,kr,r,k,url]=papers[j]
 return `<div class="pub"><small>${v}</small><h3><a href="#${studyRoutes[j]}">${t(en,kr||en)}</a></h3>${t(r,k)}<div class="actions"><a href="#${studyRoutes[j]}">${t('Research note','연구 노트')} →</a></div>${url?'<div class="actions"><a href="'+url+'">'+t('Acceptance list','채택 목록')+' ↗</a></div>':''}</div>`
}).join('')).join('')
}
const projectData=[
['2026.09 – 2029.08','Reference signal security in mobile networks','이동통신 무선 접속 네트워크의 기준 신호 보안 위협 분석 및 보호 기술 연구','National Research Foundation of Korea · Research team member','한국연구재단 | 참여연구자'],
['2026.06 – 2028.12','Deepfake prevention and visual AI','딥페이크 억제와 영상 인식 보안','Korea Internet & Security Agency · Co-author','한국인터넷진흥원 | 공동 연구'],
['2026.05 – 2026.12','Automotive digital key protocols','자동차 디지털 키 서비스 보안 프로토콜','KIISC Cryptography Research Group · Researcher','한국정보보호학회 암호연구회 | 연구 참여'],
['2026.05 – 2026.12','Smart key benchmarking','차량 스마트키 보안 벤치마킹','Hyundai Motor Company · Technical lead','현대자동차 | 실무책임자'],
['2025.05 – 2025.12','Digital Key 2 service security','안전한 디지털 키 2 서비스 구현','Hyundai Motor Company · Technical lead','현대자동차 | 실무책임자'],
['2023.02 – 2024.11','Smart home IoT device security','스마트홈 IoT 기기 보안위협 및 대응기술 연구','KIISC IT Platform Stability Research Group | Researcher','한국정보보호학회 IT 플랫폼안정성연구회 | 연구 참여'],
['2023.01 – 2023.12','Vulnerability monitoring for secure smart home IoT services','안전한 스마트홈 IoT 서비스를 위한 취약점 모니터링 연구','MSIT / IITP | 00218853 | Researcher','과학기술정보통신부 / 정보통신기획평가원 | 00218853 | 참여연구자'],
['2022.07 – 2022.10','In-vehicle intrusion detection','차량 내부 네트워크 침입 탐지','Hallym University · Researcher','한림대학교 SW중심사업단 | 연구 참여'],
['RS-2024-00442085','V2X wireless security for autonomous vehicle services','자율주행 차량 서비스 보호를 위한 V2X 무선통신 보안','IITP | Researcher','정보통신기획평가원 | 참여연구자'],
['RS-2024-00426853','Graduate program in convergence security at Soongsil University','융합보안대학원(숭실대학교)','IITP | Researcher','정보통신기획평가원 | 참여연구자'],
['RS-2020-II200374','Core security technologies for unmanned systems','무인이동체 공통 핵심 보안기술 개발 연구','IITP | Researcher','정보통신기획평가원 | 참여연구자'],
['RS-2023-KI002685','Automotive security workforce development','미래차보안시스템 전문인력양성','KIAT | Researcher','한국산업기술진흥원 | 참여연구자'],
['RS-2021-NR061654','Next-generation security for autonomous vehicles','안전한 자율주행 차량 환경 구축을 위한 차세대 보안','NRF | Joint research team member','한국연구재단 | 참여연구자(공동)'],
['RS-2021-NR059952','Basic research laboratory for autonomous vehicle security','자율주행 자동차 보안 기초연구실','NRF | Joint research team member','한국연구재단 | 참여연구자(공동)'],
['RS-2022-NR070764','Digital forensics for control attribution in autonomous vehicles','자율주행 차량 제어 주체 판별을 위한 디지털 포렌식 원천기술 연구','NRF | Researcher','한국연구재단 | 참여연구자']]
const projectRoutes='radio vision protocols smart-key digital-key companion monitoring ivn v2x graduate unmanned training autonomy lab forensics'.split(' ').map(k=>'project-'+k)
function projectStories(){return ko?[
["이동통신 무선 접속망에서 기준 신호에 영향을 주는 보안 위협을 분석하고, 기준 신호를 보호할 기술을 개발하는 것이 목표입니다."],
['영상 모델을 엣지 장비에 옮기면 평가 결과도 달라질까?','실시간으로 영상을 처리하려면 연산량을 줄여야 합니다. 이때 모델의 출력이 달라지면 실험실에서 얻은 평가 결과를 그대로 적용하기 어렵습니다.','실시간 딥페이크 억제 기술을 연구하는 과제에서 영상 인식 모델이 연산 조건과 장면 변화에 얼마나 민감한지 살펴봤습니다.','공저자로 참여한 연구에서 연구팀은 Jetson Orin Nano의 연산 정밀도를 FP32, FP16, INT8로 바꿔 여섯 기법을 비교했습니다. 별도의 SHARP 연구에서는 단일 카메라 영상으로 거리를 추정하는 모델 8종을 평가했습니다.','비디오 벤치마크에서 FP32를 INT8로 바꾸자 일부 기법의 성공률이 최대 23.76%p 낮아졌습니다. 이 논문은 2026년 한국정보보호학회 동계학술대회에서 국가보안기술연구소 소장상을 받았습니다.'],
['차량이 측정한 거리와 실제 문 열림 동작은 어떻게 연결될까?','같은 무선 조건에서도 실험용 보드와 여러 수신기가 달린 차량은 서로 다르게 반응했습니다. 무선 기록만으로는 그 차이를 설명하기 어려웠습니다.','디지털 키가 등록되고 공유되는 과정과 차량이 접근을 허용하는 과정을 나눠, 각 단계에서 무엇을 확인하는지 분석했습니다.','CCC Digital Key Release 3의 메시지 흐름을 정리하고, 실차에서 무선 측정 기록과 차량 내부 통신 기록을 함께 볼 수 있는 환경을 구축했습니다.','차량 수신기 7개의 관측값을 내부 기록과 대조했습니다. 후속 실험에서는 측정 시점의 일치 여부와 수신기별 관측 차이를 따로 확인하도록 평가 기준을 정했습니다.'],
['제조사가 다른 스마트키를 어떻게 같은 기준으로 비교할까?','차종마다 원격 잠금, 근접 출입, 자동 잠금 기능이 작동하는 조건이 달랐습니다. 같은 시험에서도 차량 상태에 따라 결과가 달라졌습니다.','실무책임자로서 10여 개 제조사의 차량 20여 대를 비교하고, 다른 연구자가 같은 조건에서 다시 시험할 수 있도록 절차를 정하는 일을 맡았습니다.','기능별로 장비 구성을 정하고 키 위치, 차량 상태, 시험 거리와 차량 반응을 한 양식에 기록했습니다. 결과가 달라진 경우에는 무선 기록과 실제 동작을 함께 검토했습니다.','차종별 재시험 절차를 표준화했습니다. 차량 간 차이를 설명할 수 있도록 비교표를 만들고, 자사 시스템에서 추가로 검증할 항목과 개선 방향을 제안했습니다.'],
['디지털 키 표준을 읽고 실제 차량에서 확인할 항목을 어떻게 뽑을까?','스마트폰 등록부터 차량 접근까지 필요한 보안 요구사항이 여러 표준과 통신 방식에 나뉘어 있었습니다.','실무책임자로서 표준이 보장하는 범위와 제조사가 구현 단계에서 확인해야 하는 범위를 구분했습니다.','소유자 등록과 키 사용 과정에서 메시지와 인증서가 오가는 경로를 그렸습니다. 위험 분석에서 도출한 보안 목표를 관련 표준 조항과 연결하고 NFC, BLE, UWB별 확인 지점을 정리했습니다.','검토 결과를 표준에서 보장하는 항목, 구현 확인이 필요한 항목, 표준 범위 밖의 항목으로 구분했습니다. 개발자가 각 항목의 근거를 찾아볼 수 있는 보안 점검표의 기반을 마련했습니다.'],
['스마트홈 앱의 어떤 버튼이 실제로 기기와 통신할까?','화면이 바뀌어도 기기에 메시지가 전달되지 않을 수 있습니다. 기기 내부를 볼 수 없는 환경에서는 화면만 보고 두 동작을 구분하기 어렵습니다.','앱 화면에서 사용자가 선택한 요소와 기기로 메시지를 보내는 기능의 관계를 밝히는 일을 맡았습니다.','YOLOv5로 버튼 위치를 찾고 PaddleOCR로 버튼의 글자를 읽는 과정을 구현했습니다. 앱 실행 기록과 통신 기록을 대조해 화면 동작을 분류했습니다.','기기 펌웨어를 열지 않고도 통신을 유발하는 앱 동작을 구분할 수 있었습니다. 이 방법을 SendMessage 식별 연구로 정리해 한국정보보호학회 논문지에 발표했습니다.'],
['한 번의 앱 조작이 여러 무선 연결을 거치면 어떻게 추적할까?','스마트홈 서비스에서는 앱과 기기가 Wi-Fi와 Bluetooth를 함께 사용합니다. 통신 방식별로 기록이 나뉘면 어느 동작에 대한 응답인지 찾기 어렵습니다.','사용자 동작부터 기기의 응답까지 한 흐름으로 관찰할 수 있는 실험 환경을 만드는 일을 맡았습니다.','Wi-Fi와 Bluetooth 기록을 함께 수집하는 환경을 구축했습니다. 앱이 실행된 시점과 각 통신 기록의 시간을 맞춰 사용자 동작에 대응하는 메시지를 구분했습니다.','서비스 단위로 통신 흐름을 비교할 수 있게 됐습니다. 과제 성과로 IoT 지연 동향 논문을 발표했고, IoT 기기 퍼징 시스템 특허가 2026년 9월 등록됐습니다.'],
['CAN 메시지의 순서에 시간 간격을 더하면 탐지가 나아질까?','차량 내부 통신에서는 같은 식별자(ID)가 반복됩니다. ID 순서만 보면 정상적인 반복과 이상 패턴이 비슷하게 보일 수 있습니다.','메시지 내용을 해석하지 않고도 이상을 구별할 수 있는 가벼운 특징을 찾는 일을 맡았습니다.','연속된 CAN 프레임의 ID와 도착 간격을 각각 기록했습니다. 무작위 숲(Random Forest) 모델에 두 특징을 따로 또는 함께 넣고, 한 번에 읽는 프레임 수를 바꾸며 성능을 비교했습니다.','세 가지 이상 유형을 평가한 결과 두 특징을 함께 쓸 때 분류 성능 지표인 AUC가 가장 높았습니다. 2022년 한국정보보호학회 동계학술대회에서 우수논문상을 받았습니다.'],
['차량이 무선으로 받은 정보를 어디까지 신뢰할 수 있을까?','차량과 주변 기기가 통신하는 V2X 환경에서는 상대의 신원과 실제 위치가 서로 다른 판단 근거가 됩니다.','과제와 연결된 연구에서 무선 거리 측정의 정확도와 차량 접근 서비스의 보안 요구사항을 각각 평가했습니다.','IEEE Access 제1저자로서 상용 플랫폼 4종의 Bluetooth Channel Sounding 성능을 같은 조건에서 비교했습니다. ACM Computing Surveys 공동 제1저자로서 차량 접근 시스템 관련 문헌 103편을 분석했습니다.','거리 측정 연구에서는 정지 상태와 이동 상태에 따라 플랫폼별 오차가 어떻게 달라지는지 정량화했습니다. 문헌 연구에서는 위협 44편과 대응 기술 59편을 분류해 차량 접근 단계별로 비교했습니다.'],
['실차에서 생긴 질문을 어떻게 검증 가능한 연구로 바꿀까?','차량 접근 시스템의 안전성을 설명하려면 무선 신호 측정 결과와 서비스가 사용자를 인증하는 절차를 함께 이해해야 합니다.','융합보안대학원 참여연구자로서 무선 통신 실험과 자동차 보안 문헌 분석을 두 연구로 나누어 수행했습니다.','거리 측정 연구에서는 거리, 환경, 이동 여부 등을 바꾸며 상용 기기를 비교했습니다. 키리스 엔트리 연구에서는 시스템 구조와 통신 단계에 따라 기존 문헌을 분류했습니다.','IEEE Access에 제1저자로 실험 연구를, ACM Computing Surveys에 공동 제1저자로 종합 연구를 발표했습니다. 두 논문 모두 융합보안대학원과 V2X 과제의 지원을 받았습니다.'],
["육상, 해상, 공중에서 운용하는 무인이동체에 공통으로 적용할 보안 기술을 개발합니다. 기체 종류가 달라도 보안 위협을 관찰할 수 있도록 모니터링 기술을 함께 연구합니다."],
["정보보호 기초 이론과 미래차 보안 실습을 연계해 자동차 산업 현장에서 차량 보안 문제를 다룰 수 있는 전문인력을 양성합니다."],
["자율주행 차량을 안전하게 운용하는 데 필요한 차세대 보안 기술을 연구합니다."],
["자율주행차의 무선 소프트웨어 업데이트, 인공지능 모델과 차량 내부 통신을 보호하는 기술을 연구합니다. 차량이 새 소프트웨어를 받는 과정부터 제어기 간에 메시지를 주고받는 과정까지가 연구 범위입니다."],
["사고 당시 운전자와 자율주행 시스템 중 누가 차량을 제어했는지 판별하는 기술을 연구합니다. 영상 기록, 운전 패턴과 차량 외부 통신(V2X) 기록을 함께 분석하는 것이 목표입니다."]
]:[
["The project studies security threats to reference signals in mobile radio access networks and develops ways to protect those signals."],
['Do video models behave differently on edge hardware?','Real-time processing can require lower precision, which can change model outputs.','Within a real-time deepfake prevention project, our team studied how sensitive vision models are to deployment conditions.','I co-authored two studies. We compared six methods at FP32, FP16 and INT8 on a Jetson Orin Nano. In SHARP, we evaluated eight monocular depth models.','The largest drop in success rate from FP32 to INT8 was 23.76 percentage points. The benchmark received the National Security Research Institute Director’s Award at the 2026 KIISC Winter Conference.'],
['How does a distance reading relate to vehicle access?','A development board and a vehicle with multiple receivers responded differently under similar conditions.','I examined what the vehicle checks during digital key registration, sharing and access.','I mapped CCC Digital Key Release 3 messages and built a setup to observe wireless measurements alongside in-vehicle logs.','Comparing seven receivers with vehicle logs gave us two separate checks for follow-up tests, time alignment and variation across receivers.'],
['How can we compare smart keys across manufacturers?','Remote locking, passive entry and automatic locking depend on vehicle state and differ by model.','As technical lead, I designed repeatable tests for about 20 vehicles from around ten manufacturers.','I defined equipment configurations and a common log for key position, vehicle state, distance and response. I reviewed radio observations alongside vehicle behavior.','I standardized retesting across models and produced a comparison table with priorities for further validation and design improvements.'],
['How do digital key standards translate into vehicle checks?','Requirements for registration and access span multiple standards and radios.','As technical lead, I separated guarantees in the specification from checks that depend on the vehicle implementation.','I traced messages and certificates through owner registration and key use. I mapped risk assessment goals to clauses and identified checks for NFC, BLE and UWB.','I grouped the findings into specification guarantees, implementation checks and issues outside the standard. This laid the groundwork for a checklist traceable to the original requirements.'],
['Which app buttons actually communicate with a device?','A screen transition can happen without any message reaching a smart device.','I studied how controls on a companion app relate to message transmission.','I combined YOLOv5 button detection with PaddleOCR text recognition and compared app events with communication records.','We distinguished network activity from local screen changes without inspecting firmware. We published the SendMessage study in the KIISC journal.'],
['How can we follow a single action across different radios?','Separate Wi-Fi and Bluetooth logs make it difficult to associate a device response with an app action.','I was responsible for building a single view of the service from user action to device response.','I collected both radio traces and aligned their timestamps with app events to identify corresponding messages.','We could compare communication across the service. Outcomes include a paper on IoT delays and an IoT testing patent granted in September 2026.'],
['Does timing improve CAN anomaly detection?','Repeating identifiers can make normal and unusual sequences look alike.','I looked for lightweight features that require no payload decoding.','I compared identifiers, arrival intervals and their combination using a random forest while varying the number of frames per input.','Combining the features produced the best AUC in our evaluation of three anomaly types. The paper received an Outstanding Paper Award at the 2022 KIISC Winter Conference.'],
['When can a vehicle trust wireless information?','Identity and physical proximity are distinct inputs to decisions in connected vehicles.','I explored wireless ranging accuracy and the security requirements of vehicle access.','As first author I compared Bluetooth Channel Sounding on four commercial platforms. As co-first author I reviewed 103 studies on keyless entry.','We quantified differences between static and mobile ranging errors and classified 44 threat papers and 59 defense papers by access stage.'],
['How can questions about vehicle access become testable research?','Vehicle access depends on both radio measurements and authentication.','As a graduate researcher I pursued an experimental study and a literature review.','I compared commercial platforms across distances, environments and movement conditions. I organized prior research by system architecture and protocol stage.','I published a first-author IEEE Access paper and a co-first-author ACM Computing Surveys paper. Both acknowledge this program and the V2X project.'],
["The project develops common security protections and monitoring technologies for unmanned systems operating on land, at sea and in the air."],
["The program combines information security fundamentals with practical automotive security training to prepare specialists for industry needs."],
["The project studies next-generation security technologies for the safe operation of autonomous vehicles."],
["The lab studies how to protect software updates, AI models and in-vehicle communication, from receiving new software over the air to exchanging messages between controllers."],
["The project combines video forensics, driving patterns and V2X records to determine whether the driver or the automated system controlled the vehicle at the time of an incident."]
]}
function projects(index=-1){
 const stories=projectStories(),name=i=>t(projectData[i][1],projectData[i][2]),meta=i=>t(projectData[i][3],projectData[i][4]).replace(' · ',' | ').split(' | '),role=i=>meta(i).at(-1),org=i=>meta(i).slice(0,-1).join(' / '),label=i=>stories[i].length===1?t('Goal and role','연구 목표와 역할'):'STAR'
 const row=i=>`<a class="prLink" href="#${projectRoutes[i]}"><small>${projectData[i][0]}　${org(i)}</small><strong>${name(i)}</strong><span>${role(i)}　<i>${label(i)}</i></span></a>`
 if(index<0){
  const groups=new Map()
  projectData.forEach(([period],i)=>{
   const year=period.match(/^(?:RS-)?(\d{4})/)?.[1]||''
   if(!groups.has(year))groups.set(year,[])
   groups.get(year).push(i)
  })
  const sections=[...groups.keys()].sort().reverse().map(year=>{
   const items=groups.get(year)
   return `<h2 class="label">${year||t('Undated','연도 미상')}<small>${items.length}${t(items.length===1?' project':' projects','건')}</small></h2>${items.map(row).join('')}`
  }).join('')
  return `<section class="page pr"><h1>${t('Projects','연구 과제')}</h1><div class="prInfo">${t('Grouped by start year. Projects without dates use the year in their RS identifier.','과제 시작 연도별로 정리했습니다. 수행 기간이 없는 과제는 과제번호(RS)에 적힌 연도를 기준으로 묶었습니다.')}</div>${sections}</section>`
 }
 const i=index,[q,...steps]=stories[i],brief=!steps.length
 const refs={
 10:[['https://protocol.korea.ac.kr/research/projects-funding',t('Korea University','고려대학교 연구과제 소개')]],
 11:[['https://www.futurecar.or.kr/core/?cid=92',t('Future Mobility Training Program','미래형자동차 인재양성 통합플랫폼')]],
 13:[['https://csec.ssu.ac.kr/projects.html',t('Soongsil University','숭실대학교 과제 목록')],['https://app.rndcircle.io/project/3eadde8e-9536-5073-bd67-cf567e4facc5',t('RnDcircle project overview','디써클 과제 개요')]],
 14:[['https://mmc.hallym.ac.kr/?p=2274',t('Hallym University','한림대학교 연구실 공지')]]
 }
 const titles=ko?['연구 배경','맡은 과제','수행 과정','연구 성과']:['Situation','Task','Action','Result']
 const notes={1:['video-benchmark','sharp'],2:['digital-key-survey'],3:['keyless-entry'],4:['keyless-entry'],5:['sendmessage'],6:['iot-delay','patent-iot'],7:['can-intervals'],8:['channel-sounding','keyless-entry'],9:['channel-sounding','keyless-entry']}[i]||[]
 const titlesById={'video-benchmark':t('Video benchmark','영상 인식 벤치마크'),sharp:'SHARP','digital-key-survey':t('Digital key standards','디지털 키 표준'),'keyless-entry':'ACM Computing Surveys',sendmessage:'SendMessage','iot-delay':t('IoT delay survey','IoT 장비에 대한 Delay Attack 동향 분석'),'patent-iot':'KR 10-3017221','can-intervals':t('CAN frame intervals','CAN 프레임 간격 기반 침입 탐지 방법론'),'channel-sounding':'IEEE Access'}
 return `<section class="page pr"><a class="blue" href="#projects">← ${t('All projects','연구 과제 목록')}</a>
 <h1>${name(i)}</h1><div class="prInfo">${org(i)}<br>${projectData[i][0]}${i===0?' / RS-2026-25616457':''}</div>
 <div class="prLead"><b>${t('My role','참여 역할')}</b>　${role(i)}${brief?'':`<p>${q}</p>`}</div>
 ${brief?`<h2>${t('Research goal','연구 목표')}</h2><p>${q}</p><div class="prRef">${refs[i]?refs[i].map(([url,title])=>`<a href="${url}">${title} ↗</a>`).join('　'):t('Scope summarized from the project title.','과제명을 바탕으로 연구 범위를 요약했습니다.')}</div>`:steps.map((v,n)=>`<div class="prStep"><span aria-hidden="true">${'STAR'[n]}</span><div><h2>${titles[n]}</h2><p>${v}</p></div></div>`).join('')}
 ${notes.length?`<h2>${t('Related research notes','관련 연구 노트')}</h2><div class="actions">${notes.map(key=>`<a href="#${key}">${titlesById[key]} →</a>`).join('')}</div>`:''}
 <div class="prEnd"><a href="#projects">← ${t('All projects','연구 과제 목록')}</a></div></section>`
}
function disclosures(){return '<section class="page"><h1>'+t('Security disclosures','취약점 제보')+'</h1>'+[
['125428','Apache NimBLE','Bluetooth LE Audio memory safety','Bluetooth LE Audio 메모리 안전성','https://openwall.com/lists/oss-security/2026/12/22/16','Apache'],
['159424','Osmocom libosmocore','Memory safety in GSUP decoding','GSUP 디코딩 과정의 메모리 안전성','https://gerrit.osmocom.org/c/libosmocore/+/44496','Osmocom']
].map(([id,product,en,kr,url,org])=>`<div class="pub"><small>2026.12　 CVE-2026-${id}</small><h3>${product}</h3>${t(en,kr)}<p>${t('Reported by Yeongjae Seo','제보자 서영재')}</p><div class="actions"><a href="https://www.cve.org/CVERecord?id=CVE-2026-${id}">${t('CVE record','CVE 기록')} ↗</a><a href="${url}">${org} ↗</a></div></div>`).join('')+'</section>'}
const patents=[
['2026.11.23','Method for estimating an ECU transmit error counter, recording medium and transmit error counter emulation module','ECU의 전송 오류 카운터를 추정하는 방법, 기록 매체 및 이를 위한 전송 오류 카운터 에뮬레이션 모듈','10-3053832'],
['2026.09.04','Fuzzing system, fuzzing method and recording medium for detecting vulnerabilities in IoT devices','IoT 기기의 취약점 탐지를 위한 퍼징 시스템, 퍼징 방법 및 이를 수행하는 기록 매체','10-3017221'],
['2026.03.18','Automatic IoT packet generation device, method and recording medium','IoT 패킷 자동생성장치, IoT 패킷 자동생성방법 및 이를 수행하는 기록매체','10-2942868']]
function cv(){
const awards=[
['2026.10','National Security Research Institute Director’s Award, KIISC Winter Conference','한국정보보호학회 동계학술대회 국가보안기술연구소 소장상'],
['2026.08','Doctoral Excellence Scholarship in Science and Engineering, Ministry of Science and ICT','과학기술정보통신부 박사우수 이공계 장학생 선발'],
['2025.12','Top Excellence Award, KAIST student competition on countering misinformation','KAIST 허위정보 대응 아이디어 대학생 공모전 최우수상'],
['2023','Best Poster Award, MobiSec','MobiSec 최우수 포스터상'],
['2023.06','Next Generation Outstanding Woman Scientist Award, KIISC Summer Conference','한국정보보호학회 하계학술대회 차세대 우수 여성과학자상'],
['2023.02','Gangwon Provincial Governor’s Commendation','강원도지사상 졸업식 표창'],
['2022.11','Outstanding Paper Awards, KIISC Winter Conference and KIPS Fall Conference','한국정보보호학회 동계학술대회 및 한국정보처리학회 추계학술대회 우수논문상 각 1건'],
['2022.11','Grand Prize, Hallym Open Source Web Development Hackathon','한림대학교 오픈소스 웹 개발 해커톤 대상'],
['2022','Encouragement Award, Korea Convergence Security Association Summer Conference','한국융합보안학회 하계학술대회 장려상'],
['2021.11','Encouragement Award, Gangwon Cybersecurity Competition','제1회 강원 사이버보안 경시대회 장려상']]
return `<section class="page vitae"><h1>${t('Yeongjae Seo','서영재')}</h1><div class="actions"><a href="#patents">${t('Patents','특허')}</a><a href="#awards">${t('Awards','수상')}</a><a href="#skills">${t('Skills','기술')}</a><button id="printCV">${t('Print CV / Save PDF','인쇄 / PDF 저장')}</button></div>
${sectionTitle('Education','학력')}
${recordList([['2025.09 –','PhD student in AI Convergence Security, Soongsil University','숭실대학교 일반대학원 AI융합보안학과 박사과정'],['2023 – 2025','MS in Software, Automotive Software Security, Soongsil University','숭실대학교 소프트웨어학과 자동차소프트웨어보안전공 석사'],['2019 – 2023','BS in Contents IT, double major in Big Data, Hallym University. Nanodegree in cybersecurity assessment and analysis.','한림대학교 콘텐츠IT 전공 및 빅데이터 복수전공 학사. 사이버보안진단분석 나노디그리 이수']])}
${sectionTitle('Experience','경력')}
${recordList([['2025.04 – 08','Researcher, Soongsil University','숭실대학교 연구원'],['2021 – 2023','Undergraduate researcher, Hallym University','한림대학교 학부연구생'],['2021 – 2022','Assistant instructor, SLI Lifelong Education Institute','에스엘아이평생교육원 보조강사'],['2020 – 2021','Digital supporter, Korea Productivity Center','한국생산성본부 디지털서포터즈']])}
<div id="patents">${patentIndex(true)}</div>
<div id="awards">${sectionTitle('Awards and scholarships','수상 및 장학')}${recordList(awards)}</div>
<div id="skills">${sectionTitle('Technical skills','연구 기술')}${recordList([
['Wireless','Bluetooth, UWB, Wi-Fi and CAN measurement, phase and timing analysis with Wireshark, tcpdump and Python','Bluetooth, UWB, Wi-Fi, CAN 측정 및 위상과 시간 분석. Wireshark, tcpdump, Python 활용'],
['Software','Python for data analysis and automation, C for firmware, Java and JavaScript for application analysis','Python 데이터 분석 및 자동화, C 펌웨어, Java와 JavaScript 앱 분석'],
['Systems','Linux, Windows, Docker, Android, ADB and Frida','Linux, Windows, Docker, Android, ADB 및 Frida'],
['Workflow','Notion, Slack, Trello, Excel, Word and PowerPoint','Notion, Slack, Trello, Excel, Word 및 PowerPoint']])}</div>
${sectionTitle('Training','교육 이수')}${recordList([
['2026.01','ISO/IEC 27017 and 27018 cloud security and privacy, BSI Korea','BSI Korea 클라우드 보안 및 개인정보보호 ISO/IEC 27017 및 27018'],
['2025.02','Automotive cybersecurity and UN regulations','차량 사이버보안 및 UN Regulation'],
['2024.08','CANoe and CANalyzer measurement and analysis, Vector Korea','벡터코리아 CANoe 및 CANalyzer 측정과 분석'],
['2024.01','Automotive SPICE requirements development and management, Hancom Academy','한컴아카데미 Automotive SPICE 요구사항 개발 및 관리'],
['2023.09 – 10','IoT security and incident response, KISIA','한국정보보호산업협회 IoT 해킹, 취약점 및 대응 과정']])}
<div class="actions"><a href="#publications">${t('Publications','논문 목록')} →</a><a href="#projects">${t('Projects','연구 과제')} →</a><a href="#disclosures">${t('Disclosures','취약점 제보')} →</a></div></section>`
}
