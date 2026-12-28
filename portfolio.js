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
function projects(){
const data=[
['2026.09 – 2029.08','Reference signal security in mobile networks','이동통신 무선 접속 네트워크의 기준 신호 보안','National Research Foundation of Korea · Research team member','한국연구재단 | 참여연구자'],
['2026.06 – 2028.12','Deepfake prevention and visual AI','딥페이크 억제와 영상 인식 보안','Korea Internet & Security Agency · Co-author','한국인터넷진흥원 | 공동 연구','video-benchmark','Video recognition benchmark','비디오 인식 모델 벤치마킹'],
['2026.05 – 2026.12','Automotive digital key protocols','자동차 디지털 키 서비스 보안 프로토콜','KIISC Cryptography Research Group · Researcher','한국정보보호학회 암호연구회 | 연구 참여'],
['2026.05 – 2026.12','Smart key benchmarking','차량 스마트키 보안 벤치마킹','Hyundai Motor Company · Technical lead','현대자동차 | 실무책임자'],
['2025.05 – 2025.12','Digital Key 2 service security','안전한 디지털 키 2 서비스 구현','Hyundai Motor Company · Technical lead','현대자동차 | 실무책임자','keyless-entry','Keyless entry survey','차량 키리스 엔트리 종합 연구'],
['2023.02 – 2024.11','Smart home IoT device security','스마트홈 IoT 기기 보안위협 및 대응기술 연구','KIISC IT Platform Stability Research Group | Researcher','한국정보보호학회 IT 플랫폼안정성연구회 | 연구 참여','sendmessage','SendMessage journal article','SendMessage 식별 논문'],
['2023.01 – 2023.12','Vulnerability monitoring for secure smart home IoT services','안전한 스마트홈 IoT 서비스를 위한 취약점 모니터링 연구','MSIT / IITP | 00218853 | Researcher','과학기술정보통신부 / 정보통신기획평가원 | 00218853 | 참여연구자','iot-delay','Delay Attack survey','IoT 장비에 대한 Delay Attack 동향 분석'],
['2022.07 – 2022.10','In-vehicle intrusion detection','차량 내부 네트워크 침입 탐지','Hallym University · Researcher','한림대학교 SW중심사업단 | 연구 참여','can-intervals','CAN research','CAN 관련 논문']]
const outline=ko?[
['시간과 위치를 계산할 때 기준이 되는 무선 신호를 어떻게 신뢰할 수 있을까?','기준 신호의 오차는 시간 동기화와 위치 추정에 함께 영향을 줄 수 있습니다.','동기화와 측위 과정에서 기준 신호가 맡는 역할과 보호 요건을 살펴봅니다.'],
['엣지 장비의 연산 정밀도가 달라져도 영상 인식 모델의 평가 결과가 유지될까?','모델을 실제 장비에 올리면 실험실과 다른 정밀도로 연산할 수 있습니다.','엣지 장비에서 추론 정밀도를 달리하며 비디오 인식 모델을 비교했습니다.','배포 조건을 반영한 벤치마크 연구로 2026년 한국정보보호학회 동계학술대회에서 국가보안기술연구소 소장상을 받았습니다.'],
['디지털 키를 등록하고 차 문을 열 때 BLE, UWB, NFC는 각각 어떤 일을 할까?','여러 무선 기술이 한 서비스에 쓰여 단계별로 확인할 항목이 달라집니다.','소유자 등록부터 차량 접근까지 통신 흐름을 단계별로 검토했습니다.','각 단계에 쓰이는 무선 기술과 역할을 비교해 정리했습니다.'],
['제조사마다 다른 스마트키를 어떻게 같은 기준으로 비교할까?','차량마다 제공하는 기능과 동작 조건이 달라 결과를 직접 비교하기 어려웠습니다.','실무책임자로서 공통 기능을 기준으로 평가 절차와 장비 구성을 설계했습니다.','기능별 시험 조건과 결과를 같은 양식에 기록하도록 통일했습니다.'],
['디지털 키 표준의 요구사항을 개발자가 확인할 수 있는 항목으로 바꿨습니다.','같은 보안 목표도 서비스 구현 방식에 따라 확인할 내용이 달라집니다.','실무책임자로서 보안 목표를 CCC Digital Key Release 3 요구사항과 연결하고 구현별 차이를 구분했습니다.','개발 단계에서 항목별로 검토할 수 있는 보안 점검표를 작성했습니다.'],
['스마트홈 앱에서 어떤 화면 동작이 기기 통신으로 이어질까?','화면이 바뀌어도 기기와 통신이 발생하지 않는 경우가 있습니다.','화면 객체 인식과 문자 인식을 결합해 앱 동작과 기기 통신을 연결했습니다.','컴패니언 앱의 메시지 전송 역할을 구분하는 연구를 한국정보보호학회 논문지에 발표했습니다.'],
['사용자가 한 번 누른 버튼에 여러 스마트홈 기기가 어떻게 반응할까?','앱과 무선 통신 기록이 나뉘어 있어 하나의 동작을 따라가기 어려웠습니다.','앱 이벤트와 Wi-Fi, Bluetooth 관측 기록의 시간축을 맞췄습니다.','앱 동작과 무선 통신을 함께 관찰하는 환경을 구축했습니다. 관련 성과는 IoT 지연 동향 논문과 IoT 기기 퍼징 시스템 등록 특허입니다.'],
['CAN 메시지의 종류와 전송 간격을 함께 보면 분류 성능이 좋아질까?','차량 네트워크 이상을 구분하는 데 어떤 정보가 유용한지 비교했습니다.','CAN ID와 프레임 간격을 단독 또는 함께 사용해 Random Forest 분류기를 평가했습니다.','실험한 조합 중 두 특징을 함께 사용했을 때 AUC가 가장 높았습니다.']
]:[
['How can a network trust the signals it uses for time and position?','Reference errors can affect synchronization and positioning together.','I study how these signals are used and what protection each use requires.'],
['Do video benchmarks hold up at the precision used on edge hardware?','Deployed models may use a different numerical precision from the original evaluation.','We compared video models at different inference precisions on edge hardware.','The benchmark received the NSR Director’s Award at the 2026 KIISC Winter Conference.'],
['Where do BLE, UWB and NFC fit into a digital key exchange?','The service uses several radios for different purposes.','I traced the communication stages from owner pairing to vehicle access.','I compared the role of each radio at each stage.'],
['How can we compare smart keys across manufacturers?','Vehicle features and operating conditions varied across models.','As technical lead, I designed common procedures and equipment setups for comparable features.','We standardized the way test conditions and results were recorded.'],
['Turning digital key requirements into engineering checks.','Different implementations can require different checks for the same security goal.','As technical lead, I mapped security goals to CCC Digital Key Release 3 requirements.','I produced a review checklist for developers.'],
['Which screen interactions lead to device communication?','A screen change may occur entirely on the phone.','I combined UI recognition with text recognition to connect app actions to traffic.','We published the SendMessage study in the Journal of the Korea Institute of Information Security & Cryptology.'],
['How does one tap travel across several smart home devices?','The app and each radio reported events separately.','I aligned app events with Wi-Fi and Bluetooth observations.','The work connected app events to wireless observations. Related outputs include the IoT delay survey and the granted IoT testing patent.'],
['Do frame intervals add information beyond the CAN identifier?','We needed to compare features for detecting unusual vehicle traffic.','I evaluated a Random Forest using identifiers and frame intervals separately and together.','Using both features gave the highest AUC among the combinations tested.']]
return `<section class="page"><h1>${t('Projects','연구 과제')}</h1>${data.map(([date,en,kr,role,krole,link,name,kname],i)=>{
const [intro,...items]=outline[i]
const labels=ko?['배경과 목표',i?'맡은 일':'진행 중인 연구','결과']:['Context and goal',i?'My role':'Current work','Outcome']
return `<details class="project" ${i===5||i===6?'id="'+projectRoutes[i-5]+'"':''}><summary><small>${date}</small><strong>${t(en,kr)}</strong><span>${t(role,krole)}</span><span class="intro">${intro}</span></summary><dl class="records">${items.map((desc,j)=>`<div><dt>${labels[j]}</dt><dd>${desc}</dd></div>`).join('')}</dl><div class="actions">${link?'<a class="blue" href="#'+link+'">'+t(name,kname)+' →</a>':''}${i===6?`<a href="#patent-iot">${t('IoT testing patent','IoT 기기 퍼징 시스템 특허')} (10-3017221) →</a>`:''}</div></details>`}).join('')}
${sectionTitle('Additional research programs','그 외 참여 연구과제')}
${recordList([['IITP','Unmanned systems security, V2X wireless security and graduate training in convergence security','무인이동체 공통 핵심 보안기술, V2X 무선통신 보안 및 융합보안대학원'],['KIAT','Automotive security workforce development','미래차 보안 시스템 전문인력 양성'],['NRF','Autonomous vehicle security, foundational research and digital forensics for control attribution','자율주행 차량 보안기술과 기초연구실 및 제어 주체 판별을 위한 디지털 포렌식']])}</section>`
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
