const studyRoutes=['sharp','video-benchmark','sendmessage','iot-apps','can-dataset','iot-delay','can-intervals','medical-gan','metaverse-finance','digital-key-survey']
const studyLinks=[
 'https://arxiv.org/abs/2612.30118','',
 'https://doi.org/10.13089/JKIISC.2025.35.1.119',
 'https://www.manuscriptlink.com/society/kiisc/conference/mobisec2023/programBook',
 'https://www.manuscriptlink.com/society/kiisc/conference/mobisec2023/programBook',
 'https://kiisc.or.kr/bbs/downloadBoardImage?uploadedFileId=8053#page=3',
 'https://drive.google.com/file/d/1MjCZ00acHKtx3Caa6SG53tPRSfILouDN/view?usp=share_link','',
 'https://drive.google.com/file/d/1CjXFwfnOV98-xqDGJ1-l9SqOwC2BGfFD/view?usp=sharing']
function studyNote(i){
 if(i===9)return digitalKeySurvey()
 const [venue,en,kr,r,k]=papers[i], title=t(en,kr||en)
 const fig=(file,w,h,num,label)=>`<figure class="paperFig"><button class="enlarge" aria-label="${t('Enlarge ','확대 ')}${num}"><img src="studies/${file}.jpg" width="${w}" height="${h}" style="height:auto;max-width:${w}px;margin:auto" alt="${label}"><span aria-hidden="true">⤢</span></button><figcaption><b>${num}</b>　${label}</figcaption></figure>`
 const paperFig=(file,w,h,num,label)=>fig(file,w,h,t('Fig. ','그림 ')+num,label)
 const png=(file,w,h,num,label)=>fig(file,w,h,num,label).replace('.jpg','.png')
 const notes=[
 [t('Can a camera see a car that a depth model misses?','카메라에 보이는 앞차가 깊이 지도에서도 보일까?'),
 'Jiyoon Kim, Sanghyeon Lee, Dayoung Noh, Yeongjae Seo, Kyungho Joo',
 t('A monocular model estimates distance from one camera image. Look at the rear of the car in the left column, then find its outline in the depth map below. The question is whether the model still separates the vehicle from the road behind it.','단안 깊이 추정 모델은 카메라 한 대로 얻은 영상에서 거리를 추정합니다. 왼쪽 사진 속 차량의 뒷모습을 찾은 다음, 바로 아래 깊이 지도에서 같은 위치를 보세요. 모델이 차량과 뒤쪽 도로를 얼마나 뚜렷하게 구분하는지가 이 연구의 질문입니다.'),
 `<figure class="paperFig"><div class="sharpGrid">${['ben','adv'].map((v,j)=>`<section><strong>${j?'SHARP':t('Reference','기준 장면')}</strong>${['scene','depth'].map((m,l)=>`<button class="enlarge" aria-label="${j?'SHARP':'Reference'} ${m}"><img width="308" height="96" style="height:auto" src="studies/sharp_${v}_${m}.jpg" alt="${t(l?'Estimated depth':'Camera image',l?'깊이 추정 결과':'카메라 영상')}"><span aria-hidden="true">⤢</span></button>`).join('')}</section>`).join('')}</div><figcaption><a class="blue" href="https://arxiv.org/html/2612.30118v1#S1.F1">${t('Fig. 1(b)','그림 1(b)')} ↗</a>　${t('Camera images above, predicted depths below. Panels rearranged for comparison.','위는 카메라 영상, 아래는 깊이 지도입니다. 비교할 수 있도록 원본 패널을 재배치했습니다.')} © Kim et al. <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></figcaption></figure>`,
 t('We compared three CNN and five vision transformer models. The mean relative depth difference between the target vehicle and background was 52.7% for the earlier method and 26.9% for SHARP. A smaller gap here means the vehicle is harder to distinguish in the depth map.','CNN 기반 3종과 비전 트랜스포머 기반 5종을 비교했습니다. 차량과 배경 사이의 평균 상대 깊이 차이는 기존 방법에서 52.7%, SHARP에서 26.9%였습니다. 이 값이 작을수록 깊이 지도에서 차량이 배경과 비슷하게 나타납니다.'),
 t('This percentage describes separation in predicted depth. It cannot tell us the probability of a collision or the behavior of an entire driving system.','이 비율은 모델이 추정한 깊이의 차이를 나타냅니다. 이 수치만으로 충돌 확률이나 실제 차량의 제동 여부를 판단할 수는 없습니다.')],
 [t('Does a video benchmark travel from desktop to edge?','데스크톱의 영상 인식 평가 결과가 엣지 장비에서도 같을까?'),
 t('Jiyoon Kim, Dayoung Noh, Yeongjae Seo, Sanghyeon Lee, Dahyun Woo, Kyungho Joo','김지윤, 노다영, 서영재, 이상현, 우다현, 주경호'),
 t('We compared six evaluation methods on an RTX 5090 and a Jetson Orin Nano. On the Jetson we ran the model at three numerical precisions, tracking prediction changes and elapsed time separately.','RTX 5090과 Jetson Orin Nano에서 여섯 가지 평가 방법을 비교했습니다. Jetson에서는 같은 모델의 연산 정밀도를 FP32, FP16, INT8로 바꾸고 예측이 달라진 비율과 소요 시간을 따로 기록했습니다.'),
 png('desktop',681,285,t('Table 1','표 1'),t('Desktop results on the RTX 5090.','RTX 5090에서 측정한 데스크톱 평가 결과입니다.'))+fig('edge',1158,426,t('Table 2','표 2'),t('Jetson Orin Nano results. Read down each column to compare precision settings for one method.','Jetson Orin Nano 실험 결과입니다. 같은 열에서 FR 행 세 개를 따라가면 정밀도에 따른 차이를 볼 수 있습니다.')),
 t('For H-Opt, the fooling rate changed from 98.01% to 74.25% between FP32 and INT8. For U3D it stayed at 74.25%. A single precision setting would hide this difference in behavior.','FP32에서 INT8로 바꾸자 H-Opt의 오분류 유도율(FR)은 98.01%에서 74.25%로 달라졌습니다. U3D는 두 조건 모두 74.25%였습니다. 한 가지 정밀도만 평가했다면 두 방법이 배포 조건에 다르게 반응한다는 사실을 놓쳤을 겁니다.'),
 t('A useful comparison names the hardware, precision and timing boundary. The Jetson time in this table measures work on the edge device, so it should be read with that scope in mind.','평가 결과를 비교할 때는 장비와 연산 정밀도, 시간 측정 구간을 함께 확인해야 합니다. 표의 시간은 엣지 장치에서 수행하는 구간을 기준으로 읽어야 합니다.')],
 [t('How does an app action reach an IoT device?','앱에서 누른 버튼은 어떻게 기기 동작으로 이어질까?'),
 'Yeongjae Seo, Minjeong Kang, Seungmin Lee, Haehyun Cho, Hyo Jin Jo',
 t('An app can change a button’s appearance without sending a command. Our study asks which part of a companion app actually carries a request to a device when code names are hard to interpret.','버튼 색이 바뀌어도 기기에 명령이 전달됐다고 단정할 수 없습니다. 이 논문은 코드의 이름만으로 역할을 알기 어려운 상황에서 실제로 기기에 메시지를 보내는 부분을 어떻게 구분할지 다뤘습니다.'),
 paperFig('lab',400,354,4,t('The Android phone, server and test device in the experiment.','실험에 사용한 안드로이드 단말기, 서버와 IoT 기기입니다.'))+paperFig('devices',400,366,5,t('The five commercial devices, numbered as in the paper.','논문에서 1~5번으로 구분한 상용 기기입니다.')),
 t('We used an in-house app and five commercial companion apps. The study compared conclusions drawn from code structure with evidence of actual app behavior. Combining both improved identification in the tested apps.','직접 만든 앱과 상용 기기 5종의 컴패니언 앱을 사용했습니다. 코드 구조에서 얻는 정보와 실행 중 관찰되는 동작을 함께 고려했을 때, 실험 대상 앱에서 기존 도구보다 메시지 전송 역할을 더 정확하게 구분했습니다.'),
 t('A correct result for one app does not establish coverage across devices or software updates. Reporting which apps and versions were evaluated makes the result interpretable.','한 앱에서 확인한 결과를 다른 기기나 업데이트된 버전에 그대로 적용할 수는 없습니다. 어떤 앱과 버전을 평가했는지가 결과의 적용 범위를 결정합니다.')],
 [t('What remains visible when app names change?','앱 코드의 이름이 바뀌어도 남는 단서는 무엇일까?'),
 'Yeongjae Seo, Dayoung Kim, MinJeong Kang, Seungmin Lee, Hyo Jin Jo',
 t('A person using a smart light still sees the same switch after the app’s internal names have been changed by obfuscation. For a reviewer reading the code, the connection between that switch and its behavior becomes much less obvious.','컴패니언 앱이 난독화되어 내부 이름이 바뀌어도 사용자는 같은 조명 스위치를 봅니다. 반면 코드를 검토하는 사람은 이름만 보고 그 스위치가 무슨 일을 하는지 파악하기 어려워집니다.'),
 paperFig('apps',480,265,1,t('Detail from the poster paper. The visible app interface and the running app represent two views of the same interaction.','포스터 논문의 왼쪽 상단을 발췌했습니다. 사용자가 보는 앱 화면과 앱이 실행되는 상황을 나란히 보여 줍니다.')),
 t('This poster proposed studying the relation between visible app interactions and device communication even when firmware is unavailable. The central distinction is between an interface change and a request that actually reaches a device.','기기 내부 펌웨어를 볼 수 없는 환경에서 앱의 화면 동작과 기기 통신의 관계를 살펴보는 연구 방향을 제안했습니다. 화면에서만 끝나는 동작과 기기에 전달되는 요청을 구분하는 것이 핵심입니다.'),
 t('The 2023 poster describes the idea. The 2025 journal article reports the evaluation across commercial apps.','2023년 포스터는 연구 아이디어를 소개합니다. 상용 앱을 대상으로 한 비교 실험은 2025년 논문에서 이어서 볼 수 있습니다.')],
 [t('What does a periodic CAN dataset leave out?','일정한 간격으로 오는 CAN 메시지만 평가하면 무엇을 놓칠까?'),
 'MinJeong Kang, Jiwoo Shin, Hyunghoon Kim, Yeongjae Seo, Hyo Jin Jo',
 t('Some vehicle messages arrive at regular intervals. Others appear only when an event occurs. A detector evaluated mostly on regular messages may look reliable until the traffic pattern changes.','차량에는 일정한 주기로 전송되는 메시지도 있고, 특정 사건이 있을 때만 나타나는 메시지도 있습니다. 주기적인 메시지로만 성능을 평가하면 통신 패턴이 달라질 때의 탐지 성능을 알기 어렵습니다.'),
 paperFig('state',672,116,1,t('CAN controller states, excerpted from the upper right of the original figure.','원본 오른쪽 위에 표시된 CAN 제어기의 오류 상태 전이 부분입니다.')),
 t('We extended the evaluation dataset to cover event-driven traffic and changes in controller state. A detector trained on periodic messages showed lower detection rates on the additional cases.','이벤트에 따라 발생하는 메시지와 제어기의 상태 변화를 포함하도록 평가 데이터를 구성했습니다. 주기 메시지를 중심으로 학습한 기존 탐지기는 추가한 유형에서 낮은 탐지율을 보였습니다.'),
 t('Two detectors can only be compared meaningfully when the dataset documents the mix of events, normal conditions and operating states.','탐지율을 비교할 때는 어떤 이벤트와 정상 동작, 제어기 상태가 평가 데이터에 포함됐는지 함께 살펴야 합니다.')],
 [t('When is a correct message too late?','정확한 메시지도 늦게 오면 문제가 될까?'),
 t('Yeongjae Seo, Hyojin Jo','서영재, 조효진'),
 t('Imagine a motion sensor reporting an empty room just after someone has returned. The reading was correct when it was taken. At the moment the light controller uses it, the room has changed.','사람이 방에 다시 들어온 직후에 “방이 비었다”는 센서 기록이 도착한다고 생각해 보세요. 관측할 때는 맞았던 정보도 조명이 그 기록을 사용하는 순간에는 실제 상황과 다를 수 있습니다.'),
 paperFig('delay',669,666,1,t('A home router links devices, a hub, a local platform and cloud services. The timing of a decision depends on the path it follows.','스마트홈 기기, 허브, 로컬 플랫폼과 클라우드 서비스가 홈 라우터를 중심으로 연결됩니다. 판단에 쓰이는 정보가 어느 경로를 거치는지 살펴보세요.')),
 t('The survey distinguishes delays in reporting an event from delays in carrying out a command. It also reviews how automation rules interact and what happens when a system reaches its waiting limit.','이 동향 논문은 사건이 플랫폼에 보고되는 시점과 명령이 기기에 반영되는 시점을 구분합니다. 여러 자동화 규칙이 함께 동작하는 경우와 응답 대기 시간이 끝났을 때 시스템이 내리는 판단도 살펴봤습니다.'),
 t('For the room example, record when the room was observed, when the rule ran and when the light changed. The three times distinguish an outdated observation from a late response.','조명 예시에서 관측 시각, 규칙이 실행된 시각, 실제 조명이 바뀐 시각을 나누어 기록해 보세요. 오래된 정보로 판단한 경우와 판단 이후 동작만 늦어진 경우를 구별할 수 있습니다.')],
 [t('Does timing add information to CAN identifiers?','CAN ID에 시간 간격을 더하면 탐지가 달라질까?'),
 t('Seong-ji Ko, Soo-Kyung Yoo, Yeongjae Seo, Jae-Hyun Jang, Byung Il Kwak','고성지, 유수경, 서영재, 장재현, 곽병일'),
 t('A sequence of CAN identifiers describes which messages appeared and in what order. The gaps between frames describe their rhythm. We compared these features separately and together using a Random Forest.','CAN ID를 순서대로 나열하면 어떤 메시지가 어떤 순서로 등장했는지 알 수 있습니다. 프레임 사이의 시간 간격은 메시지가 얼마나 자주 도착했는지를 보여 줍니다. Random Forest로 두 정보를 따로 사용한 경우와 결합한 경우를 비교했습니다.'),
 png('frame',693,141,t('Fig. 1','그림 1'),t('The identifier is a field within a CAN frame.','CAN 프레임에서 식별자가 위치하는 곳입니다.'))+png('window',729,858,t('Fig. 2','그림 2'),t('From recorded frames to observation windows.','수집한 프레임을 관측 구간으로 나누는 과정입니다.'))+paperFig('short',1143,352,3,t('Short sequences of 2–50 frames. The left panel combines the two features.','길이 2~50의 짧은 시퀀스입니다. 왼쪽은 두 특징을 결합한 결과입니다.'))+paperFig('long',1143,354,4,t('Long sequences of 1,000–5,000. Check the horizontal scale before comparing the curves.','길이 1,000~5,000의 긴 시퀀스입니다. 두 그림의 가로축 범위가 다릅니다.')),
 t('The combined features produced the strongest overall separation in the experiments. Extending the observation window did not consistently improve AUC.','실험한 조합 중 ID와 시간 간격을 함께 썼을 때 전반적으로 가장 높은 분류 성능을 보였습니다. 관측 구간을 늘려도 AUC가 계속 높아지지는 않았습니다.'),
 t('An online detector must wait to collect each window. Comparing shorter windows helps reveal how much information is available before that wait becomes costly.','실시간 탐지기는 관측 구간에 해당하는 프레임이 모일 때까지 기다려야 합니다. 짧은 구간에서 얻는 성능을 함께 보면 판단에 필요한 대기 시간을 설계하는 데 도움이 됩니다.')],
 [t('Which training images help segment a kidney tumor?','신장 종양 영역을 구분할 때 어떤 학습 영상이 도움이 될까?'),
 t('Jae-Hong Choe, Seung-Lee Lee, Yeongjae Seo, Won-Jin Seo, Jong-Uk Hou','최재홍, 이승리, 서영재, 서원진, 허종욱'),
 t('A segmentation model labels each pixel. When tumor examples are scarce, can geometric transformations and synthetic training images complement each other? We compared four combinations on KiTS19.','영상 분할 모델은 각 픽셀이 배경, 신장, 종양 중 어디에 해당하는지 구분합니다. 종양 예시가 부족할 때 기하학적 변형과 합성 영상이 서로 보완되는지 KiTS19 데이터에서 네 조건으로 비교했습니다.'),
 paperFig('gan',1036,343,1,t('The experiment connects Pix2Pix image synthesis and segmentation training.','Pix2Pix를 이용한 영상 합성과 분할 모델 학습을 연결한 실험 구성입니다.'))+paperFig('gan2',510,356,2,t('Original data above, synthetic examples below.','위는 원본 데이터, 아래는 합성 영상의 예시입니다.'))+ganPanel(),
 t('The combination achieved the highest intersection over union (IoU) for all three models. For U-Net 1, IoU rose from 58.51% to 90.73%. FPN started at 88.98% and reached 91.41%.','세 모델 모두 두 방식을 결합했을 때 정답 영역과 예측 영역이 겹치는 비율인 IoU가 가장 높았습니다. U-Net 1은 58.51%에서 90.73%로, FPN은 88.98%에서 91.41%로 달라졌습니다.'),
 t('The size of the improvement depended on the starting model. The results describe segmentation on this dataset and do not establish clinical performance.','같은 증강 방식을 사용해도 모델별 개선 폭은 달랐습니다. 이 결과는 해당 데이터에서의 영상 분할 성능을 보여 주며 임상 성능은 별도 검증이 필요합니다.')],
 [t('What happens between a virtual branch and a bank?','가상 지점과 은행 사이에서 어떤 정보가 오갈까?'),
 t('Soo Kyung Yoo, Yeongjae Seo, Byung Il Kwak','유수경, 서영재, 곽병일'),
 t('An avatar can walk into a virtual branch, but a financial service needs to establish who is requesting a transaction and what they agreed to. We reviewed five financial institutions’ initiatives in 2022.','아바타가 가상 지점에 들어왔다고 해서 실제 거래를 누가 요청했고 어떤 내용에 동의했는지 알 수 있는 것은 아닙니다. 2022년 당시 금융사 다섯 곳의 메타버스 활용 사례를 살펴봤습니다.'),
 paperFig('bank',716,284,1,t('The paper’s conceptual flow connects membership, banking services and digital asset transactions.','논문에서 회원, 은행 서비스와 디지털 자산 거래의 관계를 정리한 개념도입니다.')),
 t('The review groups safeguards by infrastructure and systems, networks, data and services. A service request crosses these boundaries, so the device, communication channel and service each have a role in protecting it.','인프라와 시스템, 네트워크, 데이터, 서비스의 네 영역으로 보안 문제와 대응 방안을 정리했습니다. 하나의 요청이 여러 영역을 지나기 때문에 단말과 통신 구간, 서비스에서 각각 확인할 사항이 달라집니다.'),
 t('For example, identifying a person and recording consent to a specific request answer different questions. The diagram reflects the service concepts discussed in 2022.','예를 들어 본인을 확인하는 절차와 특정 요청에 대한 동의를 기록하는 절차는 목적이 다릅니다. 그림은 2022년 당시 논의된 서비스 구상을 바탕으로 합니다.')]]
 const [q,authors,lead,visual,result,reading]=notes[i]
 const extra={2:['project-companion','Smart home IoT device security','스마트홈 IoT 기기 보안위협 및 대응기술 연구'],5:['project-monitoring','Smart home service monitoring','안전한 스마트홈 IoT 서비스를 위한 취약점 모니터링 연구'],3:['sendmessage','Journal article','후속 저널 논문'],4:['can-intervals','CAN timing study','CAN 프레임 간격 연구'],6:['can-dataset','CAN dataset','CAN 데이터셋 연구'],0:['video-benchmark','Video benchmark','영상 인식 벤치마킹'],1:['sharp','SHARP','SHARP']}[i]
 const source=studyLinks[i]
 return `<div class="csPaper studyPaper">${studyHeader(i,q,authors)}<section class="csGallery studyGallery"></section><div class="layout"><aside><strong>${t('Research notes','연구 노트')}</strong><a href="#publications">← ${t('All publications','전체 논문')}</a>${extra?`<a href="#${extra[0]}">${t(extra[1],extra[2])} →</a>`:''}</aside><article class="page study"><h2 class="studyOverview">${t('Overview','연구 개요')}</h2><p>${lead}</p>${visual}<h2>${t('What we found','연구 결과')}</h2><p>${result}</p><h2>${t('How to read it','결과를 읽는 관점')}</h2><p>${reading}</p><h2 class="studySource">${t('Source','논문 정보')}</h2><p><strong>${title}</strong><br>${authors}</p><p class="credit">${t('Visuals excerpted from the paper above. Explanations written for this note.','위 논문에서 시각 자료를 발췌하고 해설을 새로 작성했습니다.')}</p><div class="actions">${source?`<a href="${source}">${[3,4,5].includes(i)?t('Conference program','학회 프로그램'):t('Paper','논문 원문')} ↗</a>`:''}${extra?`<a href="#${extra[0]}">${t(extra[1],extra[2])} →</a>`:''}<a href="#publications">${t('All publications','논문 목록')} →</a></div></article></div></div>`
}
function ganPanel(){return `<section class="walkthrough medical"><strong>${t('Table 2 • IoU by model','표 2에서 모델별 IoU 비교하기')}</strong><div>${['U-Net 1','U-Net 2','FPN'].map((s,j)=>`<button aria-pressed="${j===0}">${s}</button>`).join('')}</div>${[[58.51,85.70,88.70,90.73],[89.61,88.93,87.49,90.76],[88.98,91.28,89.74,91.41]].map((a,j)=>`<p ${j?'hidden':''}>${a.map((n,l)=>`<span>${(ko?['원본','기하 변형','합성 추가','두 방식 결합']:['Original','Geometric','Synthetic','Both'])[l]} <b>${n.toFixed(2)}%</b></span><meter min="0" max="100" value="${n}"></meter>`).join('')}</p>`).join('')}</section>`}
function digitalKeySurvey(){
 const [venue,en,kr,r,k]=papers[9]
 const plate=(n,w,h,caption)=>{
 const label=n===3?t('Table 1','표 1'):t('Fig. ','그림 ')+n
 return `<figure class="paperFig"><button class="enlarge" aria-label="${t('Enlarge ','확대 ')}${label}"><img width="${w}" height="${h}" style="height:auto;max-width:${w}px;margin:auto" src="studies/ksae${n}.png" alt="${caption}"><span aria-hidden="true">⤢</span></button><figcaption><b>${label}</b>　${caption}</figcaption></figure>`}
 const comparisons=[
 ['1.0','NFC',t('The driver taps the phone against the reader. That gesture tells the car when to start the exchange.','운전자가 스마트폰을 리더기에 갖다 댑니다. 이 동작이 차량과 통신을 시작하는 시점을 알려 줍니다.')],
 ['2.0','NFC + BLE',t('Bluetooth allows the phone to stay in a pocket. The car now has to judge whether a nearby phone is close enough to use the door.','블루투스를 이용하면 스마트폰을 주머니에 넣어 둔 채 접근할 수 있습니다. 차량은 통신 가능한 스마트폰이 문을 열 만큼 가까운지도 판단해야 합니다.')],
 ['3.0','NFC + BLE + UWB',t('Ultra-wideband adds a distance measurement. If that estimate is missing or inconsistent, the vehicle still needs a rule for deciding what to do.','초광대역 통신으로 거리를 측정합니다. 측정값이 없거나 일관되지 않을 때 차량이 어떻게 동작할지도 정해야 합니다.')]]
 return `<div class="csPaper studyPaper">${studyHeader(9,t('How does a car know the key is beside the door?','차량은 디지털 키가 문 옆에 있다는 걸 어떻게 알까?'),t('Yeongjae Seo, Kyungho Joo','서영재, 주경호'))}<section class="csGallery studyGallery"></section><div class="layout"><aside><strong>${t('Research notes','연구 노트')}</strong><a href="#conf-kr">← ${t('Korean conferences','국내 학술대회')}</a><a href="#keyless-entry">ACM Computing Surveys →</a><a href="#channel-sounding">IEEE Access →</a></aside>
 <article class="page study"><h2 class="studyOverview">${t('Overview','연구 개요')}</h2>
 <p>${t('A phone can answer the car from across a parking space. Should that be enough to unlock the door? In this survey we traced how the move from tapping a phone to walking up with it in a pocket changed what a car needs to verify.','주차 공간 건너편에서도 스마트폰은 차량에 응답할 수 있습니다. 그 응답만으로 문을 열어도 될까요? 이 동향 연구에서는 스마트폰을 차에 갖다 대던 방식에서 주머니에 넣고 다가가는 방식으로 바뀌면서 차량이 확인해야 할 조건이 어떻게 달라졌는지 살펴봤습니다.')}</p>
 <h2>${t('From a tap to automatic entry','태그에서 자동 잠금 해제까지')}</h2>
 <p>${t('Select a version to compare the driver’s gesture with the evidence available to the car. The labels follow the paper’s comparison.','버전을 선택하면 운전자의 동작과 차량이 얻는 정보를 비교할 수 있습니다. 버전 구분은 논문 표 1을 따릅니다.')}</p>
 <section class="walkthrough"><div>${comparisons.map(([v],i)=>`<button aria-pressed="${i===0}">${v}</button>`).join('')}</div>${comparisons.map(([,radio,body],i)=>`<p ${i?'hidden':''}><strong>${radio}</strong><br>${body}</p>`).join('')}</section>
 ${plate(3,1392,315,t('Read across each row to compare the radio technology, entry gesture and security considerations.','행마다 통신 기술과 문을 여는 동작, 보안상 고려할 점을 함께 비교했습니다.'))}
 <h2>${t('Who answered, and from where?','누가 응답했고, 어디에서 응답했을까?')}</h2>
 ${plate(1,735,327,t('The car and key are at the two ends. The arrows show the path of a request and its response.','양 끝에 차량과 키가 있습니다. 화살표는 요청과 응답이 전달되는 경로를 보여 줍니다.'))}
 <p>${t('A valid response can confirm that the registered key participated. It does not establish the length of the path that response travelled. Passive entry therefore needs independent evidence of proximity.','올바른 응답은 등록된 키가 통신에 참여했다는 근거가 됩니다. 하지만 응답이 얼마나 먼 경로를 거쳤는지까지 알려 주지는 않습니다. 그래서 자동으로 문을 여는 차량에는 키가 가까이 있다는 별도의 근거가 필요합니다.')}</p>
 <h2>${t('How reliable is the measured distance?','측정한 거리는 얼마나 믿을 수 있을까?')}</h2>
 ${plate(2,405,345,t('Multi-carrier phase ranging compares phases at different frequencies. The red terms denote additional phase changes.','다중 반송파 위상 거리 측정은 서로 다른 주파수에서 위상을 비교합니다. 빨간 항은 추가로 생긴 위상 변화를 나타냅니다.'))}
 <p>${t('Figure 2 illustrates phase ranging, a different principle from UWB time-of-flight ranging. Both raise a design question. How should the car decide whether the signal supports the distance it reports?','그림 2는 주파수별 위상을 이용하는 예시입니다. UWB에서 신호의 비행시간으로 거리를 구하는 방식과는 원리가 다릅니다. 두 방식 모두 차량이 거리값을 받아들이기 전에 측정에 사용한 신호를 얼마나 신뢰할 수 있는지 판단해야 합니다.')}</p>
 <p>${t('The survey recommends testing decisions in realistic conditions. For example, when a phone is close to the door but the distance estimate is unavailable, a test should record both the missing measurement and the vehicle’s response.','논문에서는 실제 환경을 반영한 검증을 제안했습니다. 예를 들어 스마트폰이 문 옆에 있어도 거리 측정에 실패할 수 있습니다. 이때 측정 실패와 그 뒤 차량이 내린 결정을 함께 기록해야 사용자가 겪는 문제까지 설명할 수 있습니다.')}</p>
 <div class="actions"><a href="#pbr">${t('Explore phase ranging','위상 거리 측정 애니메이션')} →</a><a href="#keyless-entry">${t('Explore the four-layer survey','네 계층으로 살펴본 키리스 엔트리 보안')} →</a></div>
 <h2 class="studySource">${t('Paper and figures','논문과 그림 출처')}</h2><p><strong>${t(en,kr)}</strong><br>${t('Yeongjae Seo and Kyungho Joo','서영재, 주경호')}<br>${t('KSAE Spring Conference 2025, pp. 1960–1961','2025 한국자동차공학회 춘계학술대회 논문집, 1960–1961쪽')}</p>
 <p class="credit">${t('The KSAE catalog lists “자동차 디지털 키 시스템 대상 보안 위험 연구 동향”. Figures 1 and 2 and Table 1 are excerpted from the authors’ manuscript titled “자동차 디지털 키 시스템의 보안 연구 동향”. Captions were written for this note.','논문 제목은 학회 등록 기록을 따랐습니다. 그림 1, 그림 2와 표 1은 저자 원고 「자동차 디지털 키 시스템의 보안 연구 동향」에서 발췌하고 설명을 새로 작성했습니다.')}</p>
 <div class="actions"><a href="https://www.ksae.org/journal_list/search_index.php?keyfield=&amp;keyword=&amp;kwon_title=JUVDJUI2JTk4JUVBJUIzJTg0JUVEJTk1JTk5JUVDJTg4JUEwJUVCJThDJTgwJUVEJTlBJThD&amp;mode=view&amp;page=241&amp;page_mode=all&amp;sid=57148">${t('KSAE record','학회 등록 정보')} ↗</a><a href="#conf-kr">${t('Korean conferences','국내 학술대회')} →</a></div></article></div></div>`
}
// A short interpretation check for each paper, ordered like studyRoutes.
function studyChecks(){
 return [
 [t('What does the depth comparison measure?','깊이 지도의 비교 수치는 무엇을 나타낼까요?'),t('Collision probability','충돌 확률'),t('Vehicle–background separation','차량과 배경의 깊이 차이'),1,t('The comparison uses predicted depth. A driving decision would require additional evidence.','깊이 추정 모델의 출력에서 차량과 배경이 얼마나 구분되는지 비교한 값입니다. 주행 판단에는 별도 검증이 필요합니다.')],
 [t('Which Jetson result stays at 74.25% at all three precisions?','Jetson에서 세 정밀도 모두 74.25%인 방법은 무엇일까요?'),'U3D','H-Opt',0,t('U3D stays at 74.25%. H-Opt changes from 98.01% to 74.25%, a drop of 23.76 percentage points.','U3D는 세 조건에서 같습니다. H-Opt는 98.01%에서 74.25%로 23.76%p 낮아집니다.')],
 [t('Which observation confirms that the light switched on?','조명이 켜졌는지 확인하려면 무엇을 관찰해야 할까요?'),t('The app icon','앱 아이콘'),t('The physical lamp','실제 조명'),1,t('The interface can update before the appliance does. Compare the device state with the app event.','화면이 먼저 바뀔 수 있습니다. 앱에서 발생한 이벤트와 실제 기기의 상태를 구분해야 합니다.')],
 [t('What can still be compared after internal names change?','코드 내부의 이름이 바뀌어도 비교할 수 있는 것은 무엇일까요?'),t('User actions and observable results','사용자 동작과 관찰된 결과'),t('Original function names','원래 함수 이름'),0,t('An observable action provides a reference point across versions. The poster presents this research idea.','같은 사용자 동작을 기준으로 버전별 결과를 비교할 수 있습니다. 포스터에서 제시한 연구 아이디어입니다.')],
 [t('Can a quiet interval be normal?','메시지가 없는 구간도 정상일 수 있을까요?'),t('Yes, for event-driven traffic','이벤트가 없으면 가능해요'),t('No, always a fault','항상 오류예요'),0,t('An event-driven signal can remain quiet until its triggering condition occurs.','이벤트 기반 메시지는 조건이 충족될 때만 발생하므로 관측 구간에 없을 수도 있습니다.')],
 [t('The rule ran on time, but the lamp reacted late. Which interval matters?','규칙은 제때 실행됐지만 조명이 늦게 켜졌다면 어느 구간을 봐야 할까요?'),t('Observation to rule','관찰에서 규칙 실행까지'),t('Rule to action','규칙 실행에서 기기 동작까지'),1,t('Compare the rule timestamp with the physical change to isolate execution delay.','규칙이 실행된 시각과 실제 상태가 변한 시각을 비교하면 동작 지연을 구분할 수 있습니다.')],
 [t('What changes when the same CAN IDs arrive in a different rhythm?','CAN ID 순서가 같은데 도착 리듬이 달라지면 어떤 값이 바뀔까요?'),t('Frame intervals','프레임 간격'),t('ID order','ID 순서'),0,t('The example holds the order fixed. Compare the gaps at the full 100 ms window.','예시에서 ID 순서는 고정됩니다. 관측 구간을 100 ms로 늘리고 두 패턴의 간격을 비교해 보세요.')],
 [t('Which model gains the most IoU from combining both augmentations?','두 증강 방식을 결합했을 때 원본 대비 IoU 증가 폭이 가장 큰 모델은 무엇일까요?'),'FPN','U-Net 1',1,t('U-Net 1 gains 32.22 percentage points. FPN has the highest final score, but gains 2.43 points.','U-Net 1은 32.22%p 올랐습니다. 최종 IoU가 가장 높은 FPN의 증가 폭은 2.43%p입니다.')],
 [t('Does identity verification establish consent for a particular transaction?','본인 확인만으로 특정 거래에 대한 동의까지 확인할 수 있을까요?'),t('Yes','예'),t('Check separately','별도로 확인해야 해요'),1,t('Identity establishes who is present. Consent records what that person agreed to.','본인 확인은 누구인지, 거래 동의는 어떤 요청에 동의했는지를 확인하는 절차입니다.')],
 [t('Which generation adds UWB in Table 1?','표 1에서 UWB가 추가된 세대는 무엇일까요?'),'Digital Key 3.0','Digital Key 2.0',0,t('In this paper, 3.0 adds UWB ranging to NFC and BLE. Key validity remains a separate check.','논문의 분류에서 3.0은 NFC와 BLE에 UWB 거리 측정을 더합니다. 키의 유효성은 따로 확인합니다.')]
 ]
}
function studyHeader(i,question,authors){
 const [venue,en,kr,r,k]=papers[i]
 const title=t(en,kr||en)
 const names=authors.split(', ').map(n=>/^(Yeongjae Seo|서영재)$/.test(n)?`<a href="#about"><strong>${n}</strong></a>`:`<span>${n}</span>`).join(' ')
 const source=studyLinks[i]
 return `<section class="csLead"><div class="csVenue"><b>${venue}</b>${t(r,k).replaceAll(' · ',' / ')}</div>
 <h1>${title.replace('SHARP:', '<span>SHARP:</span>')}</h1><p>${question}</p>
 <div class="csAuthors ksAuthors">${names}</div>
 <div class="csLinks">${source?`<a href="${source}">${i===0?'arXiv':[3,4,5].includes(i)?t('Program','학회 프로그램'):t('Paper','논문 원문')} ↗︎</a>`:''}
 <button data-jump="demo">${t('Interactive','직접 살펴보기')}</button><button data-jump="check">${t('Quick check','이해 확인')}</button><button data-jump="source">${t('Citation','논문 정보')}</button></div></section>`
}
function wireStudy(i,answers,slide){
 const root=$('.studyPaper'),article=root.querySelector('article')
 const tips=[
  t('Drag the divider, then switch between the camera and depth views.','경계선을 움직인 뒤 카메라 영상과 깊이 지도를 전환해 보세요.'),
  t('Select a method to compare three Jetson precision settings.','평가 방법을 고르면 Jetson의 세 정밀도별 결과를 비교할 수 있어요.'),
  t('Select the phone, server or appliance to see what each can confirm.','단말기, 서버, 기기를 눌러 각 위치에서 확인할 수 있는 정보를 비교해 보세요.'),
  t('Select a region, then play the example to follow an app update.','그림의 영역을 선택하고 아래 예시에서 앱 업데이트 전후를 비교해 보세요.'),
  t('Choose both channels and shorten the observation window.','함께 보기를 선택하고 관측 구간을 줄여 보세요.'),
  t('Choose a component, then pause the example when the resident returns.','구성 요소를 고른 뒤 아래 예시에서 사람이 귀가하는 순간 멈춰 보세요.'),
  t('Set the window to 100 ms, then switch between the two timing patterns.','관측 구간을 100 ms로 맞춘 뒤 두 도착 패턴을 번갈아 선택해 보세요.'),
  t('Compare training sets for one model, then compare models for one training set.','먼저 모델별 학습 조건을 비교하고, 아래에서 같은 조건의 모델별 점수를 비교해 보세요.'),
  t('Choose a participant and follow the steps from a visit to a confirmation.','그림에서 참여자를 고르고 방문부터 동의까지의 과정을 재생해 보세요.'),
  t('Choose a version to highlight its row in Table 1.','버전을 선택해 표 1에서 해당 세대의 통신 방식을 확인해 보세요.')]
 const targets={demo:article.querySelector('.walkthrough,.explore,.exMap'),source:article.querySelector('.studySource')}
 const hint=document.createElement('div')
 hint.className='studyHint'
 hint.textContent=tips[i]
 const start=targets.demo.closest('figure')||targets.demo
 start.before(hint)
 targets.demo=hint
 const [question,a,b,right,why]=studyChecks()[i]
 const questions=[['note-demo',question,[a,b],right,why],...studyExtras(i)]
 setupNote(root,targets,questions,answers)
 noteGallery(root,article,i,slide??(i===6?2:i===1?1:0))
 const source=targets.source
 const copy=document.createElement('button')
 copy.className='copyStudy blue'
 copy.textContent=t('Copy reference','서지 정보 복사')
 const ref=[...root.querySelector('.csAuthors').children].map(v=>v.textContent).join(', ')+'. '+root.querySelector('h1').textContent+'. '+papers[i][0]+'.'
 copy.onclick=async()=>{
  try{await navigator.clipboard.writeText(ref);copy.textContent=t('Copied','복사 완료')}
  catch{const box=document.createElement('textarea');box.readOnly=true;box.value=ref;box.style.width='100%';copy.replaceWith(box);box.select()}
 }
 source.nextElementSibling.after(copy)
}

function noteGallery(root,article,i,slide){
 const figures=[...article.querySelectorAll('figure.paperFig')]
 const showcase=root.querySelector('.studyGallery')
 const panels=figures.map((figure,n)=>{
  const clone=figure.cloneNode(true)
  if(!figure.querySelector('.exMap,.exRowMark') && i!==9)figure.hidden=true
  clone.querySelectorAll('.exMap,.exRowMark').forEach(e=>e.remove())
  const zoom=clone.querySelector('.exZoom')
  if(zoom){
   zoom.classList.remove('exZoom')
   zoom.replaceChildren(zoom.querySelector('img'))
   clone.prepend(zoom)
  }
  clone.hidden=n!==0
  showcase.append(clone)
  return clone
 })
 if(panels.length>1){
  const tabs=document.createElement('div');tabs.className='csSwitch'
  panels.forEach((panel,n)=>{
   const b=document.createElement('button')
   b.textContent=panel.querySelector('figcaption b').textContent
   b.setAttribute('aria-pressed',String(n===0))
   panel.id='note-panel-'+n
   b.setAttribute('aria-controls',panel.id)
   b.onclick=()=>panels.forEach((v,j)=>{v.hidden=j!==n;tabs.children[j].setAttribute('aria-pressed',String(j===n))})
   tabs.append(b)
  })
  showcase.prepend(tabs)
  tabs.children[slide]?.click()
 }
}

function jumpTo(el){
 el.tabIndex=-1
 el.focus({preventScroll:true})
 el.scrollIntoView({block:'start'})
}
function setupNote(root,targets,questions,answers){
 targets.demo.id='note-demo'
 root.querySelector('.studyOverview').id='note-intro'
 renderQuestions(questions,answers,false,targets.source)
 targets.check=root.querySelector('.paperReview')
 root.querySelectorAll('[data-jump]').forEach(b=>b.onclick=()=>jumpTo(targets[b.dataset.jump]))
}
function readingTools(){
 const tabs=$('.csSwitch')
 if(tabs)tabs.onkeydown=e=>{
  const buttons=[...tabs.querySelectorAll('button')],n=buttons.indexOf(e.target)
  if(n<0)return
  const j={ArrowLeft:(n+buttons.length-1)%buttons.length,ArrowRight:(n+1)%buttons.length,Home:0,End:buttons.length-1}[e.key]
  if(j===undefined)return
  e.preventDefault();buttons[j].click();buttons[j].focus()
 }
 const review=$('.paperReview')
 const nav=document.createElement('div')
 nav.className='noteNav'
 const gallery=$('.csGallery')
 for(const [label,el] of [[t('Figures','그림'),gallery],[t('Interactive','작동 예시'),$('#note-demo')||$('.sim')],[t('Top','맨 위'),$('.csLead')]]){
  if(!el)continue
  const b=document.createElement('button')
  b.textContent=label;b.onclick=()=>jumpTo(el);nav.append(b)
 }
 review.after(nav)
}
function noteQuestion(q,yes,no,why,pos=0,link='note-intro'){
 return [link,q,pos?[no,yes]:[yes,no],pos,why]
}
function studyExtras(i){
 const q=noteQuestion
 return [
 [
 q(t('What does the smaller gap of 26.9% imply?','깊이 차이가 26.9%로 작아지면 무엇을 의미할까요?'),t('Less separation','차량과 배경이 덜 구분됨'),t('A shorter physical distance','실제 차량 간 거리 감소'),t('The estimated depth of the vehicle is closer to that of the background.','차량과 배경의 추정 깊이가 더 비슷해진다는 의미입니다.')),
 q(t('Which view shows the estimated distance?','추정 거리를 확인할 화면은 어느 쪽일까요?'),t('Depth map','깊이 지도'),t('Camera image','카메라 영상'),t('The depth map encodes the model’s estimate at each pixel.','깊이 지도는 픽셀마다 모델이 추정한 깊이를 보여 줍니다.'),1,'note-demo')],
 [
 q(t('How far did H-Opt fall from FP32 to INT8?','H-Opt의 FP32와 INT8 결과는 몇 %p 차이일까요?'),'23.76%p','74.25%p',t('Subtract 74.25 from 98.01 to compare rates in percentage points.','두 비율 98.01%와 74.25%의 차이는 23.76%p입니다.'),1,'note-demo'),
 q(t('What makes a runtime comparison meaningful?','실행 시간을 비교할 때 무엇을 맞춰야 할까요?'),t('Hardware and timing boundaries','장비와 측정 구간'),t('Model name alone','모델 이름만'),t('Different stages can contribute to the reported time.','어느 처리 단계까지 포함했는지에 따라 실행 시간이 달라집니다.'))],
 [
 q(t('How many commercial apps were included?','평가에 사용한 상용 앱은 몇 개일까요?'),'5','6',t('The team evaluated five commercial apps and one in-house app.','상용 앱 5개와 연구팀이 만든 앱 1개를 평가했습니다.'),1),
 q(t('Does a result automatically apply after an update?','업데이트 후에도 기존 평가가 그대로 유효할까요?'),t('Recheck the version','버전별 재확인 필요'),t('Always','항상 유효'),t('App behavior can change across releases.','버전이 바뀌면 같은 버튼의 동작도 달라질 수 있습니다.'))],
 [
 q(t('What did the 2023 poster present?','2023년 포스터는 무엇을 제시했나요?'),t('A research idea','연구 아이디어'),t('The 2025 evaluation','2025년 평가 결과'),t('The commercial app evaluation appears in the later article.','상용 앱 평가 결과는 후속 저널 논문에 실렸습니다.'),1),
 q(t('What can stay familiar after an update?','업데이트 뒤에도 사용자에게 익숙하게 남을 수 있는 것은 무엇일까요?'),t('The light switch','조명 스위치'),t('Every internal name','모든 내부 식별자'),t('The same control can remain visible across code changes.','내부 코드가 바뀌어도 사용자에게는 같은 조작 화면이 보일 수 있습니다.'),0,'note-demo')],
 [
 q(t('What triggers an event-driven message?','이벤트 기반 메시지는 언제 발생하나요?'),t('A qualifying event','특정 사건 발생 시'),t('Every fixed interval','항상 일정한 간격마다'),t('The trigger determines when a message appears.','설정된 조건이 충족된 시점에 메시지가 나타납니다.'),1,'note-demo'),
 q(t('What should a dataset comparison document?','데이터셋을 비교할 때 무엇을 기록해야 할까요?'),t('Event mix and controller states','이벤트 구성과 제어기 상태'),t('Only the file size','파일 크기만'),t('Different operating conditions change which messages are expected.','운행 조건에 따라 정상적으로 예상되는 메시지도 달라집니다.'))],
 [
 q(t('The sensor report arrives late. Which stage is delayed?','센서의 관측 결과가 늦게 도착하면 어디에서 지연이 생긴 걸까요?'),t('Reporting','정보 전달'),t('Lamp operation','조명 동작'),t('The rule receives an older observation.','규칙은 과거 상태를 뒤늦게 전달받습니다.')),
 q(t('Which record separates the two delays?','두 지연을 구분하려면 어떤 기록이 필요할까요?'),t('Observation, rule and action times','관측, 규칙 실행, 동작 시각'),t('Final lamp state only','최종 조명 상태만'),t('The rule timestamp divides the two intervals.','규칙 실행 시각을 기준으로 앞뒤 구간을 비교합니다.'),1,'note-demo')],
 [
 q(t('What is the cost of a longer observation window?','관측 구간을 늘리면 어떤 비용이 생길까요?'),t('Longer wait for data','데이터 수집 대기 시간 증가'),t('Changed CAN IDs','CAN ID 변경'),t('A complete window takes time to collect.','구간을 채울 때까지 판단을 기다려야 합니다.'),1,'note-demo'),
 q(t('Which features worked best together here?','이 실험에서 함께 사용했을 때 가장 잘 구분된 특징은 무엇일까요?'),t('Order and intervals','순서와 간격'),t('Order alone','순서만'),t('Time gaps add information to the identifier sequence.','ID 순서가 같아도 도착 간격에서 차이가 드러납니다.'))],
 [
 q(t('What does IoU compare?','IoU는 무엇을 비교하나요?'),t('Overlap of two regions','두 영역의 겹침'),t('Training duration','학습 시간'),t('IoU divides the intersection area by the union area.','예측 영역과 정답 영역의 교집합 면적을 합집합 면적으로 나눕니다.')),
 q(t('Which training condition led all three models?','세 모델에서 모두 IoU가 가장 높은 학습 조건은 무엇일까요?'),t('Combined augmentation','두 증강 방식 결합'),t('Original data alone','원본 데이터만'),t('All three peaked with both augmentations on this dataset.','이 데이터셋에서는 두 방식을 결합했을 때 세 모델 모두 최고점을 기록했습니다.'),1,'note-demo')],
 [
 q(t('What does identity verification establish?','본인 확인으로 무엇을 알 수 있을까요?'),t('Who made the request','요청한 사람'),t('The agreed amount','동의한 금액'),t('Transaction details need their own confirmation.','거래 금액 등 세부 사항은 별도로 확인해야 합니다.'),0,'note-demo'),
 q(t('Does a request involve multiple service layers?','거래 요청은 여러 서비스 계층을 거치나요?'),t('Yes','예'),t('Only the avatar','아바타만 관여'),t('The review covers networks, systems, data and services.','논문은 네트워크, 시스템, 데이터와 서비스에 걸쳐 보호 조치를 분류합니다.'),1)],
 [
 q(t('What does a valid reply help establish?','유효한 응답으로 확인할 수 있는 것은 무엇일까요?'),t('Participation of the key','등록된 키의 참여'),t('Exact distance','정확한 거리'),t('Distance requires a separate measurement.','거리 정보는 별도로 측정해야 합니다.'),1),
 q(t('Which radios remain in version 3.0 alongside UWB?','표에서 3.0이 UWB와 함께 사용하는 통신 방식은 무엇일까요?'),'NFC + BLE',t('NFC only','NFC만'),t('Table 1 lists all three for version 3.0.','표 1의 3.0 행에 세 방식이 함께 나옵니다.'),0,'note-demo')]
 ][i]
}

