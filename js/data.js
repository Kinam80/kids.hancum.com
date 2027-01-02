/* 우리들의 어린이집 — 콘텐츠 데이터 (v3.2.52)
 *  · v3.2.52: 📊 인쇄 클릭·재방문 측정(js/kids-analytics.js) — 콘텐츠 데이터 변경 없음(version 문자열만 3.2.52 · 전체 에셋 캐시 버스터 ?v=3.2.52).
 *  · v3.2.51: 🛡️ 안전동화 11편(v3.2.50 대비 +1) — rainsnow를 snow(❄️ 「눈 오는 날, 빙판길 조심조심!」)·rain(☔ 「비 오는 날, 우산 쓰고 조심조심!」) 2편으로 분리, fire v2 5컷 전면 재제작(교실→복도→비상계단→놀이터), toyfood 통포도→4등분 포도 5컷, seatbelt·crosswalk·home·stranger·lost·water 감사 수정 반영(이미지·대본·ALT·교훈), fire·snow·rain·seatbelt·crosswalk·stranger·lost·water 8편 한/영 TTS 재녹음(컷별 이어붙이기·loudnorm -15 LUFS·starts 0ms), 모든 수정 이미지·오디오 ?v=3.2.51 · corners.story.hubSub·hub.story.sub·hub.foot 11편 표기, copyright.text에 <br> 줄바꿈(무단 복제… 두 번째 줄 시작). 기존 rainsnow 에셋·음원은 옛 링크용으로 보존
 *  · v3.2.50: 🩹 대문(허브) 세로 겹침 3곳 수정 — 데이터 변경 없음(version 문자열만 3.2.50으로 갱신). 레이아웃은 css/style.css v3.2.50 블록(.hub-stage flex:1 0 auto · dvh clamp · wide 카드 안 간격)에서만 수정
 *  · v3.2.49: 🧧 2027 정미년 설날 워크북 v2(15쪽)를 /coloring-workbook/seollal-2027/ 에 추가 · /coloring-workbook/ 목록 4카드(설날 15 + 하얀 아기 양 16 + 겨울방학 24 + 생활 위생 16). 허브 색칠 워크북 카드 문구를 실제 합계(워크북 4종 · 71쪽)로 갱신 — hub.coloringwb.sub "워크북 3종 · 56쪽"→"워크북 4종 · 71쪽", badge "56쪽"→"71쪽", aria "색칠 워크북, 워크북 4종 71쪽" (en "3 workbooks · 56 pages"→"4 workbooks · 71 pages", "56"→"71", "Coloring Workbook, 4 workbooks, 71 pages"). version 문자열만 3.2.49로 갱신, 기존 40편·lists·stories·danceClips·playroom·lullaby 불변
 *  · v3.2.48: 📊 W1 측정·SEO 기초 — 데이터 변경 없음(version 문자열만 3.2.48로 갱신). hancum-track.js 9/9 부착·공유 버튼(js/kids-share.js · ?c=share)·YouTube 링크·JSON-LD·hreflang 은 정적 HTML/JS. 기존 40편·lists·stories·danceClips·playroom·lullaby 불변
 *  · v3.2.47: 🎨 색칠 워크북 허브 카드 문구를 실제 구성(워크북 3종 · 56쪽)으로 갱신 — hub.coloringwb.sub "겨울방학 24쪽"→"워크북 3종 · 56쪽", badge "24쪽"→"56쪽", aria "색칠 워크북, 워크북 3종 56쪽" (en "24 winter pages"→"3 workbooks · 56 pages", "24"→"56", "Coloring Workbook, 3 workbooks, 56 pages"). 워크북 3종 = 겨울방학 24쪽 + 2027 새해 하얀 아기 양 16쪽 + 생활 위생 순서판 5종+활동지 16쪽 = 56쪽. version 문자열 3.2.47 갱신, 기존 40편·lists·stories·danceClips·playroom·lullaby 불변
 *  · v3.2.46: 🧼 생활 위생 순서판 5종 + 활동지 16쪽을 /coloring-workbook/hygiene-boards/ 에 추가 · /coloring-workbook/ 목록 3카드(하얀 아기 양 16쪽 + 겨울방학 24쪽 + 생활 위생 순서판 16쪽). 데이터 변경 없음(version 문자열만 3.2.46으로 갱신, 허브 i18n·기존 40편·lists·stories·danceClips·playroom·lullaby 불변)
 *  · v3.2.45: 🐑 2027 새해 하얀 아기 양 워크북(16쪽 + 교사용 정답지 1쪽)을 /coloring-workbook/newyear-2027-lamb/ 에 추가 · /coloring-workbook/ 목록 2카드(하얀 아기 양 16쪽 + 겨울방학 24쪽). 데이터 변경 없음(version 문자열만 3.2.45로 갱신, 허브 i18n·기존 40편·lists·stories·danceClips·playroom·lullaby 불변)
 *  · v3.2.44: 🛡️ 안전 교육 6종 — 1월 난방·화재 예방(화재 대피 v2) 3종을 /safety-education/jan-fire-safety/ 에 추가. hub.safetyedu.sub·badge·aria(ko/en)를 6종으로 갱신("겨울 안전·화재 대피 6종"/"6종"). version 문자열 3.2.44 갱신, 기존 40편·lists·stories·danceClips·playroom·lullaby 불변
 *  · v3.2.43: 🛡️ 안전 교육 · 🎨 색칠 워크북 — 메뉴 허브 독립 카드 2장용 i18n 키 hub.safetyedu.title·sub·badge·aria / hub.coloringwb.title·sub·badge·aria(ko/en) 추가, 놀이방 중복 활동지 카드 키(pr.printables.*) 제거. version 문자열 3.2.43 갱신, 기존 40편·lists·stories·danceClips·playroom·lullaby 불변
 *  · v3.2.42: 🔙 뒤로 가기 흐름 통일 — 데이터 변경 없음(version 문자열만 3.2.42로 갱신). 기존 40편·lists·stories·danceClips·playroom·lullaby 불변
 *  · v3.2.41: 🖨️ 겨울 안전 활동지 · 색칠놀이 — 놀이방 안쪽 목록에 인쇄용 활동지 카드 1장(→ printables/winter-safety/)을 위한 i18n 키 pr.printables.title·pr.printables.sub(ko/en)만 추가. version 문자열 3.2.41 갱신, 기존 40편·lists·stories·danceClips·playroom·lullaby 불변
 *  · v3.2.40: 🌛 자장가 5곡 시리즈 — lullabyInst.tracks에 4번 「숲속 반딧불이 기타 자장가」·5번 「별빛 하프와 밤바다 파도」 추가
 *    (곡별 title·audio·duration·cover·alt·mood·desc·6악장 movements). hubSub ko '5곡 · 각 30분' / en '5 tracks · 30 min each',
 *    i18n lullaby.kicker·tracksLabel·tracksAria를 5곡에 맞게 갱신. 기존 곡 3곡·40편·lists·stories·danceClips·다른 코너 불변
 *  · v3.2.39: 허브에 `생활 루틴 타이머` / `Routine Timer` 카드 추가 — i18n hub.routinetimer.title·sub·aria(ko/en) 키만 추가(6가지 생활 루틴, 카드 클릭 → routine-timer/). version 문자열만 3.2.39로 갱신, 기존 40편·lists·stories·danceClips·playroom·teacher·corners·lullabyInst 불변
 *  · v3.2.38: 🌛 자장가 3곡 — 최상위 lullabyInst.tracks에 「달빛 자장가」·「구름 요람 오르골」·「포근한 밤의 피아노」
 *    (곡별 title·audio·duration·cover·alt·mood·desc·6악장 movements) 추가, corners.lullabyInst.hubSub을 '3곡 · 각 30분'으로,
 *    i18n lullaby.* 키를 곡별 안내(aria·playAria·pauseAria에 {title})에 맞게 정리. 기존 40편(lists·stories)·가사·음원·다른 코너 불변
 *  · v3.2.37: 🌛 자장가(가사 없는 30분 연주곡 「달빛 자장가」) 새 코너 추가 — corners에 lullabyInst(자장가 / Lullaby·kind lullabyInst), 최상위 lullabyInst(곡 메타·6악장 타임라인·1822초), i18n hub.lullabyInst.*·lullaby.* 키 추가. 기존 40편(lists·stories)·가사·음원·타임라인·다른 코너 불변
 *  · v3.2.36: 자장가 코너 이름 교체 — '자장가 모음'(Lullabies) → '꿈나라 동요'(Dreamland Songs). corners.lullaby.title(ko/en)·i18n hub.lullaby.title(ko/en)만 변경, 곡 제목·가사·lullaby 식별자·hubSub/teacherLine 설명 문구·다른 코너 불변
 *  · v3.2.35: 자장가 코너 한정 — 시작 안내 '같이 율동해요' 말풍선·배지(💃) 숨김, 자장가용 i18n lull.showScene/hideAria/showAria/onToast 추가(그림 보기 토글·토스트에서 율동·Dance 표현 제거). 그림 장면 컷·dance.cues·가사·음원·다른 코너 불변
 *  · v3.2.34: 남은 3곡(space·stars·waves) 6컷 재제작(기준 1장 + images --edit 5컷)·dance.cues(16/12/12줄 1:1)·danceClips space_*·stars_*·waves_* 18종 추가, 3곡 KO/EN 정밀 싱크(times·lineEnds·wordTimes) 실측 기록(waves KO 10~12번 줄은 레거시 null 유지), rainbow '파란 하늘 남색 바다' 줄 전용 rainbow_7(포도 없는 바다 컷) 추가·'보라 포도 알록달록' 줄은 rainbow_2(포도 컷)로 분리(101→120종), 가사·음원·다른 곡 불변
 *  · v3.2.33: 카라오케 스윕 정밀 싱크 — birthday·rainbow 에 선택형 lineEnds(줄별 실제 가창 끝)·wordTimes(단어별 [c0,c1,t0,t1]) 추가, times/timesEn 재실측(보컬 스템 Kim_Vocal_2 에너지 엔벨로프 -32/-36dB + Whisper 단어 시각), rainbow 6컷 재제작(기준 c3 + images --edit 5컷)·dance.cues 16개·danceClips rainbow_1..6 추가(95→101종), 가사·음원·다른 곡 불변
 *  · v3.2.32: 신나는 동요 birthday(생일 축하해!) 싱크 보정 — 실제 보컬 온셋 실측으로 times(KO 4줄: 1·3·7·15 보정, 나머지 12줄 ±10ms 유지)·timesEn(EN 16줄 전면 재보정) 교체, 「하나 둘 셋 후후 불고」→birthday_2 · 「소원을 빌어요」→birthday_7(새 컷 1장: 손 모아 소원) 분리 매핑, danceClips birthday_7 추가(94→95종), 가사·음원·다른 곡 불변
 *  · v3.2.31: 신나는 동요 birthday(생일 축하해!) 6컷 율동 재연결 — 합격 c3(vb2 c6) 원본 1장 기준으로 나머지 5컷(c1·c2·c4·c5·c6)을 images --edit 편집 파생(친구 3명 서로 다른 외모·주인공 1명만 파란 보석 금 왕관·두 눈 활짝), dance.cues 16개(가사 1:1)·danceClips birthday_* 6종 추가(88→94종), 가사·times/timesEn·음원·다른 곡 불변
 *  · v3.2.30: 신규 5곡(birthday·stars·space·rainbow·waves) 6컷 율동 롤백 — 가사 1:1·연속성·인원 수·표정 전수 재검수(kids_reaudit_v3229/AUDIT.md) 미달로 dance.cues·danceClips 참조 30종 제거(정지 화면 복구, 움직이는 곡 18→13곡). 가사·음원·합격 13곡 불변
 *  · v3.2.29: 자장가 waves(파도 소리 꿈나라)에 6컷 수채화 컷 시퀀스(waves_* 6클립) 연결 — dance.cues 12개(가사 2줄당 1컷), /flipbook/ v1.2.6 컷별 독립 생성(anchor_mode none)으로 꿈나라 배·고래 등·별똥별 교체, 가사·times/timesEn·음원·다른 곡 불변
 *  · v3.2.28: 신나는 동요 rainbow(알록달록 무지개)에 6컷 수채화 컷 시퀀스(rainbow_* 6클립) 연결 — dance.cues 16개(가사 1:1), /flipbook/ v1.2.6 컷별 독립 생성(anchor_mode none)으로 과일·바다포도·무지개다리·칠하기 표현, 가사·times/timesEn·음원·다른 곡 불변
 *  · v3.2.27: 신나는 동요 space(반짝반짝 우주 로켓)에 6컷 수채화 컷 시퀀스(space_* 6클립) 연결 — dance.cues 16개(가사 1:1), /flipbook/ v1.2.6 컷별 독립 생성(anchor_mode none)으로 로켓·지구·토성 고리·점프 표현, 가사·times/timesEn·음원·다른 곡 불변
 *  · v3.2.26: 신나는 동요 birthday(생일 축하해!)에 6컷 수채화 컷 시퀀스(birthday_* 6클립) 연결 — dance.cues 16개(가사 1:1), /flipbook/ v1.2.6 컷별 독립 생성으로 단독 주인공 통일, 가사·times/timesEn·음원·다른 곡 불변
 *  · v3.2.25: 자장가 stars(포근한 별빛 자장가)에 6컷 수채화 컷 시퀀스(stars_* 6클립) 연결 — dance.cues 12개(가사 2줄당 1컷), C2 '꿈나라 배'를 /flipbook/ v1.2.6 컷별 독립 생성으로 교체, 가사·times/timesEn·음원·다른 곡 불변
 *  · v3.2.24: 자장가 cloudblanket(구름 이불 덮어 줄게)에 6컷 수채화 컷 시퀀스(cloudblanket_* 6클립) 연결 — dance.cues 12개(가사 2줄당 1컷, 레거시 null 11번 줄은 미표시), 가사·times/timesEn·음원·다른 곡 불변
 *  · v3.2.23: 자장가 momhug(엄마 품 토닥토닥)에 6컷 수채화 컷 시퀀스(momhug_* 6클립) 연결 — dance.cues 12개(가사 2줄당 1컷), 가사·times/timesEn·음원·다른 곡 불변
 *  · v3.2.22: 신나는 동요 frog(개굴개굴 폴짝)에 6컷 수채화 컷 시퀀스(frog_* 6클립) 연결 — dance.cues 16개(가사 1:1, 일부 줄 재사용), 가사·times/timesEn·음원·다른 곡 불변
 *  · v3.2.21: 안전동요 mealtime(골고루 냠냠)에 6컷 수채화 컷 시퀀스(mealtime_* 6클립) 연결 — dance.cues 16개(가사 1:1, 후렴 12~15는 3·4번 컷 재사용), 가사·times/timesEn·음원·다른 곡 불변
 *  · v3.2.20: 안전동요 seatbelt(딸깍! 안전벨트송)에 6컷 수채화 컷 시퀀스(seatbelt_* 6클립) 연결 — dance.cues 16개(가사 1:1, 후렴 12~15는 3·4번 컷 재사용), 가사·times/timesEn·음원·다른 곡 불변
 *  · v3.2.19: 영어(EN) 화면 경력 표현 정리 — EN 사전 doc.title·gate.kicker·intro.badge의 "20-Year"를 "Preschool Teacher"로 교체(EN 금지어 0건). 모바일 대문 kicker ↔ KR|EN 토글 겹침 방지(CSS) · 콘텐츠·오디오·로직 불변
 *  · v3.2.18: 안전동화 새 문구 9편(water·fire·playground·stranger·seatbelt·home·lost·rainsnow·toyfood) 한국어·영어 낭독 전면 재녹음 — 컷별 TTS(ko-kr-storyteller-9 / Sulafat, LEAD 0.40s·GAP 0.55s)를 이어 붙여 starts/startsEn·total/totalEn 실측 재계산(컷 전환 오차 0ms), 9편 음원 경로에 캐시 버스터 ?v=3.2.18. 대사·이미지·crosswalk·다른 동화·동요·자장가 불변
 *  · v3.2.17: 안전동화 2차 배치 4편(fire·playground·stranger·seatbelt) 17컷 전면 재생성 + seatbelt 1·4 선생님 복장 통일 — 배낭 제거, 보호자·고정 선생님 동행, 미끄럼틀 양손 손잡이·아래 친구 비켜 서기, 카시트에서 선생님이 채워 주는 가슴·무릎 안전벨트, 울타리 안 교사 시야, 집 실내복·슬리퍼, 젖은 수건으로 코·입 막고 낮게 기어가기, 계단 손잡이·초록 비상구, 대피로 안내도·소화기. lost 4/5 '엄마, 아빠' 이름과 전화번호, 긍정 언어 문구 정리, 남은 경력 문구 0건화. 4편 이미지 경로에 캐시 버스터 ?v=3.2.17(다른 동화·오디오·starts 불변)
 *  · v3.2.16: 안전동화 1차 배치 4편(water·home·rainsnow·toyfood) 20컷 전면 재생성 — 전 컷 보호자/선생님 동행, 장소별 복장(수영복·실내복·우비·패딩·장갑)·신발, 안전 환경(안전마개·모서리 가드·안전 울타리·높은 곳 보관), 대사·alt 문구 1:1 및 긍정 언어 정리. 기존 경력 문구 18곳 → "어린이집 선생님" 교체. 4편 이미지 경로에 캐시 버스터 ?v=3.2.16(다른 동화·오디오·starts 불변)
 *  · v3.2.15: 안전동화 1/10 「횡단보도는 손을 번쩍!」 6컷 전면 재생성 — 전 컷 보호자(엄마) 동행·손잡기, 한국 우측통행(노란 중앙선·정지선 뒤 정차·횡단보도 위 정차 금지), 건너기 전→건너는 중→건너온 뒤 반대편(어린이집 문 앞) 연속성. 이미지 경로에 캐시 버스터 ?v=3.2.15만 추가(대사·alt·starts·오디오·다른 동화 불변)
 * 어린이집 선생님이 직접 만든 무료 안전동화·동요·자장가 놀이터
 * 4대 코너(안전동화 11편 + 동요·자장가 10곡×3 = 41가지) 콘텐츠 + 한/영 전환(ko/en) + 놀이방 4종.
 *
 * ▶ v3.0.0 구조
 *   - 모든 문구는 { ko: '...', en: '...' } 형태입니다.
 *   - 오디오는 audio: { ko: 'audio/xxx.mp3', en: 'audio/en/xxx.mp3' }.
 *     영어 전용 음원이 생기면 audio/en/폴더에 파일을 넣고 en 값만 그 경로로 바꾸면
 *     영어 모드에서 즉시 그 음원이 재생됩니다. (en === ko 이면 한국어 원곡 + 영어 자막 안내 표시)
 *   - stories: { id, emoji, situation, title, lesson, thumb, audio, starts:[컷 시작 초], total, startsEn:[영어 컷 시작 초], totalEn, cuts:[{img, alt:{ko,en}, text:{ko,en}}] }
 *     (v3.2.0: 영어 음원 audio/en/... 와 영어 낭독에 맞춘 startsEn/totalEn이 함께 들어 있음)
 *   - lists.*: { id, emoji, title, situation, cover, coverAlt, note, audio, times:[줄 시작 초], timesEn:[영어 줄 시작 초], sections:[{tag, lines:[{ko,en}]}] }
 *     (v3.2.0: 영어 버전은 audio/en/... 와 영어 보컬에 맞춘 timesEn을 사용)
 *     (times는 sections의 모든 가사를 한 줄로 펼친 순서와 1:1 — 실제로 안 불린 줄은 null)
 *   - danceClips: 범용 율동 클립 8동작 + 치카치카 전용 6동작(tb_*) + 손 씻기 전용 6동작(hw_*) + 공룡 전용 6동작(dino_*) + 교통안전 전용 6동작(road_*) + 숲속동물 전용 8동작(forest_*) + 자장가 sleeptight 6컷(sleep_*) + 자장가 forest 6컷(lull_forest_*)·firefly 6컷(lull_firefly_*) (무음 4초 루프 mp4 + 포스터 webp + ko/en 라벨)
 *     (v3.2.1: toothbrush 곡은 양치 전용 6동작 tb_squeeze/updown/molar/tongue/rinse/sparkle로 완전 교체)
 *     (v3.2.2: 사용자(사모님) 직접 수정 가사 5곡 반영 — toothbrush·seatbelt·stranger·momhug·fire119, 두 AI 목소리로 음원 재생성)
 *     (v3.2.3: handwash 곡은 손 씻기 전용 6동작 hw_soap/palms/back/nails/rinse/towel로 완전 교체)
 *     (v3.2.4: dino 곡은 공룡 전용 6동작 dino_stomp/tail/chomp/jump/fly/splash로 완전 교체)
 *     (v3.2.5: dino_tail·dino_chomp·dino_splash 3동작 재생성 — 하늘이 꼬리 소품 제거·풀 없는 흉내 율동·맨발 물장구+운동화 잔디 정리, dino_chomp 말풍선 풀 먹는 문구 제거)
 *     (v3.2.6: road 곡은 교통안전 전용 6동작 road_inside/hands_out/look/stop/alley/cross로 완전 교체)
 *     (v3.2.7: forest 곡은 숲속동물 전용 6동작 forest_rabbit/bear/squirrel/owl/fox/jump로 완전 교체)
 *     (v3.2.8: funsong 9번 줄 forest_deer(아기 사슴)·10번 줄 forest_hedgehog(아기 고슴도치) 전용 2동작 추가 — 숲속동물 총 8동작)
 *     (v3.2.9: funsong 단체 컷 forest_jump를 하늘이+7친구(토끼·곰·다람쥐·부엉이·여우·아기 꽃사슴·아기 고슴도치) 전원이 모여 폴짝 점프하는 새 클립으로 교체)
 *     (v3.2.10: 선생님 인사 영상 teacher_hello.mp4를 말하는 듯 입이 자연스럽게 열고 닫히는 새 영상으로 교체 — 가사·음원·율동 클립 불변)
 *     (v3.2.11: 표준 싱크 규격 — teacher.helloVideo KO/EN 전용 립싱크 영상(음성 RMS 엔벨로프 1:1) 추가, 가사·음원·율동 클립 내용 불변)
 *     (v3.2.12: 율동 5곡 한/영 실측 싱크 점검·보정 — 보컬 스템(로컬 분리) 실측 가창 시작 시각에 맞춰 handwash·toothbrush·road·dino·funsong의 times/timesEn 재정렬(영어 5곡 전면, toothbrush KO 15줄·road KO 7줄·funsong KO 3줄·handwash KO 2줄, dino KO 변화 없음 · 가사·음원·율동 클립 내용 불변))
 *     (v3.2.13: 자장가 sleeptight(아침까지 쿨쿨)에 6컷 수채화 컷 시퀀스 sleep_bed/moon/dream/breath/morning/star 연결 — 가사 2줄당 1컷(12줄 cues 1:1), times/timesEn·가사·음원·기존 클립 불변)
 *     (v3.2.14: 자장가 forest(숲속 밤바람 자장가)·firefly(반딧불이 작은 불빛)에 6컷 수채화 컷 시퀀스 lull_forest_1..6·lull_firefly_1..6 연결 — forest cues [C1,C1,C2,C2,C3,C3,C4,C4,C5,C6,C6,C6](C5=8번 줄 부엉이 단독·C6=9~11번 줄 여우+고요한 밤), firefly 2줄/컷 [C1,C1,C2,C2,C3,C3,C4,C4,C5,C5,C6,C6], 12줄 cues 1:1, times/timesEn·가사·음원·기존 클립 불변)
 *   - lists.*.dance.cues: 가사 줄과 1:1인 율동 [{ action, point:{ko,en} }] (v3.1.0 — 활성 가사 줄 전환과 같은 프레임에 전환)
 *   - i18n: 화면 UI 문구 ko/en
 *   - playroom: 사운드보드(soundboard) · 안전 OX 퀴즈(quiz) · 리듬/박수(rhythm)
 *
 * 모든 그림·노래·낭독은 이 사이트를 위해 새로 만든 자체 창작물입니다.
 */
window.KIDS_DATA = {
  "version": "3.2.52",
  "teacher": {
    "frames": [
      "assets/teacher_1.webp",
      "assets/teacher_2.webp",
      "assets/teacher_3.webp",
      "assets/teacher_4.webp",
      "assets/teacher_5.webp"
    ],
    "helloAudio": {
      "ko": "audio/teacher_hello.mp3",
      "en": "audio/en/teacher_hello.mp3"
    },
    "helloVideo": {
      "ko": "assets/teacher_hello_ko.mp4",
      "en": "assets/teacher_hello_en.mp4"
    },
    "helloText": {
      "ko": "안녕 친구들~ 우리들의 어린이집에 온 걸 환영해요! 오늘은 무엇을 하고 놀까요?",
      "en": "Hello, friends! Welcome to Our Little Daycare! What shall we play today?"
    }
  },
  "corners": [
    {
      "key": "story",
      "emoji": "🛡️",
      "title": {
        "ko": "안전동화",
        "en": "Safety Stories"
      },
      "theme": "theme-story",
      "hubSub": {
        "ko": "11가지 상황 안전동화",
        "en": "11 safety stories"
      },
      "listHint": {
        "ko": "어떤 안전 이야기를 들어 볼까요?",
        "en": "Which safety story shall we hear?"
      },
      "teacherLine": {
        "ko": "선생님 한마디 · 어린이집 선생님이 우리 반 아이들과 함께 읽어 온 안전 이야기를 아이들 눈높이에 꼭 맞게 담았어요.",
        "en": "Teacher's note · Safety stories from our daycare class, told just right for little ears."
      },
      "kind": "story"
    },
    {
      "key": "safetySong",
      "emoji": "🚦",
      "title": {
        "ko": "안전동요",
        "en": "Safety Songs"
      },
      "theme": "theme-mint",
      "hubSub": {
        "ko": "10가지 안전동요",
        "en": "10 safety songs"
      },
      "listHint": {
        "ko": "오늘은 어떤 안전 노래를 불러 볼까요?",
        "en": "Which safety song shall we sing today?"
      },
      "teacherLine": {
        "ko": "선생님 한마디 · 손 씻기부터 안전벨트까지, 매일 아침 아이들과 함께 부르던 생활 습관 노래예요.",
        "en": "Teacher's note · Everyday habit songs we sing together every morning, from hand-washing to seat belts."
      },
      "kind": "safetySong"
    },
    {
      "key": "funSong",
      "emoji": "🎵",
      "title": {
        "ko": "신나는 동요",
        "en": "Fun Songs"
      },
      "theme": "theme-sunny",
      "hubSub": {
        "ko": "10곡 신나는 동요",
        "en": "10 fun action songs"
      },
      "listHint": {
        "ko": "신나게 율동하며 불러요!",
        "en": "Let's sing and dance along!"
      },
      "teacherLine": {
        "ko": "선생님 한마디 · 어깨 들썩 엉덩이 들썩! 우리 반 아이들이 제일 좋아하는 율동 동요만 모았어요.",
        "en": "Teacher's note · Shoulders shaking, hips wiggling! All the action songs my class loves the most."
      },
      "kind": "funSong"
    },
    {
      "key": "lullaby",
      "emoji": "🌙",
      "title": {
        "ko": "꿈나라 동요",
        "en": "Dreamland Songs"
      },
      "theme": "theme-night",
      "hubSub": {
        "ko": "10곡 포근한 자장가",
        "en": "10 cozy lullabies"
      },
      "listHint": {
        "ko": "포근한 밤, 어떤 노래로 잘까요?",
        "en": "Which song will sing you to sleep tonight?"
      },
      "teacherLine": {
        "ko": "선생님 한마디 · 낮잠 시간 불러 주던 포근한 자장가로 별나라 꿈여행 떠나요.",
        "en": "Teacher's note · Cozy lullabies from nap time, off on a dream trip to the stars."
      },
      "kind": "lullaby"
    },
    {
      "key": "lullabyInst",
      "emoji": "🌛",
      "title": {
        "ko": "자장가",
        "en": "Lullaby"
      },
      "theme": "theme-night",
      "hubSub": {
        "ko": "5곡 · 각 30분",
        "en": "5 tracks · 30 min each"
      },
      "kind": "lullabyInst"
    }
  ],
  "stories": [
    {
      "id": "crosswalk",
      "emoji": "🚶",
      "situation": {
        "ko": "신호등·횡단보도",
        "en": "Traffic Lights · Crosswalks"
      },
      "title": {
        "ko": "횡단보도는 손을 번쩍!",
        "en": "Hands Up at the Crosswalk!"
      },
      "lesson": {
        "ko": "횡단보도에서는 멈추고, 좌우를 살피고, 차가 멈췄는지 확인한 뒤 손을 번쩍 들어요!",
        "en": "At the crosswalk, stop, look both ways, check that the cars have stopped, and raise your hand high!"
      },
      "thumb": "assets/story_crosswalk_1.webp?v=3.2.52",
      "audio": {
        "ko": "audio/story_crosswalk.mp3?v=3.2.52",
        "en": "audio/en/story_crosswalk.mp3?v=3.2.52"
      },
      "starts": [
        0.4,
        4.21,
        9.57,
        15.28,
        23.05,
        30.38
      ],
      "total": 34.52,
      "cuts": [
        {
          "img": "assets/story_crosswalk_1.webp?v=3.2.52",
          "alt": {
            "ko": "햇살 좋은 골목길을 신나게 걷는 하늘이",
            "en": "Haneul happily walking down a sunny alley"
          },
          "text": {
            "ko": "하늘이는 오늘도 신나게 어린이집에 가요.",
            "en": "Haneul is walking happily to daycare again today."
          }
        },
        {
          "img": "assets/story_crosswalk_2.webp?v=3.2.52",
          "alt": {
            "ko": "횡단보도 앞에서 빨간 불을 올려다보는 하늘이",
            "en": "Haneul looking up at the red light by the crosswalk"
          },
          "text": {
            "ko": "앗! 앞에 <em>횡단보도</em>가 보여요. <em>빨간 불</em>이 환하게 켜져 있어요!",
            "en": "Oh! There's a <em>crosswalk</em> ahead. The <em>red light</em> is shining bright!"
          }
        },
        {
          "img": "assets/story_crosswalk_3.webp?v=3.2.52",
          "alt": {
            "ko": "길가에 멈춰 서서 빨간 불을 기다리는 하늘이",
            "en": "Haneul standing still by the road, waiting for the red light"
          },
          "text": {
            "ko": "하늘이는 <em>멈춰 서서</em> 초록 불을 기다려요. 차들이 씽씽 지나가요.",
            "en": "Haneul <em>stops and waits</em> for the green light. Cars zoom past."
          }
        },
        {
          "img": "assets/story_crosswalk_4.webp?v=3.2.52",
          "alt": {
            "ko": "초록 불이 켜지자 고개를 돌려 멈춘 차량을 확인하는 하늘이",
            "en": "Haneul turning her head to check the stopped cars as the green light comes on"
          },
          "text": {
            "ko": "드디어 <em>초록 불!</em> 하늘이는 왼쪽, 오른쪽을 살피고, 차가 <em>멈췄는지</em> 꼭 확인해요.",
            "en": "Finally, the <em>green light!</em> Haneul looks left and right, and checks that the cars have <em>stopped</em>."
          }
        },
        {
          "img": "assets/story_crosswalk_5.webp?v=3.2.52",
          "alt": {
            "ko": "횡단보도를 건너며 손을 높이 든 하늘이",
            "en": "Haneul crossing the street with one hand held high"
          },
          "text": {
            "ko": "<em>손을 번쩍!</em> 높이 들고, 차를 보면서 건너요. 운전기사 아저씨도 잘 보이게요.",
            "en": "<em>Hand up high!</em> Raise it high and keep watching the cars as you cross, so drivers can see you."
          }
        },
        {
          "img": "assets/story_crosswalk_6.webp?v=3.2.52",
          "alt": {
            "ko": "횡단보도를 안전하게 다 건너 웃는 하늘이",
            "en": "Haneul smiling after crossing safely"
          },
          "text": {
            "ko": "안전하게 쏙 건넜어요. 하늘이 <em>정말 잘했어요!</em>",
            "en": "Crossed over safely. Haneul, <em>well done!</em>"
          }
        }
      ],
      "startsEn": [
        0.4,
        4.37,
        9.03,
        14.35,
        20.67,
        26.85
      ],
      "totalEn": 30.38
    },
    {
      "id": "water",
      "emoji": "🏊",
      "situation": {
        "ko": "물놀이 안전",
        "en": "Water Play Safety"
      },
      "title": {
        "ko": "물놀이는 안전하게!",
        "en": "Safe Water Play!"
      },
      "lesson": {
        "ko": "물놀이는 어른과 함께, 준비운동하고 구명조끼는 가랑이 끈까지 꼭 채우고, 아쿠아슈즈 신고 물가에서는 천천히 걸어요!",
        "en": "Play in the water with a grown-up, warm up, fasten your life jacket including the strap between your legs, wear aqua shoes, and walk slowly by the water!"
      },
      "thumb": "assets/story_water_1.webp?v=3.2.52",
      "audio": {
        "ko": "audio/story_water.mp3?v=3.2.52",
        "en": "audio/en/story_water.mp3?v=3.2.52"
      },
      "starts": [
        0.4,
        5.43,
        11.39,
        18.1,
        23.45
      ],
      "total": 31.51,
      "cuts": [
        {
          "img": "assets/story_water_1.webp?v=3.2.52",
          "alt": {
            "ko": "아쿠아슈즈를 신은 하늘이가 엄마와 손을 잡고 수영장 데크를 천천히 걷고, 엄마가 구명조끼를 들고 있다",
            "en": "Haneul in aqua shoes walking slowly on the pool deck holding mom's hand while mom carries a life jacket"
          },
          "text": {
            "ko": "여름날 하늘이는 엄마와 함께 <em>물놀이</em>를 하러 왔어요.",
            "en": "On a summer day, Haneul came to <em>play in the water</em> with mom."
          }
        },
        {
          "img": "assets/story_water_2.webp?v=3.2.52",
          "alt": {
            "ko": "구명조끼의 가랑이 생명줄까지 채운 하늘이가 양팔을 높이 올려 준비운동을 하고, 옆에서 엄마가 지켜보는 장면",
            "en": "Haneul in a life jacket with the crotch strap buckled, stretching both arms up to warm up while mom steadies it beside her"
          },
          "text": {
            "ko": "물에 들어가기 전에 <em>준비운동</em>을 하고, 구명조끼는 가랑이 끈까지 꼭 채워요.",
            "en": "Before getting in, <em>warm up</em> your body, and always fasten your life jacket, including the strap between your legs."
          }
        },
        {
          "img": "assets/story_water_3.webp?v=3.2.52",
          "alt": {
            "ko": "얕은 물에서 구명조끼를 입고 엄마 손을 잡고 노는 하늘이",
            "en": "Haneul in a life jacket holding mom's hand in the shallow water"
          },
          "text": {
            "ko": "얕은 곳에서 <em>어른과 함께</em> 들어가고, 친구와 사이좋게 차례차례 놀아요.",
            "en": "Go into the shallow water <em>with a grown-up</em>, and play nicely with friends one by one."
          }
        },
        {
          "img": "assets/story_water_4.webp?v=3.2.52",
          "alt": {
            "ko": "물가 미끄럼 주의 표지판 옆에서 엄마 손을 잡고 천천히 걷는 하늘이",
            "en": "Haneul holding mom's hand and walking slowly beside a slippery-floor caution sign"
          },
          "text": {
            "ko": "물가 바닥은 <em>미끄러워요.</em> 작은 걸음으로 천천히 걸어요.",
            "en": "The ground by the water is <em>slippery.</em> Take small steps and walk slowly."
          }
        },
        {
          "img": "assets/story_water_5.webp?v=3.2.52",
          "alt": {
            "ko": "물놀이 후 수건을 두르고 엄마가 머리를 말려 주는 하늘이",
            "en": "Haneul wrapped in a towel while mom gently dries her hair after water play"
          },
          "text": {
            "ko": "물이 코에 들어가거나 힘들면 바로 <em>어른에게</em> 손을 흔들어요. 나와서 따뜻하게 몸을 말려요.",
            "en": "If water gets in your nose or you feel tired, wave to a <em>grown-up</em> right away. Come out and dry off warmly."
          }
        }
      ],
      "startsEn": [
        0.4,
        5.34,
        12.35,
        17.47,
        22.79
      ],
      "totalEn": 30.34
    },
    {
      "id": "fire",
      "emoji": "🚒",
      "situation": {
        "ko": "어린이집 화재 대피",
        "en": "Kindergarten Fire Evacuation"
      },
      "title": {
        "ko": "불이 나면 낮게 낮게!",
        "en": "When There's Fire, Stay Low, Low!"
      },
      "lesson": {
        "ko": "불이 나면 \"불이야!\" 하고 알리고, 젖은 수건이나 소매로 코와 입을 가리고 낮게 낮게 계단으로 대피해요. 엘리베이터는 타지 않고, 밖에 나오면 어른이 119에 신고하고 다시는 들어가지 않아요!",
        "en": "If there is a fire, shout \"Fire!\", cover your nose and mouth with a wet towel or your sleeve, and stay low, low down the stairs. Never use the elevator. Once outside, a grown-up calls 119, and we never go back inside!"
      },
      "thumb": "assets/story_fire_1.webp?v=3.2.52",
      "audio": {
        "ko": "audio/story_fire.mp3?v=3.2.52",
        "en": "audio/en/story_fire.mp3?v=3.2.52"
      },
      "starts": [
        0.4,
        9.12,
        18.85,
        28.71,
        37.03
      ],
      "total": 48.72,
      "cuts": [
        {
          "img": "assets/story_fire_1.webp?v=3.2.52",
          "alt": {
            "ko": "교실 벽의 빨간 비상벨과 천장의 연기 감지기에 불이 들어오고 천장에 옅은 연기가 번지는 가운데, 선생님이 진지한 표정으로 '불이야!' 하고 외치며 문을 가리키고 친구들이 진지하게 선생님께 모여 서 있는 장면",
            "en": "The red fire alarm bell and ceiling smoke detector flashing, faint smoke spreading along the ceiling; the teacher seriously shouting 'Fire!' and pointing to the door while Haneul and friends gather close to her, all with serious faces"
          },
          "text": {
            "ko": "어린이집 교실에 연기가 났어요. 선생님이 \"불이야!\" 하고 크게 외치고, 친구들을 모았어요.",
            "en": "Smoke appears in the kindergarten classroom. The teacher shouts \"Fire!\" loudly and gathers the children."
          }
        },
        {
          "img": "assets/story_fire_2.webp?v=3.2.52",
          "alt": {
            "ko": "선생님이 교실 문 손잡이를 잡아 문을 닫는 가운데, 하늘과 친구들이 젖은 파란 수건으로 코와 입을 가리고 낮게 몸을 숙여 복도로 나가는 장면. 복도 왼쪽 엘리베이터 문에는 빨간 X 표시가 있고, 오른쪽 끝 비상계단 문 위 초록 비상구 유도등 화살표가 그 문을 가리킴",
            "en": "The teacher closing the classroom door with her sleeve-covered hand; Haneul and friends walking out into the corridor, covering noses and mouths with damp blue towels, bodies bent low; the elevator doors marked with a red X; a green exit sign with its arrow pointing at the stairwell door at the right end"
          },
          "text": {
            "ko": "선생님이 문을 꼭 닫고, 친구들은 젖은 수건이나 소매로 코와 입을 가렸어요. 수건을 찾느라 멈추지 말고 바로 나와요!",
            "en": "The teacher closes the door tight, and the children cover their noses and mouths with a wet towel or their sleeve. Don't stop to look for a towel — get out right away!"
          }
        },
        {
          "img": "assets/story_fire_3.webp?v=3.2.52",
          "alt": {
            "ko": "복도 천장 가득 회색 연기가 깔린 가운데, 선생님과 하늘·친구들이 젖은 파란 수건으로 코와 입을 가리고 손과 무릎을 낮춰 기어가듯 낮은 자세로 이동하는 장면. 오른쪽 끝 비상계단 문 위 초록 비상구 유도등의 흰 화살표가 그 문 쪽(오른쪽)을 정확히 가리킴",
            "en": "Gray smoke filling the corridor ceiling; the teacher and children crawling low with damp blue towels over noses and mouths; the green exit sign above the stairwell door at the right end with its white arrow pointing right toward that door"
          },
          "text": {
            "ko": "연기는 위로 올라가요. 몸을 낮춰 낮게 낮게, 초록 비상구 불빛을 따라가요. 엘리베이터는 타지 않아요!",
            "en": "Smoke rises up. Stay low, low and follow the green exit light. Never take the elevator!"
          }
        },
        {
          "img": "assets/story_fire_4.webp?v=3.2.52",
          "alt": {
            "ko": "연기가 계단 위쪽에만 깔린 비상계단에서, 선생님이 젖은 수건으로 코와 입을 가리고 앞장서서 차분히 내려가고 하늘과 친구들이 한 줄로 뒤따르며 계단 난간을 맨손으로 잡지 않아 손이 모두 수건이나 자기 몸 쪽에 있는 장면. 모두 웃지 않고 진지한 표정. 아래층 벽 초록 비상구 유도등 화살표가 아래쪽 출구 문을 가리킴",
            "en": "In the stairwell with smoke only at the top, the teacher leads calmly down with a damp towel over her nose and mouth, and the children follow in single file without any bare hand on the metal handrail; every face is serious, none smiling; the green exit sign at the lower wall points down toward the exit door"
          },
          "text": {
            "ko": "계단에서는 뜨거울 수 있는 난간을 맨손으로 잡지 않고, 앞 친구를 밀지 않고 차분히 내려가요.",
            "en": "On the stairs, don't touch the metal handrail with bare hands—it may be hot—and go down calmly without pushing the friend in front."
          }
        },
        {
          "img": "assets/story_fire_5.webp?v=3.2.52",
          "alt": {
            "ko": "어린이집 건물 2층 창에서 연기가 올라가는 가운데, 놀이터 집결지에 하늘과 친구들이 나란히 서서 인원을 확인받고 선생님이 한 손으로 휴대전화를 귀에 대 119에 신고하며 다른 손으로 아이들을 세는 장면. 아무도 건물로 다시 가지 않고 멀리 소방차가 오고 있음",
            "en": "Smoke rising from a second-floor window of the kindergarten building; Haneul and friends standing in a row at the playground assembly point being counted while the teacher calls 119 with a phone to her ear; nobody going back toward the building; a fire truck approaching in the distance"
          },
          "text": {
            "ko": "약속한 놀이터에 모두 모여 인원을 확인하고, 선생님이 119에 신고해요. 불은 장난감이 아니에요. 다시는 안으로 들어가지 않아요!",
            "en": "Everyone gathers at the playground, the teacher checks everyone is here and calls 119. Fire is not a toy. Never go back inside!"
          }
        }
      ],
      "startsEn": [
        0.4,
        6.95,
        17.26,
        24.6,
        32.66
      ],
      "totalEn": 42.99
    },
    {
      "id": "playground",
      "emoji": "🛝",
      "situation": {
        "ko": "놀이터 안전",
        "en": "Playground Safety"
      },
      "title": {
        "ko": "놀이터는 차례차례 쏙!",
        "en": "Take Turns at the Playground!"
      },
      "lesson": {
        "ko": "놀이터에서는 차례를 지키고, 손잡이를 꼭 잡고, 친구를 기다려 주며 사이좋게 놀아요!",
        "en": "At the playground, wait your turn, hold the handrail tight, and play nicely with friends!"
      },
      "thumb": "assets/story_playground_1.webp?v=3.2.17",
      "audio": {
        "ko": "audio/story_playground.mp3?v=3.2.18",
        "en": "audio/en/story_playground.mp3?v=3.2.18"
      },
      "starts": [
        0.4,
        6.65,
        13.47,
        19.63,
        25.0
      ],
      "total": 31.1,
      "cuts": [
        {
          "img": "assets/story_playground_1.webp?v=3.2.17",
          "alt": {
            "ko": "엄마와 손을 꼭 잡고 놀이터에 도착한 하늘이",
            "en": "Haneul arriving at the fun playground holding mom's hand tight"
          },
          "text": {
            "ko": "하늘이는 오늘도 엄마와 손을 꼭 잡고 신나게 <em>놀이터</em>에 왔어요.",
            "en": "Holding mom's hand tight, Haneul came to the <em>playground</em> happily again today."
          }
        },
        {
          "img": "assets/story_playground_2.webp?v=3.2.17",
          "alt": {
            "ko": "미끄럼틀 앞에서 차례차례 줄을 서는 하늘이와 친구들, 곁에서 지켜보는 엄마",
            "en": "Haneul and friends lining up in front of the slide while mom watches beside them"
          },
          "text": {
            "ko": "미끄럼틀 앞에는 친구들이 <em>차례차례</em> 줄을 서요. 하늘이도 뒤에 서서 기다려요.",
            "en": "In front of the slide, friends line up <em>taking turns</em>. Haneul waits behind them too."
          }
        },
        {
          "img": "assets/story_playground_3.webp?v=3.2.17",
          "alt": {
            "ko": "양손으로 손잡이를 꼭 잡고 엉덩이부터 앉아 미끄러지는 하늘이",
            "en": "Haneul holding both handrails tight and sliding down feet first"
          },
          "text": {
            "ko": "손잡이를 <em>양손으로 꼭 잡고</em>, 엉덩이부터 쏘옥 앉아 미끄러져요.",
            "en": "Hold the handrail <em>with both hands</em>, sit down on your bottom, and slide down."
          }
        },
        {
          "img": "assets/story_playground_4.webp?v=3.2.17",
          "alt": {
            "ko": "그네에 앉아 두 손으로 줄을 잡고, 엄마가 뒤에서 밀어 주는 하늘이",
            "en": "Haneul sitting on the swing holding the ropes with both hands while mom pushes from behind"
          },
          "text": {
            "ko": "그네는 <em>앉아서</em> 두 손으로 줄을 잡아요. 서서 타면 위험해요!",
            "en": "On the swing, <em>sit down</em> and hold the ropes with both hands. Standing on it is dangerous!"
          }
        },
        {
          "img": "assets/story_playground_5.webp?v=3.2.17",
          "alt": {
            "ko": "모래 놀이터에서 친구와 모래 장난감을 사이좋게 나눠 쓰며 노는 하늘이",
            "en": "Haneul happily sharing sand toys with a friend in the sandbox"
          },
          "text": {
            "ko": "친구와 <em>모래 장난감을 사이좋게 나눠 쓰며</em> 놀았더니 마음이 참 좋아요!",
            "en": "When I <em>shared the sand toys</em> nicely with my friend, my heart felt so happy!"
          }
        }
      ],
      "startsEn": [
        0.4,
        5.28,
        11.44,
        16.63,
        23.16
      ],
      "totalEn": 28.64
    },
    {
      "id": "stranger",
      "emoji": "🙅",
      "situation": {
        "ko": "낯선 사람 조심",
        "en": "Stranger Safety"
      },
      "title": {
        "ko": "낯선 사람은 안 돼요!",
        "en": "No to Strangers!"
      },
      "lesson": {
        "ko": "낯선 사람이 주는 것도, 함께 가자는 말도 '싫어요! 안 돼요! 도와주세요!' 하고 큰 소리로 외치고, 바로 어른에게 알려요!",
        "en": "If a stranger offers you something or asks you to come along, shout 'No! Stop! Help me!' and tell a grown-up right away!"
      },
      "thumb": "assets/story_stranger_1.webp?v=3.2.52",
      "audio": {
        "ko": "audio/story_stranger.mp3?v=3.2.52",
        "en": "audio/en/story_stranger.mp3?v=3.2.52"
      },
      "starts": [
        0.4,
        6.57,
        14.64,
        20.4,
        27.0
      ],
      "total": 33.95,
      "cuts": [
        {
          "img": "assets/story_stranger_1.webp?v=3.2.52",
          "alt": {
            "ko": "울타리 안에서 선생님·친구들과 놀고 있는데 울타리 밖 모르는 어른이 사탕을 건네는 장면",
            "en": "A stranger outside the fence offering candy while Haneul plays inside with her teacher and friends"
          },
          "text": {
            "ko": "놀이터에서 놀고 있는데, 모르는 어른이 <em>사탕</em>을 주며 말을 걸었어요.",
            "en": "While playing at the playground, a grown-up I don't know offered me <em>candy</em> and said hello."
          }
        },
        {
          "img": "assets/story_stranger_2.webp?v=3.2.52",
          "alt": {
            "ko": "두 걸음 뒤로 물러서서 손바닥을 내미는 하늘이, 달려오는 선생님",
            "en": "Haneul stepping back and holding up a palm while the teacher runs to her"
          },
          "text": {
            "ko": "하늘이는 두 걸음 <em>뒤로 물러서서</em> '싫어요! 안 돼요! 도와주세요!' 하고 큰 소리로 외쳤어요.",
            "en": "Haneul stepped <em>back two steps</em> and shouted 'No! Stop! Help me!' in a loud voice."
          }
        },
        {
          "img": "assets/story_stranger_3.webp?v=3.2.52",
          "alt": {
            "ko": "사탕을 들이미는 낯선 어른에게 손바닥을 들고 뒤로 물러서며 거절하는 하늘이, 하늘을 보호하며 손을 들어 막는 선생님",
            "en": "Haneul stepping back with her palm raised to refuse the stranger offering candy while the teacher shields her with a raised hand"
          },
          "text": {
            "ko": "사탕이나 '같이 가자'는 말에도 <em>뒤로 물러서서</em> 선생님을 불러요.",
            "en": "Even for candy or 'come with me,' <em>step back</em> and call your teacher."
          }
        },
        {
          "img": "assets/story_stranger_4.webp?v=3.2.52",
          "alt": {
            "ko": "무릎을 꿇고 앉은 선생님이 하늘의 두 손을 잡아 주고, 낯선 남성은 빈손으로 돌아가고 있다",
            "en": "The teacher kneeling down holding Haneul's hands while the stranger walks away empty-handed"
          },
          "text": {
            "ko": "무서우면 <em>가까운 어른</em>에게 바로 달려가요. 엄마나 선생님, 경찰관 아저씨!",
            "en": "If you feel scared, run right away to a <em>grown-up nearby</em>: mom, teacher, or a police officer!"
          }
        },
        {
          "img": "assets/story_stranger_5.webp?v=3.2.52",
          "alt": {
            "ko": "집 소파에 나란히 앉아 연두 후디 차림으로 엄마에게 오늘 있었던 일을 이야기하는 하늘이",
            "en": "Haneul in her mint-green hoodie sitting on the sofa at home telling mom about what happened today"
          },
          "text": {
            "ko": "집에 돌아와 오늘 있었던 일을 <em>부모님께 꼭 말해요.</em> 하늘이 정말 잘했어요!",
            "en": "Back at home, always tell your <em>parents</em> what happened today. Haneul, you did so well!"
          }
        }
      ],
      "startsEn": [
        0.4,
        6.39,
        13.27,
        18.68,
        25.43
      ],
      "totalEn": 31.03
    },
    {
      "id": "seatbelt",
      "emoji": "🚌",
      "situation": {
        "ko": "통학버스·안전벨트",
        "en": "School Bus · Seat Belt"
      },
      "title": {
        "ko": "안전벨트 딸깍!",
        "en": "Click! Buckle Up!"
      },
      "lesson": {
        "ko": "차를 타면 어른이 채워 주는 안전벨트를 딸깍! 내릴 때는 멈춘 뒤 좌우를 살펴요!",
        "en": "In a car, click the seat belt a grown-up buckles for you! Before getting off, wait until it stops and look both ways!"
      },
      "thumb": "assets/story_seatbelt_1.webp?v=3.2.52",
      "audio": {
        "ko": "audio/story_seatbelt.mp3?v=3.2.52",
        "en": "audio/en/story_seatbelt.mp3?v=3.2.52"
      },
      "starts": [
        0.4,
        4.1,
        12.0,
        19.5,
        24.75
      ],
      "total": 32.55,
      "cuts": [
        {
          "img": "assets/story_seatbelt_1.webp?v=3.2.52",
          "alt": {
            "ko": "노란 통학버스 앞에 줄을 서는 하늘이와 친구들",
            "en": "Haneul and friends lining up in front of the yellow school bus"
          },
          "text": {
            "ko": "하늘이는 노란 <em>통학버스</em>를 타러 왔어요.",
            "en": "Haneul came to ride the yellow <em>school bus</em>."
          }
        },
        {
          "img": "assets/story_seatbelt_2.webp?v=3.2.52",
          "alt": {
            "ko": "어린이 카시트에 앉아 선생님이 채워 주는 안전벨트를 확인하는 하늘이",
            "en": "Haneul sitting in a child car seat while the teacher buckles her seat belt"
          },
          "text": {
            "ko": "자리에 앉아 <em>선생님이 안전벨트를 딸깍!</em> 가슴과 무릎에 잘 맞는지 확인해요.",
            "en": "Sit in your seat and the teacher clicks your <em>seat belt</em>! Check that it fits your chest and lap."
          }
        },
        {
          "img": "assets/story_seatbelt_3.webp?v=3.2.52",
          "alt": {
            "ko": "버스 좌석에 안전벨트를 단단히 매고 단정히 앉아 있는 하늘이와 친구들",
            "en": "Haneul and friends sitting neatly with their seat belts fastened"
          },
          "text": {
            "ko": "버스가 움직이면 <em>자리에 앉아</em> 가만히 있어요. 손은 무릎 위에 가지런히 올려놓아요.",
            "en": "Once the bus moves, <em>stay in your seat</em> and keep still. Rest your hands neatly on your lap."
          }
        },
        {
          "img": "assets/story_seatbelt_4.webp?v=3.2.52",
          "alt": {
            "ko": "버스가 완전히 멈춘 뒤 선생님과 함께 내리는 하늘이",
            "en": "Haneul getting off with the teacher after the bus stops completely"
          },
          "text": {
            "ko": "버스가 <em>완전히 멈춘 뒤에</em> 선생님 말씀에 따라 내려요.",
            "en": "Get off following the teacher's words <em>only after the bus stops completely</em>."
          }
        },
        {
          "img": "assets/story_seatbelt_5.webp?v=3.2.52",
          "alt": {
            "ko": "횡단보도 앞 정지선 뒤에 멈춘 노란 통학버스 옆에서 선생님 손을 잡고 좌우를 살피는 하늘이",
            "en": "Haneul holding the teacher's hand and looking both ways at the crosswalk, beside the yellow school bus stopped behind the stop line"
          },
          "text": {
            "ko": "횡단보도 앞에서 <em>차가 멈췄는지 꼭 확인하고</em>, 좌우로 살피고 선생님 손을 잡고 길을 건너요.",
            "en": "At the crosswalk, <em>check that the cars have stopped</em>, look left and right, hold the teacher's hand, and cross the street."
          }
        }
      ],
      "startsEn": [
        0.4,
        3.45,
        9.28,
        16.08,
        21.55
      ],
      "totalEn": 29.49
    },
    {
      "id": "home",
      "emoji": "🏠",
      "situation": {
        "ko": "집안 전기·뜨거운 물 조심",
        "en": "Home Electricity · Hot Water"
      },
      "title": {
        "ko": "집에서는 조심조심!",
        "en": "Careful, Careful at Home!"
      },
      "lesson": {
        "ko": "콘센트와 뜨거운 물건은 눈으로만 보고, 뒤로 물러나 어른을 불러요!",
        "en": "Only look at outlets and hot things with your eyes, then step back and call a grown-up!"
      },
      "thumb": "assets/story_home_1.webp?v=3.2.52",
      "audio": {
        "ko": "audio/story_home.mp3?v=3.2.18",
        "en": "audio/en/story_home.mp3?v=3.2.18"
      },
      "starts": [
        0.4,
        6.01,
        13.7,
        19.85,
        25.18
      ],
      "total": 28.81,
      "cuts": [
        {
          "img": "assets/story_home_1.webp?v=3.2.52",
          "alt": {
            "ko": "엄마 곁에서 안전마개가 끼워진 콘센트와 높은 곳의 주전자를 바라보는 하늘이",
            "en": "Haneul beside mom, looking at the safety-capped outlet and the kettle high out of reach"
          },
          "text": {
            "ko": "집에서 심심하던 하늘이는 <em>콘센트</em>와 김이 나는 주전자를 보았어요.",
            "en": "Bored at home, Haneul saw an <em>outlet</em> and a steaming kettle."
          }
        },
        {
          "img": "assets/story_home_2.webp?v=3.2.52",
          "alt": {
            "ko": "안전마개가 끼워진 콘센트에서 떨어져 엄마가 마른 수건으로 손을 닦아 주는 하늘이",
            "en": "Haneul staying back from the safety-capped outlet while mom dries her hands with a dry towel"
          },
          "text": {
            "ko": "콘센트는 <em>눈으로만 봐요.</em> 젖은 손은 닦고, 뒤로 물러나 어른을 불러요.",
            "en": "Only <em>look at outlets with your eyes.</em> Dry wet hands, step back, and call a grown-up."
          }
        },
        {
          "img": "assets/story_home_3.webp?v=3.2.52",
          "alt": {
            "ko": "노란 선 뒤에 서서 냄비가 있는 주방 너머로 엄마를 부르는 하늘이",
            "en": "Haneul standing behind the yellow safety line, calling mom from the kitchen doorway"
          },
          "text": {
            "ko": "김이 모락모락 나는 냄비와 뜨거운 물은 <em>노란 선 뒤에서</em> 어른을 불러요.",
            "en": "Stand behind the yellow line and call a grown-up <em>near</em> a steaming pot or hot water."
          }
        },
        {
          "img": "assets/story_home_4.webp?v=3.2.52",
          "alt": {
            "ko": "뒤로 물러서서 다리미를 높은 벽장에 안전하게 치워 둔 모습을 보며 엄마를 부르는 하늘이",
            "en": "Haneul stepping back and calling mom while the iron is safely stored inside the high wall cabinet"
          },
          "text": {
            "ko": "뜨거운 컵이나 다리미는 절대 만지지 않고, <em>뒤로 물러나 어른을 불러요!</em>",
            "en": "Never touch a hot cup or an iron — step back and <em>call a grown-up</em>."
          }
        },
        {
          "img": "assets/story_home_5.webp?v=3.2.52",
          "alt": {
            "ko": "낮은 책상에 앉아 그림을 그리며 웃는 하늘이와 곁에서 지켜보는 엄마",
            "en": "Haneul drawing at a low table while mom watches warmly"
          },
          "text": {
            "ko": "안전하게 놀았더니 <em>다치지 않고</em> 즐거워요!",
            "en": "Playing safely, I <em>didn't get hurt</em> and had fun!"
          }
        }
      ],
      "startsEn": [
        0.4,
        4.76,
        11.57,
        17.36,
        23.33
      ],
      "totalEn": 27.0
    },
    {
      "id": "lost",
      "emoji": "🧭",
      "situation": {
        "ko": "길 잃었을 때(미아 예방)",
        "en": "Getting Lost (Prevention)"
      },
      "title": {
        "ko": "길을 잃으면 이렇게!",
        "en": "If You Get Lost!"
      },
      "lesson": {
        "ko": "길을 잃으면 제자리에서 잠시 멈추고, 안내데스크 직원·경찰 같은 안전한 어른에게 도움을 청해요! 낯선 사람은 따라가지 않아요.",
        "en": "If you get lost, stop where you are for a moment and ask a safe adult—like an information desk staff member or a police officer—for help! Never follow a stranger."
      },
      "thumb": "assets/story_lost_1.webp?v=3.2.52",
      "audio": {
        "ko": "audio/story_lost.mp3?v=3.2.52",
        "en": "audio/en/story_lost.mp3?v=3.2.52"
      },
      "starts": [
        0.4,
        5.28,
        9.16,
        15.67,
        24.66
      ],
      "total": 32.39,
      "cuts": [
        {
          "img": "assets/story_lost_1.webp?v=3.2.52",
          "alt": {
            "ko": "많은 사람들 사이에서 엄마를 찾지 못한 하늘이",
            "en": "Haneul in a crowd, unable to find mom"
          },
          "text": {
            "ko": "많은 사람들 사이에서 하늘이는 엄마를 <em>못 찾았어요.</em>",
            "en": "In the big crowd, Haneul <em>couldn't find mom.</em>"
          }
        },
        {
          "img": "assets/story_lost_2.webp?v=3.2.52",
          "alt": {
            "ko": "제자리에 서서 숨을 고르는 하늘이",
            "en": "Haneul standing in place and taking a breath"
          },
          "text": {
            "ko": "제자리에 서서 숨을 고르며 생각해요.",
            "en": "Stand right where you are, take a breath, and think."
          }
        },
        {
          "img": "assets/story_lost_3.webp?v=3.2.52",
          "alt": {
            "ko": "쇼핑몰 원형 안내데스크 앞에서 모자와 앞치마를 입은 남 직원 아저씨에게 말을 거는 하늘이",
            "en": "Haneul talking to the male staff member in a cap and apron at the round mall information desk"
          },
          "text": {
            "ko": "하늘이는 쇼핑몰 <em>안내데스크 직원 아저씨</em>나 경찰관 아저씨에게 도움을 청했어요.",
            "en": "Haneul asked the <em>information desk staff member</em> or a police officer for help."
          }
        },
        {
          "img": "assets/story_lost_4.webp?v=3.2.52",
          "alt": {
            "ko": "안내데스크에서 엄마 아빠 이름과 전화번호를 말하는 하늘이, 수화기를 들고 엄마에게 전화하는 남 직원",
            "en": "Haneul telling mom's and dad's names and phone number at the information desk while the male staff member calls mom on the phone"
          },
          "text": {
            "ko": "안내데스크에서 '엄마, 아빠' 이름과 <em>전화번호</em>를 말했어요. 직원 아저씨가 엄마에게 전화를 걸어 주셨어요.",
            "en": "At the information desk, Haneul said mom's and dad's names and the <em>phone number</em>. The staff member called mom right away."
          }
        },
        {
          "img": "assets/story_lost_5.webp?v=3.2.52",
          "alt": {
            "ko": "쇼핑몰 출입구에서 달려온 엄마와 꼭 안아 주는 하늘이, 같은 남 직원이 옆에서 웃으며 배웅한다",
            "en": "Mom rushing over and giving Haneul a big hug at the mall entrance while the same male staff member smiles beside them"
          },
          "text": {
            "ko": "엄마가 와서 <em>꼭 안아 주셨어요.</em> 이제 사람 많은 곳에서는 꼭 손을 잡기로 했어요!",
            "en": "Mom came and <em>gave a big hug.</em> From now on, let's always hold hands in crowded places!"
          }
        }
      ],
      "startsEn": [
        0.4,
        4.21,
        8.78,
        14.2,
        21.7
      ],
      "totalEn": 27.94
    },
    {
      "id": "snow",
      "emoji": "❄️",
      "situation": {
        "ko": "눈 오는 날 빙판길 안전",
        "en": "Snowy Day · Icy Road Safety"
      },
      "title": {
        "ko": "눈 오는 날, 빙판길 조심조심!",
        "en": "Careful on the Snowy, Icy Road!"
      },
      "lesson": {
        "ko": "눈 오는 날에는 주머니에 손을 넣지 말고 장갑을 끼고, 미끄럼 방지 겨울 부츠를 신어요. 빙판길에서는 펭귄처럼 팔을 살짝 벌리고 종종종 작은 걸음으로, 눈 쌓인 계단에서는 난간의 눈을 털고 꼭 잡고 내려가요. 주차장에서는 차 뒤에 절대 서지 않고, 차에서 떨어진 인도에서 엄마 손을 꼭 잡고 기다려요!",
        "en": "On a snowy day, keep your hands out of your pockets, wear gloves, and put on non-slip winter boots. On icy roads, spread your arms a little like a penguin and take tiny shuffling steps; on snowy stairs, clear the handrail and hold it tight. In a parking lot, never stand behind a car — hold Mom's hand and wait on the sidewalk away from the cars!"
      },
      "thumb": "assets/story_snow_1.webp?v=3.2.52",
      "audio": {
        "ko": "audio/story_snow.mp3?v=3.2.52",
        "en": "audio/en/story_snow.mp3?v=3.2.52"
      },
      "starts": [
        0.4,
        11.82,
        23.35,
        32.3,
        43.81
      ],
      "total": 52.68,
      "cuts": [
        {
          "img": "assets/story_snow_1.webp?v=3.2.52",
          "alt": {
            "ko": "눈이 소복소복 내리는 집 현관 앞. 크림색 폼폼 비니와 빨간 목도리, 양손 장갑, 노란 패딩 점퍼 차림의 하늘이가 한 손으로 엄마 손을 잡고 다른 손으로는 문고리를 잡아 현관문을 열며 환하게 웃는다. 엄마는 베이지 패딩 코트와 베이지 목도리 차림으로 접은 남색 우산을 들고 있다. 담장 위 화분에는 눈이 덮인 겨울 상록 식물만 있고 꽃은 없다.",
            "en": "A snowy front porch. Haneul, in a cream pom-pom beanie, red scarf, gloves and bright yellow padded jacket, holds Mom's hand with one hand and opens the door handle with the other, smiling brightly. Mom wears a beige padded coat and beige scarf and carries a folded navy umbrella. The pots on the wall hold only snow-covered winter evergreens — no flowers."
          },
          "text": {
            "ko": "눈이 소복소복 오는 날, 하늘이는 장갑을 끼고 미끄럼 방지 겨울 부츠를 신고 엄마와 함께 집을 나섰어요.",
            "en": "On a softly falling snowy day, Haneul puts on her gloves and non-slip winter boots and sets out with Mom."
          }
        },
        {
          "img": "assets/story_snow_2.webp?v=3.2.52",
          "alt": {
            "ko": "눈 내리는 골목길 한가운데 반짝이는 얼음판이 얼어 있다. 하늘이는 장갑 낀 오른팔을 펭귄 날개처럼 옆으로 뻗고, 왼손은 엄마 손을 꼭 잡은 채 무릎을 살짝 굽히고 작은 걸음으로 얼음판을 건넌다. 양손 모두 장갑을 끼고 주머니 밖에 있다. 엄마가 바로 옆에서 손을 잡고 천천히 함께 걷는다. 빨간 목도리·크림 비니·노란 패딩·청바지·갈색 부츠가 그대로이고, 화분에는 꽃이 없다.",
            "en": "A glassy ice patch covers the middle of the snowy alley. Haneul stretches her gloved right arm out sideways like a penguin's wing, holds Mom's hand with her left, bends her knees slightly and crosses the ice in tiny steps. Both gloved hands are out of her pockets. Mom walks slowly beside her, holding her hand. Red scarf, cream beanie, yellow padded jacket, jeans and brown boots stay the same; no flowers in the pots."
          },
          "text": {
            "ko": "길이 반짝반짝 얼어 있으면 뛰지 말고, 주머니에 손을 넣지 않은 채 펭귄처럼 팔을 살짝 벌리고 종종종 작은 걸음으로 걸어요.",
            "en": "If the road is glistening with ice, don't run — keep your hands out of your pockets, spread your arms a little like a penguin, and take tiny shuffling steps."
          }
        },
        {
          "img": "assets/story_snow_3.webp?v=3.2.52",
          "alt": {
            "ko": "눈이 수북이 쌓인 골목 계단. 양쪽 난간 위에 쌓였던 눈이 털려 금속 손잡이가 드러나 있다. 하늘(노란 패딩·빨간 목도리·크림 비니·장갑·청바지·갈색 부츠)이 오른손으로 난간을, 왼손으로 엄마 손을 꼭 잡고 한 계단씩 작은 걸음으로 내려간다. 엄마는 베이지 패딩 차림으로 반대쪽 난간을 잡고 함께 내려간다. 화분에는 꽃이 없다.",
            "en": "Snow-covered alley stairs. The snow on both handrails has been brushed away, showing the bare metal. Haneul (yellow padded jacket, red scarf, cream beanie, gloves, jeans, brown boots) holds the handrail with one hand and Mom's hand with the other, going down one small step at a time. Mom, in her beige padded coat, holds the other handrail as she goes down with her. No flowers in the pots."
          },
          "text": {
            "ko": "눈이 쌓인 계단에서는 난간 위의 눈을 털어 내고, 엄마 손과 난간을 꼭 잡고 한 계단씩 천천히 내려가요.",
            "en": "On snow-covered stairs, brush the snow off the handrail first, then hold Mom's hand and the handrail tightly and go down one step at a time."
          }
        },
        {
          "img": "assets/story_snow_4.webp?v=3.2.52",
          "alt": {
            "ko": "눈이 덮인 동네 주차장. 흰빛 소형차 한 대가 빨간 후미등을 켠 채 주차 칸에서 나오는 중이고, 차 바로 뒤쪽 눈밭에는 아무도 서 있지 않다. 오른쪽 인도에는 엄마와 하늘이가 차에서 떨어져 서 있다. 엄마가 하늘과 차 사이에 서서 한 손으로 하늘 손을 꼭 잡고, 다른 장갑 낀 손을 앞으로 들어 '잠깐 멈춤' 신호를 보낸다. 하늘은 장갑 낀 두 손을 주머니 밖에 둔 채 차분한 표정으로 차를 바라본다.",
            "en": "A snow-covered neighborhood parking lot. A light-colored compact car is pulling out of its parking space with its red tail lights on, and nobody is standing on the snowy ground right behind it. On the sidewalk at the right, Mom and Haneul stand well away from the car. Mom stands between the car and Haneul, holding the girl's hand tightly and raising her other gloved hand in a 'stop and wait' gesture. Haneul, both gloved hands out of her pockets, watches the car calmly."
          },
          "text": {
            "ko": "주차장에서는 차 뒤에 절대 서지 않아요. 차는 언제든 뒤로 움직일 수 있으니, 엄마 손을 꼭 잡고 차에서 떨어진 인도에서 기다려요.",
            "en": "Never stand behind a car in a parking lot. A car can back up at any time — hold Mom's hand and wait on the sidewalk, away from the cars."
          }
        },
        {
          "img": "assets/story_snow_5.webp?v=3.2.52",
          "alt": {
            "ko": "눈이 내리는 어린이집 현관 앞. 눈이 수북이 쌓인 노란 줄무늬 어닝 아래 유리문이 열려 있고, 하늘이(노란 패딩·빨간 목도리·크림 비니·장갑·청바지·갈색 부츠)가 발매트 위에서 장갑 낀 손을 들어 반갑게 손을 흔든다. 선생님(흰 블라우스·아이보리 앞치마·베이지 바지)이 허리를 굽혀 웃으며 손을 흔들어 맞이하고, 엄마가 하늘 뒤에서 미소로 지켜본다. 안쪽 밝은 교실에 알록달록한 가랜드가 걸려 있고, 문 옆 나무 신발장에는 겨울 부츠와 목도리·실내화가 놓여 있다. 담장 위 화분에는 눈 덮인 작은 소나무와 상록 관목만 있고 꽃은 없다.",
            "en": "The doorway of the daycare on a snowy day. Beneath a snow-laden yellow-and-white striped awning the glass door is open, and Haneul (yellow padded jacket, red scarf, cream beanie, gloves, jeans, brown boots) stands on the doormat waving her gloved hand cheerfully. The teacher (white blouse, ivory apron, beige trousers) bends forward with a warm wave, and Mom watches with a smile behind Haneul. Colourful paper bunting hangs in the bright classroom inside, and the little wooden shoe rack by the door holds winter boots, scarves and indoor slippers. The pots hold only snow-dusted little pines and evergreens — no flowers."
          },
          "text": {
            "ko": "눈길을 조심조심 걸어 어린이집에 도착! 선생님께 인사하고, 젖은 장갑과 양말은 갈아입어요.",
            "en": "Walking carefully along the snowy road, Haneul arrives at daycare! She greets her teacher and changes into dry gloves and socks."
          }
        }
      ],
      "startsEn": [
        0.4,
        7.75,
        18.06,
        27.24,
        37.57
      ],
      "totalEn": 47.28
    },
    {
      "id": "rain",
      "emoji": "☔",
      "situation": {
        "ko": "비 오는 날 우산·빗길 안전",
        "en": "Rainy Day · Umbrella & Wet Road Safety"
      },
      "title": {
        "ko": "비 오는 날, 우산 쓰고 조심조심!",
        "en": "Careful with Your Umbrella on a Rainy Day!"
      },
      "lesson": {
        "ko": "비 오는 날에는 밝은 색 우산을 눈높이보다 살짝 높이 들어 앞이 잘 보이게 하고, 장화를 신어요. 물웅덩이나 배수로 뚜껑 위는 절대 뛰지 말고 옆으로 돌아서 걸어요. 횡단보도 앞에서는 한 걸음 물러서서 빨간불에 기다리고, 우산의 뾰족한 끝은 늘 아래로 향하게 해요!",
        "en": "On a rainy day, hold a bright-colored umbrella a little higher than eye level so you can see clearly ahead, and wear rain boots. Never jump on puddles or storm drain covers—walk around them. At a crosswalk, wait one step back from the curb on a red light, and always point the sharp tip of your umbrella down!"
      },
      "thumb": "assets/story_rain_1.webp?v=3.2.52",
      "audio": {
        "ko": "audio/story_rain.mp3?v=3.2.52",
        "en": "audio/en/story_rain.mp3?v=3.2.52"
      },
      "starts": [
        0.4,
        8.77,
        15.93,
        21.6,
        30.98
      ],
      "total": 39.69,
      "cuts": [
        {
          "img": "assets/story_rain_1.webp?v=3.2.52",
          "alt": {
            "ko": "비가 내리는 집 현관 앞. 노란 우비에 후드를 쓴 하늘이가 노란 장화를 신고 밝은 노란 우산을 들어 올린 채 엄마와 손을 잡고 서 있다. 엄마는 코랄색 레인코트와 검정 장화 차림으로 남색 우산을 들고 있다. 담장 위 화분에 여름 꽃이 피어 있다.",
            "en": "Rainy front porch. Haneul in a yellow hooded raincoat and yellow boots holds a bright yellow umbrella and Mom's hand. Mom wears a coral raincoat and black rain boots and holds a navy umbrella. Summer flowers bloom in the pots on the wall."
          },
          "text": {
            "ko": "비가 주룩주룩 내리는 날, 하늘이는 엄마와 함께 밝은 노란 우산과 장화를 챙겼어요.",
            "en": "On a rainy day, Haneul gets ready with Mom — a bright yellow umbrella and rain boots."
          }
        },
        {
          "img": "assets/story_rain_2.webp?v=3.2.52",
          "alt": {
            "ko": "비 내리는 골목길을 엄마와 하늘이가 손을 잡고 걸어온다. 하늘이는 노란 우산을 머리 위로 높이 세워 얼굴과 앞길이 훤히 보이고, 웃으며 앞을 본다. 엄마도 남색 우산을 높이 들고 있다. 노란 우비 후드와 노란 장화, 코랄 레인코트·검정 장화가 그대로다. 오른쪽 길가에 빗물이 고인 물웅덩이와 배수로 뚜껑이 보인다.",
            "en": "Haneul and Mom walk hand in hand down the rainy alley. Haneul holds her yellow umbrella high above her head so her face and the road ahead are fully visible, smiling forward. Mom holds her navy umbrella high too. Yellow hooded raincoat, yellow boots, coral raincoat and black boots stay the same. A puddle and a drain grate sit at the roadside on the right."
          },
          "text": {
            "ko": "우산은 눈높이보다 살짝 높이 들고, 밝은 색 우산으로 앞이 잘 보이게 걸어요.",
            "en": "Hold your umbrella a little higher than eye level, and use a bright-colored umbrella so you can see clearly ahead."
          }
        },
        {
          "img": "assets/story_rain_3.webp?v=3.2.52",
          "alt": {
            "ko": "비 내리는 골목길, 도로 한가운데 큰 물웅덩이가 생기고 오른쪽 길가에 배수로 뚜껑(홈이 난 금속 그레이팅)이 있다. 하늘이는 물웅덩이를 밟지 않고 왼쪽의 마른 길로 돌아서 걸으며, 우산을 높이 세운 채 조심스러운 표정으로 물웅덩이를 내려다본다. 엄마가 손을 잡고 앞장서서 옆으로 안내한다. 뛰는 사람은 아무도 없다.",
            "en": "A big puddle fills the middle of the rainy alley, with a slotted metal storm drain cover at the right roadside. Haneul walks around it on the drier left side, umbrella held high, glancing down at the puddle with a careful face. Mom holds her hand and leads her around. Nobody is jumping."
          },
          "text": {
            "ko": "물웅덩이와 배수로 뚜껑 위는 절대 뛰지 않고, 옆으로 돌아서 걸어요.",
            "en": "Never jump on puddles or storm drain covers — walk around them instead."
          }
        },
        {
          "img": "assets/story_rain_4.webp?v=3.2.52",
          "alt": {
            "ko": "비 오는 골목 어귀의 흰 줄무늬 횡단보도. 그 앞 인도에서 엄마와 하늘이가 연석에서 한 걸음 물러선 자리에 나란히 서서 기다린다. 머리 위 신호등은 위쪽 빨간 서 있는 사람만 빨갛게 켜져 있고 아래 걷는 사람은 꺼진 회색이다. 하늘은 노란 우산을 바로 세워 들고 차분한 표정으로 신호등을 올려다본다. 횡단보도 건너편 정지선 너머로 승용차 한 대가 헤드라이트를 켜고 다가오고 있다.",
            "en": "A white-striped zebra crosswalk at the corner of the rainy alley. On the sidewalk before it, Mom and Haneul stand waiting one full step back from the curb. The pedestrian signal above shows only the red standing figure lit red, while the walking figure is grey and switched off. Haneul holds her yellow umbrella upright and looks up at the signal calmly. Beyond the crosswalk, a car approaches with its headlights on, waiting past the stop line."
          },
          "text": {
            "ko": "횡단보도 앞에서는 차가 지나갈 수 있으니 한 걸음 물러서서 기다려요. 빨간불일 때는 절대 건너지 않아요.",
            "en": "At the crosswalk, cars may come by, so wait one full step back from the curb. Never cross on a red light."
          }
        },
        {
          "img": "assets/story_rain_5.webp?v=3.2.52",
          "alt": {
            "ko": "노란 줄무늬 어닝이 달린 어린이집 유리문 앞 현관. 발매트 위에 선 하늘이가 노란 우산을 접어 수직으로 들고 있는데, 뾰족한 끝이 바닥을 향해 아래로 향해 있다. 하늘은 웃으며 선생님을 올려다본다. 선생님(흰 블라우스·아이보리 앞치마·베이지 바지)이 문을 잡고 허리를 굽혀 반갑게 맞이한다. 뒤에 선 엄마는 접은 남색 우산을 뾰족한 끝을 아래로 향한 채 들고 있다. 안쪽으로 밝은 교실과 알록달록한 가랜드, 장화가 놓인 신발장이 보인다. 비가 내리고 발밑이 젖어 있다.",
            "en": "The glass entrance of the daycare under a yellow-and-white striped awning. On the doormat, Haneul holds her folded yellow umbrella straight up and down, its pointed tip aimed at the ground. Smiling, she looks up at the teacher (white blouse, ivory apron, beige trousers), who bends forward in the doorway and welcomes her with open hands. Behind her, Mom holds her folded navy umbrella with its tip pointing down too. Inside, a bright classroom with colourful paper bunting and a shoe rack of rain boots is visible. It is raining and the pavement is wet."
          },
          "text": {
            "ko": "어린이집에 도착하면 우산의 뾰족한 끝은 아래로 향하게 하고, 사람을 향해 돌리지 않고 조심조심 접어요.",
            "en": "When you arrive at daycare, point the sharp tip of your umbrella straight down, and fold it carefully — never toward other people."
          }
        }
      ],
      "startsEn": [
        0.4,
        6.69,
        13.38,
        18.24,
        25.5
      ],
      "totalEn": 33.76
    },
    {
      "id": "toyfood",
      "emoji": "🧸",
      "situation": {
        "ko": "장난감·음식 삼킴·위생 안전",
        "en": "Toys · Swallowing · Hygiene"
      },
      "title": {
        "ko": "입에 쏙? 안 돼요!",
        "en": "Into Your Mouth? No!"
      },
      "lesson": {
        "ko": "작은 장난감은 바구니에 담고, 음식은 잘게 잘라 앉아서 꼭꼭 씹어 먹어요!",
        "en": "Put small toys in the basket, and cut food into small pieces, sit down, and chew well!"
      },
      "thumb": "assets/story_toyfood_1.webp?v=3.2.52",
      "audio": {
        "ko": "audio/story_toyfood.mp3?v=3.2.18",
        "en": "audio/en/story_toyfood.mp3?v=3.2.18"
      },
      "starts": [
        0.4,
        7.59,
        12.45,
        20.17,
        25.8
      ],
      "total": 31.34,
      "cuts": [
        {
          "img": "assets/story_toyfood_1.webp?v=3.2.52",
          "alt": {
            "ko": "장난감 선반의 뚜껑 통에 든 작은 구슬·블록과, 떨어진 식탁 위에 놓인 잘게 자른 포도",
            "en": "Small marbles and blocks in a lidded box on the toy shelf, and cut-up grapes on a separate snack table"
          },
          "text": {
            "ko": "장난감 상자에 <em>작은 구슬과 블록</em>, 간식 접시에 잘게 자른 포도가 있어요.",
            "en": "In the toy box there are <em>small marbles and blocks</em>, and on the snack plate, cut-up grapes."
          }
        },
        {
          "img": "assets/story_toyfood_2.webp?v=3.2.52",
          "alt": {
            "ko": "구슬을 바구니에 담으며 고개를 가로저은 하늘이와 곁을 지켜보는 선생님",
            "en": "Haneul shaking her head gently as she puts marbles into a basket, watched by the teacher"
          },
          "text": {
            "ko": "반짝이는 구슬은 사탕이 아니에요. <em>바구니에 담아요!</em>",
            "en": "Shiny marbles are not candy. <em>Put them in the basket!</em>"
          }
        },
        {
          "img": "assets/story_toyfood_3.webp?v=3.2.52",
          "alt": {
            "ko": "의자에 바르게 앉아 잘게 자른 포도를 천천히 먹는 하늘이와 곁에 앉은 선생님",
            "en": "Haneul sitting properly on a chair, eating cut-up grapes slowly while the teacher sits beside her"
          },
          "text": {
            "ko": "간식 먹기 전 <em>손을 씻고</em>, 앉아서 잘 씹어 먹어요. 작은 음식은 잘게 잘라요.",
            "en": "Before snack, <em>wash your hands</em>, sit down, and chew well. Cut small foods into little pieces."
          }
        },
        {
          "img": "assets/story_toyfood_4.webp?v=3.2.52",
          "alt": {
            "ko": "작은 장난감을 입에 넣으려는 친구를 보고 선생님께 알리는 하늘이",
            "en": "Haneul raising her hand to tell the teacher that a friend is about to put a small toy in his mouth"
          },
          "text": {
            "ko": "친구가 작은 장난감을 입에 넣으려 하면 <em>바로 선생님께</em> 알려요.",
            "en": "If a friend tries to put a small toy in their mouth, <em>tell the teacher right away</em>."
          }
        },
        {
          "img": "assets/story_toyfood_5.webp?v=3.2.52",
          "alt": {
            "ko": "정리된 장난감 상자 옆에서 비누로 손을 씻는 하늘이와 수건을 든 선생님",
            "en": "Haneul washing hands with soap at the sink beside the tidy toy boxes, with the teacher holding a towel"
          },
          "text": {
            "ko": "놀이가 끝나면 <em>종류별로 쏙쏙</em> 정리하고 비누로 손을 씻어요.",
            "en": "When play is done, put toys <em>neatly in their places</em> and wash hands with soap."
          }
        }
      ],
      "startsEn": [
        0.4,
        6.43,
        11.26,
        18.95,
        24.85
      ],
      "totalEn": 30.27
    }
  ],
  "lists": {
    "safetySong": [
      {
        "id": "handwash",
        "emoji": "🧼",
        "title": {
          "ko": "보글보글 손 씻기송",
          "en": "Bubbly Hand-Washing Song"
        },
        "situation": {
          "ko": "손 씻기",
          "en": "Hand Washing"
        },
        "cover": "assets/card_handwash.webp",
        "coverAlt": {
          "ko": "비누 거품으로 손을 씻는 그림",
          "en": "Picture of washing hands with soap bubbles"
        },
        "note": {
          "ko": "🎵 같이 불러요!",
          "en": "🎵 Let's sing along!"
        },
        "audio": {
          "ko": "audio/song_handwash.mp3",
          "en": "audio/en/song_handwash.mp3"
        },
        "times": [
          6.72,
          9.79,
          12.9,
          15.86,
          18.96,
          21.8,
          24.72,
          28.0,
          31.81,
          34.78,
          37.7,
          40.54,
          43.9,
          46.68,
          null,
          null
        ],
        "sections": [
          {
            "tag": "Verse",
            "lines": [
              {
                "ko": "비누를 쏙, 물을 켜고",
                "en": "Soap in hand, water on"
              },
              {
                "ko": "손바닥 쓱쓱 비벼요",
                "en": "Rub your palms rub-a-dub"
              },
              {
                "ko": "손등도 쓱쓱, 손가락 사이",
                "en": "Back of hands and between fingers"
              },
              {
                "ko": "손톱 밑까지 보글보글",
                "en": "Bubbles under every nail"
              }
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              {
                "ko": "보글보글 손 씻기송",
                "en": "Bubbly, bubbly hand-washing song"
              },
              {
                "ko": "거품이 솔솔 피어나요",
                "en": "Foamy bubbles float up high"
              },
              {
                "ko": "흐르는 물에 씻어 내면",
                "en": "Rinse them off with running water"
              },
              {
                "ko": "반짝반짝 깨끗해요",
                "en": "Sparkling clean, oh so bright"
              }
            ]
          },
          {
            "tag": "Verse",
            "lines": [
              {
                "ko": "엄지 척척, 손목 돌려",
                "en": "Thumbs and wrists, turn them round"
              },
              {
                "ko": "깨끗이 씻고 물기를 탁",
                "en": "Wash them clean and shake them dry"
              },
              {
                "ko": "수건으로 싹싹 닦으면",
                "en": "Wipe them with a towel"
              },
              {
                "ko": "냠냠 맛있는 간식 시간",
                "en": "Yum-yum, snack time is here"
              }
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              {
                "ko": "보글보글 손 씻기송",
                "en": "Bubbly, bubbly hand-washing song"
              },
              {
                "ko": "거품이 솔솔 피어나요",
                "en": "Foamy bubbles float up high"
              },
              {
                "ko": "흐르는 물에 씻어 내면",
                "en": "Rinse them off with running water"
              },
              {
                "ko": "반짝반짝 깨끗해요",
                "en": "Sparkling clean, oh so bright"
              }
            ]
          }
        ],
        "dance": {
          "cues": [
            {
              "action": "hw_soap",
              "point": {
                "ko": "비누를 쏙! 물을 틀어 적셔요",
                "en": "Soap in hand, water on!"
              }
            },
            {
              "action": "hw_palms",
              "point": {
                "ko": "손바닥을 쓱쓱 비벼요!",
                "en": "Rub your palms rub-a-dub!"
              }
            },
            {
              "action": "hw_back",
              "point": {
                "ko": "손등도 손가락 사이도 쓱쓱!",
                "en": "Back of hands and between fingers!"
              }
            },
            {
              "action": "hw_nails",
              "point": {
                "ko": "손톱 밑까지 보글보글!",
                "en": "Bubbles under every nail!"
              }
            },
            {
              "action": "hw_palms",
              "point": {
                "ko": "보글보글! 손 씻기송 불러요",
                "en": "Bubbly, bubbly hand-washing song!"
              }
            },
            {
              "action": "hw_nails",
              "point": {
                "ko": "거품이 솔솔솔 피어나요!",
                "en": "Foamy bubbles float up high!"
              }
            },
            {
              "action": "hw_rinse",
              "point": {
                "ko": "흐르는 물에 씻어 내요!",
                "en": "Rinse them off with running water!"
              }
            },
            {
              "action": "hw_towel",
              "point": {
                "ko": "반짝반짝! 깨끗해졌어요",
                "en": "Sparkling clean, oh so bright!"
              }
            },
            {
              "action": "hw_back",
              "point": {
                "ko": "엄지 척척! 손목도 돌려 돌려",
                "en": "Thumbs and wrists, turn them round!"
              }
            },
            {
              "action": "hw_rinse",
              "point": {
                "ko": "깨끗이 헹구고 물기를 탁탁!",
                "en": "Wash them clean and shake them dry!"
              }
            },
            {
              "action": "hw_towel",
              "point": {
                "ko": "수건으로 싹싹 닦아요!",
                "en": "Wipe them with a towel!"
              }
            },
            {
              "action": "hw_towel",
              "point": {
                "ko": "냠냠! 맛있는 간식 시간",
                "en": "Yum-yum, snack time is here!"
              }
            },
            {
              "action": "hw_palms",
              "point": {
                "ko": "다시 한번! 보글보글 손 씻기송",
                "en": "Once more! Bubbly, bubbly hand-washing song!"
              }
            },
            {
              "action": "hw_nails",
              "point": {
                "ko": "거품이 솔솔솔 피어나요!",
                "en": "Foamy bubbles float up high!"
              }
            },
            {
              "action": "hw_rinse",
              "point": {
                "ko": "흐르는 물에 씻어 내요!",
                "en": "Rinse them off with running water!"
              }
            },
            {
              "action": "hw_towel",
              "point": {
                "ko": "반짝반짝! 깨끗해졌어요",
                "en": "Sparkling clean, oh so bright!"
              }
            }
          ]
        },
        "timesEn": [
          4.82,
          7.5,
          9.96,
          12.38,
          14.76,
          17.18,
          19.54,
          21.97,
          24.36,
          26.74,
          29.14,
          31.59,
          33.96,
          36.38,
          38.74,
          41.17
        ]
      },
      {
        "id": "toothbrush",
        "emoji": "🪥",
        "title": {
          "ko": "치카치카 반짝반짝",
          "en": "Brush, Brush, Sparkle!"
        },
        "situation": {
          "ko": "치카치카 양치질",
          "en": "Brushing Teeth"
        },
        "cover": "assets/cover_safety_toothbrush.webp",
        "coverAlt": {
          "ko": "거품 가득 칫솔로 이를 닦는 그림",
          "en": "Picture of brushing teeth with a foamy toothbrush"
        },
        "note": {
          "ko": "🪥 치카치카 같이 해요!",
          "en": "🪥 Let's brush together!"
        },
        "audio": {
          "ko": "audio/safety_toothbrush.mp3?v=3.2.2",
          "en": "audio/en/safety_toothbrush.mp3?v=3.2.2"
        },
        "times": [
          7.73,
          11.52,
          14.77,
          18.02,
          20.52,
          24.51,
          26.55,
          29.53,
          31.81,
          36.52,
          40.51,
          42.29,
          44.51,
          48.51,
          50.54,
          53.53
        ],
        "sections": [
          {
            "tag": "Verse",
            "lines": [
              {
                "ko": "치약을 쏙 짜서 칫솔에 올리고",
                "en": "Squeeze the toothpaste onto your brush"
              },
              {
                "ko": "위아래로 쓱쓱 닦아요",
                "en": "Brush up and down, up and down"
              },
              {
                "ko": "어금니 구석구석 동그랗게",
                "en": "Round and round on every molar"
              },
              {
                "ko": "거품이 보글보글 피어나요",
                "en": "Foamy bubbles rise and shine"
              }
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              {
                "ko": "치카치카 반짝반짝 양치질해요",
                "en": "Brush, brush, sparkle bright"
              },
              {
                "ko": "하얀 이가 웃어요",
                "en": "Your white teeth smile along"
              },
              {
                "ko": "꼭꼭 씻어 내고 헹구면",
                "en": "Rinse and wash it all away"
              },
              {
                "ko": "상쾌하고 개운해요",
                "en": "So fresh and squeaky clean!"
              }
            ]
          },
          {
            "tag": "Verse",
            "lines": [
              {
                "ko": "앞니도 쓱쓱 어금니도 쓱쓱",
                "en": "Front teeth, back teeth, brush them all"
              },
              {
                "ko": "혀도 살살 닦아 줘요",
                "en": "Gently brush your tongue too"
              },
              {
                "ko": "양치 후에는 칫솔을 씻고",
                "en": "After brushing, wash your brush"
              },
              {
                "ko": "컵은 제자리에 쏙",
                "en": "Put your cup right back"
              }
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              {
                "ko": "치카치카 반짝반짝 양치질해요",
                "en": "Brush, brush, sparkle bright"
              },
              {
                "ko": "하얀 이가 웃어요",
                "en": "Your white teeth smile along"
              },
              {
                "ko": "꼭꼭 씻어 내고 헹구면",
                "en": "Rinse and wash it all away"
              },
              {
                "ko": "상쾌하고 개운해요",
                "en": "So fresh and squeaky clean!"
              }
            ]
          }
        ],
        "dance": {
          "cues": [
            {
              "action": "tb_squeeze",
              "point": {
                "ko": "치약을 쏙! 칫솔에 올려요",
                "en": "Squeeze the toothpaste on!"
              }
            },
            {
              "action": "tb_updown",
              "point": {
                "ko": "위아래로 쓱쓱 닦아요!",
                "en": "Brush up and down!"
              }
            },
            {
              "action": "tb_molar",
              "point": {
                "ko": "어금니 구석구석 동그랗게!",
                "en": "Round and round on every molar!"
              }
            },
            {
              "action": "tb_molar",
              "point": {
                "ko": "거품이 보글보글 피어나요!",
                "en": "Foamy bubbles rise and shine!"
              }
            },
            {
              "action": "tb_updown",
              "point": {
                "ko": "치카치카 반짝반짝!",
                "en": "Brush, brush, sparkle bright!"
              }
            },
            {
              "action": "tb_sparkle",
              "point": {
                "ko": "하얀 이가 활짝 웃어요!",
                "en": "Your white teeth smile along!"
              }
            },
            {
              "action": "tb_rinse",
              "point": {
                "ko": "꼭꼭 헹구고 씻어요!",
                "en": "Rinse and wash it all away!"
              }
            },
            {
              "action": "tb_sparkle",
              "point": {
                "ko": "우와! 상쾌하고 개운해요!",
                "en": "So fresh and squeaky clean!"
              }
            },
            {
              "action": "tb_updown",
              "point": {
                "ko": "앞니도 어금니도 쓱쓱!",
                "en": "Front teeth, back teeth, brush them all!"
              }
            },
            {
              "action": "tb_tongue",
              "point": {
                "ko": "혀도 살살 닦아요!",
                "en": "Gently brush your tongue too!"
              }
            },
            {
              "action": "tb_rinse",
              "point": {
                "ko": "칫솔을 싹싹 씻어요!",
                "en": "Wash your brush!"
              }
            },
            {
              "action": "tb_rinse",
              "point": {
                "ko": "컵은 제자리에 쏙!",
                "en": "Put your cup right back!"
              }
            },
            {
              "action": "tb_molar",
              "point": {
                "ko": "치카치카 반짝반짝!",
                "en": "Brush, brush, sparkle bright!"
              }
            },
            {
              "action": "tb_sparkle",
              "point": {
                "ko": "하얀 이가 활짝 웃어요!",
                "en": "Your white teeth smile along!"
              }
            },
            {
              "action": "tb_rinse",
              "point": {
                "ko": "꼭꼭 헹구고 씻어요!",
                "en": "Rinse and wash it all away!"
              }
            },
            {
              "action": "tb_sparkle",
              "point": {
                "ko": "우와! 상쾌하고 개운해요!",
                "en": "So fresh and squeaky clean!"
              }
            }
          ]
        },
        "timesEn": [
          10.55,
          12.67,
          15.33,
          17.78,
          20.16,
          22.33,
          24.95,
          27.56,
          34.45,
          36.94,
          39.37,
          41.74,
          44.14,
          46.31,
          48.95,
          51.58
        ]
      },
      {
        "id": "seatbelt",
        "emoji": "🔗",
        "title": {
          "ko": "딸깍! 안전벨트송",
          "en": "Click! The Seat Belt Song"
        },
        "situation": {
          "ko": "안전벨트 매기",
          "en": "Buckle Up"
        },
        "cover": "assets/cover_safety_seatbelt.webp",
        "coverAlt": {
          "ko": "차 안에서 안전벨트를 딸깍 잠그는 아이",
          "en": "Child clicking a seat belt in the car"
        },
        "note": {
          "ko": "🔗 딸깍! 같이 매요",
          "en": "🔗 Click! Let's buckle up"
        },
        "audio": {
          "ko": "audio/safety_seatbelt.mp3?v=3.2.2",
          "en": "audio/en/safety_seatbelt.mp3?v=3.2.2"
        },
        "times": [
          4.44,
          7.62,
          10.68,
          13.35,
          15.8,
          18.78,
          21.12,
          23.88,
          26.77,
          29.06,
          31.76,
          34.58,
          37.16,
          40.02,
          42.44,
          45.22
        ],
        "sections": [
          {
            "tag": "Verse",
            "lines": [
              {
                "ko": "차에 올라 자리에 쏙 앉아요",
                "en": "Hop in the car and sit right down"
              },
              {
                "ko": "안전벨트 찾아서 딸깍!",
                "en": "Find your seat belt, click!"
              },
              {
                "ko": "목에 걸치지 않도록",
                "en": "Make sure it's not across your neck"
              },
              {
                "ko": "어깨와 무릎에 잘 맞춰요",
                "en": "Fit it snug on shoulder and knee"
              }
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              {
                "ko": "딸깍 딸깍 안전벨트",
                "en": "Click, click, seat belt on"
              },
              {
                "ko": "지켜 줘요 내 몸을",
                "en": "Keeps my body safe and sound"
              },
              {
                "ko": "차가 움직여도 안심해요",
                "en": "Even when the car starts to move"
              },
              {
                "ko": "자리에 앉아 가만히",
                "en": "Sit still and stay right there"
              }
            ]
          },
          {
            "tag": "Verse",
            "lines": [
              {
                "ko": "창문 밖으로 손 내밀지 않고",
                "en": "Keep your hands inside the window"
              },
              {
                "ko": "버스 안에서 뛰지 않아요",
                "en": "Don't run inside the bus"
              },
              {
                "ko": "차가 멈추면 좌우 살피고",
                "en": "When the car stops, look both ways"
              },
              {
                "ko": "엄마 손잡고 내려요",
                "en": "Hold mom's hand as you step down"
              }
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              {
                "ko": "딸깍 딸깍 안전벨트",
                "en": "Click, click, seat belt on"
              },
              {
                "ko": "지켜 줘요 내 몸을",
                "en": "Keeps my body safe and sound"
              },
              {
                "ko": "차가 움직여도 안심해요",
                "en": "Even when the car starts to move"
              },
              {
                "ko": "자리에 앉아 가만히",
                "en": "Sit still and stay right there"
              }
            ]
          }
        ],
        "timesEn": [
          6.44,
          9.38,
          11.92,
          14.12,
          16.7,
          19.02,
          21.42,
          23.84,
          30.72,
          33.34,
          35.6,
          38.14,
          40.62,
          43.02,
          45.38,
          48.06
        ],
        "dance": {
          "cues": [
            {
              "action": "seatbelt_1",
              "point": {
                "ko": "차에 올라 자리에 쏙 앉아요",
                "en": "Hop in the car and sit right down"
              }
            },
            {
              "action": "seatbelt_1",
              "point": {
                "ko": "안전벨트 찾아서 딸깍!",
                "en": "Find your seat belt, click!"
              }
            },
            {
              "action": "seatbelt_2",
              "point": {
                "ko": "목에 걸치지 않도록",
                "en": "Make sure it's not across your neck"
              }
            },
            {
              "action": "seatbelt_2",
              "point": {
                "ko": "어깨와 무릎에 잘 맞춰요",
                "en": "Fit it snug on shoulder and knee"
              }
            },
            {
              "action": "seatbelt_3",
              "point": {
                "ko": "딸깍 딸깍 안전벨트",
                "en": "Click, click, seat belt on"
              }
            },
            {
              "action": "seatbelt_3",
              "point": {
                "ko": "지켜 줘요 내 몸을",
                "en": "Keeps my body safe and sound"
              }
            },
            {
              "action": "seatbelt_4",
              "point": {
                "ko": "차가 움직여도 안심해요",
                "en": "Even when the car starts to move"
              }
            },
            {
              "action": "seatbelt_4",
              "point": {
                "ko": "자리에 앉아 가만히",
                "en": "Sit still and stay right there"
              }
            },
            {
              "action": "seatbelt_5",
              "point": {
                "ko": "창문 밖으로 손 내밀지 않고",
                "en": "Keep your hands inside the window"
              }
            },
            {
              "action": "seatbelt_5",
              "point": {
                "ko": "버스 안에서 뛰지 않아요",
                "en": "Don't run inside the bus"
              }
            },
            {
              "action": "seatbelt_6",
              "point": {
                "ko": "차가 멈추면 좌우 살피고",
                "en": "When the car stops, look both ways"
              }
            },
            {
              "action": "seatbelt_6",
              "point": {
                "ko": "엄마 손잡고 내려요",
                "en": "Hold mom's hand as you step down"
              }
            },
            {
              "action": "seatbelt_3",
              "point": {
                "ko": "딸깍 딸깍 안전벨트",
                "en": "Click, click, seat belt on"
              }
            },
            {
              "action": "seatbelt_3",
              "point": {
                "ko": "지켜 줘요 내 몸을",
                "en": "Keeps my body safe and sound"
              }
            },
            {
              "action": "seatbelt_4",
              "point": {
                "ko": "차가 움직여도 안심해요",
                "en": "Even when the car starts to move"
              }
            },
            {
              "action": "seatbelt_4",
              "point": {
                "ko": "자리에 앉아 가만히",
                "en": "Sit still and stay right there"
              }
            }
          ]
        }
      },
      {
        "id": "road",
        "emoji": "🚦",
        "title": {
          "ko": "차 조심 길 조심",
          "en": "Watch for Cars, Watch the Road"
        },
        "situation": {
          "ko": "차 조심 길 조심",
          "en": "Road Safety"
        },
        "cover": "assets/cover_safety_road.webp",
        "coverAlt": {
          "ko": "초록 불 횡단보도에서 손을 든 아이와 노란 자동차",
          "en": "A child raising a hand at a green crosswalk with a yellow car"
        },
        "note": {
          "ko": "🚦 좌우로 살피며 불러요",
          "en": "🚦 Sing and look both ways"
        },
        "audio": {
          "ko": "audio/safety_road.mp3",
          "en": "audio/en/safety_road.mp3"
        },
        "times": [
          6.67,
          9.06,
          11.46,
          13.17,
          15.99,
          18.43,
          21.07,
          23.5,
          25.89,
          27.62,
          30.68,
          33.09,
          35.23,
          37.64,
          40.27,
          42.7
        ],
        "sections": [
          {
            "tag": "Verse",
            "lines": [
              {
                "ko": "길을 걸을 땐 안쪽으로",
                "en": "When you walk, stay on the inside"
              },
              {
                "ko": "차도 가는 곳 피해요",
                "en": "Keep away from where cars go"
              },
              {
                "ko": "주머니에 손 넣지 않고",
                "en": "Don't hide your hands in pockets"
              },
              {
                "ko": "앞을 보고 걸어요",
                "en": "Look ahead and walk along"
              }
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              {
                "ko": "차 조심 길 조심",
                "en": "Watch for cars, watch the road"
              },
              {
                "ko": "좌우로 살펴요",
                "en": "Look left and right"
              },
              {
                "ko": "멈추고 듣고 건너요",
                "en": "Stop, listen, then cross"
              },
              {
                "ko": "안전하게 건너요",
                "en": "Cross the street safely"
              }
            ]
          },
          {
            "tag": "Verse",
            "lines": [
              {
                "ko": "골목길에서는 뛰지 않고",
                "en": "Don't run in the little alley"
              },
              {
                "ko": "차가 나올까 살펴요",
                "en": "Watch out for cars coming out"
              },
              {
                "ko": "횡단보도 초록 불에",
                "en": "At the green light of the crosswalk"
              },
              {
                "ko": "손을 번쩍 들고 건너요",
                "en": "Raise your hand high and cross"
              }
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              {
                "ko": "차 조심 길 조심",
                "en": "Watch for cars, watch the road"
              },
              {
                "ko": "좌우로 살펴요",
                "en": "Look left and right"
              },
              {
                "ko": "멈추고 듣고 건너요",
                "en": "Stop, listen, then cross"
              },
              {
                "ko": "안전하게 건너요",
                "en": "Cross the street safely"
              }
            ]
          }
        ],
        "dance": {
          "cues": [
            {
              "action": "road_inside",
              "point": {
                "ko": "보도 안쪽으로 차분히 걸어요",
                "en": "Walk calmly on the inside of the sidewalk!"
              }
            },
            {
              "action": "road_inside",
              "point": {
                "ko": "차도 쪽에는 가까이 가지 않아요",
                "en": "Stay far away from the road!"
              }
            },
            {
              "action": "road_hands_out",
              "point": {
                "ko": "손은 주머니 밖으로! 양손을 씽씽",
                "en": "Hands out of your pockets! Swing, swing!"
              }
            },
            {
              "action": "road_hands_out",
              "point": {
                "ko": "고개 들고 앞을 보며 걸어요",
                "en": "Look straight ahead and walk along!"
              }
            },
            {
              "action": "road_stop",
              "point": {
                "ko": "차 조심! 빨간 불이면 딱 멈춰요",
                "en": "Watch for cars! Stop at the red light!"
              }
            },
            {
              "action": "road_look",
              "point": {
                "ko": "왼쪽, 오른쪽 살펴요!",
                "en": "Look left, look right!"
              }
            },
            {
              "action": "road_stop",
              "point": {
                "ko": "멈추고, 귀 기울여 듣고, 건너요!",
                "en": "Stop, listen, then cross!"
              }
            },
            {
              "action": "road_cross",
              "point": {
                "ko": "초록 불! 손 번쩍 들고 안전하게 건너요",
                "en": "Green light! Raise your hand and cross safely!"
              }
            },
            {
              "action": "road_alley",
              "point": {
                "ko": "골목에서는 뛰지 않고 멈춰서 살펴요",
                "en": "Don't run in the alley — stop and peek!"
              }
            },
            {
              "action": "road_look",
              "point": {
                "ko": "차가 나올까요? 왼쪽, 오른쪽 살펴요",
                "en": "Look both ways for cars coming out!"
              }
            },
            {
              "action": "road_cross",
              "point": {
                "ko": "초록 불이 켜졌어요! 이제 건너요",
                "en": "The green light is on! Time to cross!"
              }
            },
            {
              "action": "road_cross",
              "point": {
                "ko": "한 손을 번쩍 높이 들고 건너요!",
                "en": "Raise one hand high and cross!"
              }
            },
            {
              "action": "road_stop",
              "point": {
                "ko": "차 조심! 빨간 불이면 딱 멈춰요",
                "en": "Watch for cars! Stop at the red light!"
              }
            },
            {
              "action": "road_look",
              "point": {
                "ko": "다시 한 번 왼쪽, 오른쪽 살펴요!",
                "en": "Look left and right one more time!"
              }
            },
            {
              "action": "road_stop",
              "point": {
                "ko": "멈추고, 귀 기울여 듣고, 건너요!",
                "en": "Stop, listen, then cross!"
              }
            },
            {
              "action": "road_cross",
              "point": {
                "ko": "손 번쩍 들고 안전하게 건너요!",
                "en": "Hand up high — cross safely!"
              }
            }
          ]
        },
        "timesEn": [
          9.17,
          11.54,
          14.1,
          16.07,
          18.91,
          21.67,
          23.5,
          25.79,
          27.78,
          30.04,
          32.09,
          34.33,
          37.22,
          39.97,
          41.79,
          44.09
        ]
      },
      {
        "id": "stairs",
        "emoji": "🪜",
        "title": {
          "ko": "한 걸음 천천히",
          "en": "One Step, Slowly"
        },
        "situation": {
          "ko": "계단·복도 천천히 걷기",
          "en": "Stairs · Hallways"
        },
        "cover": "assets/cover_safety_stairs.webp",
        "coverAlt": {
          "ko": "손잡이를 잡고 계단을 천천히 내려가는 아이",
          "en": "A child going down the stairs slowly holding the handrail"
        },
        "note": {
          "ko": "🪜 천천히 같이 걸어요",
          "en": "🪜 Let's walk slowly together"
        },
        "audio": {
          "ko": "audio/safety_stairs.mp3",
          "en": "audio/en/safety_stairs.mp3"
        },
        "times": [
          6.95,
          9.16,
          11.55,
          13.78,
          16.54,
          18.97,
          21.36,
          23.66,
          25.3,
          28.2,
          30.44,
          33.16,
          35.74,
          38.16,
          40.33,
          42.86
        ],
        "sections": [
          {
            "tag": "Verse",
            "lines": [
              {
                "ko": "계단에서는 한 계단씩",
                "en": "On the stairs, one step at a time"
              },
              {
                "ko": "손잡이를 잡고 올라요",
                "en": "Hold the handrail as you climb"
              },
              {
                "ko": "두 계단씩 뛰지 않고",
                "en": "Don't jump two steps at once"
              },
              {
                "ko": "한 걸음 천천히",
                "en": "One step, nice and slow"
              }
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              {
                "ko": "한 걸음 두 걸음 천천히",
                "en": "One step, two steps, slowly"
              },
              {
                "ko": "복도에서는 걸어요",
                "en": "We walk in the hallway"
              },
              {
                "ko": "뛰지 않고 다치지 않게",
                "en": "No running, so nobody gets hurt"
              },
              {
                "ko": "우측으로 걸어요",
                "en": "Walk on the right side"
              }
            ]
          },
          {
            "tag": "Verse",
            "lines": [
              {
                "ko": "급식실 가는 복도에서",
                "en": "In the hall on the way to lunch"
              },
              {
                "ko": "친구와 손잡고 걸어요",
                "en": "Hold a friend's hand and walk"
              },
              {
                "ko": "미끄러운 곳은 조심조심",
                "en": "Careful, careful where it's slippery"
              },
              {
                "ko": "다 같이 안전하게",
                "en": "All together, safe and sound"
              }
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              {
                "ko": "한 걸음 두 걸음 천천히",
                "en": "One step, two steps, slowly"
              },
              {
                "ko": "복도에서는 걸어요",
                "en": "We walk in the hallway"
              },
              {
                "ko": "뛰지 않고 다치지 않게",
                "en": "No running, so nobody gets hurt"
              },
              {
                "ko": "우측으로 걸어요",
                "en": "Walk on the right side"
              }
            ]
          }
        ],
        "timesEn": [
          4.5,
          8.2,
          10.02,
          12.64,
          16.0,
          18.88,
          21.98,
          25.6,
          29.22,
          32.08,
          34.06,
          36.86,
          39.7,
          43.57,
          46.6,
          49.62
        ]
      },
      {
        "id": "fire119",
        "emoji": "🔥",
        "title": {
          "ko": "불조심 119",
          "en": "Fire Safety 119"
        },
        "situation": {
          "ko": "불조심·119",
          "en": "Fire Safety · 119"
        },
        "cover": "assets/cover_safety_fire119.webp",
        "coverAlt": {
          "ko": "웃는 소방관과 빨간 소방차, 비상구 표시",
          "en": "A smiling firefighter, a red fire truck, and an exit sign"
        },
        "note": {
          "ko": "🔥 불조심! 같이 불러요",
          "en": "🔥 Fire safety! Let's sing"
        },
        "audio": {
          "ko": "audio/safety_fire119.mp3?v=3.2.2",
          "en": "audio/en/safety_fire119.mp3?v=3.2.2"
        },
        "times": [
          8.76,
          11.26,
          14.14,
          17.18,
          21.0,
          23.62,
          26.7,
          29.38,
          32.44,
          35.44,
          38.64,
          41.22,
          44.24,
          47.56,
          50.68,
          53.42
        ],
        "sections": [
          {
            "tag": "Verse",
            "lines": [
              {
                "ko": "불장난은 절대 안 돼요",
                "en": "Never, ever play with fire"
              },
              {
                "ko": "성냥 라이터 만지지 않아요",
                "en": "Don't touch matches or lighters"
              },
              {
                "ko": "따뜻한 난로 옆에서도",
                "en": "Even by a warm heater"
              },
              {
                "ko": "가까이 가지 않아요",
                "en": "Don't go too close"
              }
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              {
                "ko": "불이 나면 119",
                "en": "When there's fire, call 119"
              },
              {
                "ko": "삐뽀삐뽀 달려와요",
                "en": "Wee-oo, wee-oo, here they come!"
              },
              {
                "ko": "낮게 낮게 계단으로",
                "en": "Low, low, down the stairs"
              },
              {
                "ko": "비상구로 대피해요",
                "en": "Go out through the exit"
              }
            ]
          },
          {
            "tag": "Verse",
            "lines": [
              {
                "ko": "연기가 보이면 수건으로",
                "en": "If you see smoke, use a towel"
              },
              {
                "ko": "코와 입을 꼭 막고",
                "en": "Cover your nose and mouth tight"
              },
              {
                "ko": "엘리베이터 타지 않고",
                "en": "Don't take the elevator"
              },
              {
                "ko": "계단으로 내려가요",
                "en": "Go down the stairs"
              }
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              {
                "ko": "불이 나면 119",
                "en": "When there's fire, call 119"
              },
              {
                "ko": "삐뽀삐뽀 달려와요",
                "en": "Wee-oo, wee-oo, here they come!"
              },
              {
                "ko": "낮게 낮게 계단으로",
                "en": "Low, low, down the stairs"
              },
              {
                "ko": "비상구로 대피해요",
                "en": "Go out through the exit"
              }
            ]
          }
        ],
        "timesEn": [
          6.26,
          8.76,
          10.92,
          13.18,
          15.0,
          19.42,
          24.02,
          26.08,
          27.9,
          30.54,
          32.6,
          34.88,
          36.98,
          41.36,
          45.64,
          47.9
        ]
      },
      {
        "id": "stranger",
        "emoji": "🙅",
        "title": {
          "ko": "몰라요, 안 돼요!",
          "en": "I Don't Know You — No!"
        },
        "situation": {
          "ko": "낯선 사람 안 돼요",
          "en": "Stranger Safety"
        },
        "cover": "assets/cover_safety_stranger.webp",
        "coverAlt": {
          "ko": "손바닥을 내밀어 거절하는 아이와 멀리 서 있는 낯선 사람",
          "en": "A child holding up a palm and a stranger standing far away"
        },
        "note": {
          "ko": "🙅 큰 소리로 같이 불러요",
          "en": "🙅 Sing it out loud together"
        },
        "audio": {
          "ko": "audio/safety_stranger.mp3?v=3.2.2",
          "en": "audio/en/safety_stranger.mp3?v=3.2.2"
        },
        "times": [
          5.24,
          8.0,
          10.48,
          13.52,
          16.06,
          19.1,
          21.34,
          24.28,
          26.02,
          29.54,
          32.24,
          35.2,
          37.74,
          40.82,
          43.24,
          46.02
        ],
        "sections": [
          {
            "tag": "Verse",
            "lines": [
              {
                "ko": "모르는 사람이 다가와서",
                "en": "A person I don't know walks up"
              },
              {
                "ko": "사탕을 주며 웃어도",
                "en": "Smiles and offers me candy"
              },
              {
                "ko": "한 걸음 뒤로 물러서서",
                "en": "Step back one step"
              },
              {
                "ko": "큰 소리로 말해요",
                "en": "Say it in a loud voice"
              }
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              {
                "ko": "몰라요 몰라요",
                "en": "I don't know you, no"
              },
              {
                "ko": "안 돼요 안 돼요",
                "en": "No, thank you — no!"
              },
              {
                "ko": "부모님께 꼭 말해요",
                "en": "Always tell my mom and dad"
              },
              {
                "ko": "따라가지 않아요",
                "en": "I won't go along"
              }
            ]
          },
          {
            "tag": "Verse",
            "lines": [
              {
                "ko": "강아지 보러 가자 해도",
                "en": "Even 'come see my puppy'"
              },
              {
                "ko": "엄마 친구라고 해도",
                "en": "Even 'I'm mom's friend'"
              },
              {
                "ko": "아무리 귀여운 선물도",
                "en": "No matter how cute the gift"
              },
              {
                "ko": "거절하고 돌아가요",
                "en": "Say no and walk away"
              }
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              {
                "ko": "몰라요 몰라요",
                "en": "I don't know you, no"
              },
              {
                "ko": "안 돼요 안 돼요",
                "en": "No, thank you — no!"
              },
              {
                "ko": "부모님께 꼭 말해요",
                "en": "Always tell my mom and dad"
              },
              {
                "ko": "따라가지 않아요",
                "en": "I won't go along"
              }
            ]
          }
        ],
        "timesEn": [
          8.96,
          12.34,
          14.72,
          17.34,
          20.04,
          22.54,
          24.48,
          27.82,
          29.4,
          32.7,
          34.42,
          37.5,
          39.66,
          42.98,
          44.66,
          48.06
        ]
      },
      {
        "id": "mealtime",
        "emoji": "🍚",
        "title": {
          "ko": "골고루 냠냠",
          "en": "Yum-Yum, Eat It All"
        },
        "situation": {
          "ko": "골고루 냠냠 식사 예절",
          "en": "Table Manners"
        },
        "cover": "assets/cover_safety_mealtime.webp",
        "coverAlt": {
          "ko": "냠냠 맛있게 골고루 먹는 아이의 식탁",
          "en": "A child's table with a yummy balanced meal"
        },
        "note": {
          "ko": "🍚 냠냠 맛있게 불러요",
          "en": "🍚 Sing along, yum yum!"
        },
        "audio": {
          "ko": "audio/safety_mealtime.mp3",
          "en": "audio/en/safety_mealtime.mp3"
        },
        "times": [
          5.69,
          8.24,
          11.0,
          13.54,
          16.34,
          18.86,
          21.69,
          24.04,
          27.03,
          29.67,
          32.36,
          34.72,
          37.67,
          40.16,
          42.68,
          45.38
        ],
        "sections": [
          {
            "tag": "Verse",
            "lines": [
              {
                "ko": "손을 씻고 자리에 앉아",
                "en": "Wash your hands and take your seat"
              },
              {
                "ko": "바른 자세로 냠냠",
                "en": "Sit up straight, yum-yum"
              },
              {
                "ko": "채소도 고기도 골고루",
                "en": "Veggies and meat, a little of each"
              },
              {
                "ko": "씹어 먹어요",
                "en": "Chew it well and eat"
              }
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              {
                "ko": "골고루 냠냠 잘 씹어요",
                "en": "Eat it all and chew it well"
              },
              {
                "ko": "감사하며 먹어요",
                "en": "Say thank you for your meal"
              },
              {
                "ko": "뛰지 않고 남기지 않고",
                "en": "Don't run and don't leave food"
              },
              {
                "ko": "맛있게 냠냠",
                "en": "Yum-yum, so tasty"
              }
            ]
          },
          {
            "tag": "Verse",
            "lines": [
              {
                "ko": "뜨거운 국은 후후 불어",
                "en": "Blow, blow on hot soup"
              },
              {
                "ko": "천천히 먹어요",
                "en": "And eat it slowly"
              },
              {
                "ko": "입에 음식 있으면",
                "en": "When your mouth is full of food"
              },
              {
                "ko": "말하지 않아요",
                "en": "Don't talk at all"
              }
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              {
                "ko": "골고루 냠냠 잘 씹어요",
                "en": "Eat it all and chew it well"
              },
              {
                "ko": "감사하며 먹어요",
                "en": "Say thank you for your meal"
              },
              {
                "ko": "뛰지 않고 남기지 않고",
                "en": "Don't run and don't leave food"
              },
              {
                "ko": "맛있게 냠냠",
                "en": "Yum-yum, so tasty"
              }
            ]
          }
        ],
        "timesEn": [
          6.2,
          8.92,
          11.62,
          14.24,
          16.78,
          19.48,
          22.18,
          24.72,
          27.06,
          29.86,
          32.04,
          35.46,
          37.64,
          40.36,
          43.06,
          45.68
        ],
        "dance": {
          "cues": [
            {
              "action": "mealtime_1",
              "point": {
                "ko": "손을 씻고 자리에 앉아",
                "en": "Wash your hands and take your seat"
              }
            },
            {
              "action": "mealtime_1",
              "point": {
                "ko": "바른 자세로 냠냠",
                "en": "Sit up straight, yum-yum"
              }
            },
            {
              "action": "mealtime_2",
              "point": {
                "ko": "채소도 고기도 골고루",
                "en": "Veggies and meat, a little of each"
              }
            },
            {
              "action": "mealtime_2",
              "point": {
                "ko": "씹어 먹어요",
                "en": "Chew it well and eat"
              }
            },
            {
              "action": "mealtime_3",
              "point": {
                "ko": "골고루 냠냠 잘 씹어요",
                "en": "Eat it all and chew it well"
              }
            },
            {
              "action": "mealtime_3",
              "point": {
                "ko": "감사하며 먹어요",
                "en": "Say thank you for your meal"
              }
            },
            {
              "action": "mealtime_4",
              "point": {
                "ko": "뛰지 않고 남기지 않고",
                "en": "Don't run and don't leave food"
              }
            },
            {
              "action": "mealtime_4",
              "point": {
                "ko": "맛있게 냠냠",
                "en": "Yum-yum, so tasty"
              }
            },
            {
              "action": "mealtime_5",
              "point": {
                "ko": "뜨거운 국은 후후 불어",
                "en": "Blow, blow on hot soup"
              }
            },
            {
              "action": "mealtime_5",
              "point": {
                "ko": "천천히 먹어요",
                "en": "And eat it slowly"
              }
            },
            {
              "action": "mealtime_6",
              "point": {
                "ko": "입에 음식 있으면",
                "en": "When your mouth is full of food"
              }
            },
            {
              "action": "mealtime_6",
              "point": {
                "ko": "말하지 않아요",
                "en": "Don't talk at all"
              }
            },
            {
              "action": "mealtime_3",
              "point": {
                "ko": "골고루 냠냠 잘 씹어요",
                "en": "Eat it all and chew it well"
              }
            },
            {
              "action": "mealtime_3",
              "point": {
                "ko": "감사하며 먹어요",
                "en": "Say thank you for your meal"
              }
            },
            {
              "action": "mealtime_4",
              "point": {
                "ko": "뛰지 않고 남기지 않고",
                "en": "Don't run and don't leave food"
              }
            },
            {
              "action": "mealtime_4",
              "point": {
                "ko": "맛있게 냠냠",
                "en": "Yum-yum, so tasty"
              }
            }
          ]
        }
      },
      {
        "id": "tidy",
        "emoji": "🧺",
        "title": {
          "ko": "정리정돈 쓱싹쓱싹",
          "en": "Tidy Up, Swish-Swash"
        },
        "situation": {
          "ko": "정리정돈 쓱싹",
          "en": "Tidying Up"
        },
        "cover": "assets/cover_safety_tidy.webp",
        "coverAlt": {
          "ko": "블록을 바구니에 정리하는 아이와 가지런한 장난감 선반",
          "en": "A child putting blocks in a basket by a neat toy shelf"
        },
        "note": {
          "ko": "🧺 쓱싹쓱싹 같이 정리해요",
          "en": "🧺 Let's tidy up together"
        },
        "audio": {
          "ko": "audio/safety_tidy.mp3",
          "en": "audio/en/safety_tidy.mp3"
        },
        "times": [
          5.02,
          7.47,
          9.89,
          12.11,
          14.3,
          16.94,
          19.1,
          21.72,
          24.26,
          26.18,
          28.62,
          31.02,
          33.89,
          36.22,
          38.36,
          40.88
        ],
        "sections": [
          {
            "tag": "Verse",
            "lines": [
              {
                "ko": "놀이가 끝나면 삐리리",
                "en": "When play time's done, ring-ring!"
              },
              {
                "ko": "제자리에 쏙쏙 돌아가요",
                "en": "Everything goes back in place"
              },
              {
                "ko": "블록은 블록 바구니에",
                "en": "Blocks in the block basket"
              },
              {
                "ko": "인형은 인형 집에",
                "en": "Dolls in the doll house"
              }
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              {
                "ko": "쓱싹쓱싹 정리정돈",
                "en": "Swish-swash, tidy up"
              },
              {
                "ko": "깨끗한 우리 놀이방",
                "en": "Our playroom clean and bright"
              },
              {
                "ko": "친구랑 같이 나누어서",
                "en": "Share the jobs with friends"
              },
              {
                "ko": "금세 싹싹 끝나요",
                "en": "Done in a wink, all tidy"
              }
            ]
          },
          {
            "tag": "Verse",
            "lines": [
              {
                "ko": "크레파스는 통에 쏙",
                "en": "Crayons in the crayon cup"
              },
              {
                "ko": "책은 책꽂이에 차례로",
                "en": "Books in a row on the shelf"
              },
              {
                "ko": "잃어버린 장난감 없게",
                "en": "So no toy gets left behind"
              },
              {
                "ko": "마지막 한 개까지",
                "en": "Right down to the last one!"
              }
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              {
                "ko": "쓱싹쓱싹 정리정돈",
                "en": "Swish-swash, tidy up"
              },
              {
                "ko": "깨끗한 우리 놀이방",
                "en": "Our playroom clean and bright"
              },
              {
                "ko": "친구랑 같이 나누어서",
                "en": "Share the jobs with friends"
              },
              {
                "ko": "금세 싹싹 끝나요",
                "en": "Done in a wink, all tidy"
              }
            ]
          }
        ],
        "timesEn": [
          5.1,
          9.16,
          12.0,
          14.36,
          17.97,
          19.84,
          22.88,
          25.3,
          27.54,
          29.42,
          32.22,
          35.42,
          38.54,
          40.58,
          43.6,
          46.04
        ]
      },
      {
        "id": "rainy",
        "emoji": "☔",
        "title": {
          "ko": "미끄럼 조심 조심",
          "en": "Careful, It's Slippery"
        },
        "situation": {
          "ko": "장마철·미끄럼 조심",
          "en": "Rainy Season · Slippery"
        },
        "cover": "assets/cover_safety_rainy.webp",
        "coverAlt": {
          "ko": "노란 장화와 우산을 들고 물웅덩이를 조심히 걷는 아이",
          "en": "A child in yellow boots with an umbrella carefully walking past a puddle"
        },
        "note": {
          "ko": "☔ 조심조심 같이 불러요",
          "en": "☔ Sing along, careful now"
        },
        "audio": {
          "ko": "audio/safety_rainy.mp3",
          "en": "audio/en/safety_rainy.mp3"
        },
        "times": [
          10.1,
          11.98,
          14.34,
          16.31,
          18.39,
          20.35,
          22.28,
          24.96,
          26.95,
          29.85,
          32.47,
          34.48,
          36.04,
          37.84,
          40.81,
          42.93
        ],
        "sections": [
          {
            "tag": "Verse",
            "lines": [
              {
                "ko": "비가 오는 장마철에는",
                "en": "In the rainy season"
              },
              {
                "ko": "우산을 꼭 챙겨요",
                "en": "Always bring your umbrella"
              },
              {
                "ko": "물웅덩이 함부로 밟지 않고",
                "en": "Don't splash into puddles"
              },
              {
                "ko": "조심조심 걸어요",
                "en": "Walk carefully, step by step"
              }
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              {
                "ko": "미끄럼 조심 조심",
                "en": "Careful, it's slippery"
              },
              {
                "ko": "바닥이 미끄러워요",
                "en": "The ground is very slick"
              },
              {
                "ko": "뛰지 말고 천천히",
                "en": "Don't run, go slowly"
              },
              {
                "ko": "안전하게 걸어요",
                "en": "Walk safely, nice and slow"
              }
            ]
          },
          {
            "tag": "Verse",
            "lines": [
              {
                "ko": "젖은 신발 계단에서",
                "en": "On the stairs with wet shoes"
              },
              {
                "ko": "손잡이를 꼭 잡고",
                "en": "Hold the handrail tight"
              },
              {
                "ko": "우산은 앞이 보이게",
                "en": "Hold your umbrella so you see ahead"
              },
              {
                "ko": "살짝 들어요",
                "en": "Lift it up a little"
              }
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              {
                "ko": "미끄럼 조심 조심",
                "en": "Careful, it's slippery"
              },
              {
                "ko": "바닥이 미끄러워요",
                "en": "The ground is very slick"
              },
              {
                "ko": "뛰지 말고 천천히",
                "en": "Don't run, go slowly"
              },
              {
                "ko": "안전하게 걸어요",
                "en": "Walk safely, nice and slow"
              }
            ]
          }
        ],
        "timesEn": [
          8.78,
          11.62,
          13.7,
          16.38,
          18.64,
          20.46,
          22.62,
          24.94,
          27.0,
          29.82,
          31.36,
          34.3,
          36.06,
          38.72,
          40.46,
          43.0
        ]
      }
    ],
    "funSong": [
      {
        "id": "funsong",
        "emoji": "🐰",
        "title": {
          "ko": "숲속 동물 친구들 율동송",
          "en": "Forest Animal Friends Action Song"
        },
        "situation": {
          "ko": "숲속 동물 친구들",
          "en": "Forest Animals"
        },
        "cover": "assets/card_funsong.webp",
        "coverAlt": {
          "ko": "숲속에서 함께 춤추는 동물 친구들",
          "en": "Animal friends dancing together in the forest"
        },
        "note": {
          "ko": "💃 같이 율동해요!",
          "en": "💃 Let's dance together!"
        },
        "audio": {
          "ko": "audio/song_fun.mp3",
          "en": "audio/en/song_fun.mp3"
        },
        "times": [
          9.75,
          12.13,
          14.54,
          16.94,
          19.26,
          21.44,
          24.12,
          26.23,
          28.91,
          31.33,
          33.73,
          36.0,
          38.48,
          40.62,
          43.33,
          45.44
        ],
        "sections": [
          {
            "tag": "Verse",
            "lines": [
              {
                "ko": "토끼는 깡충깡충 뛰어요",
                "en": "Bunnies hop, hop, hop along"
              },
              {
                "ko": "곰돌이는 엉금엉금 걸어요",
                "en": "Little bears waddle, waddle by"
              },
              {
                "ko": "다람쥐는 도토리 모아요",
                "en": "Squirrels gather acorns"
              },
              {
                "ko": "부엉이는 눈을 깜빡깜빡",
                "en": "Owls blink, blink their eyes"
              }
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              {
                "ko": "신나는 숲속 율동 시간",
                "en": "Happy forest dance time"
              },
              {
                "ko": "손을 높이 흔들어요",
                "en": "Wave your hands up high"
              },
              {
                "ko": "어깨 씩씩 무릎 굽혔다",
                "en": "Shoulders strong, knees bend down"
              },
              {
                "ko": "다 같이 점프! 짜잔!",
                "en": "Everybody jump! Ta-da!"
              }
            ]
          },
          {
            "tag": "Verse",
            "lines": [
              {
                "ko": "여우는 살금살금 걸어요",
                "en": "Foxes tiptoe, sneak, sneak"
              },
              {
                "ko": "사슴이는 폴짝폴짝 뛰어요",
                "en": "Deer leap, leap, high and free"
              },
              {
                "ko": "고슴도치는 데굴데굴 굴러",
                "en": "Hedgehogs roll, roll, round and round"
              },
              {
                "ko": "숲속 친구들 모두 모여요",
                "en": "All forest friends come gather round"
              }
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              {
                "ko": "신나는 숲속 율동 시간",
                "en": "Happy forest dance time"
              },
              {
                "ko": "손을 높이 흔들어요",
                "en": "Wave your hands up high"
              },
              {
                "ko": "어깨 씩씩 무릎 굽혔다",
                "en": "Shoulders strong, knees bend down"
              },
              {
                "ko": "다 같이 점프! 짜잔!",
                "en": "Everybody jump! Ta-da!"
              }
            ]
          }
        ],
        "dance": {
          "cues": [
            {
              "action": "forest_rabbit",
              "point": {
                "ko": "토끼처럼 깡충깡충 뛰어요!",
                "en": "Hop, hop like a bunny!"
              }
            },
            {
              "action": "forest_bear",
              "point": {
                "ko": "곰돌이처럼 엉금엉금 걸어요!",
                "en": "Waddle, waddle like a little bear!"
              }
            },
            {
              "action": "forest_squirrel",
              "point": {
                "ko": "다람쥐처럼 두 손 모아 도토리 모아요",
                "en": "Cup your hands and gather acorns!"
              }
            },
            {
              "action": "forest_owl",
              "point": {
                "ko": "부엉이처럼 눈을 깜빡깜빡!",
                "en": "Blink, blink like an owl!"
              }
            },
            {
              "action": "forest_jump",
              "point": {
                "ko": "신나는 숲속 율동 시간!",
                "en": "Happy forest dance time!"
              }
            },
            {
              "action": "forest_jump",
              "point": {
                "ko": "손을 높이 흔들어요!",
                "en": "Wave your hands up high!"
              }
            },
            {
              "action": "forest_bear",
              "point": {
                "ko": "어깨 씩씩 무릎 굽혔다!",
                "en": "Shoulders strong, knees bend down!"
              }
            },
            {
              "action": "forest_jump",
              "point": {
                "ko": "다 같이 점프! 짜잔!",
                "en": "Everybody jump! Ta-da!"
              }
            },
            {
              "action": "forest_fox",
              "point": {
                "ko": "여우처럼 살금살금 걸어요!",
                "en": "Tiptoe, sneak, sneak like a fox!"
              }
            },
            {
              "action": "forest_deer",
              "point": {
                "ko": "사슴이처럼 폴짝폴짝 뛰어요!",
                "en": "Leap, leap like a little deer!"
              }
            },
            {
              "action": "forest_hedgehog",
              "point": {
                "ko": "두 팔을 동글동글 데굴데굴!",
                "en": "Roll your arms round and round!"
              }
            },
            {
              "action": "forest_jump",
              "point": {
                "ko": "숲속 친구들 모두 모여요!",
                "en": "All forest friends come gather round!"
              }
            },
            {
              "action": "forest_jump",
              "point": {
                "ko": "신나는 숲속 율동 시간!",
                "en": "Happy forest dance time!"
              }
            },
            {
              "action": "forest_jump",
              "point": {
                "ko": "손을 높이 흔들어요!",
                "en": "Wave your hands up high!"
              }
            },
            {
              "action": "forest_bear",
              "point": {
                "ko": "어깨 씩씩 무릎 굽혔다!",
                "en": "Shoulders strong, knees bend down!"
              }
            },
            {
              "action": "forest_jump",
              "point": {
                "ko": "다 같이 점프! 짜잔!",
                "en": "Everybody jump! Ta-da!"
              }
            }
          ]
        },
        "timesEn": [
          9.2,
          11.67,
          14.69,
          17.07,
          19.43,
          21.82,
          24.15,
          26.68,
          29.11,
          31.4,
          33.86,
          36.28,
          38.66,
          41.02,
          43.35,
          45.88
        ]
      },
      {
        "id": "dino",
        "emoji": "🦖",
        "title": {
          "ko": "아기 공룡 쿵쿵쿵",
          "en": "Baby Dinosaur Stomp"
        },
        "situation": {
          "ko": "아기 공룡 쿵쿵",
          "en": "Baby Dinosaur"
        },
        "cover": "assets/cover_fun_dino.webp",
        "coverAlt": {
          "ko": "초원에서 함께 춤추는 귀여운 아기 공룡들",
          "en": "Cute baby dinosaurs dancing together on the meadow"
        },
        "note": {
          "ko": "🦖 쿵쿵! 같이 율동해요",
          "en": "🦖 Stomp stomp! Let's dance"
        },
        "audio": {
          "ko": "audio/fun_dino.mp3",
          "en": "audio/en/fun_dino.mp3"
        },
        "times": [
          6.98,
          10.32,
          12.98,
          15.66,
          18.31,
          20.99,
          23.61,
          26.32,
          28.96,
          31.66,
          34.14,
          37.0,
          39.54,
          42.32,
          44.94,
          47.65
        ],
        "sections": [
          {
            "tag": "Verse",
            "lines": [
              {
                "ko": "아기 공룡 쿵쿵쿵 걸어요",
                "en": "Baby dino stomp, stomp, stomps"
              },
              {
                "ko": "꼬리 살랑살랑 흔들어요",
                "en": "Wiggle, wiggle goes the tail"
              },
              {
                "ko": "큰 입 벌려 냠냠냠",
                "en": "Open wide, chomp, chomp, chomp"
              },
              {
                "ko": "풀을 맛있게 먹어요",
                "en": "Munching tasty green grass"
              }
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              {
                "ko": "쿵쿵쿵 아기 공룡",
                "en": "Stomp, stomp, baby dino"
              },
              {
                "ko": "같이 춤을 춰요",
                "en": "Let's dance together"
              },
              {
                "ko": "손을 높이 흔들고",
                "en": "Wave your hands up high"
              },
              {
                "ko": "발을 구르며 폴짝",
                "en": "Stomp your feet and jump!"
              }
            ]
          },
          {
            "tag": "Verse",
            "lines": [
              {
                "ko": "날개 펴고 날아요",
                "en": "Spread your wings and fly"
              },
              {
                "ko": "익룡 친구 반가워",
                "en": "Hello, pterodactyl friend!"
              },
              {
                "ko": "물속에서 첨벙첨벙",
                "en": "Splash, splash in the water"
              },
              {
                "ko": "공룡 가족 모두 모여",
                "en": "All the dino family gather round"
              }
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              {
                "ko": "쿵쿵쿵 아기 공룡",
                "en": "Stomp, stomp, baby dino"
              },
              {
                "ko": "같이 춤을 춰요",
                "en": "Let's dance together"
              },
              {
                "ko": "손을 높이 흔들고",
                "en": "Wave your hands up high"
              },
              {
                "ko": "발을 구르며 폴짝",
                "en": "Stomp your feet and jump!"
              }
            ]
          }
        ],
        "dance": {
          "cues": [
            {
              "action": "dino_stomp",
              "point": {
                "ko": "한 발 높이! 쿵쿵쿵 공룡 걸음",
                "en": "Lift a foot high, stomp, stomp, stomp!"
              }
            },
            {
              "action": "dino_tail",
              "point": {
                "ko": "꼬리 살랑살랑~ 흔들흔들!",
                "en": "Swish, swish your dino tail!"
              }
            },
            {
              "action": "dino_chomp",
              "point": {
                "ko": "팔을 활짝! 큰 입 벌려 냠냠냠!",
                "en": "Open wide and chomp, chomp, chomp!"
              }
            },
            {
              "action": "dino_chomp",
              "point": {
                "ko": "아기 공룡 냠냠냠! 손으로 따라 해 냠냠냠!",
                "en": "Baby dino munches! Chomp along with your hands!"
              }
            },
            {
              "action": "dino_stomp",
              "point": {
                "ko": "쿵쿵쿵! 아기 공룡!",
                "en": "Stomp, stomp, baby dino!"
              }
            },
            {
              "action": "dino_tail",
              "point": {
                "ko": "꼬리 살랑살랑 같이 춤을 춰요!",
                "en": "Wiggle your tail and dance together!"
              }
            },
            {
              "action": "dino_jump",
              "point": {
                "ko": "양손을 머리 위로 번쩍!",
                "en": "Hands up high above your head!"
              }
            },
            {
              "action": "dino_jump",
              "point": {
                "ko": "발을 구르며 폴짝 뛰어요!",
                "en": "Stomp your feet and jump up high!"
              }
            },
            {
              "action": "dino_fly",
              "point": {
                "ko": "양팔 활짝! 익룡처럼 날아요!",
                "en": "Arms out wide, flap, flap, fly!"
              }
            },
            {
              "action": "dino_fly",
              "point": {
                "ko": "익룡 친구 반가워~ 펄럭펄럭!",
                "en": "Hello, pterodactyl friend! Flap, flap!"
              }
            },
            {
              "action": "dino_splash",
              "point": {
                "ko": "연못에서 첨벙첨벙! 물장구 쳐요!",
                "en": "Splash, splash in the little pond!"
              }
            },
            {
              "action": "dino_stomp",
              "point": {
                "ko": "쿵쿵쿵! 공룡 가족 모두 모여!",
                "en": "Stomp, stomp! All the dino family gather round!"
              }
            },
            {
              "action": "dino_stomp",
              "point": {
                "ko": "쿵쿵쿵! 아기 공룡!",
                "en": "Stomp, stomp, baby dino!"
              }
            },
            {
              "action": "dino_tail",
              "point": {
                "ko": "꼬리 살랑살랑 같이 춤을 춰요!",
                "en": "Wiggle your tail and dance together!"
              }
            },
            {
              "action": "dino_jump",
              "point": {
                "ko": "양손을 머리 위로 번쩍!",
                "en": "Hands up high above your head!"
              }
            },
            {
              "action": "dino_jump",
              "point": {
                "ko": "발을 구르며 폴짝 뛰어요!",
                "en": "Stomp your feet and jump up high!"
              }
            }
          ]
        },
        "timesEn": [
          10.28,
          12.55,
          14.83,
          16.99,
          19.28,
          21.73,
          23.64,
          25.95,
          28.18,
          30.36,
          32.61,
          34.85,
          37.62,
          40.14,
          42.05,
          44.28
        ]
      },
      {
        "id": "space",
        "emoji": "🚀",
        "title": {
          "ko": "반짝반짝 우주 로켓",
          "en": "Twinkle, Twinkle, Space Rocket"
        },
        "situation": {
          "ko": "반짝반짝 우주 로켓",
          "en": "Space Rocket"
        },
        "cover": "assets/cover_fun_space.webp",
        "coverAlt": {
          "ko": "별과 행성 사이를 날아가는 우주 로켓과 어린 우주비행사",
          "en": "A space rocket flying between stars and planets with a little astronaut"
        },
        "note": {
          "ko": "🚀 반짝반짝! 같이 세어요",
          "en": "🚀 Twinkle! Let's count together"
        },
        "audio": {
          "ko": "audio/fun_space.mp3",
          "en": "audio/en/fun_space.mp3"
        },
        "times": [
          5.45,
          7.86,
          10.49,
          13.03,
          15.55,
          18.09,
          20.58,
          23.1,
          25.64,
          28.07,
          30.39,
          33.13,
          35.75,
          38.3,
          40.8,
          43.31
        ],
        "sections": [
          {
            "tag": "Verse",
            "lines": [
              {
                "ko": "우주 로켓 카운트다운",
                "en": "Space rocket, countdown"
              },
              {
                "ko": "다섯 넷 셋 둘 하나 발사!",
                "en": "Five, four, three, two, one — blast off!"
              },
              {
                "ko": "별들 사이 슝슝 날아",
                "en": "Zooming past the twinkling stars"
              },
              {
                "ko": "달나라로 출발해요",
                "en": "Heading off to the moon"
              }
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              {
                "ko": "반짝반짝 우주 여행",
                "en": "Twinkle, twinkle, space trip"
              },
              {
                "ko": "은하수 건너서",
                "en": "Across the Milky Way"
              },
              {
                "ko": "행성 친구 손 흔들어",
                "en": "Wave to planet friends"
              },
              {
                "ko": "지구로 돌아와요",
                "en": "Then come back to Earth"
              }
            ]
          },
          {
            "tag": "Verse",
            "lines": [
              {
                "ko": "토성 고리 빙글빙글",
                "en": "Saturn's rings spin round and round"
              },
              {
                "ko": "화성은 빨갛게",
                "en": "Mars is bright and red"
              },
              {
                "ko": "우주복 입고 깡충깡충",
                "en": "In a spacesuit, boing, boing"
              },
              {
                "ko": "달에서 점프 점프",
                "en": "Jump, jump on the moon"
              }
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              {
                "ko": "반짝반짝 우주 여행",
                "en": "Twinkle, twinkle, space trip"
              },
              {
                "ko": "은하수 건너서",
                "en": "Across the Milky Way"
              },
              {
                "ko": "행성 친구 손 흔들어",
                "en": "Wave to planet friends"
              },
              {
                "ko": "지구로 돌아와요",
                "en": "Then come back to Earth"
              }
            ]
          }
        ],
        "timesEn": [
          6.38,
          8.19,
          10.26,
          12.34,
          16.46,
          18.53,
          20.5,
          22.66,
          25.78,
          27.62,
          29.91,
          31.95,
          35.09,
          36.65,
          39.13,
          41.12
        ],
        "lineEnds": [
          7.64,
          10.08,
          12.82,
          15.22,
          18.03,
          19.73,
          22.93,
          24.75,
          27.83,
          29.89,
          33.1,
          35.37,
          38.24,
          39.95,
          43.14,
          44.99
        ],
        "lineEndsEn": [
          7.95,
          9.95,
          12.26,
          16.11,
          18.38,
          20.2,
          22.56,
          24.74,
          27.62,
          29.42,
          31.93,
          33.92,
          36.55,
          38.89,
          41.12,
          43.19
        ],
        "wordTimes": [
          [
            [
              0,
              2,
              5.45,
              6.09
            ],
            [
              3,
              5,
              6.09,
              6.63
            ],
            [
              6,
              11,
              6.63,
              7.64
            ]
          ],
          [
            [
              0,
              2,
              7.86,
              8.24
            ],
            [
              3,
              4,
              8.24,
              8.61
            ],
            [
              5,
              6,
              8.61,
              8.87
            ],
            [
              7,
              8,
              8.87,
              9.27
            ],
            [
              9,
              11,
              9.27,
              9.56
            ],
            [
              12,
              15,
              9.56,
              10.08
            ]
          ],
          [
            [
              0,
              2,
              10.49,
              10.83
            ],
            [
              3,
              5,
              10.83,
              11.71
            ],
            [
              6,
              8,
              11.71,
              12.08
            ],
            [
              9,
              11,
              12.08,
              12.82
            ]
          ],
          [
            [
              0,
              4,
              13.03,
              14.12
            ],
            [
              5,
              9,
              14.12,
              15.22
            ]
          ],
          [
            [
              0,
              4,
              15.55,
              16.76
            ],
            [
              5,
              7,
              16.76,
              17.44
            ],
            [
              8,
              10,
              17.44,
              18.03
            ]
          ],
          [
            [
              0,
              3,
              18.09,
              18.71
            ],
            [
              4,
              7,
              18.71,
              19.73
            ]
          ],
          [
            [
              0,
              2,
              20.58,
              21.19
            ],
            [
              3,
              5,
              21.19,
              21.57
            ],
            [
              6,
              7,
              21.57,
              22.16
            ],
            [
              8,
              11,
              22.16,
              22.93
            ]
          ],
          [
            [
              0,
              3,
              23.1,
              23.77
            ],
            [
              4,
              8,
              23.77,
              24.75
            ]
          ],
          [
            [
              0,
              2,
              25.64,
              25.94
            ],
            [
              3,
              5,
              25.94,
              26.89
            ],
            [
              6,
              10,
              26.89,
              27.83
            ]
          ],
          [
            [
              0,
              3,
              28.07,
              28.79
            ],
            [
              4,
              7,
              28.79,
              29.89
            ]
          ],
          [
            [
              0,
              3,
              30.39,
              31.18
            ],
            [
              4,
              6,
              31.18,
              31.95
            ],
            [
              7,
              11,
              31.95,
              33.1
            ]
          ],
          [
            [
              0,
              3,
              33.13,
              33.83
            ],
            [
              4,
              6,
              33.83,
              34.36
            ],
            [
              7,
              9,
              34.36,
              35.37
            ]
          ],
          [
            [
              0,
              4,
              35.75,
              36.97
            ],
            [
              5,
              7,
              36.97,
              37.66
            ],
            [
              8,
              10,
              37.66,
              38.24
            ]
          ],
          [
            [
              0,
              3,
              38.3,
              38.93
            ],
            [
              4,
              7,
              38.93,
              39.95
            ]
          ],
          [
            [
              0,
              2,
              40.8,
              41.12
            ],
            [
              3,
              5,
              41.12,
              42.09
            ],
            [
              6,
              7,
              42.09,
              42.34
            ],
            [
              8,
              11,
              42.34,
              43.14
            ]
          ],
          [
            [
              0,
              3,
              43.31,
              43.98
            ],
            [
              4,
              8,
              43.98,
              44.99
            ]
          ]
        ],
        "wordTimesEn": [
          [
            [
              0,
              5,
              6.38,
              6.63
            ],
            [
              6,
              13,
              6.63,
              7.04
            ],
            [
              14,
              23,
              7.04,
              7.95
            ]
          ],
          [
            [
              0,
              5,
              8.19,
              8.44
            ],
            [
              6,
              11,
              8.44,
              8.67
            ],
            [
              12,
              18,
              8.67,
              8.92
            ],
            [
              19,
              23,
              8.92,
              9.19
            ],
            [
              24,
              27,
              9.19,
              9.46
            ],
            [
              30,
              35,
              9.46,
              9.74
            ],
            [
              36,
              40,
              9.74,
              9.95
            ]
          ],
          [
            [
              0,
              7,
              10.26,
              10.73
            ],
            [
              8,
              12,
              10.73,
              11.03
            ],
            [
              13,
              16,
              11.03,
              11.19
            ],
            [
              17,
              26,
              11.19,
              11.52
            ],
            [
              27,
              32,
              11.52,
              12.26
            ]
          ],
          [
            [
              0,
              7,
              12.34,
              12.81
            ],
            [
              8,
              11,
              12.81,
              13.12
            ],
            [
              12,
              14,
              13.12,
              13.64
            ],
            [
              15,
              18,
              13.64,
              14.36
            ],
            [
              19,
              23,
              14.36,
              16.11
            ]
          ],
          [
            [
              0,
              8,
              16.46,
              16.94
            ],
            [
              9,
              17,
              16.94,
              17.48
            ],
            [
              18,
              23,
              17.48,
              17.73
            ],
            [
              24,
              28,
              17.73,
              18.38
            ]
          ],
          [
            [
              0,
              6,
              18.53,
              18.79
            ],
            [
              7,
              10,
              18.79,
              19.05
            ],
            [
              11,
              16,
              19.05,
              19.3
            ],
            [
              17,
              20,
              19.3,
              20.2
            ]
          ],
          [
            [
              0,
              4,
              20.5,
              20.82
            ],
            [
              5,
              7,
              20.82,
              21.05
            ],
            [
              8,
              14,
              21.05,
              21.59
            ],
            [
              15,
              22,
              21.59,
              22.56
            ]
          ],
          [
            [
              0,
              4,
              22.66,
              22.94
            ],
            [
              5,
              9,
              22.94,
              23.17
            ],
            [
              10,
              14,
              23.17,
              23.39
            ],
            [
              15,
              17,
              23.39,
              23.71
            ],
            [
              18,
              23,
              23.71,
              24.74
            ]
          ],
          [
            [
              0,
              8,
              25.78,
              26.29
            ],
            [
              9,
              14,
              26.29,
              26.55
            ],
            [
              15,
              19,
              26.55,
              26.72
            ],
            [
              20,
              25,
              26.72,
              27.09
            ],
            [
              26,
              29,
              27.09,
              27.34
            ],
            [
              30,
              35,
              27.34,
              27.62
            ]
          ],
          [
            [
              0,
              4,
              27.62,
              28.11
            ],
            [
              5,
              7,
              28.11,
              28.3
            ],
            [
              8,
              14,
              28.3,
              28.62
            ],
            [
              15,
              18,
              28.62,
              28.8
            ],
            [
              19,
              22,
              28.8,
              29.42
            ]
          ],
          [
            [
              0,
              2,
              29.91,
              30.14
            ],
            [
              3,
              4,
              30.14,
              30.41
            ],
            [
              5,
              15,
              30.41,
              30.89
            ],
            [
              16,
              22,
              30.89,
              31.35
            ],
            [
              23,
              28,
              31.35,
              31.93
            ]
          ],
          [
            [
              0,
              5,
              31.95,
              32.2
            ],
            [
              6,
              10,
              32.2,
              32.45
            ],
            [
              11,
              13,
              32.45,
              32.74
            ],
            [
              14,
              17,
              32.74,
              32.92
            ],
            [
              18,
              22,
              32.92,
              33.92
            ]
          ],
          [
            [
              0,
              8,
              35.09,
              35.55
            ],
            [
              9,
              17,
              35.55,
              36.11
            ],
            [
              18,
              23,
              36.11,
              36.43
            ],
            [
              24,
              28,
              36.43,
              36.55
            ]
          ],
          [
            [
              0,
              6,
              36.65,
              37.41
            ],
            [
              7,
              10,
              37.41,
              37.68
            ],
            [
              11,
              16,
              37.68,
              37.94
            ],
            [
              17,
              20,
              37.94,
              38.89
            ]
          ],
          [
            [
              0,
              4,
              39.13,
              39.45
            ],
            [
              5,
              7,
              39.45,
              39.69
            ],
            [
              8,
              14,
              39.69,
              40.18
            ],
            [
              15,
              22,
              40.18,
              41.12
            ]
          ],
          [
            [
              0,
              4,
              41.12,
              41.52
            ],
            [
              5,
              9,
              41.52,
              41.8
            ],
            [
              10,
              14,
              41.8,
              42.09
            ],
            [
              15,
              17,
              42.09,
              42.34
            ],
            [
              18,
              23,
              42.34,
              43.19
            ]
          ]
        ],
        "dance": {
          "cues": [
            {
              "action": "space_1",
              "point": {
                "ko": "우주 로켓 카운트다운",
                "en": "Space rocket, countdown"
              }
            },
            {
              "action": "space_1",
              "point": {
                "ko": "다섯 넷 셋 둘 하나 발사!",
                "en": "Five, four, three, two, one — blast off!"
              }
            },
            {
              "action": "space_2",
              "point": {
                "ko": "별들 사이 슝슝 날아",
                "en": "Zooming past the twinkling stars"
              }
            },
            {
              "action": "space_2",
              "point": {
                "ko": "달나라로 출발해요",
                "en": "Heading off to the moon"
              }
            },
            {
              "action": "space_3",
              "point": {
                "ko": "반짝반짝 우주 여행",
                "en": "Twinkle, twinkle, space trip"
              }
            },
            {
              "action": "space_3",
              "point": {
                "ko": "은하수 건너서",
                "en": "Across the Milky Way"
              }
            },
            {
              "action": "space_4",
              "point": {
                "ko": "행성 친구 손 흔들어",
                "en": "Wave to planet friends"
              }
            },
            {
              "action": "space_4",
              "point": {
                "ko": "지구로 돌아와요",
                "en": "Then come back to Earth"
              }
            },
            {
              "action": "space_5",
              "point": {
                "ko": "토성 고리 빙글빙글",
                "en": "Saturn's rings spin round and round"
              }
            },
            {
              "action": "space_5",
              "point": {
                "ko": "화성은 빨갛게",
                "en": "Mars is bright and red"
              }
            },
            {
              "action": "space_6",
              "point": {
                "ko": "우주복 입고 깡충깡충",
                "en": "In a spacesuit, boing, boing"
              }
            },
            {
              "action": "space_6",
              "point": {
                "ko": "달에서 점프 점프",
                "en": "Jump, jump on the moon"
              }
            },
            {
              "action": "space_3",
              "point": {
                "ko": "반짝반짝 우주 여행",
                "en": "Twinkle, twinkle, space trip"
              }
            },
            {
              "action": "space_3",
              "point": {
                "ko": "은하수 건너서",
                "en": "Across the Milky Way"
              }
            },
            {
              "action": "space_4",
              "point": {
                "ko": "행성 친구 손 흔들어",
                "en": "Wave to planet friends"
              }
            },
            {
              "action": "space_4",
              "point": {
                "ko": "지구로 돌아와요",
                "en": "Then come back to Earth"
              }
            }
          ]
        }
      },
      {
        "id": "rainbow",
        "emoji": "🌈",
        "title": {
          "ko": "알록달록 무지개",
          "en": "Colorful Rainbow"
        },
        "situation": {
          "ko": "무지개 색깔 놀이",
          "en": "Rainbow Colors"
        },
        "cover": "assets/cover_fun_rainbow.webp",
        "coverAlt": {
          "ko": "언덕 위 무지개 아래에서 손을 잡고 노는 아이들",
          "en": "Kids holding hands under a rainbow on a hill"
        },
        "note": {
          "ko": "🌈 빨주노초파남보!",
          "en": "🌈 Red, orange, yellow, green, blue!"
        },
        "audio": {
          "ko": "audio/fun_rainbow.mp3",
          "en": "audio/en/fun_rainbow.mp3"
        },
        "times": [
          5.37,
          8.01,
          10.68,
          13.39,
          16.63,
          19.26,
          22.02,
          24.68,
          26.66,
          29.34,
          31.99,
          34.66,
          37.98,
          40.59,
          43.36,
          46.01
        ],
        "sections": [
          {
            "tag": "Verse",
            "lines": [
              {
                "ko": "빨간 딸기 주황 귤",
                "en": "Red strawberry, orange tangerine"
              },
              {
                "ko": "노란 바나나 초록 잎",
                "en": "Yellow banana, green leaf"
              },
              {
                "ko": "파란 하늘 남색 바다",
                "en": "Blue sky, indigo sea"
              },
              {
                "ko": "보라 포도 알록달록",
                "en": "Purple grapes, colorful!"
              }
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              {
                "ko": "무지개 색깔 놀이",
                "en": "Rainbow color play"
              },
              {
                "ko": "손으로 그려 봐요",
                "en": "Let's draw it with our hands"
              },
              {
                "ko": "빨주노초파남보",
                "en": "Red, orange, yellow, green, blue, indigo, violet"
              },
              {
                "ko": "예쁜 다리 건너요",
                "en": "Cross the pretty bridge"
              }
            ]
          },
          {
            "tag": "Verse",
            "lines": [
              {
                "ko": "크레파스로 칠하고",
                "en": "Color with your crayons"
              },
              {
                "ko": "물감으로 찍어요",
                "en": "Dab, dab with paint"
              },
              {
                "ko": "무지개가 떴어요",
                "en": "A rainbow has appeared"
              },
              {
                "ko": "모두 함께 웃어요",
                "en": "Everyone smile together"
              }
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              {
                "ko": "무지개 색깔 놀이",
                "en": "Rainbow color play"
              },
              {
                "ko": "손으로 그려 봐요",
                "en": "Let's draw it with our hands"
              },
              {
                "ko": "빨주노초파남보",
                "en": "Red, orange, yellow, green, blue, indigo, violet"
              },
              {
                "ko": "예쁜 다리 건너요",
                "en": "Cross the pretty bridge"
              }
            ]
          }
        ],
        "timesEn": [
          6.34,
          8.95,
          11.71,
          14.39,
          16.97,
          19.35,
          22.31,
          25.02,
          27.7,
          30.34,
          32.94,
          35.7,
          37.7,
          40.65,
          43.66,
          46.35
        ],
        "lineEnds": [
          7.7,
          10.24,
          13.15,
          16.08,
          19.01,
          21.27,
          24.34,
          26.28,
          28.93,
          31.56,
          34.35,
          37.01,
          40.32,
          42.59,
          45.68,
          47.61
        ],
        "lineEndsEn": [
          8.9,
          11.22,
          14.12,
          16.77,
          19.05,
          21.76,
          24.91,
          27.1,
          30.11,
          32.41,
          35.09,
          37.7,
          40.39,
          43.12,
          46.25,
          48.28
        ],
        "wordTimes": [
          [
            [
              0,
              2,
              5.37,
              6.01
            ],
            [
              3,
              5,
              6.01,
              6.62
            ],
            [
              6,
              8,
              6.62,
              7.26
            ],
            [
              9,
              10,
              7.26,
              7.7
            ]
          ],
          [
            [
              0,
              2,
              8.01,
              8.58
            ],
            [
              3,
              6,
              8.58,
              9.25
            ],
            [
              7,
              9,
              9.25,
              9.72
            ],
            [
              10,
              11,
              9.72,
              10.24
            ]
          ],
          [
            [
              0,
              2,
              10.68,
              11.39
            ],
            [
              3,
              5,
              11.39,
              11.99
            ],
            [
              6,
              8,
              11.99,
              12.55
            ],
            [
              9,
              11,
              12.55,
              13.15
            ]
          ],
          [
            [
              0,
              2,
              13.39,
              13.95
            ],
            [
              3,
              5,
              13.95,
              14.68
            ],
            [
              6,
              10,
              14.68,
              16.08
            ]
          ],
          [
            [
              0,
              3,
              16.63,
              17.38
            ],
            [
              4,
              6,
              17.38,
              18.07
            ],
            [
              7,
              9,
              18.07,
              19.01
            ]
          ],
          [
            [
              0,
              3,
              19.26,
              20.03
            ],
            [
              4,
              6,
              20.03,
              20.37
            ],
            [
              7,
              9,
              20.37,
              21.27
            ]
          ],
          [
            [
              0,
              7,
              22.02,
              24.34
            ]
          ],
          [
            [
              0,
              2,
              24.68,
              24.98
            ],
            [
              3,
              5,
              24.98,
              25.37
            ],
            [
              6,
              9,
              25.37,
              26.28
            ]
          ],
          [
            [
              0,
              5,
              26.66,
              27.94
            ],
            [
              6,
              9,
              27.94,
              28.93
            ]
          ],
          [
            [
              0,
              4,
              29.34,
              30.38
            ],
            [
              5,
              8,
              30.38,
              31.56
            ]
          ],
          [
            [
              0,
              4,
              31.99,
              33.36
            ],
            [
              5,
              8,
              33.36,
              34.35
            ]
          ],
          [
            [
              0,
              2,
              34.66,
              35.04
            ],
            [
              3,
              5,
              35.04,
              35.7
            ],
            [
              6,
              9,
              35.7,
              37.01
            ]
          ],
          [
            [
              0,
              3,
              37.98,
              38.69
            ],
            [
              4,
              6,
              38.69,
              39.4
            ],
            [
              7,
              9,
              39.4,
              40.32
            ]
          ],
          [
            [
              0,
              3,
              40.59,
              41.34
            ],
            [
              4,
              6,
              41.34,
              42.05
            ],
            [
              7,
              9,
              42.05,
              42.59
            ]
          ],
          [
            [
              0,
              7,
              43.36,
              45.68
            ]
          ],
          [
            [
              0,
              2,
              46.01,
              46.3
            ],
            [
              3,
              5,
              46.3,
              46.7
            ],
            [
              6,
              9,
              46.7,
              47.61
            ]
          ]
        ],
        "wordTimesEn": [
          [
            [
              0,
              3,
              6.34,
              6.63
            ],
            [
              4,
              15,
              6.63,
              7.42
            ],
            [
              16,
              22,
              7.42,
              8.09
            ],
            [
              23,
              32,
              8.09,
              8.9
            ]
          ],
          [
            [
              0,
              6,
              8.95,
              9.29
            ],
            [
              7,
              14,
              9.29,
              10.29
            ],
            [
              15,
              20,
              10.29,
              10.54
            ],
            [
              21,
              25,
              10.54,
              11.22
            ]
          ],
          [
            [
              0,
              4,
              11.71,
              12.01
            ],
            [
              5,
              9,
              12.01,
              12.78
            ],
            [
              10,
              16,
              12.78,
              13.65
            ],
            [
              17,
              20,
              13.65,
              14.12
            ]
          ],
          [
            [
              0,
              6,
              14.39,
              14.62
            ],
            [
              7,
              14,
              14.62,
              15.64
            ],
            [
              15,
              24,
              15.64,
              16.77
            ]
          ],
          [
            [
              0,
              7,
              16.97,
              17.43
            ],
            [
              8,
              13,
              17.43,
              18.14
            ],
            [
              14,
              18,
              18.14,
              19.05
            ]
          ],
          [
            [
              0,
              5,
              19.35,
              19.7
            ],
            [
              6,
              10,
              19.7,
              20.11
            ],
            [
              11,
              13,
              20.11,
              20.36
            ],
            [
              14,
              18,
              20.36,
              20.61
            ],
            [
              19,
              22,
              20.61,
              20.93
            ],
            [
              23,
              28,
              20.93,
              21.76
            ]
          ],
          [
            [
              0,
              4,
              22.31,
              22.73
            ],
            [
              5,
              12,
              22.73,
              23.05
            ],
            [
              13,
              20,
              23.05,
              23.42
            ],
            [
              21,
              27,
              23.42,
              23.62
            ],
            [
              28,
              33,
              23.62,
              23.78
            ],
            [
              34,
              41,
              23.78,
              24.41
            ],
            [
              42,
              48,
              24.41,
              24.91
            ]
          ],
          [
            [
              0,
              5,
              25.02,
              25.39
            ],
            [
              6,
              9,
              25.39,
              25.69
            ],
            [
              10,
              16,
              25.69,
              26.17
            ],
            [
              17,
              23,
              26.17,
              27.1
            ]
          ],
          [
            [
              0,
              5,
              27.7,
              28.0
            ],
            [
              6,
              10,
              28.0,
              28.7
            ],
            [
              11,
              15,
              28.7,
              28.96
            ],
            [
              16,
              23,
              28.96,
              30.11
            ]
          ],
          [
            [
              0,
              4,
              30.34,
              30.99
            ],
            [
              5,
              8,
              30.99,
              31.38
            ],
            [
              9,
              13,
              31.38,
              31.7
            ],
            [
              14,
              19,
              31.7,
              32.41
            ]
          ],
          [
            [
              0,
              1,
              32.94,
              33.04
            ],
            [
              2,
              9,
              33.04,
              33.44
            ],
            [
              10,
              13,
              33.44,
              34.18
            ],
            [
              14,
              22,
              34.18,
              35.09
            ]
          ],
          [
            [
              0,
              8,
              35.7,
              36.37
            ],
            [
              9,
              14,
              36.37,
              36.72
            ],
            [
              15,
              23,
              36.72,
              37.7
            ]
          ],
          [
            [
              0,
              7,
              37.7,
              39.01
            ],
            [
              8,
              13,
              39.01,
              39.51
            ],
            [
              14,
              18,
              39.51,
              40.39
            ]
          ],
          [
            [
              0,
              5,
              40.65,
              41.05
            ],
            [
              6,
              10,
              41.05,
              41.44
            ],
            [
              11,
              13,
              41.44,
              41.72
            ],
            [
              14,
              18,
              41.72,
              41.94
            ],
            [
              19,
              22,
              41.94,
              42.23
            ],
            [
              23,
              28,
              42.23,
              43.12
            ]
          ],
          [
            [
              0,
              4,
              43.66,
              44.08
            ],
            [
              5,
              12,
              44.08,
              44.4
            ],
            [
              13,
              20,
              44.4,
              44.75
            ],
            [
              21,
              27,
              44.75,
              44.95
            ],
            [
              28,
              33,
              44.95,
              45.12
            ],
            [
              34,
              41,
              45.12,
              45.73
            ],
            [
              42,
              48,
              45.73,
              46.25
            ]
          ],
          [
            [
              0,
              5,
              46.35,
              46.7
            ],
            [
              6,
              9,
              46.7,
              47.02
            ],
            [
              10,
              16,
              47.02,
              47.51
            ],
            [
              17,
              23,
              47.51,
              48.28
            ]
          ]
        ],
        "dance": {
          "cues": [
            {
              "action": "rainbow_1",
              "point": {
                "ko": "빨간 딸기 주황 귤",
                "en": "Red strawberry, orange tangerine"
              }
            },
            {
              "action": "rainbow_1",
              "point": {
                "ko": "노란 바나나 초록 잎",
                "en": "Yellow banana, green leaf"
              }
            },
            {
              "action": "rainbow_7",
              "point": {
                "ko": "파란 하늘 남색 바다",
                "en": "Blue sky, indigo sea"
              }
            },
            {
              "action": "rainbow_2",
              "point": {
                "ko": "보라 포도 알록달록",
                "en": "Purple grapes, colorful!"
              }
            },
            {
              "action": "rainbow_3",
              "point": {
                "ko": "무지개 색깔 놀이",
                "en": "Rainbow color play"
              }
            },
            {
              "action": "rainbow_3",
              "point": {
                "ko": "손으로 그려 봐요",
                "en": "Let's draw it with our hands"
              }
            },
            {
              "action": "rainbow_4",
              "point": {
                "ko": "빨주노초파남보",
                "en": "Red, orange, yellow, green, blue, indigo, violet"
              }
            },
            {
              "action": "rainbow_4",
              "point": {
                "ko": "예쁜 다리 건너요",
                "en": "Cross the pretty bridge"
              }
            },
            {
              "action": "rainbow_5",
              "point": {
                "ko": "크레파스로 칠하고",
                "en": "Color with your crayons"
              }
            },
            {
              "action": "rainbow_5",
              "point": {
                "ko": "물감으로 찍어요",
                "en": "Dab, dab with paint"
              }
            },
            {
              "action": "rainbow_6",
              "point": {
                "ko": "무지개가 떴어요",
                "en": "A rainbow has appeared"
              }
            },
            {
              "action": "rainbow_6",
              "point": {
                "ko": "모두 함께 웃어요",
                "en": "Everyone smile together"
              }
            },
            {
              "action": "rainbow_3",
              "point": {
                "ko": "무지개 색깔 놀이",
                "en": "Rainbow color play"
              }
            },
            {
              "action": "rainbow_3",
              "point": {
                "ko": "손으로 그려 봐요",
                "en": "Let's draw it with our hands"
              }
            },
            {
              "action": "rainbow_4",
              "point": {
                "ko": "빨주노초파남보",
                "en": "Red, orange, yellow, green, blue, indigo, violet"
              }
            },
            {
              "action": "rainbow_4",
              "point": {
                "ko": "예쁜 다리 건너요",
                "en": "Cross the pretty bridge"
              }
            }
          ]
        }
      },
      {
        "id": "sea",
        "emoji": "🐠",
        "title": {
          "ko": "바다 속 물고기 춤",
          "en": "Under the Sea Fish Dance"
        },
        "situation": {
          "ko": "바다 속 물고기 춤",
          "en": "Under the Sea"
        },
        "cover": "assets/cover_fun_sea.webp",
        "coverAlt": {
          "ko": "물고기·문어·거북이·해마가 함께 춤추는 바닷속",
          "en": "Fish, octopus, turtle, and seahorse dancing under the sea"
        },
        "note": {
          "ko": "🐠 살랑살랑 같이 춤춰요",
          "en": "🐠 Dance along, swish swish!"
        },
        "audio": {
          "ko": "audio/fun_sea.mp3",
          "en": "audio/en/fun_sea.mp3"
        },
        "times": [
          5.63,
          9.58,
          12.05,
          14.05,
          16.87,
          18.94,
          22.4,
          24.46,
          27.06,
          30.93,
          32.26,
          35.12,
          38.4,
          40.28,
          43.74,
          45.82
        ],
        "sections": [
          {
            "tag": "Verse",
            "lines": [
              {
                "ko": "바다 속 물고기 헤엄쳐요",
                "en": "Fish swim in the deep blue sea"
              },
              {
                "ko": "좌우로 살랑살랑",
                "en": "Swish, swish, left and right"
              },
              {
                "ko": "거북이는 느릿느릿",
                "en": "Turtles paddle nice and slow"
              },
              {
                "ko": "문어는 춤을 춰요",
                "en": "Octopus starts to dance"
              }
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              {
                "ko": "바다 속 물고기 춤",
                "en": "Under the sea fish dance"
              },
              {
                "ko": "손을 모아 헤엄쳐요",
                "en": "Palms together, swim along"
              },
              {
                "ko": "보글보글 방울방울",
                "en": "Bubble, bubble, bub-bub-bubbles"
              },
              {
                "ko": "신나게 춤춰요",
                "en": "Dance with all your heart"
              }
            ]
          },
          {
            "tag": "Verse",
            "lines": [
              {
                "ko": "게는 옆으로 삐스슥",
                "en": "Crabs scuttle side to side"
              },
              {
                "ko": "해마는 꼬리 말고",
                "en": "Seahorse curls its tail"
              },
              {
                "ko": "돌고래 폴짝 점프",
                "en": "Dolphin jumps up high"
              },
              {
                "ko": "바다 친구 반가워",
                "en": "Hello, ocean friends!"
              }
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              {
                "ko": "바다 속 물고기 춤",
                "en": "Under the sea fish dance"
              },
              {
                "ko": "손을 모아 헤엄쳐요",
                "en": "Palms together, swim along"
              },
              {
                "ko": "보글보글 방울방울",
                "en": "Bubble, bubble, bub-bub-bubbles"
              },
              {
                "ko": "신나게 춤춰요",
                "en": "Dance with all your heart"
              }
            ]
          }
        ],
        "timesEn": [
          5.2,
          7.84,
          10.38,
          12.88,
          15.36,
          18.0,
          20.4,
          23.28,
          25.3,
          28.3,
          30.98,
          33.54,
          36.06,
          38.62,
          41.04,
          43.44
        ]
      },
      {
        "id": "vehicles",
        "emoji": "🚒",
        "title": {
          "ko": "부릉부릉 탈것 친구들",
          "en": "Vroom-Vroom Vehicle Friends"
        },
        "situation": {
          "ko": "바퀴 달린 탈것",
          "en": "Vehicles"
        },
        "cover": "assets/cover_fun_vehicles.webp",
        "coverAlt": {
          "ko": "웃는 소방차·버스·기차가 나란히 달리는 길",
          "en": "Smiling fire truck, bus, and train driving side by side"
        },
        "note": {
          "ko": "🚒 부릉부릉! 같이 달려요",
          "en": "🚒 Vroom-vroom! Let's drive"
        },
        "audio": {
          "ko": "audio/fun_vehicles.mp3",
          "en": "audio/en/fun_vehicles.mp3"
        },
        "times": [
          5.28,
          9.86,
          11.99,
          15.48,
          18.08,
          20.38,
          22.42,
          24.72,
          30.92,
          35.55,
          39.08,
          41.58,
          44.27,
          46.56,
          48.6,
          51.04
        ],
        "sections": [
          {
            "tag": "Verse",
            "lines": [
              {
                "ko": "기차는 칙칙폭폭 달려요",
                "en": "Choo-choo, the train goes down the track"
              },
              {
                "ko": "소방차는 삐뽀삐뽀",
                "en": "Fire truck goes wee-oo, wee-oo"
              },
              {
                "ko": "버스는 부릉부릉 사람 싣고",
                "en": "Bus goes vroom-vroom, carrying people"
              },
              {
                "ko": "어디든 데려가요",
                "en": "Taking us here and there"
              }
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              {
                "ko": "부릉부릉 탈것 친구들",
                "en": "Vroom-vroom vehicle friends"
              },
              {
                "ko": "손으로 운전해요",
                "en": "Steer with your hands"
              },
              {
                "ko": "빨간 불 멈춰 서고",
                "en": "Red light — stop and wait"
              },
              {
                "ko": "초록 불 출발",
                "en": "Green light — let's go!"
              }
            ]
          },
          {
            "tag": "Verse",
            "lines": [
              {
                "ko": "비행기 슈우우 하늘 높이",
                "en": "Airplane goes whoosh, high in the sky"
              },
              {
                "ko": "배는 뱃고동 뿌우우",
                "en": "Ship blows its horn, toot-toot!"
              },
              {
                "ko": "자전거 따르릉 종을 울려",
                "en": "Bicycle rings its bell, ding-ding"
              },
              {
                "ko": "신나게 달려요",
                "en": "Riding happily along"
              }
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              {
                "ko": "부릉부릉 탈것 친구들",
                "en": "Vroom-vroom vehicle friends"
              },
              {
                "ko": "손으로 운전해요",
                "en": "Steer with your hands"
              },
              {
                "ko": "빨간 불 멈춰 서고",
                "en": "Red light — stop and wait"
              },
              {
                "ko": "초록 불 출발",
                "en": "Green light — let's go!"
              }
            ]
          }
        ],
        "timesEn": [
          7.96,
          10.56,
          13.08,
          15.6,
          18.0,
          20.1,
          21.84,
          24.26,
          26.06,
          28.72,
          30.64,
          32.86,
          35.54,
          37.82,
          39.9,
          42.08
        ]
      },
      {
        "id": "seasons",
        "emoji": "🌸",
        "title": {
          "ko": "사계절 꽃바람",
          "en": "Four Seasons Flower Breeze"
        },
        "situation": {
          "ko": "사계절 꽃바람",
          "en": "Four Seasons"
        },
        "cover": "assets/cover_fun_seasons.webp",
        "coverAlt": {
          "ko": "봄 벚꽃, 여름 해바라기, 가을 단풍, 겨울 눈이 어우러진 풍경",
          "en": "Spring cherry blossoms, summer sunflowers, autumn leaves, and winter snow together"
        },
        "note": {
          "ko": "🌸 사계절 같이 불러요",
          "en": "🌸 Sing through the seasons"
        },
        "audio": {
          "ko": "audio/fun_seasons.mp3",
          "en": "audio/en/fun_seasons.mp3"
        },
        "times": [
          6.99,
          10.67,
          13.34,
          16.74,
          19.72,
          23.04,
          26.41,
          29.62,
          33.28,
          36.62,
          39.55,
          null,
          null,
          null,
          null,
          42.86
        ],
        "sections": [
          {
            "tag": "Verse",
            "lines": [
              {
                "ko": "봄에는 벚꽃이 흩날리고",
                "en": "In spring, cherry blossoms flutter down"
              },
              {
                "ko": "여름에는 해바라기 활짝",
                "en": "In summer, sunflowers bloom"
              },
              {
                "ko": "가을에는 단풍잎 빨갛게",
                "en": "In autumn, maple leaves turn red"
              },
              {
                "ko": "겨울에는 눈송이 사뿐",
                "en": "In winter, snowflakes gently fall"
              }
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              {
                "ko": "사계절이 돌고 돌아",
                "en": "Four seasons come and go"
              },
              {
                "ko": "꽃바람 불어와요",
                "en": "A flower breeze blows in"
              },
              {
                "ko": "손에 꽃을 들고",
                "en": "Holding flowers in our hands"
              },
              {
                "ko": "빙글빙글 춤춰요",
                "en": "Spinning round and round we dance"
              }
            ]
          },
          {
            "tag": "Verse",
            "lines": [
              {
                "ko": "봄 여름 가을 겨울",
                "en": "Spring, summer, autumn, winter"
              },
              {
                "ko": "계절 친구 반가워",
                "en": "Hello, season friends!"
              },
              {
                "ko": "나비 따라 폴짝폴짝",
                "en": "Hop, hop after butterflies"
              },
              {
                "ko": "눈사람과 놀아요",
                "en": "Play with the snowman"
              }
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              {
                "ko": "사계절이 돌고 돌아",
                "en": "Four seasons come and go"
              },
              {
                "ko": "꽃바람 불어와요",
                "en": "A flower breeze blows in"
              },
              {
                "ko": "손에 꽃을 들고",
                "en": "Holding flowers in our hands"
              },
              {
                "ko": "빙글빙글 춤춰요",
                "en": "Spinning round and round we dance"
              }
            ]
          }
        ],
        "timesEn": [
          5.64,
          9.7,
          13.0,
          16.0,
          18.68,
          21.78,
          25.06,
          28.26,
          32.06,
          34.58,
          38.06,
          40.8,
          43.62,
          46.82,
          50.14,
          53.32
        ]
      },
      {
        "id": "numbers",
        "emoji": "🔢",
        "title": {
          "ko": "하나 둘 셋! 숫자 율동",
          "en": "One, Two, Three! Number Dance"
        },
        "situation": {
          "ko": "숫자 1~10 율동",
          "en": "Numbers 1–10"
        },
        "cover": "assets/cover_fun_numbers.webp",
        "coverAlt": {
          "ko": "1부터 10까지 색색의 숫자 깃발 아래에서 춤추는 아이와 동물들",
          "en": "Kids and animals dancing under colorful number flags from 1 to 10"
        },
        "note": {
          "ko": "🔢 하나 둘 셋! 같이 세요",
          "en": "🔢 One, two, three! Count along"
        },
        "audio": {
          "ko": "audio/fun_numbers.mp3",
          "en": "audio/en/fun_numbers.mp3"
        },
        "times": [
          5.09,
          7.46,
          9.82,
          12.15,
          14.5,
          16.7,
          18.8,
          21.5,
          23.93,
          26.12,
          28.2,
          30.52,
          33.32,
          35.61,
          38.04,
          40.34
        ],
        "sections": [
          {
            "tag": "Verse",
            "lines": [
              {
                "ko": "하나는 손가락 하나 올리고",
                "en": "One: hold up one finger"
              },
              {
                "ko": "둘은 토끼 귀 두 개",
                "en": "Two: two bunny ears"
              },
              {
                "ko": "셋은 세 번 발 구르기",
                "en": "Three: stomp your feet three times"
              },
              {
                "ko": "넷은 네 번 박수",
                "en": "Four: clap your hands four times"
              }
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              {
                "ko": "하나 둘 셋 넷 다섯",
                "en": "One, two, three, four, five"
              },
              {
                "ko": "손뼉 치며 세어요",
                "en": "Clap along and count"
              },
              {
                "ko": "여섯 일곱 여덟 아홉",
                "en": "Six, seven, eight, nine"
              },
              {
                "ko": "열까지 신나게",
                "en": "Up to ten, happy and loud"
              }
            ]
          },
          {
            "tag": "Verse",
            "lines": [
              {
                "ko": "다섯은 다섯 손가락 펴고",
                "en": "Five: spread five fingers"
              },
              {
                "ko": "여섯은 여섯 번 점프",
                "en": "Six: jump six times"
              },
              {
                "ko": "일곱 여덟 노래하고",
                "en": "Seven, eight: sing a song"
              },
              {
                "ko": "아홉 열 크게 안아요",
                "en": "Nine, ten: big, big hugs"
              }
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              {
                "ko": "하나 둘 셋 넷 다섯",
                "en": "One, two, three, four, five"
              },
              {
                "ko": "손뼉 치며 세어요",
                "en": "Clap along and count"
              },
              {
                "ko": "여섯 일곱 여덟 아홉",
                "en": "Six, seven, eight, nine"
              },
              {
                "ko": "열까지 신나게",
                "en": "Up to ten, happy and loud"
              }
            ]
          }
        ],
        "timesEn": [
          7.02,
          9.38,
          11.2,
          13.08,
          15.1,
          16.74,
          18.08,
          20.3,
          25.98,
          27.98,
          29.8,
          33.06,
          36.64,
          39.02,
          40.24,
          42.74
        ]
      },
      {
        "id": "frog",
        "emoji": "🐸",
        "title": {
          "ko": "개굴개굴 폴짝",
          "en": "Ribbit Ribbit Hop"
        },
        "situation": {
          "ko": "개구리 폴짝 비 오는 날",
          "en": "Frogs · Rainy Day"
        },
        "cover": "assets/cover_fun_frog.webp",
        "coverAlt": {
          "ko": "연잎 위를 폴짝폴짝 뛰는 귀여운 개구리들",
          "en": "Cute frogs hopping on lotus leaves"
        },
        "note": {
          "ko": "🐸 폴짝폴짝! 같이 뛰어요",
          "en": "🐸 Hop hop! Let's jump"
        },
        "audio": {
          "ko": "audio/fun_frog.mp3",
          "en": "audio/en/fun_frog.mp3"
        },
        "times": [
          5.42,
          7.78,
          10.42,
          12.74,
          15.39,
          17.78,
          20.08,
          22.82,
          25.42,
          27.91,
          30.19,
          33.22,
          35.39,
          37.76,
          40.21,
          42.8
        ],
        "sections": [
          {
            "tag": "Verse",
            "lines": [
              {
                "ko": "비 오는 날 연못가에",
                "en": "On a rainy day by the pond"
              },
              {
                "ko": "개구리가 개굴개굴",
                "en": "Frogs go ribbit, ribbit"
              },
              {
                "ko": "연잎 위로 폴짝폴짝",
                "en": "Hop, hop onto lotus leaves"
              },
              {
                "ko": "춤을 추고 놀아요",
                "en": "Dancing and playing away"
              }
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              {
                "ko": "개굴개굴 폴짝폴짝",
                "en": "Ribbit, ribbit, hop, hop"
              },
              {
                "ko": "물가에서 신나게",
                "en": "Happy by the water"
              },
              {
                "ko": "손을 모아 헤엄치고",
                "en": "Palms together, swim along"
              },
              {
                "ko": "높이 높이 점프",
                "en": "Jump up, up high"
              }
            ]
          },
          {
            "tag": "Verse",
            "lines": [
              {
                "ko": "빗방울이 톡톡톡",
                "en": "Raindrops go tap, tap, tap"
              },
              {
                "ko": "우산 위에 촉촉",
                "en": "Drip, drop on the umbrella"
              },
              {
                "ko": "개구리도 올챙이도",
                "en": "Frogs and tadpoles too"
              },
              {
                "ko": "다 같이 노래해요",
                "en": "All sing a song together"
              }
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              {
                "ko": "개굴개굴 폴짝폴짝",
                "en": "Ribbit, ribbit, hop, hop"
              },
              {
                "ko": "물가에서 신나게",
                "en": "Happy by the water"
              },
              {
                "ko": "손을 모아 헤엄치고",
                "en": "Palms together, swim along"
              },
              {
                "ko": "높이 높이 점프",
                "en": "Jump up, up high"
              }
            ]
          }
        ],
        "timesEn": [
          8.12,
          11.8,
          13.74,
          16.32,
          18.58,
          20.94,
          22.98,
          25.42,
          27.3,
          29.98,
          32.44,
          34.56,
          36.62,
          39.18,
          41.3,
          43.7
        ],
        "dance": {
          "cues": [
            {
              "action": "frog_1",
              "point": {
                "ko": "비 오는 날 연못가에",
                "en": "On a rainy day by the pond"
              }
            },
            {
              "action": "frog_1",
              "point": {
                "ko": "개구리가 개굴개굴",
                "en": "Frogs go ribbit, ribbit"
              }
            },
            {
              "action": "frog_2",
              "point": {
                "ko": "연잎 위로 폴짝폴짝",
                "en": "Hop, hop onto lotus leaves"
              }
            },
            {
              "action": "frog_2",
              "point": {
                "ko": "춤을 추고 놀아요",
                "en": "Dancing and playing away"
              }
            },
            {
              "action": "frog_3",
              "point": {
                "ko": "개굴개굴 폴짝폴짝",
                "en": "Ribbit, ribbit, hop, hop"
              }
            },
            {
              "action": "frog_3",
              "point": {
                "ko": "물가에서 신나게",
                "en": "Happy by the water"
              }
            },
            {
              "action": "frog_4",
              "point": {
                "ko": "손을 모아 헤엄치고",
                "en": "Palms together, swim along"
              }
            },
            {
              "action": "frog_2",
              "point": {
                "ko": "높이 높이 점프",
                "en": "Jump up, up high"
              }
            },
            {
              "action": "frog_5",
              "point": {
                "ko": "빗방울이 톡톡톡",
                "en": "Raindrops go tap, tap, tap"
              }
            },
            {
              "action": "frog_5",
              "point": {
                "ko": "우산 위에 촉촉",
                "en": "Drip, drop on the umbrella"
              }
            },
            {
              "action": "frog_6",
              "point": {
                "ko": "개구리도 올챙이도",
                "en": "Frogs and tadpoles too"
              }
            },
            {
              "action": "frog_6",
              "point": {
                "ko": "다 같이 노래해요",
                "en": "All sing a song together"
              }
            },
            {
              "action": "frog_3",
              "point": {
                "ko": "개굴개굴 폴짝폴짝",
                "en": "Ribbit, ribbit, hop, hop"
              }
            },
            {
              "action": "frog_3",
              "point": {
                "ko": "물가에서 신나게",
                "en": "Happy by the water"
              }
            },
            {
              "action": "frog_4",
              "point": {
                "ko": "손을 모아 헤엄치고",
                "en": "Palms together, swim along"
              }
            },
            {
              "action": "frog_2",
              "point": {
                "ko": "높이 높이 점프",
                "en": "Jump up, up high"
              }
            }
          ]
        }
      },
      {
        "id": "birthday",
        "emoji": "🎂",
        "title": {
          "ko": "생일 축하해!",
          "en": "Happy Birthday!"
        },
        "situation": {
          "ko": "생일 축하 팡파르",
          "en": "Birthday Party"
        },
        "cover": "assets/cover_fun_birthday.webp",
        "coverAlt": {
          "ko": "촛불 케이크와 풍선으로 가득한 생일 파티",
          "en": "A birthday party full of candle cake and balloons"
        },
        "note": {
          "ko": "🎂 생일 축하해! 같이 불러요",
          "en": "🎂 Happy birthday! Let's sing"
        },
        "audio": {
          "ko": "audio/fun_birthday.mp3",
          "en": "audio/en/fun_birthday.mp3"
        },
        "times": [
          5.77,
          8.58,
          11.23,
          13.92,
          16.24,
          19.23,
          21.91,
          24.92,
          27.25,
          29.89,
          32.54,
          34.88,
          37.57,
          40.58,
          43.24,
          46.24
        ],
        "sections": [
          {
            "tag": "Verse",
            "lines": [
              {
                "ko": "촛불이 반짝반짝 켜졌어요",
                "en": "The candles are shining bright"
              },
              {
                "ko": "생일 축하 노래 불러요",
                "en": "Let's sing the birthday song"
              },
              {
                "ko": "하나 둘 셋 후후 불고",
                "en": "One, two, three — blow, blow"
              },
              {
                "ko": "소원을 빌어요",
                "en": "Make a special wish"
              }
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              {
                "ko": "생일 축하해 축하해",
                "en": "Happy birthday to you!"
              },
              {
                "ko": "오늘의 주인공",
                "en": "You're the star today"
              },
              {
                "ko": "박수 치고 팡파르",
                "en": "Clap your hands, fanfare!"
              },
              {
                "ko": "다 같이 웃어요",
                "en": "Everybody smile"
              }
            ]
          },
          {
            "tag": "Verse",
            "lines": [
              {
                "ko": "선물 상자 활짝 열고",
                "en": "Open the gift box wide"
              },
              {
                "ko": "케이크 한 입 냠냠",
                "en": "One bite of cake, yum-yum"
              },
              {
                "ko": "친구들아 고마워",
                "en": "Thank you, dear friends"
              },
              {
                "ko": "최고의 생일이야",
                "en": "Best birthday ever!"
              }
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              {
                "ko": "생일 축하해 축하해",
                "en": "Happy birthday to you!"
              },
              {
                "ko": "오늘의 주인공",
                "en": "You're the star today"
              },
              {
                "ko": "박수 치고 팡파르",
                "en": "Clap your hands, fanfare!"
              },
              {
                "ko": "다 같이 웃어요",
                "en": "Everybody smile"
              }
            ]
          }
        ],
        "timesEn": [
          5.57,
          8.73,
          11.04,
          13.51,
          15.56,
          18.8,
          21.4,
          24.03,
          26.63,
          29.52,
          31.82,
          34.43,
          36.06,
          39.56,
          42.18,
          44.79
        ],
        "dance": {
          "cues": [
            {
              "action": "birthday_1",
              "point": {
                "ko": "촛불이 반짝반짝 켜졌어요",
                "en": "The candles are shining bright"
              }
            },
            {
              "action": "birthday_1",
              "point": {
                "ko": "생일 축하 노래 불러요",
                "en": "Let's sing the birthday song"
              }
            },
            {
              "action": "birthday_2",
              "point": {
                "ko": "하나 둘 셋 후후 불고",
                "en": "One, two, three — blow, blow"
              }
            },
            {
              "action": "birthday_7",
              "point": {
                "ko": "소원을 빌어요",
                "en": "Make a special wish"
              }
            },
            {
              "action": "birthday_3",
              "point": {
                "ko": "생일 축하해 축하해",
                "en": "Happy birthday to you!"
              }
            },
            {
              "action": "birthday_3",
              "point": {
                "ko": "오늘의 주인공",
                "en": "You're the star today"
              }
            },
            {
              "action": "birthday_4",
              "point": {
                "ko": "박수 치고 팡파르",
                "en": "Clap your hands, fanfare!"
              }
            },
            {
              "action": "birthday_4",
              "point": {
                "ko": "다 같이 웃어요",
                "en": "Everybody smile"
              }
            },
            {
              "action": "birthday_5",
              "point": {
                "ko": "선물 상자 활짝 열고",
                "en": "Open the gift box wide"
              }
            },
            {
              "action": "birthday_5",
              "point": {
                "ko": "케이크 한 입 냠냠",
                "en": "One bite of cake, yum-yum"
              }
            },
            {
              "action": "birthday_6",
              "point": {
                "ko": "친구들아 고마워",
                "en": "Thank you, dear friends"
              }
            },
            {
              "action": "birthday_6",
              "point": {
                "ko": "최고의 생일이야",
                "en": "Best birthday ever!"
              }
            },
            {
              "action": "birthday_3",
              "point": {
                "ko": "생일 축하해 축하해",
                "en": "Happy birthday to you!"
              }
            },
            {
              "action": "birthday_3",
              "point": {
                "ko": "오늘의 주인공",
                "en": "You're the star today"
              }
            },
            {
              "action": "birthday_4",
              "point": {
                "ko": "박수 치고 팡파르",
                "en": "Clap your hands, fanfare!"
              }
            },
            {
              "action": "birthday_4",
              "point": {
                "ko": "다 같이 웃어요",
                "en": "Everybody smile"
              }
            }
          ]
        },
        "lineEnds": [
          8.11,
          10.81,
          13.62,
          15.7,
          18.9,
          21.63,
          24.32,
          26.78,
          29.48,
          32.05,
          34.67,
          36.99,
          40.24,
          42.95,
          45.68,
          48.13
        ],
        "lineEndsEn": [
          8.4,
          10.74,
          13.51,
          15.18,
          18.45,
          21.07,
          23.77,
          26.18,
          29.19,
          31.45,
          34.1,
          36.02,
          39.24,
          41.76,
          44.52,
          46.42
        ],
        "wordTimes": [
          [
            [
              0,
              3,
              5.77,
              6.55
            ],
            [
              4,
              8,
              6.55,
              7.21
            ],
            [
              9,
              13,
              7.21,
              8.11
            ]
          ],
          [
            [
              0,
              2,
              8.58,
              9.18
            ],
            [
              3,
              5,
              9.18,
              9.45
            ],
            [
              6,
              8,
              9.45,
              9.89
            ],
            [
              9,
              12,
              9.89,
              10.81
            ]
          ],
          [
            [
              0,
              2,
              11.23,
              11.57
            ],
            [
              3,
              4,
              11.57,
              12.25
            ],
            [
              5,
              6,
              12.25,
              12.53
            ],
            [
              7,
              9,
              12.53,
              13.09
            ],
            [
              10,
              12,
              13.09,
              13.62
            ]
          ],
          [
            [
              0,
              3,
              13.92,
              14.92
            ],
            [
              4,
              7,
              14.92,
              15.7
            ]
          ],
          [
            [
              0,
              2,
              16.24,
              16.55
            ],
            [
              3,
              6,
              16.55,
              17.69
            ],
            [
              7,
              10,
              17.69,
              18.9
            ]
          ],
          [
            [
              0,
              3,
              19.23,
              20.54
            ],
            [
              4,
              7,
              20.54,
              21.63
            ]
          ],
          [
            [
              0,
              2,
              21.91,
              22.51
            ],
            [
              3,
              5,
              22.51,
              23.23
            ],
            [
              6,
              9,
              23.23,
              24.32
            ]
          ],
          [
            [
              0,
              1,
              24.92,
              25.25
            ],
            [
              2,
              4,
              25.25,
              25.54
            ],
            [
              5,
              8,
              25.54,
              26.78
            ]
          ],
          [
            [
              0,
              2,
              27.25,
              27.75
            ],
            [
              3,
              5,
              27.75,
              28.55
            ],
            [
              6,
              8,
              28.55,
              28.73
            ],
            [
              9,
              11,
              28.73,
              29.48
            ]
          ],
          [
            [
              0,
              3,
              29.89,
              30.14
            ],
            [
              4,
              5,
              30.14,
              31.07
            ],
            [
              6,
              7,
              31.07,
              31.49
            ],
            [
              8,
              10,
              31.49,
              32.05
            ]
          ],
          [
            [
              0,
              4,
              32.54,
              33.88
            ],
            [
              5,
              8,
              33.88,
              34.67
            ]
          ],
          [
            [
              0,
              3,
              34.88,
              35.91
            ],
            [
              4,
              8,
              35.91,
              36.99
            ]
          ],
          [
            [
              0,
              2,
              37.57,
              37.88
            ],
            [
              3,
              6,
              37.88,
              39.05
            ],
            [
              7,
              10,
              39.05,
              40.24
            ]
          ],
          [
            [
              0,
              3,
              40.58,
              41.87
            ],
            [
              4,
              7,
              41.87,
              42.95
            ]
          ],
          [
            [
              0,
              2,
              43.24,
              43.8
            ],
            [
              3,
              5,
              43.8,
              44.51
            ],
            [
              6,
              9,
              44.51,
              45.68
            ]
          ],
          [
            [
              0,
              1,
              46.24,
              46.59
            ],
            [
              2,
              4,
              46.59,
              46.88
            ],
            [
              5,
              8,
              46.88,
              48.13
            ]
          ]
        ],
        "wordTimesEn": [
          [
            [
              0,
              3,
              5.57,
              5.79
            ],
            [
              4,
              11,
              5.79,
              6.39
            ],
            [
              12,
              15,
              6.39,
              7.17
            ],
            [
              16,
              23,
              7.17,
              7.62
            ],
            [
              24,
              30,
              7.62,
              8.4
            ]
          ],
          [
            [
              0,
              5,
              8.73,
              9.08
            ],
            [
              6,
              10,
              9.08,
              9.45
            ],
            [
              11,
              14,
              9.45,
              9.64
            ],
            [
              15,
              23,
              9.64,
              9.95
            ],
            [
              24,
              28,
              9.95,
              10.74
            ]
          ],
          [
            [
              0,
              4,
              11.04,
              11.41
            ],
            [
              5,
              9,
              11.41,
              12.16
            ],
            [
              10,
              15,
              12.16,
              12.66
            ],
            [
              18,
              23,
              12.66,
              12.99
            ],
            [
              24,
              28,
              12.99,
              13.51
            ]
          ],
          [
            [
              0,
              4,
              13.51,
              13.94
            ],
            [
              5,
              6,
              13.94,
              14.3
            ],
            [
              7,
              14,
              14.3,
              14.49
            ],
            [
              15,
              19,
              14.49,
              15.18
            ]
          ],
          [
            [
              0,
              5,
              15.56,
              15.9
            ],
            [
              6,
              14,
              15.9,
              16.73
            ],
            [
              15,
              17,
              16.73,
              17.32
            ],
            [
              18,
              22,
              17.32,
              18.45
            ]
          ],
          [
            [
              0,
              6,
              18.8,
              19.18
            ],
            [
              7,
              10,
              19.18,
              19.46
            ],
            [
              11,
              15,
              19.46,
              19.82
            ],
            [
              16,
              21,
              19.82,
              21.07
            ]
          ],
          [
            [
              0,
              4,
              21.4,
              21.71
            ],
            [
              5,
              9,
              21.71,
              22.1
            ],
            [
              10,
              16,
              22.1,
              22.75
            ],
            [
              17,
              25,
              22.75,
              23.77
            ]
          ],
          [
            [
              0,
              9,
              24.03,
              24.6
            ],
            [
              10,
              15,
              24.6,
              26.18
            ]
          ],
          [
            [
              0,
              4,
              26.63,
              27.12
            ],
            [
              5,
              8,
              27.12,
              27.91
            ],
            [
              9,
              13,
              27.91,
              28.17
            ],
            [
              14,
              17,
              28.17,
              28.46
            ],
            [
              18,
              22,
              28.46,
              29.19
            ]
          ],
          [
            [
              0,
              3,
              29.52,
              29.88
            ],
            [
              4,
              8,
              29.88,
              30.21
            ],
            [
              9,
              11,
              30.21,
              30.38
            ],
            [
              12,
              17,
              30.38,
              30.66
            ],
            [
              18,
              25,
              30.66,
              31.45
            ]
          ],
          [
            [
              0,
              5,
              31.82,
              32.27
            ],
            [
              6,
              10,
              32.27,
              33.02
            ],
            [
              11,
              15,
              33.02,
              33.55
            ],
            [
              16,
              23,
              33.55,
              34.1
            ]
          ],
          [
            [
              0,
              4,
              34.43,
              34.84
            ],
            [
              5,
              13,
              34.84,
              35.27
            ],
            [
              14,
              19,
              35.27,
              36.02
            ]
          ],
          [
            [
              0,
              5,
              36.06,
              36.95
            ],
            [
              6,
              14,
              36.95,
              37.5
            ],
            [
              15,
              17,
              37.5,
              38.09
            ],
            [
              18,
              22,
              38.09,
              39.24
            ]
          ],
          [
            [
              0,
              6,
              39.56,
              39.94
            ],
            [
              7,
              10,
              39.94,
              40.23
            ],
            [
              11,
              15,
              40.23,
              40.57
            ],
            [
              16,
              21,
              40.57,
              41.76
            ]
          ],
          [
            [
              0,
              4,
              42.18,
              42.48
            ],
            [
              5,
              9,
              42.48,
              42.82
            ],
            [
              10,
              16,
              42.82,
              43.45
            ],
            [
              17,
              25,
              43.45,
              44.52
            ]
          ],
          [
            [
              0,
              9,
              44.79,
              45.34
            ],
            [
              10,
              15,
              45.34,
              46.42
            ]
          ]
        ]
      }
    ],
    "lullaby": [
      {
        "id": "stars",
        "emoji": "🌙",
        "title": {
          "ko": "포근한 별빛 자장가",
          "en": "Cozy Starlight Lullaby"
        },
        "situation": {
          "ko": "별빛 자장가",
          "en": "Starlight Lullaby"
        },
        "cover": "assets/card_lullaby.webp",
        "coverAlt": {
          "ko": "웃는 달님과 별이 있는 포근한 밤하늘",
          "en": "A cozy night sky with a smiling moon and stars"
        },
        "note": {
          "ko": "🌙 잘 자요, 꿈나라에서 만나요",
          "en": "🌙 Good night, see you in dreamland"
        },
        "audio": {
          "ko": "audio/lullaby_stars.mp3",
          "en": "audio/en/lullaby_stars.mp3"
        },
        "times": [
          7.86,
          12.06,
          15.59,
          19.55,
          23.74,
          27.54,
          31.3,
          35.02,
          38.75,
          42.53,
          46.24,
          49.99
        ],
        "sections": [
          {
            "tag": "Verse",
            "lines": [
              {
                "ko": "포근한 밤하늘 별빛이 내려와",
                "en": "Starlight falls from the cozy night sky"
              },
              {
                "ko": "구름 위 달님이 살며시 웃어요",
                "en": "The moon smiles softly above the clouds"
              },
              {
                "ko": "바람은 자장가를 불러 주고",
                "en": "The breeze sings a lullaby"
              },
              {
                "ko": "꿈나라 배가 살랑살랑 떠나요",
                "en": "A dreamland boat drifts gently away"
              }
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              {
                "ko": "자장자장 내 사랑 잠이 들어요",
                "en": "Hush-a-bye, my love, fall asleep"
              },
              {
                "ko": "별님도 달님도 너를 지켜봐요",
                "en": "Stars and moon watch over you"
              },
              {
                "ko": "포근한 별빛 속에 꿈을 꾸렴",
                "en": "Dream inside the cozy starlight"
              },
              {
                "ko": "내일 아침 또 만나요",
                "en": "See you again tomorrow morning"
              }
            ]
          },
          {
            "tag": "Verse",
            "lines": [
              {
                "ko": "작은 별 하나 둘 반짝반짝",
                "en": "Little stars twinkle one by one"
              },
              {
                "ko": "고운 꿈 속으로 데려가요",
                "en": "They lead you into sweet dreams"
              },
              {
                "ko": "자장자장 포근한 밤이 와요",
                "en": "Hush-a-bye, the cozy night is here"
              },
              {
                "ko": "내 사랑 잘 자요",
                "en": "My love, sleep tight"
              }
            ]
          }
        ],
        "timesEn": [
          8.48,
          11.89,
          15.38,
          18.54,
          22.31,
          25.65,
          29.19,
          32.54,
          36.29,
          39.29,
          42.89,
          45.93
        ],
        "lineEnds": [
          11.71,
          15.59,
          19.08,
          23.32,
          27.03,
          30.88,
          34.64,
          38.61,
          42.11,
          45.81,
          49.64,
          53.83
        ],
        "lineEndsEn": [
          11.64,
          15.03,
          18.5,
          21.89,
          25.31,
          28.73,
          32.5,
          36.29,
          39.17,
          42.8,
          45.93,
          49.38
        ],
        "wordTimes": [
          [
            [
              0,
              3,
              7.86,
              8.83
            ],
            [
              4,
              7,
              8.83,
              9.74
            ],
            [
              8,
              11,
              9.74,
              10.66
            ],
            [
              12,
              15,
              10.66,
              11.71
            ]
          ],
          [
            [
              0,
              2,
              12.06,
              12.43
            ],
            [
              3,
              4,
              12.43,
              12.79
            ],
            [
              5,
              8,
              12.79,
              13.22
            ],
            [
              9,
              12,
              13.22,
              14.24
            ],
            [
              13,
              16,
              14.24,
              15.59
            ]
          ],
          [
            [
              0,
              3,
              15.59,
              16.3
            ],
            [
              4,
              8,
              16.3,
              17.6
            ],
            [
              9,
              11,
              17.6,
              18.12
            ],
            [
              12,
              14,
              18.12,
              19.08
            ]
          ],
          [
            [
              0,
              3,
              19.55,
              20.12
            ],
            [
              4,
              6,
              20.12,
              20.95
            ],
            [
              7,
              11,
              20.95,
              21.91
            ],
            [
              12,
              15,
              21.91,
              23.32
            ]
          ],
          [
            [
              0,
              4,
              23.74,
              24.62
            ],
            [
              5,
              6,
              24.62,
              25.09
            ],
            [
              7,
              9,
              25.09,
              25.62
            ],
            [
              10,
              12,
              25.62,
              26.12
            ],
            [
              13,
              16,
              26.12,
              27.03
            ]
          ],
          [
            [
              0,
              3,
              27.54,
              28.23
            ],
            [
              4,
              7,
              28.23,
              28.73
            ],
            [
              8,
              10,
              28.73,
              29.41
            ],
            [
              11,
              15,
              29.41,
              30.88
            ]
          ],
          [
            [
              0,
              3,
              31.3,
              32.23
            ],
            [
              4,
              6,
              32.23,
              32.48
            ],
            [
              7,
              9,
              32.48,
              33.18
            ],
            [
              10,
              12,
              33.18,
              33.84
            ],
            [
              13,
              15,
              33.84,
              34.64
            ]
          ],
          [
            [
              0,
              2,
              35.02,
              35.52
            ],
            [
              3,
              5,
              35.52,
              35.94
            ],
            [
              6,
              7,
              35.94,
              36.84
            ],
            [
              8,
              11,
              36.84,
              38.61
            ]
          ],
          [
            [
              0,
              2,
              38.75,
              39.16
            ],
            [
              3,
              4,
              39.16,
              39.76
            ],
            [
              5,
              7,
              39.76,
              40.09
            ],
            [
              8,
              9,
              40.09,
              40.68
            ],
            [
              10,
              14,
              40.68,
              42.11
            ]
          ],
          [
            [
              0,
              2,
              42.53,
              42.65
            ],
            [
              3,
              4,
              42.65,
              43.47
            ],
            [
              5,
              8,
              43.47,
              44.38
            ],
            [
              9,
              13,
              44.38,
              45.81
            ]
          ],
          [
            [
              0,
              4,
              46.24,
              47.22
            ],
            [
              5,
              8,
              47.22,
              48.16
            ],
            [
              9,
              11,
              48.16,
              48.69
            ],
            [
              12,
              14,
              48.69,
              49.64
            ]
          ],
          [
            [
              0,
              1,
              49.99,
              50.33
            ],
            [
              2,
              4,
              50.33,
              51.47
            ],
            [
              5,
              6,
              51.47,
              52.57
            ],
            [
              7,
              9,
              52.57,
              53.83
            ]
          ]
        ],
        "wordTimesEn": [
          [
            [
              0,
              9,
              8.48,
              9.45
            ],
            [
              10,
              15,
              9.45,
              9.83
            ],
            [
              16,
              20,
              9.83,
              9.96
            ],
            [
              21,
              24,
              9.96,
              10.29
            ],
            [
              25,
              29,
              10.29,
              10.6
            ],
            [
              30,
              35,
              10.6,
              11.11
            ],
            [
              36,
              39,
              11.11,
              11.64
            ]
          ],
          [
            [
              0,
              3,
              11.89,
              12.03
            ],
            [
              4,
              8,
              12.03,
              12.39
            ],
            [
              9,
              15,
              12.39,
              12.5
            ],
            [
              16,
              22,
              12.5,
              13.28
            ],
            [
              23,
              28,
              13.28,
              13.72
            ],
            [
              29,
              32,
              13.72,
              14.53
            ],
            [
              33,
              39,
              14.53,
              15.03
            ]
          ],
          [
            [
              0,
              3,
              15.38,
              15.5
            ],
            [
              4,
              10,
              15.5,
              15.91
            ],
            [
              11,
              16,
              15.91,
              17.0
            ],
            [
              17,
              18,
              17.0,
              17.21
            ],
            [
              19,
              26,
              17.21,
              18.5
            ]
          ],
          [
            [
              0,
              1,
              18.54,
              18.76
            ],
            [
              2,
              11,
              18.76,
              19.77
            ],
            [
              12,
              16,
              19.77,
              20.1
            ],
            [
              17,
              23,
              20.1,
              20.59
            ],
            [
              24,
              30,
              20.59,
              20.93
            ],
            [
              31,
              35,
              20.93,
              21.89
            ]
          ],
          [
            [
              0,
              11,
              22.31,
              23.59
            ],
            [
              12,
              14,
              23.59,
              24.01
            ],
            [
              15,
              20,
              24.01,
              24.48
            ],
            [
              21,
              25,
              24.48,
              24.84
            ],
            [
              26,
              32,
              24.84,
              25.31
            ]
          ],
          [
            [
              0,
              5,
              25.65,
              25.8
            ],
            [
              6,
              9,
              25.8,
              26.53
            ],
            [
              10,
              14,
              26.53,
              26.96
            ],
            [
              15,
              20,
              26.96,
              27.39
            ],
            [
              21,
              25,
              27.39,
              27.94
            ],
            [
              26,
              29,
              27.94,
              28.73
            ]
          ],
          [
            [
              0,
              5,
              29.19,
              29.67
            ],
            [
              6,
              12,
              29.67,
              30.36
            ],
            [
              13,
              16,
              30.36,
              30.89
            ],
            [
              17,
              21,
              30.89,
              31.54
            ],
            [
              22,
              31,
              31.54,
              32.5
            ]
          ],
          [
            [
              0,
              3,
              32.54,
              32.8
            ],
            [
              4,
              7,
              32.8,
              33.45
            ],
            [
              8,
              13,
              33.45,
              33.9
            ],
            [
              14,
              22,
              33.9,
              34.75
            ],
            [
              23,
              30,
              34.75,
              36.29
            ]
          ],
          [
            [
              0,
              6,
              36.29,
              36.8
            ],
            [
              7,
              12,
              36.8,
              37.25
            ],
            [
              13,
              20,
              37.25,
              37.58
            ],
            [
              21,
              24,
              37.58,
              38.19
            ],
            [
              25,
              27,
              38.19,
              38.41
            ],
            [
              28,
              31,
              38.41,
              39.17
            ]
          ],
          [
            [
              0,
              4,
              39.29,
              39.55
            ],
            [
              5,
              9,
              39.55,
              39.93
            ],
            [
              10,
              13,
              39.93,
              40.83
            ],
            [
              14,
              18,
              40.83,
              41.23
            ],
            [
              19,
              24,
              41.23,
              42.01
            ],
            [
              25,
              31,
              42.01,
              42.8
            ]
          ],
          [
            [
              0,
              11,
              42.89,
              44.38
            ],
            [
              12,
              15,
              44.38,
              44.57
            ],
            [
              16,
              20,
              44.57,
              44.91
            ],
            [
              21,
              26,
              44.91,
              45.3
            ],
            [
              27,
              29,
              45.3,
              45.55
            ],
            [
              30,
              34,
              45.55,
              45.93
            ]
          ],
          [
            [
              0,
              2,
              45.93,
              46.43
            ],
            [
              3,
              8,
              46.43,
              47.16
            ],
            [
              9,
              14,
              47.16,
              47.95
            ],
            [
              15,
              20,
              47.95,
              49.38
            ]
          ]
        ],
        "dance": {
          "cues": [
            {
              "action": "stars_1",
              "point": {
                "ko": "포근한 밤하늘 별빛이 내려와",
                "en": "Starlight falls from the cozy night sky"
              }
            },
            {
              "action": "stars_1",
              "point": {
                "ko": "구름 위 달님이 살며시 웃어요",
                "en": "The moon smiles softly above the clouds"
              }
            },
            {
              "action": "stars_2",
              "point": {
                "ko": "바람은 자장가를 불러 주고",
                "en": "The breeze sings a lullaby"
              }
            },
            {
              "action": "stars_2",
              "point": {
                "ko": "꿈나라 배가 살랑살랑 떠나요",
                "en": "A dreamland boat drifts gently away"
              }
            },
            {
              "action": "stars_3",
              "point": {
                "ko": "자장자장 내 사랑 잠이 들어요",
                "en": "Hush-a-bye, my love, fall asleep"
              }
            },
            {
              "action": "stars_3",
              "point": {
                "ko": "별님도 달님도 너를 지켜봐요",
                "en": "Stars and moon watch over you"
              }
            },
            {
              "action": "stars_4",
              "point": {
                "ko": "포근한 별빛 속에 꿈을 꾸렴",
                "en": "Dream inside the cozy starlight"
              }
            },
            {
              "action": "stars_4",
              "point": {
                "ko": "내일 아침 또 만나요",
                "en": "See you again tomorrow morning"
              }
            },
            {
              "action": "stars_5",
              "point": {
                "ko": "작은 별 하나 둘 반짝반짝",
                "en": "Little stars twinkle one by one"
              }
            },
            {
              "action": "stars_5",
              "point": {
                "ko": "고운 꿈 속으로 데려가요",
                "en": "They lead you into sweet dreams"
              }
            },
            {
              "action": "stars_6",
              "point": {
                "ko": "자장자장 포근한 밤이 와요",
                "en": "Hush-a-bye, the cozy night is here"
              }
            },
            {
              "action": "stars_6",
              "point": {
                "ko": "내 사랑 잘 자요",
                "en": "My love, sleep tight"
              }
            }
          ]
        }
      },
      {
        "id": "moon",
        "emoji": "🌛",
        "title": {
          "ko": "달님 코코",
          "en": "Moon's Cozy Sleep"
        },
        "situation": {
          "ko": "달님 코코 재우기",
          "en": "Moon Lullaby"
        },
        "cover": "assets/cover_lullaby_moon.webp",
        "coverAlt": {
          "ko": "구름 베개에 누워 잠든 웃는 달님",
          "en": "A smiling moon asleep on a cloud pillow"
        },
        "note": {
          "ko": "🌛 달님도 코코 잠들어요",
          "en": "🌛 The moon is sleeping too"
        },
        "audio": {
          "ko": "audio/lullaby_moon.mp3",
          "en": "audio/en/lullaby_moon.mp3"
        },
        "times": [
          6.94,
          10.66,
          13.99,
          17.72,
          21.66,
          25.1,
          27.9,
          31.62,
          34.62,
          38.52,
          42.22,
          45.97
        ],
        "sections": [
          {
            "tag": "Verse",
            "lines": [
              {
                "ko": "달님은 밤마다 코코 잠들어",
                "en": "Every night the moon falls fast asleep"
              },
              {
                "ko": "구름을 베개로 삼고서",
                "en": "Using a cloud as a pillow"
              },
              {
                "ko": "별 친구 노래에 잠이 들어요",
                "en": "Lulled by the star friends' song"
              },
              {
                "ko": "새근새근 꿈을 꿔요",
                "en": "Breathing softly, dreaming away"
              }
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              {
                "ko": "자장자장 달님 코코",
                "en": "Hush-a-bye, cozy moon"
              },
              {
                "ko": "편안히 잠이 들어요",
                "en": "Sleep peacefully tonight"
              },
              {
                "ko": "내일 밤 또 만나요",
                "en": "See you again tomorrow night"
              },
              {
                "ko": "잘 자요 달님",
                "en": "Good night, dear moon"
              }
            ]
          },
          {
            "tag": "Verse",
            "lines": [
              {
                "ko": "별님이 살며시 담요를 덮고",
                "en": "The stars tuck in a blanket"
              },
              {
                "ko": "바람은 자장가 불러요",
                "en": "The breeze sings a lullaby"
              },
              {
                "ko": "달님의 꿈에는 웃음꽃 피어",
                "en": "In the moon's dream, smiling flowers bloom"
              },
              {
                "ko": "반짝반짝 빛나요",
                "en": "Twinkling, twinkling bright"
              }
            ]
          }
        ],
        "timesEn": [
          3.28,
          10.64,
          13.54,
          16.98,
          20.4,
          23.6,
          26.86,
          30.56,
          33.52,
          38.46,
          40.88,
          44.76
        ]
      },
      {
        "id": "cloudblanket",
        "emoji": "☁️",
        "title": {
          "ko": "구름 이불 덮어 줄게",
          "en": "I'll Tuck You In with a Cloud Blanket"
        },
        "situation": {
          "ko": "구름 이불",
          "en": "Cloud Blanket"
        },
        "cover": "assets/cover_lullaby_cloudblanket.webp",
        "coverAlt": {
          "ko": "솜사탕 구름 이불을 덮고 잠든 별과 아이",
          "en": "Stars and a child asleep under a cotton-candy cloud blanket"
        },
        "note": {
          "ko": "☁️ 구름처럼 포근하게",
          "en": "☁️ Cozy as a cloud"
        },
        "audio": {
          "ko": "audio/lullaby_cloudblanket.mp3",
          "en": "audio/en/lullaby_cloudblanket.mp3"
        },
        "times": [
          8.04,
          11.42,
          15.01,
          20.81,
          25.48,
          28.28,
          32.39,
          36.24,
          40.81,
          44.83,
          48.78,
          null
        ],
        "sections": [
          {
            "tag": "Verse",
            "lines": [
              {
                "ko": "솜사탕 같은 구름 이불",
                "en": "A cloud blanket like cotton candy"
              },
              {
                "ko": "하늘에서 소곤소곤 내려와",
                "en": "Comes whispering down from the sky"
              },
              {
                "ko": "내 어깨를 포근하게 덮어 주고",
                "en": "Tucks my shoulders in warmly"
              },
              {
                "ko": "살랑살랑 잠이 와요",
                "en": "Gently, sleep comes drifting in"
              }
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              {
                "ko": "구름 이불 덮어 줄게",
                "en": "I'll tuck you in with a cloud blanket"
              },
              {
                "ko": "걱정 없이 잘 자렴",
                "en": "Sleep tight, no worries now"
              },
              {
                "ko": "달빛이 노래하고",
                "en": "Moonlight sings a song"
              },
              {
                "ko": "별이 지켜 봐요",
                "en": "And the stars watch over you"
              }
            ]
          },
          {
            "tag": "Verse",
            "lines": [
              {
                "ko": "바람이 커튼을 살짝 걷고",
                "en": "The breeze lifts the curtain a little"
              },
              {
                "ko": "꿈나라 문을 열어요",
                "en": "And opens the door to dreamland"
              },
              {
                "ko": "엄마의 자장가 따라가면",
                "en": "Follow mom's lullaby"
              },
              {
                "ko": "어느새 새근새근",
                "en": "And before you know it, fast asleep"
              }
            ]
          }
        ],
        "timesEn": [
          0.05,
          10.58,
          14.52,
          17.2,
          21.3,
          24.96,
          28.26,
          31.28,
          34.88,
          38.36,
          42.38,
          46.14
        ],
        "dance": {
          "cues": [
            {
              "action": "cloudblanket_1",
              "point": {
                "ko": "솜사탕 같은 구름 이불",
                "en": "A cloud blanket like cotton candy"
              }
            },
            {
              "action": "cloudblanket_1",
              "point": {
                "ko": "하늘에서 소곤소곤 내려와",
                "en": "Comes whispering down from the sky"
              }
            },
            {
              "action": "cloudblanket_2",
              "point": {
                "ko": "내 어깨를 포근하게 덮어 주고",
                "en": "Tucks my shoulders in warmly"
              }
            },
            {
              "action": "cloudblanket_2",
              "point": {
                "ko": "살랑살랑 잠이 와요",
                "en": "Gently, sleep comes drifting in"
              }
            },
            {
              "action": "cloudblanket_3",
              "point": {
                "ko": "구름 이불 덮어 줄게",
                "en": "I'll tuck you in with a cloud blanket"
              }
            },
            {
              "action": "cloudblanket_3",
              "point": {
                "ko": "걱정 없이 잘 자렴",
                "en": "Sleep tight, no worries now"
              }
            },
            {
              "action": "cloudblanket_4",
              "point": {
                "ko": "달빛이 노래하고",
                "en": "Moonlight sings a song"
              }
            },
            {
              "action": "cloudblanket_4",
              "point": {
                "ko": "별이 지켜 봐요",
                "en": "And the stars watch over you"
              }
            },
            {
              "action": "cloudblanket_5",
              "point": {
                "ko": "바람이 커튼을 살짝 걷고",
                "en": "The breeze lifts the curtain a little"
              }
            },
            {
              "action": "cloudblanket_5",
              "point": {
                "ko": "꿈나라 문을 열어요",
                "en": "And opens the door to dreamland"
              }
            },
            {
              "action": "cloudblanket_6",
              "point": {
                "ko": "엄마의 자장가 따라가면",
                "en": "Follow mom's lullaby"
              }
            },
            {
              "action": "cloudblanket_6",
              "point": {
                "ko": "어느새 새근새근",
                "en": "And before you know it, fast asleep"
              }
            }
          ]
        }
      },
      {
        "id": "bear",
        "emoji": "🐻",
        "title": {
          "ko": "아기 곰의 겨울잠",
          "en": "Baby Bear's Winter Sleep"
        },
        "situation": {
          "ko": "아기 곰의 겨울잠",
          "en": "Winter Sleep"
        },
        "cover": "assets/cover_lullaby_bear.webp",
        "coverAlt": {
          "ko": "눈 덮인 굴에서 꿀 꿈을 꾸며 잠든 아기 곰",
          "en": "A baby bear asleep in a snow-covered den, dreaming of honey"
        },
        "note": {
          "ko": "🐻 봄이 오면 만나요",
          "en": "🐻 See you in spring"
        },
        "audio": {
          "ko": "audio/lullaby_bear.mp3",
          "en": "audio/en/lullaby_bear.mp3"
        },
        "times": [
          6.91,
          10.7,
          14.57,
          18.62,
          22.62,
          25.14,
          27.02,
          30.62,
          33.43,
          36.5,
          39.8,
          42.26
        ],
        "sections": [
          {
            "tag": "Verse",
            "lines": [
              {
                "ko": "하얀 눈이 소복소복 내려와",
                "en": "Soft white snow falls and falls"
              },
              {
                "ko": "숲속 굴을 따뜻하게 덮어요",
                "en": "Warmly covering the forest den"
              },
              {
                "ko": "아기 곰은 꿀 냄새 꿈을 꾸며",
                "en": "Baby bear dreams of honey's sweet smell"
              },
              {
                "ko": "겨울잠을 자요",
                "en": "Sleeping through the winter"
              }
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              {
                "ko": "자장자장 아기 곰",
                "en": "Hush-a-bye, baby bear"
              },
              {
                "ko": "봄이 오면 만나요",
                "en": "See you when spring arrives"
              },
              {
                "ko": "꿀단지도 꿈속에서",
                "en": "Even honey pots in your dreams"
              },
              {
                "ko": "냠냠 먹고 자요",
                "en": "Yum-yum, eating and sleeping"
              }
            ]
          },
          {
            "tag": "Verse",
            "lines": [
              {
                "ko": "다람쥐도 잠이 들고",
                "en": "The squirrels are fast asleep"
              },
              {
                "ko": "고슴도치도 쿨쿨",
                "en": "Hedgehogs snore, coo-coo"
              },
              {
                "ko": "눈 덮인 숲이 조용해요",
                "en": "The snowy forest is quiet"
              },
              {
                "ko": "모두 잘 자요",
                "en": "Everyone, good night"
              }
            ]
          }
        ],
        "timesEn": [
          6.46,
          10.32,
          13.58,
          16.98,
          20.72,
          23.6,
          26.86,
          30.9,
          34.02,
          37.58,
          41.24,
          44.56
        ]
      },
      {
        "id": "forest",
        "emoji": "🌲",
        "title": {
          "ko": "숲속 밤바람 자장가",
          "en": "Forest Night Breeze Lullaby"
        },
        "situation": {
          "ko": "숲속 밤바람",
          "en": "Forest Breeze"
        },
        "cover": "assets/cover_lullaby_forest.webp",
        "coverAlt": {
          "ko": "반딧불과 달빛이 비치는 조용한 밤 숲",
          "en": "A quiet night forest glowing with fireflies and moonlight"
        },
        "note": {
          "ko": "🌲 바람이 자장가를 불러요",
          "en": "🌲 The breeze sings a lullaby"
        },
        "audio": {
          "ko": "audio/lullaby_forest.mp3",
          "en": "audio/en/lullaby_forest.mp3"
        },
        "times": [
          7.38,
          11.13,
          14.65,
          18.53,
          23.63,
          26.2,
          29.28,
          33.42,
          36.74,
          39.68,
          43.17,
          47.24
        ],
        "sections": [
          {
            "tag": "Verse",
            "lines": [
              {
                "ko": "숲속을 지나는 밤바람이",
                "en": "The night breeze passing through the forest"
              },
              {
                "ko": "나뭇잎에 속삭여요",
                "en": "Whispers softly to the leaves"
              },
              {
                "ko": "사르르르 스르르르",
                "en": "Shhhh, rustle, hush now"
              },
              {
                "ko": "자장가를 불러요",
                "en": "Singing a lullaby"
              }
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              {
                "ko": "숲속 밤바람 자장가",
                "en": "Forest night breeze lullaby"
              },
              {
                "ko": "포근하게 불어와",
                "en": "Blowing soft and warm"
              },
              {
                "ko": "나뭇잎도 풀벌레도",
                "en": "Leaves and little bugs"
              },
              {
                "ko": "모두 잠이 들어요",
                "en": "All fall fast asleep"
              }
            ]
          },
          {
            "tag": "Verse",
            "lines": [
              {
                "ko": "부엉이 눈을 감고",
                "en": "The owl closes its eyes"
              },
              {
                "ko": "여우도 웅크려 자요",
                "en": "The fox curls up to sleep"
              },
              {
                "ko": "초록 숲이 숨을 쉬어요",
                "en": "The green forest takes a breath"
              },
              {
                "ko": "고요한 밤이에요",
                "en": "It's a quiet, peaceful night"
              }
            ]
          }
        ],
        "dance": {
          "cues": [
            {
              "action": "lull_forest_1",
              "point": {
                "ko": "숲속을 지나는 밤바람이",
                "en": "The night breeze passing through the forest"
              }
            },
            {
              "action": "lull_forest_1",
              "point": {
                "ko": "나뭇잎에 속삭여요",
                "en": "Whispers softly to the leaves"
              }
            },
            {
              "action": "lull_forest_2",
              "point": {
                "ko": "사르르르 스르르르",
                "en": "Shhhh, rustle, hush now"
              }
            },
            {
              "action": "lull_forest_2",
              "point": {
                "ko": "자장가를 불러요",
                "en": "Singing a lullaby"
              }
            },
            {
              "action": "lull_forest_3",
              "point": {
                "ko": "숲속 밤바람 자장가",
                "en": "Forest night breeze lullaby"
              }
            },
            {
              "action": "lull_forest_3",
              "point": {
                "ko": "포근하게 불어와",
                "en": "Blowing soft and warm"
              }
            },
            {
              "action": "lull_forest_4",
              "point": {
                "ko": "나뭇잎도 풀벌레도",
                "en": "Leaves and little bugs"
              }
            },
            {
              "action": "lull_forest_4",
              "point": {
                "ko": "모두 잠이 들어요",
                "en": "All fall fast asleep"
              }
            },
            {
              "action": "lull_forest_5",
              "point": {
                "ko": "부엉이 눈을 감고",
                "en": "The owl closes its eyes"
              }
            },
            {
              "action": "lull_forest_6",
              "point": {
                "ko": "여우도 웅크려 자요",
                "en": "The fox curls up to sleep"
              }
            },
            {
              "action": "lull_forest_6",
              "point": {
                "ko": "초록 숲이 숨을 쉬어요",
                "en": "The green forest takes a breath"
              }
            },
            {
              "action": "lull_forest_6",
              "point": {
                "ko": "고요한 밤이에요",
                "en": "It's a quiet, peaceful night"
              }
            }
          ]
        },
        "timesEn": [
          0.92,
          10.06,
          13.4,
          16.46,
          18.54,
          23.02,
          25.42,
          28.78,
          33.18,
          37.12,
          39.4,
          43.62
        ]
      },
      {
        "id": "waves",
        "emoji": "🌊",
        "title": {
          "ko": "파도 소리 꿈나라",
          "en": "Wave Sounds, Dreamland"
        },
        "situation": {
          "ko": "파도 소리 꿈나라",
          "en": "Ocean Waves"
        },
        "cover": "assets/cover_lullaby_waves.webp",
        "coverAlt": {
          "ko": "달빛 아래 잔잔한 파도와 꿈나라 배",
          "en": "Calm waves under moonlight and a dreamland boat"
        },
        "note": {
          "ko": "🌊 사알랑 사알랑 파도 소리",
          "en": "🌊 Swish, swish, ocean waves"
        },
        "audio": {
          "ko": "audio/lullaby_waves.mp3",
          "en": "audio/en/lullaby_waves.mp3"
        },
        "times": [
          9.44,
          14.01,
          18.53,
          23.02,
          27.5,
          32.05,
          35.02,
          41.07,
          45.51,
          null,
          null,
          null
        ],
        "sections": [
          {
            "tag": "Verse",
            "lines": [
              {
                "ko": "사알랑 사알랑 파도 소리",
                "en": "Swish, swish, go the gentle waves"
              },
              {
                "ko": "모래사장 쓸어 주고",
                "en": "Sweeping across the sandy shore"
              },
              {
                "ko": "달빛이 반짝이는 바다 위로",
                "en": "Over the moonlit, sparkling sea"
              },
              {
                "ko": "꿈나라 배가 떠요",
                "en": "A dreamland boat sets sail"
              }
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              {
                "ko": "파도 소리 자장가",
                "en": "The waves sing a lullaby"
              },
              {
                "ko": "살랑살랑 불어와",
                "en": "Blowing gently in"
              },
              {
                "ko": "고래 등에 기대어서",
                "en": "Leaning on a whale's back"
              },
              {
                "ko": "깊은 꿈을 꿔요",
                "en": "Into deep, deep dreams"
              }
            ]
          },
          {
            "tag": "Verse",
            "lines": [
              {
                "ko": "별똥별 하나 둘 떨어지고",
                "en": "Shooting stars fall one by one"
              },
              {
                "ko": "조개가 노래해요",
                "en": "The seashells sing a song"
              },
              {
                "ko": "내일 아침 해가 뜨면",
                "en": "When the morning sun rises tomorrow"
              },
              {
                "ko": "또 만나요 바다",
                "en": "See you again, dear sea"
              }
            ]
          }
        ],
        "timesEn": [
          7.09,
          10.8,
          14.44,
          17.72,
          21.34,
          24.99,
          28.52,
          31.14,
          35.38,
          38.78,
          42.47,
          45.76
        ],
        "lineEnds": [
          13.28,
          16.89,
          22.41,
          26.1,
          31.52,
          35.02,
          40.79,
          44.29,
          49.3,
          null,
          null,
          null
        ],
        "lineEndsEn": [
          10.1,
          13.51,
          17.24,
          20.27,
          24.4,
          27.13,
          31.12,
          33.98,
          38.36,
          41.03,
          45.39,
          48.01
        ],
        "wordTimes": [
          [
            [
              0,
              3,
              9.44,
              10.61
            ],
            [
              4,
              7,
              10.61,
              11.75
            ],
            [
              8,
              10,
              11.75,
              12.16
            ],
            [
              11,
              13,
              12.16,
              13.28
            ]
          ],
          [
            [
              0,
              4,
              14.01,
              15.24
            ],
            [
              5,
              7,
              15.24,
              15.84
            ],
            [
              8,
              10,
              15.84,
              16.89
            ]
          ],
          [
            [
              0,
              3,
              18.53,
              19.64
            ],
            [
              4,
              8,
              19.64,
              20.8
            ],
            [
              9,
              11,
              20.8,
              21.52
            ],
            [
              12,
              14,
              21.52,
              22.41
            ]
          ],
          [
            [
              0,
              3,
              23.02,
              23.8
            ],
            [
              4,
              6,
              23.8,
              24.55
            ],
            [
              7,
              9,
              24.55,
              26.1
            ]
          ],
          [
            [
              0,
              2,
              27.5,
              28.29
            ],
            [
              3,
              5,
              28.29,
              29.07
            ],
            [
              6,
              9,
              29.07,
              31.52
            ]
          ],
          [
            [
              0,
              4,
              32.05,
              34.27
            ],
            [
              5,
              8,
              34.27,
              35.02
            ]
          ],
          [
            [
              0,
              2,
              35.02,
              37.66
            ],
            [
              3,
              5,
              37.66,
              38.73
            ],
            [
              6,
              10,
              38.73,
              40.79
            ]
          ],
          [
            [
              0,
              2,
              41.07,
              42.13
            ],
            [
              3,
              5,
              42.13,
              42.9
            ],
            [
              6,
              8,
              42.9,
              44.29
            ]
          ],
          [
            [
              0,
              3,
              45.51,
              46.57
            ],
            [
              4,
              6,
              46.57,
              47.22
            ],
            [
              7,
              8,
              47.22,
              47.69
            ],
            [
              9,
              13,
              47.69,
              49.3
            ]
          ],
          null,
          null,
          null
        ],
        "wordTimesEn": [
          [
            [
              0,
              6,
              7.09,
              7.75
            ],
            [
              7,
              13,
              7.75,
              8.29
            ],
            [
              14,
              16,
              8.29,
              8.79
            ],
            [
              17,
              20,
              8.79,
              8.97
            ],
            [
              21,
              27,
              8.97,
              9.4
            ],
            [
              28,
              33,
              9.4,
              10.1
            ]
          ],
          [
            [
              0,
              8,
              10.8,
              11.18
            ],
            [
              9,
              15,
              11.18,
              11.67
            ],
            [
              16,
              19,
              11.67,
              12.5
            ],
            [
              20,
              25,
              12.5,
              12.99
            ],
            [
              26,
              31,
              12.99,
              13.51
            ]
          ],
          [
            [
              0,
              4,
              14.44,
              14.88
            ],
            [
              5,
              8,
              14.88,
              14.98
            ],
            [
              9,
              17,
              14.98,
              15.81
            ],
            [
              18,
              27,
              15.81,
              16.39
            ],
            [
              28,
              31,
              16.39,
              17.24
            ]
          ],
          [
            [
              0,
              1,
              17.72,
              17.82
            ],
            [
              2,
              11,
              17.82,
              18.78
            ],
            [
              12,
              16,
              18.78,
              19.07
            ],
            [
              17,
              21,
              19.07,
              19.7
            ],
            [
              22,
              26,
              19.7,
              20.27
            ]
          ],
          [
            [
              0,
              3,
              21.34,
              21.5
            ],
            [
              4,
              9,
              21.5,
              22.26
            ],
            [
              10,
              14,
              22.26,
              23.07
            ],
            [
              15,
              16,
              23.07,
              23.36
            ],
            [
              17,
              24,
              23.36,
              24.4
            ]
          ],
          [
            [
              0,
              7,
              24.99,
              25.76
            ],
            [
              8,
              14,
              25.76,
              26.41
            ],
            [
              15,
              17,
              26.41,
              27.13
            ]
          ],
          [
            [
              0,
              7,
              28.52,
              29.21
            ],
            [
              8,
              10,
              29.21,
              29.84
            ],
            [
              11,
              12,
              29.84,
              30.1
            ],
            [
              13,
              20,
              30.1,
              30.73
            ],
            [
              21,
              25,
              30.73,
              31.12
            ]
          ],
          [
            [
              0,
              4,
              31.14,
              31.69
            ],
            [
              5,
              10,
              31.69,
              32.86
            ],
            [
              11,
              15,
              32.86,
              33.37
            ],
            [
              16,
              22,
              33.37,
              33.98
            ]
          ],
          [
            [
              0,
              8,
              35.38,
              35.94
            ],
            [
              9,
              14,
              35.94,
              36.4
            ],
            [
              15,
              19,
              36.4,
              37.0
            ],
            [
              20,
              23,
              37.0,
              37.55
            ],
            [
              24,
              26,
              37.55,
              37.72
            ],
            [
              27,
              30,
              37.72,
              38.36
            ]
          ],
          [
            [
              0,
              3,
              38.78,
              38.9
            ],
            [
              4,
              13,
              38.9,
              39.73
            ],
            [
              14,
              18,
              39.73,
              40.11
            ],
            [
              19,
              20,
              40.11,
              40.58
            ],
            [
              21,
              25,
              40.58,
              41.03
            ]
          ],
          [
            [
              0,
              4,
              42.47,
              42.66
            ],
            [
              5,
              8,
              42.66,
              42.98
            ],
            [
              9,
              16,
              42.98,
              43.52
            ],
            [
              17,
              20,
              43.52,
              43.63
            ],
            [
              21,
              26,
              43.63,
              44.61
            ],
            [
              27,
              35,
              44.61,
              45.39
            ]
          ],
          [
            [
              0,
              3,
              45.76,
              45.91
            ],
            [
              4,
              7,
              45.91,
              46.41
            ],
            [
              8,
              14,
              46.41,
              47.02
            ],
            [
              15,
              19,
              47.02,
              47.32
            ],
            [
              20,
              23,
              47.32,
              48.01
            ]
          ]
        ],
        "dance": {
          "cues": [
            {
              "action": "waves_1",
              "point": {
                "ko": "사알랑 사알랑 파도 소리",
                "en": "Swish, swish, go the gentle waves"
              }
            },
            {
              "action": "waves_1",
              "point": {
                "ko": "모래사장 쓸어 주고",
                "en": "Sweeping across the sandy shore"
              }
            },
            {
              "action": "waves_2",
              "point": {
                "ko": "달빛이 반짝이는 바다 위로",
                "en": "Over the moonlit, sparkling sea"
              }
            },
            {
              "action": "waves_2",
              "point": {
                "ko": "꿈나라 배가 떠요",
                "en": "A dreamland boat sets sail"
              }
            },
            {
              "action": "waves_3",
              "point": {
                "ko": "파도 소리 자장가",
                "en": "The waves sing a lullaby"
              }
            },
            {
              "action": "waves_3",
              "point": {
                "ko": "살랑살랑 불어와",
                "en": "Blowing gently in"
              }
            },
            {
              "action": "waves_4",
              "point": {
                "ko": "고래 등에 기대어서",
                "en": "Leaning on a whale's back"
              }
            },
            {
              "action": "waves_4",
              "point": {
                "ko": "깊은 꿈을 꿔요",
                "en": "Into deep, deep dreams"
              }
            },
            {
              "action": "waves_5",
              "point": {
                "ko": "별똥별 하나 둘 떨어지고",
                "en": "Shooting stars fall one by one"
              }
            },
            {
              "action": "waves_5",
              "point": {
                "ko": "조개가 노래해요",
                "en": "The seashells sing a song"
              }
            },
            {
              "action": "waves_6",
              "point": {
                "ko": "내일 아침 해가 뜨면",
                "en": "When the morning sun rises tomorrow"
              }
            },
            {
              "action": "waves_6",
              "point": {
                "ko": "또 만나요 바다",
                "en": "See you again, dear sea"
              }
            }
          ]
        }
      },
      {
        "id": "momhug",
        "emoji": "🤱",
        "title": {
          "ko": "엄마 품 토닥토닥",
          "en": "Mom's Hug, Pat-Pat"
        },
        "situation": {
          "ko": "엄마 품 토닥토닥",
          "en": "Mom's Hug"
        },
        "cover": "assets/cover_lullaby_momhug.webp",
        "coverAlt": {
          "ko": "달빛 드는 방에서 엄마 품에 안겨 잠든 아이",
          "en": "A child asleep in mom's arms in a moonlit room"
        },
        "note": {
          "ko": "🤱 토닥토닥, 내 사랑",
          "en": "🤱 Pat-pat, my love"
        },
        "audio": {
          "ko": "audio/lullaby_momhug.mp3?v=3.2.2",
          "en": "audio/en/lullaby_momhug.mp3?v=3.2.2"
        },
        "times": [
          8.28,
          12.26,
          17.0,
          19.84,
          22.84,
          27.5,
          31.22,
          35.2,
          38.84,
          43.02,
          46.3,
          50.54
        ],
        "sections": [
          {
            "tag": "Verse",
            "lines": [
              {
                "ko": "엄마 품에 포근히 안겨",
                "en": "Snuggled warmly in mom's arms"
              },
              {
                "ko": "따뜻하게 토닥여 줘요",
                "en": "Warmly pat, pat me"
              },
              {
                "ko": "하루 동안 즐거웠던 일",
                "en": "All the happy things from today"
              },
              {
                "ko": "살며시 이야기해요",
                "en": "We whisper to each other"
              }
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              {
                "ko": "엄마 품 토닥토닥",
                "en": "Mom's arms, pat-pat"
              },
              {
                "ko": "사랑해 우리 아가",
                "en": "I love you, my baby"
              },
              {
                "ko": "눈 감고 새근새근",
                "en": "Close your eyes, breathe softly"
              },
              {
                "ko": "좋은 꿈 꾸렴",
                "en": "Sweet dreams now"
              }
            ]
          },
          {
            "tag": "Verse",
            "lines": [
              {
                "ko": "엄마 노래 자장자장",
                "en": "Mom sings hush-a-bye"
              },
              {
                "ko": "방 안 가득 따뜻해요",
                "en": "The room is full of warmth"
              },
              {
                "ko": "내일 아침 또 안아 줘요",
                "en": "Hug me again tomorrow morning"
              },
              {
                "ko": "꼭 약속해요",
                "en": "Promise me, okay?"
              }
            ]
          }
        ],
        "timesEn": [
          7.36,
          10.8,
          14.0,
          17.3,
          21.0,
          23.18,
          27.14,
          30.42,
          34.11,
          36.48,
          40.0,
          44.14
        ],
        "dance": {
          "cues": [
            {
              "action": "momhug_1",
              "point": {
                "ko": "엄마 품에 포근히 안겨",
                "en": "Snuggled warmly in mom's arms"
              }
            },
            {
              "action": "momhug_1",
              "point": {
                "ko": "따뜻하게 토닥여 줘요",
                "en": "Warmly pat, pat me"
              }
            },
            {
              "action": "momhug_2",
              "point": {
                "ko": "하루 동안 즐거웠던 일",
                "en": "All the happy things from today"
              }
            },
            {
              "action": "momhug_2",
              "point": {
                "ko": "살며시 이야기해요",
                "en": "We whisper to each other"
              }
            },
            {
              "action": "momhug_3",
              "point": {
                "ko": "엄마 품 토닥토닥",
                "en": "Mom's arms, pat-pat"
              }
            },
            {
              "action": "momhug_3",
              "point": {
                "ko": "사랑해 우리 아가",
                "en": "I love you, my baby"
              }
            },
            {
              "action": "momhug_4",
              "point": {
                "ko": "눈 감고 새근새근",
                "en": "Close your eyes, breathe softly"
              }
            },
            {
              "action": "momhug_4",
              "point": {
                "ko": "좋은 꿈 꾸렴",
                "en": "Sweet dreams now"
              }
            },
            {
              "action": "momhug_5",
              "point": {
                "ko": "엄마 노래 자장자장",
                "en": "Mom sings hush-a-bye"
              }
            },
            {
              "action": "momhug_5",
              "point": {
                "ko": "방 안 가득 따뜻해요",
                "en": "The room is full of warmth"
              }
            },
            {
              "action": "momhug_6",
              "point": {
                "ko": "내일 아침 또 안아 줘요",
                "en": "Hug me again tomorrow morning"
              }
            },
            {
              "action": "momhug_6",
              "point": {
                "ko": "꼭 약속해요",
                "en": "Promise me, okay?"
              }
            }
          ]
        }
      },
      {
        "id": "firefly",
        "emoji": "✨",
        "title": {
          "ko": "반딧불이 작은 불빛",
          "en": "Firefly's Little Light"
        },
        "situation": {
          "ko": "반딧불이 작은 불빛",
          "en": "Firefly"
        },
        "cover": "assets/cover_lullaby_firefly.webp",
        "coverAlt": {
          "ko": "개울가 풀잎 사이를 반짝이며 날아가는 반딧불이",
          "en": "Fireflies glowing and flying between brook-side grass leaves"
        },
        "note": {
          "ko": "✨ 반딧불이 꿈길을 비춰요",
          "en": "✨ Fireflies light the dream path"
        },
        "audio": {
          "ko": "audio/lullaby_firefly.mp3",
          "en": "audio/en/lullaby_firefly.mp3"
        },
        "times": [
          6.37,
          9.72,
          13.62,
          16.3,
          20.26,
          23.5,
          26.59,
          30.02,
          33.61,
          36.91,
          39.96,
          43.0
        ],
        "sections": [
          {
            "tag": "Verse",
            "lines": [
              {
                "ko": "개울가에 반딧불이",
                "en": "By the brook, a firefly"
              },
              {
                "ko": "작은 불빛 반짝반짝",
                "en": "Twinkles with a little light"
              },
              {
                "ko": "깜빡 깜빡 날아가며",
                "en": "Blinking, blinking as it flies"
              },
              {
                "ko": "길을 알려 줘요",
                "en": "Showing us the way"
              }
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              {
                "ko": "반딧불이 작은 불빛",
                "en": "Firefly's little light"
              },
              {
                "ko": "꿈길을 비춰 줘요",
                "en": "Lights up the dream path"
              },
              {
                "ko": "살랑살랑 날아가면",
                "en": "As it flutters softly away"
              },
              {
                "ko": "꿈나라가 보여요",
                "en": "Dreamland comes into view"
              }
            ]
          },
          {
            "tag": "Verse",
            "lines": [
              {
                "ko": "풀잎 위에 내려앉아",
                "en": "Landing on a blade of grass"
              },
              {
                "ko": "조그맣게 속삭여요",
                "en": "Whispering very softly"
              },
              {
                "ko": "잘 자렴 내 친구야",
                "en": "Sleep tight, my dear friend"
              },
              {
                "ko": "별빛처럼 빛나요",
                "en": "Shining like a star"
              }
            ]
          }
        ],
        "dance": {
          "cues": [
            {
              "action": "lull_firefly_1",
              "point": {
                "ko": "개울가에 반딧불이",
                "en": "By the brook, a firefly"
              }
            },
            {
              "action": "lull_firefly_1",
              "point": {
                "ko": "작은 불빛 반짝반짝",
                "en": "Twinkles with a little light"
              }
            },
            {
              "action": "lull_firefly_2",
              "point": {
                "ko": "깜빡 깜빡 날아가며",
                "en": "Blinking, blinking as it flies"
              }
            },
            {
              "action": "lull_firefly_2",
              "point": {
                "ko": "길을 알려 줘요",
                "en": "Showing us the way"
              }
            },
            {
              "action": "lull_firefly_3",
              "point": {
                "ko": "반딧불이 작은 불빛",
                "en": "Firefly's little light"
              }
            },
            {
              "action": "lull_firefly_3",
              "point": {
                "ko": "꿈길을 비춰 줘요",
                "en": "Lights up the dream path"
              }
            },
            {
              "action": "lull_firefly_4",
              "point": {
                "ko": "살랑살랑 날아가면",
                "en": "As it flutters softly away"
              }
            },
            {
              "action": "lull_firefly_4",
              "point": {
                "ko": "꿈나라가 보여요",
                "en": "Dreamland comes into view"
              }
            },
            {
              "action": "lull_firefly_5",
              "point": {
                "ko": "풀잎 위에 내려앉아",
                "en": "Landing on a blade of grass"
              }
            },
            {
              "action": "lull_firefly_5",
              "point": {
                "ko": "조그맣게 속삭여요",
                "en": "Whispering very softly"
              }
            },
            {
              "action": "lull_firefly_6",
              "point": {
                "ko": "잘 자렴 내 친구야",
                "en": "Sleep tight, my dear friend"
              }
            },
            {
              "action": "lull_firefly_6",
              "point": {
                "ko": "별빛처럼 빛나요",
                "en": "Shining like a star"
              }
            }
          ]
        },
        "timesEn": [
          6.4,
          9.74,
          13.34,
          16.68,
          20.4,
          22.5,
          24.98,
          29.36,
          33.72,
          37.5,
          40.26,
          43.0
        ]
      },
      {
        "id": "train",
        "emoji": "🚂",
        "title": {
          "ko": "기차 타고 꿈나라",
          "en": "Dreamland Train"
        },
        "situation": {
          "ko": "기차 타고 꿈나라",
          "en": "Dream Train"
        },
        "cover": "assets/cover_lullaby_train.webp",
        "coverAlt": {
          "ko": "별빛 선로를 달려 달님 마을로 가는 꿈나라 기차",
          "en": "A dreamland train riding starlight tracks to Moon Village"
        },
        "note": {
          "ko": "🚂 칙칙폭폭, 꿈나라로",
          "en": "🚂 Choo-choo, off to dreamland"
        },
        "audio": {
          "ko": "audio/lullaby_train.mp3",
          "en": "audio/en/lullaby_train.mp3"
        },
        "times": [
          6.0,
          8.68,
          12.3,
          15.65,
          20.41,
          24.03,
          27.62,
          30.44,
          33.59,
          35.84,
          40.0,
          42.7
        ],
        "sections": [
          {
            "tag": "Verse",
            "lines": [
              {
                "ko": "칙칙폭폭 꿈나라 기차",
                "en": "Choo-choo, the dreamland train"
              },
              {
                "ko": "별빛 선로를 달려요",
                "en": "Riding on the starlight track"
              },
              {
                "ko": "구름 역을 지나서",
                "en": "Past the Cloud Station"
              },
              {
                "ko": "달님 마을 도착해요",
                "en": "Arriving at Moon Village"
              }
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              {
                "ko": "기차 타고 꿈나라로",
                "en": "Ride the train to dreamland"
              },
              {
                "ko": "흔들흔들 잘도 가요",
                "en": "Swaying, swaying, off we go"
              },
              {
                "ko": "사탕 나무 지나가고",
                "en": "Passing candy trees"
              },
              {
                "ko": "꿈꾸러기 출발",
                "en": "All little dreamers, depart!"
              }
            ]
          },
          {
            "tag": "Verse",
            "lines": [
              {
                "ko": "창밖에는 반짝이는",
                "en": "Out the window, twinkling"
              },
              {
                "ko": "꿈들이 줄을 서요",
                "en": "Dreams are lining up"
              },
              {
                "ko": "폭신폭신 베개 역에서",
                "en": "At the fluffy Pillow Station"
              },
              {
                "ko": "내려서 쿨쿨",
                "en": "We hop off and snooze"
              }
            ]
          }
        ],
        "timesEn": [
          5.66,
          9.84,
          13.04,
          15.52,
          19.5,
          22.94,
          26.2,
          28.74,
          32.0,
          35.76,
          39.06,
          42.78
        ]
      },
      {
        "id": "sleeptight",
        "emoji": "🛏️",
        "title": {
          "ko": "아침까지 쿨쿨",
          "en": "Sleep Tight Till Morning"
        },
        "situation": {
          "ko": "아침까지 쿨쿨",
          "en": "Sleep Tight"
        },
        "cover": "assets/cover_lullaby_sleeptight.webp",
        "coverAlt": {
          "ko": "달빛 드는 창가 옆 침대에서 곰 인형과 잠든 아이",
          "en": "A child asleep in bed by a moonlit window with a teddy bear"
        },
        "note": {
          "ko": "🛏️ 아침까지 쿨쿨쿨",
          "en": "🛏️ Cozy sleep till morning"
        },
        "audio": {
          "ko": "audio/lullaby_sleeptight.mp3",
          "en": "audio/en/lullaby_sleeptight.mp3"
        },
        "times": [
          5.78,
          9.46,
          13.8,
          16.79,
          21.76,
          25.04,
          26.84,
          30.16,
          33.56,
          37.37,
          41.05,
          44.43
        ],
        "sections": [
          {
            "tag": "Verse",
            "lines": [
              {
                "ko": "오늘 하루 참 즐거웠지",
                "en": "What a lovely day we had"
              },
              {
                "ko": "이제는 잠잘 시간",
                "en": "Now it's time to sleep"
              },
              {
                "ko": "방 안 불을 꺼 주면",
                "en": "When the light goes out"
              },
              {
                "ko": "달빛이 들어와요",
                "en": "Moonlight comes in to play"
              }
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              {
                "ko": "아침까지 쿨쿨쿨",
                "en": "Sleep tight till the morning"
              },
              {
                "ko": "좋은 꿈 꿔요",
                "en": "Sweet dreams to you"
              },
              {
                "ko": "새근새근 숨 쉬는 소리",
                "en": "The soft sound of breathing"
              },
              {
                "ko": "평화로운 밤이에요",
                "en": "It's a peaceful night"
              }
            ]
          },
          {
            "tag": "Verse",
            "lines": [
              {
                "ko": "내일 일어나면 또",
                "en": "When you wake up tomorrow"
              },
              {
                "ko": "신나는 하루가 기다려요",
                "en": "A fun day is waiting for you"
              },
              {
                "ko": "지금은 눈을 감고",
                "en": "Now close your eyes"
              },
              {
                "ko": "꿈나라로 가요",
                "en": "And off to dreamland"
              }
            ]
          }
        ],
        "dance": {
          "cues": [
            {
              "action": "sleep_bed",
              "point": {
                "ko": "오늘 하루 참 즐거웠지",
                "en": "What a lovely day we had"
              }
            },
            {
              "action": "sleep_bed",
              "point": {
                "ko": "이제는 잠잘 시간",
                "en": "Now it's time to sleep"
              }
            },
            {
              "action": "sleep_moon",
              "point": {
                "ko": "방 안 불을 꺼 주면",
                "en": "When the light goes out"
              }
            },
            {
              "action": "sleep_moon",
              "point": {
                "ko": "달빛이 들어와요",
                "en": "Moonlight comes in to play"
              }
            },
            {
              "action": "sleep_dream",
              "point": {
                "ko": "아침까지 쿨쿨쿨",
                "en": "Sleep tight till the morning"
              }
            },
            {
              "action": "sleep_dream",
              "point": {
                "ko": "좋은 꿈 꿔요",
                "en": "Sweet dreams to you"
              }
            },
            {
              "action": "sleep_breath",
              "point": {
                "ko": "새근새근 숨 쉬는 소리",
                "en": "The soft sound of breathing"
              }
            },
            {
              "action": "sleep_breath",
              "point": {
                "ko": "평화로운 밤이에요",
                "en": "It's a peaceful night"
              }
            },
            {
              "action": "sleep_morning",
              "point": {
                "ko": "내일 일어나면 또",
                "en": "When you wake up tomorrow"
              }
            },
            {
              "action": "sleep_morning",
              "point": {
                "ko": "신나는 하루가 기다려요",
                "en": "A fun day is waiting for you"
              }
            },
            {
              "action": "sleep_star",
              "point": {
                "ko": "지금은 눈을 감고",
                "en": "Now close your eyes"
              }
            },
            {
              "action": "sleep_star",
              "point": {
                "ko": "꿈나라로 가요",
                "en": "And off to dreamland"
              }
            }
          ]
        },
        "timesEn": [
          7.6,
          11.38,
          14.02,
          17.7,
          21.04,
          25.42,
          27.98,
          31.46,
          35.94,
          39.24,
          42.48,
          45.48
        ]
      }
    ]
  },
  "lullabyInst": {
    "id": "lullaby30",
    "tracks": [
      {
        "id": "moonlight",
        "title": {
          "ko": "달빛 자장가",
          "en": "Moonlight Lullaby"
        },
        "audio": "audio/lullaby_30min_full.mp3",
        "duration": 1822,
        "cover": "assets/card_lullaby30.webp",
        "alt": {
          "ko": "달빛이 비치는 잔잔한 밤 호수와 별이 빛나는 하늘",
          "en": "A calm night lake under moonlight with a sky full of stars"
        },
        "mood": {
          "ko": "오르골 · 하프 · 부드러운 피아노",
          "en": "Music box · harp · soft piano"
        },
        "desc": {
          "ko": "달빛 아래 조용히 흐르는 30분 연주곡이에요. 가사 없이 오르골과 하프, 부드러운 피아노가 이어져요. 아이가 잠들 때 틀어 주세요.",
          "en": "A 30-minute instrumental lullaby that drifts gently under the moonlight. With no lyrics, a music box, harp, and soft piano play on. Press play at bedtime."
        },
        "movements": [
          {
            "t": 0,
            "time": "0:00",
            "title": {
              "ko": "달빛 오르골",
              "en": "Moonlight Music Box"
            }
          },
          {
            "t": 302,
            "time": "5:02",
            "title": {
              "ko": "구름 펠트 피아노",
              "en": "Cloud Felt Piano"
            }
          },
          {
            "t": 604,
            "time": "10:04",
            "title": {
              "ko": "별빛 하프 아르페지오",
              "en": "Starlight Harp Arpeggio"
            }
          },
          {
            "t": 906,
            "time": "15:06",
            "title": {
              "ko": "포근한 자장가 2절 변주",
              "en": "Cozy Lullaby Variation"
            }
          },
          {
            "t": 1208,
            "time": "20:08",
            "title": {
              "ko": "깊은 밤 느린 현악 패드",
              "en": "Deep Night Slow Strings"
            }
          },
          {
            "t": 1510,
            "time": "25:10",
            "title": {
              "ko": "새벽 잔향 페이드아웃",
              "en": "Dawn Echo Fade-out"
            }
          }
        ]
      },
      {
        "id": "cloudMusicbox",
        "title": {
          "ko": "구름 요람 오르골",
          "en": "Cloud Cradle Music Box"
        },
        "audio": "audio/lullaby_cloud_musicbox_30min.mp3",
        "duration": 1822,
        "cover": "assets/card_lullaby30_sky.webp",
        "alt": {
          "ko": "별이 가득한 밤하늘과 밝게 빛나는 달",
          "en": "A star-filled night sky with a bright glowing moon"
        },
        "mood": {
          "ko": "오르골 · 글로켄슈필 · 셀레스타 · 하프",
          "en": "Music box · glockenspiel · celesta · harp"
        },
        "desc": {
          "ko": "구름 모빌처럼 맑게 흔들리는 30분 연주곡이에요. 가사 없이 오르골과 글로켄슈필, 하프가 반짝이며 이어져요. 아이가 잠들 때 틀어 주세요.",
          "en": "A 30-minute instrumental lullaby that sways like a cloud mobile. With no lyrics, a music box, glockenspiel, and harp sparkle through. Press play at bedtime."
        },
        "movements": [
          {
            "t": 0,
            "time": "0:00",
            "title": {
              "ko": "구름 모빌",
              "en": "Cloud Mobile"
            }
          },
          {
            "t": 302,
            "time": "5:02",
            "title": {
              "ko": "하프 요람",
              "en": "Harp Cradle"
            }
          },
          {
            "t": 604,
            "time": "10:04",
            "title": {
              "ko": "글로켄별",
              "en": "Glocken Stars"
            }
          },
          {
            "t": 906,
            "time": "15:06",
            "title": {
              "ko": "별과 솜사탕",
              "en": "Stars and Cotton Candy"
            }
          },
          {
            "t": 1208,
            "time": "20:08",
            "title": {
              "ko": "고요한 모빌",
              "en": "Quiet Mobile"
            }
          },
          {
            "t": 1510,
            "time": "25:10",
            "title": {
              "ko": "아침 구름",
              "en": "Morning Clouds"
            }
          }
        ]
      },
      {
        "id": "warmNight",
        "title": {
          "ko": "포근한 밤의 피아노",
          "en": "Warm Night Piano"
        },
        "audio": "audio/lullaby_warm_night_piano_30min.mp3",
        "duration": 1823,
        "cover": "assets/card_lullaby30_lake.webp",
        "alt": {
          "ko": "달빛이 잔잔히 번지는 밤 호수와 숲 그림자",
          "en": "A night lake glowing softly with moonlight and dark forest shadows"
        },
        "mood": {
          "ko": "부드러운 피아노 · 첼로 · 현악",
          "en": "Soft piano · cello · strings"
        },
        "desc": {
          "ko": "포근한 밤을 감싸는 30분 연주곡이에요. 가사 없이 부드러운 피아노와 첼로, 현악이 잔잔하게 이어져요. 아이가 잠들 때 틀어 주세요.",
          "en": "A 30-minute instrumental lullaby that wraps a cozy night. With no lyrics, soft piano, cello, and strings flow gently. Press play at bedtime."
        },
        "movements": [
          {
            "t": 0,
            "time": "0:00",
            "title": {
              "ko": "포근한 밤",
              "en": "Cozy Night"
            }
          },
          {
            "t": 302,
            "time": "5:02",
            "title": {
              "ko": "창가의 별빛",
              "en": "Starlight by the Window"
            }
          },
          {
            "t": 604,
            "time": "10:04",
            "title": {
              "ko": "느린 숨결",
              "en": "Slow Breath"
            }
          },
          {
            "t": 906,
            "time": "15:06",
            "title": {
              "ko": "달 아래 산책",
              "en": "Walk Under the Moon"
            }
          },
          {
            "t": 1208,
            "time": "20:08",
            "title": {
              "ko": "깊은 밤 현악",
              "en": "Deep Night Strings"
            }
          },
          {
            "t": 1510,
            "time": "25:10",
            "title": {
              "ko": "새벽 꿈",
              "en": "Dawn Dream"
            }
          }
        ]
      },
      {
        "id": "fireflyGuitar",
        "title": {
          "ko": "숲속 반딧불이 기타 자장가",
          "en": "Firefly Guitar Lullaby"
        },
        "audio": "audio/lullaby_firefly_guitar_30min.mp3",
        "duration": 1820,
        "cover": "assets/card_lullaby30_firefly.webp",
        "alt": {
          "ko": "반딧불이 노랗게 반짝이는 밤 숲과 개울가",
          "en": "A teal night forest around a stream with warm glowing fireflies"
        },
        "mood": {
          "ko": "통기타 · 플루트 · 글로켄슈필",
          "en": "Acoustic guitar · flute · glockenspiel"
        },
        "desc": {
          "ko": "반딧불이 반짝이는 숲속에서 흐르는 30분 연주곡이에요. 가사 없이 통기타와 플루트, 글로켄슈필이 잔잔하게 이어져요. 아이가 잠들 때 틀어 주세요.",
          "en": "A 30-minute instrumental lullaby that drifts through a forest glowing with fireflies. With no lyrics, acoustic guitar, flute, and glockenspiel flow gently. Press play at bedtime."
        },
        "movements": [
          {
            "t": 0,
            "time": "0:00",
            "title": {
              "ko": "숲속 저녁",
              "en": "Forest Evening"
            }
          },
          {
            "t": 301,
            "time": "5:01",
            "title": {
              "ko": "반딧불 산책",
              "en": "Firefly Stroll"
            }
          },
          {
            "t": 603,
            "time": "10:03",
            "title": {
              "ko": "시냇가 기타",
              "en": "Creekside Guitar"
            }
          },
          {
            "t": 904,
            "time": "15:04",
            "title": {
              "ko": "달빛 속삭임",
              "en": "Moonlight Whisper"
            }
          },
          {
            "t": 1206,
            "time": "20:06",
            "title": {
              "ko": "깊은 숲 요람",
              "en": "Deep Forest Cradle"
            }
          },
          {
            "t": 1507,
            "time": "25:07",
            "title": {
              "ko": "새벽 반딧불",
              "en": "Dawn Fireflies"
            }
          }
        ]
      },
      {
        "id": "starlightHarpWaves",
        "title": {
          "ko": "별빛 하프와 밤바다 파도",
          "en": "Starlight Harp and Night Sea Waves"
        },
        "audio": "audio/lullaby_starlight_harp_waves_30min.mp3",
        "duration": 1819,
        "cover": "assets/card_lullaby30_starlight.webp",
        "alt": {
          "ko": "별이 총총한 밤하늘 아래 별빛이 물결에 비치는 고요한 밤바다",
          "en": "A calm night sea reflecting starlight under a starry sky"
        },
        "mood": {
          "ko": "하프 · 셀레스타 · 첼로 · 파도 소리",
          "en": "Harp · celesta · cello · ocean waves"
        },
        "desc": {
          "ko": "별빛이 내리는 밤바다와 잔잔한 파도 소리를 담은 30분 연주곡이에요. 가사 없이 하프와 셀레스타, 첼로가 파도와 어우러져요. 아이가 잠들 때 틀어 주세요.",
          "en": "A 30-minute instrumental lullaby of a starlit night sea and gentle waves. With no lyrics, harp, celesta, and cello blend with the soft ocean waves. Press play at bedtime."
        },
        "movements": [
          {
            "t": 0,
            "time": "0:00",
            "title": {
              "ko": "별빛 하프",
              "en": "Starlight Harp"
            }
          },
          {
            "t": 301,
            "time": "5:01",
            "title": {
              "ko": "파도 소리",
              "en": "Sound of the Waves"
            }
          },
          {
            "t": 603,
            "time": "10:03",
            "title": {
              "ko": "별 내리는 바다",
              "en": "Star-Falling Sea"
            }
          },
          {
            "t": 904,
            "time": "15:04",
            "title": {
              "ko": "셀레스타 별빛",
              "en": "Celesta Starlight"
            }
          },
          {
            "t": 1205,
            "time": "20:05",
            "title": {
              "ko": "고요한 밤바다",
              "en": "Quiet Night Sea"
            }
          },
          {
            "t": 1507,
            "time": "25:07",
            "title": {
              "ko": "새벽의 파도",
              "en": "Dawn Waves"
            }
          }
        ]
      }
    ]
  },
  "i18n": {
    "ko": {
      "doc.title": "우리들의 어린이집 — 어린이집 선생님이 만든 무료 안전동화·동요·자장가 놀이터",
      "brand.name": "우리들의 어린이집",
      "copyright.text": "© 우리들의 어린이집 (kids.hancum.com) | 현직 교사 노하우 기반 자체 창작 콘텐츠입니다.<br>무단 복제, 전재, AI 학습, 상업적 재배포를 금지합니다.",
      "gate.kicker": "✨ 어린이집 선생님의 이야기 놀이터 ✨",
      "gate.title": "우리들의 어린이집",
      "gate.taglineHtml": "어린이집 선생님이 직접 만든<br><b>무료 안전동화·동요·자장가 놀이터</b>",
      "gate.opendoor": "똑똑, 문 열기",
      "gate.openAria": "똑똑, 문 열기",
      "gate.hint": "문을 콕 눌러 주세요!",
      "gate.signature": "“우리 반 아이들과 함께 만든 이야기와 노래만 담았어요.”",
      "intro.badge": "👩‍🏫 어린이집 선생님",
      "intro.line1": "안녕 친구들~",
      "intro.line2": "우리들의 어린이집에 온 걸 환영해요! 오늘은 무엇을 하고 놀까요?",
      "intro.credit": "👩‍🏫 어린이집 선생님이 직접 만든 무료 안전동화·동요·자장가 놀이터",
      "intro.replay": "다시 듣기",
      "intro.go": "놀이하러 가기",
      "hub.home": "대문",
      "hub.homeAria": "대문으로 돌아가기",
      "hub.title": "오늘은 무엇을 하고 놀까요?",
      "hub.credit": "👩‍🏫 어린이집 선생님이 직접 만든 무료 안전동화·동요·자장가 놀이터",
      "hub.teacherBubble": "하나 골라 볼까요?",
      "hub.foot": "카드를 콕 누르면 재미가 쏙쏙!",
      "unit.items": "개",
      "unit.songs": "곡",
      "hub.story.title": "안전동화",
      "hub.story.sub": "11가지 상황 안전동화",
      "hub.safetySong.title": "안전동요",
      "hub.safetySong.sub": "10가지 안전동요",
      "hub.funSong.title": "신나는 동요",
      "hub.funSong.sub": "10곡 신나는 동요",
      "hub.lullaby.title": "꿈나라 동요",
      "hub.lullaby.sub": "10곡 포근한 자장가",
      "hub.lullabyInst.title": "자장가",
      "hub.lullabyInst.sub": "5곡 · 각 30분",
      "hub.lullabyInst.badge": "30분",
      "hub.playroom.title": "놀이방",
      "hub.playroom.sub": "4가지 신나는 놀이",
      "hub.playroom.badge": "4",
      "hub.playroom.aria": "놀이방, 4가지 놀이",
      "hub.routinetimer.title": "생활 루틴 타이머",
      "hub.routinetimer.sub": "6가지 생활 루틴",
      "hub.routinetimer.aria": "생활 루틴 타이머, 6가지 루틴",
      "hub.safetyedu.title": "안전 교육",
      "hub.safetyedu.sub": "겨울 안전·화재 대피 6종",
      "hub.safetyedu.badge": "6종",
      "hub.safetyedu.aria": "안전 교육, 겨울 안전과 화재 대피 6종",
      "hub.coloringwb.title": "색칠 워크북",
      "hub.coloringwb.sub": "워크북 4종 · 71쪽",
      "hub.coloringwb.badge": "71쪽",
      "hub.coloringwb.aria": "색칠 워크북, 워크북 4종 71쪽",
      "nav.hub": "코너",
      "nav.hubAria": "놀이 코너로 돌아가기",
      "list.foot.story": "이야기를 콕 누르면 선생님이 읽어 줘요!",
      "list.foot.song": "노래를 콕 누르면 바로 재생돼요!",
      "list.cornerAria": "{title} 목록",
      "list.cardAria": "{n}번 {situation}, {title}",
      "story.back": "목록",
      "story.backAria": "안전동화 목록으로 돌아가기",
      "story.cat": "안전동화",
      "story.lessonLabel": "안전 약속",
      "story.lessonHtml": "🛡️ <b>{label}</b> · {lesson}",
      "story.prevCut": "◀ 이전",
      "story.prevCutAria": "이전 쪽",
      "story.nextCut": "다음 ▶",
      "story.nextCutAria": "다음 쪽",
      "story.pause": "잠깐 멈춤",
      "story.resume": "이어 듣기",
      "story.replay": "다시 듣기",
      "story.prevItem": "◀ 이전 동화",
      "story.nextItem": "다음 동화 ▶",
      "story.cutAria": "{n}쪽",
      "story.aria": "안전동화 {title}",
      "song.back": "목록",
      "song.backAria": "목록으로 돌아가기",
      "song.prevItem": "◀ 이전 곡",
      "song.nextItem": "다음 곡 ▶",
      "song.restart": "처음",
      "song.playAria": "노래 재생 또는 일시정지",
      "song.progressAria": "노래 진행",
      "song.lyricsAria": "노랫말",
      "song.tapHint": "가사를 콕 누르면 그 줄로 바로 점프해요!",
      "song.defaultNote": "🎵 같이 불러요!",
      "song.aria": "{corner} {title}",
      "section.chorus": "🎵 후렴",
      "section.verse": "🎶 노랫말",
      "repeat.off.short": "1회",
      "repeat.one.short": "한 곡",
      "repeat.all.short": "연속",
      "repeat.off.label": "1회 재생",
      "repeat.one.label": "한 곡 반복",
      "repeat.all.label": "연속 듣기",
      "repeat.aria": "재생 모드: {label}",
      "repeat.toast": "{icon} 재생 모드 · {label}",
      "repeat.nextToast": "다음 곡으로 넘어갈 수 있어요",
      "repeat.endToast": "재생 목록의 끝이에요",
      "tools.sleep": "슬립",
      "tools.sleepAria": "슬립 타이머",
      "tools.lock": "키즈 락",
      "tools.lockAria": "키즈 락 켜기",
      "sleep.title": "슬립 타이머",
      "sleep.off": "끄기",
      "sleep.15": "15분",
      "sleep.30": "30분",
      "sleep.60": "60분",
      "sleep.remaining": "남은 시간",
      "sleep.setToast": "💤 {m}분 뒤에 음악이 꺼져요",
      "sleep.offToast": "슬립 타이머를 껐어요",
      "sleep.doneToast": "💤 슬립 타이머 종료 — 음악을 멈췄어요",
      "lock.title": "화면 잠금 중",
      "lock.hint": "🔒 3초 동안 길게 눌러 잠금 해제",
      "lock.holding": "계속 누르고 있어요…",
      "lock.holdAria": "3초 길게 눌러 잠금 해제",
      "lock.onToast": "🔒 키즈 락이 켜졌어요. 3초 길게 눌러야 풀려요.",
      "lock.offToast": "🔓 키즈 락을 풀었어요.",
      "lock.sub": "3초 길게 누르면 풀려요",
      "showKo.label": "한글 뜻 보기",
      "fallback.badge": "원곡 오디오 · 영어 자막",
      "fallback.title": "영어 음원이 아직 없어 한국어 원곡이 나와요. 가사와 자막은 영어로 표시돼요.",
      "mini.aria": "미니 플레이어",
      "mini.return": "재생 화면으로 돌아가기",
      "mini.playAria": "재생",
      "mini.pauseAria": "일시정지",
      "mini.prevAria": "이전 곡",
      "mini.nextAria": "다음 곡",
      "toast.soundOn": "🔊 소리를 켜 주세요! 재생 버튼을 눌러 주세요.",
      "toast.introSound": "🔊 소리가 잠시 꺼져 있어요. \"다시 듣기\"를 눌러 주세요.",
      "toast.protect": "🔒 우리들의 어린이집 콘텐츠는 무단 복제·저장을 금지합니다.",
      "toast.protectShort": "© 우리들의 어린이집 (kids.hancum.com) — 무단 복제를 금지합니다.",
      "playroom.title": "놀이방",
      "playroom.sub": "4가지 신나는 놀이",
      "playroom.badge": "4가지",
      "playroom.backHub": "허브",
      "playroom.backHubAria": "놀이 코너 허브로 돌아가기",
      "playroom.backGrid": "놀이방",
      "playroom.backGridAria": "놀이방 4가지 코너로 돌아가기",
      "pr.soundboard.title": "사운드 보드",
      "pr.soundboard.sub": "동물·탈것·과일·색깔 발음 놀이",
      "pr.quiz.title": "안전 OX 퀴즈",
      "pr.quiz.sub": "12문제 · 맞히면 스티커!",
      "pr.stickers.title": "칭찬 스티커판",
      "pr.stickers.sub": "모은 스티커를 확인해요",
      "pr.rhythm.title": "리듬·박수 놀이",
      "pr.rhythm.sub": "박수·북·실로폰으로 신나게!",
      "pr.cardAria": "{title}, {sub}",
      "sb.tapHint": "카드를 콕 누르면 발음이 들려요!",
      "sb.toast": "🔊 {ko} · {en}",
      "sb.aria": "{word} 발음 듣기",
      "sb.speaking": "발음 재생 중",
      "quiz.progress": "문제 {i} / {n}",
      "quiz.O": "맞아요 (O)",
      "quiz.X": "아니에요 (X)",
      "quiz.Oshort": "맞아요",
      "quiz.Xshort": "아니에요",
      "quiz.correct": "정답이에요! 🎉",
      "quiz.wrong": "아쉬워요, 틀렸어요!",
      "quiz.explainLabel": "해설",
      "quiz.stickerEarned": "⭐ 칭찬 스티커 +1!",
      "quiz.next": "다음 문제 ▶",
      "quiz.finish": "결과 보기 🎉",
      "quiz.doneTitle": "참 잘했어요!",
      "quiz.score": "{score} / {total} 문제를 맞혔어요",
      "quiz.earned": "이번 놀이에서 받은 스티커 {n}개",
      "quiz.retry": "다시 풀기",
      "quiz.toBoard": "스티커판 보기",
      "quiz.toPlayroom": "놀이방으로",
      "st.count": "모은 스티커 {n}개",
      "st.empty": "아직 스티커가 없어요. 동화·동요를 끝까지 듣거나 OX 퀴즈를 맞혀 보세요!",
      "st.history": "받은 내역",
      "st.reset": "스티커판 초기화",
      "st.resetConfirm": "한 번 더 누르면 모두 지워져요!",
      "st.resetDone": "스티커판을 비웠어요.",
      "st.earnedToast": "⭐ 칭찬 스티커 +1! ({what})",
      "st.type.story": "동화 완청",
      "st.type.song": "동요 완청",
      "st.type.quiz": "OX 퀴즈 정답",
      "st.new": "새 스티커!",
      "rh.tapHint": "박자를 톡톡 눌러 보세요!",
      "rh.play": "따라 해요 ▶",
      "rh.stop": "멈춤 ■",
      "rh.instrumentLabel": "악기 놀이",
      "rh.xyloLabel": "실로폰 음계",
      "rh.chantLabel": "손유희 챈트",
      "rh.beat": "박자",
      "dance.showPicture": "🖼️ 그림 보기",
      "dance.showDance": "💃 율동 보기",
      "dance.hideAria": "율동 영상 대신 그림 보기",
      "dance.showAria": "가사에 맞춘 율동 영상 보기",
      "dance.ready": "준비됐나요? 같이 율동해요!",
      "dance.bubbleAria": "지금 율동 포인트",
      "dance.onToast": "💃 가사에 맞춰 율동 영상을 보여 줘요!",
      "dance.offToast": "🖼️ 그림으로 보기로 바꿨어요",
      "lull.showScene": "🌙 그림 장면 보기",
      "lull.hideAria": "영상 대신 그림 한 장으로 보기",
      "lull.showAria": "가사에 맞춘 그림 장면 보기",
      "lull.onToast": "🌙 가사에 맞춰 그림 장면을 보여 줘요!",
      "lullaby.aria": "자장가 — {title}",
      "lullaby.kicker": "가사 없는 30분 연주곡 5곡",
      "lullaby.tracksLabel": "5곡 · 골라서 들어요",
      "lullaby.tracksAria": "자장가 5곡 선택",
      "lullaby.trackAria": "{title} — {mood}",
      "lullaby.playAria": "「{title}」 재생",
      "lullaby.pauseAria": "「{title}」 일시정지",
      "lullaby.progressAria": "재생 위치",
      "lullaby.repeat": "반복 재생",
      "lullaby.repeatAria": "반복 재생 켜기 또는 끄기",
      "lullaby.repeatOnToast": "🔁 반복 재생을 켰어요 — 30분이 끝나도 다시 이어져요",
      "lullaby.repeatOffToast": "➡️ 반복 재생을 껐어요 — 한 번 재생 후 멈춰요",
      "lullaby.timerLabel": "취침 타이머",
      "lullaby.timerOff": "끄기",
      "lullaby.timer10": "10분",
      "lullaby.timer20": "20분",
      "lullaby.timer30": "30분",
      "lullaby.timerSetToast": "💤 {m}분 뒤에 조용히 멈춰요",
      "lullaby.timerOffToast": "💤 취침 타이머를 껐어요",
      "lullaby.timerDoneToast": "🌙 취침 타이머가 끝나 음악이 조용히 멈췄어요",
      "lullaby.movesLabel": "6개 악장",
      "lullaby.jumpAria": "{n}악장 {title}, {time}로 이동"
    },
    "en": {
      "doc.title": "Our Little Daycare — Free Safety Stories, Songs & Lullabies by a Preschool Teacher",
      "brand.name": "Our Little Daycare",
      "copyright.text": "© Our Little Daycare (kids.hancum.com) | Original content created by a current daycare teacher.<br>Unauthorized copying, reposting, AI training, or commercial redistribution is prohibited.",
      "gate.kicker": "✨ Preschool Teacher's Story Playground ✨",
      "gate.title": "Our Little Daycare",
      "gate.taglineHtml": "Free safety stories, songs, and lullabies<br><b>made by a daycare teacher</b>",
      "gate.opendoor": "Knock, Knock — Open the Door",
      "gate.openAria": "Knock, knock, open the door",
      "gate.hint": "Tap the door gently!",
      "gate.signature": "“Only stories and songs made with my class children.”",
      "intro.badge": "👩‍🏫 Preschool Teacher",
      "intro.line1": "Hello, friends!",
      "intro.line2": "Welcome to Our Little Daycare! What shall we play today?",
      "intro.credit": "👩‍🏫 Free safety stories, songs, and lullabies made by a current daycare teacher",
      "intro.replay": "Listen Again",
      "intro.go": "Let's Play",
      "hub.home": "Home",
      "hub.homeAria": "Back to the front door",
      "hub.title": "What shall we play today?",
      "hub.credit": "👩‍🏫 Free safety stories, songs, and lullabies made by a current daycare teacher",
      "hub.teacherBubble": "Pick one!",
      "hub.foot": "Tap a card for a world of fun!",
      "unit.items": " items",
      "unit.songs": " songs",
      "hub.story.title": "Safety Stories",
      "hub.story.sub": "11 safety stories",
      "hub.safetySong.title": "Safety Songs",
      "hub.safetySong.sub": "10 safety songs",
      "hub.funSong.title": "Fun Songs",
      "hub.funSong.sub": "10 fun action songs",
      "hub.lullaby.title": "Dreamland Songs",
      "hub.lullaby.sub": "10 cozy lullabies",
      "hub.lullabyInst.title": "Lullaby",
      "hub.lullabyInst.sub": "5 tracks · 30 min each",
      "hub.lullabyInst.badge": "30 min",
      "hub.playroom.title": "Playroom",
      "hub.playroom.sub": "4 fun play corners",
      "hub.playroom.badge": "4",
      "hub.playroom.aria": "Playroom, 4 fun corners",
      "hub.routinetimer.title": "Routine Timer",
      "hub.routinetimer.sub": "6 daily routines",
      "hub.routinetimer.aria": "Routine Timer, 6 daily routines",
      "hub.safetyedu.title": "Safety Education",
      "hub.safetyedu.sub": "Winter & fire safety, 6 items",
      "hub.safetyedu.badge": "6",
      "hub.safetyedu.aria": "Safety Education, 6 winter and fire safety printables",
      "hub.coloringwb.title": "Coloring Workbook",
      "hub.coloringwb.sub": "4 workbooks · 71 pages",
      "hub.coloringwb.badge": "71",
      "hub.coloringwb.aria": "Coloring Workbook, 4 workbooks, 71 pages",
      "nav.hub": "Hub",
      "nav.hubAria": "Back to the play hub",
      "list.foot.story": "Tap a story and the teacher reads it to you!",
      "list.foot.song": "Tap a song to play it right away!",
      "list.cornerAria": "{title} list",
      "list.cardAria": "{n}. {situation}, {title}",
      "story.back": "List",
      "story.backAria": "Back to the safety story list",
      "story.cat": "Safety Stories",
      "story.lessonLabel": "Safety Promise",
      "story.lessonHtml": "🛡️ <b>{label}</b> · {lesson}",
      "story.prevCut": "◀ Back",
      "story.prevCutAria": "Previous page",
      "story.nextCut": "Next ▶",
      "story.nextCutAria": "Next page",
      "story.pause": "Pause",
      "story.resume": "Resume",
      "story.replay": "Replay",
      "story.prevItem": "◀ Prev Story",
      "story.nextItem": "Next Story ▶",
      "story.cutAria": "Page {n}",
      "story.aria": "Safety Story: {title}",
      "song.back": "List",
      "song.backAria": "Back to the list",
      "song.prevItem": "◀ Prev Song",
      "song.nextItem": "Next Song ▶",
      "song.restart": "Restart",
      "song.playAria": "Play or pause song",
      "song.progressAria": "Song progress",
      "song.lyricsAria": "Lyrics",
      "song.tapHint": "Tap a lyric line to jump right there!",
      "song.defaultNote": "🎵 Sing along!",
      "song.aria": "{corner}: {title}",
      "section.chorus": "🎵 Chorus",
      "section.verse": "🎶 Lyrics",
      "repeat.off.short": "Once",
      "repeat.one.short": "One",
      "repeat.all.short": "All",
      "repeat.off.label": "Play once",
      "repeat.one.label": "Repeat one",
      "repeat.all.label": "Play all",
      "repeat.aria": "Play mode: {label}",
      "repeat.toast": "{icon} Play mode · {label}",
      "repeat.nextToast": "Moving to the next track",
      "repeat.endToast": "End of the playlist",
      "tools.sleep": "Sleep",
      "tools.sleepAria": "Sleep timer",
      "tools.lock": "Kids Lock",
      "tools.lockAria": "Turn on Kids Lock",
      "sleep.title": "Sleep Timer",
      "sleep.off": "Off",
      "sleep.15": "15 min",
      "sleep.30": "30 min",
      "sleep.60": "60 min",
      "sleep.remaining": "Time left",
      "sleep.setToast": "💤 Music will stop in {m} min",
      "sleep.offToast": "Sleep timer off",
      "sleep.doneToast": "💤 Sleep timer ended — music stopped",
      "lock.title": "Screen Locked",
      "lock.hint": "🔒 Press and hold for 3 seconds to unlock",
      "lock.holding": "Keep holding…",
      "lock.holdAria": "Press and hold 3 seconds to unlock",
      "lock.onToast": "🔒 Kids Lock is on. Hold for 3 seconds to unlock.",
      "lock.offToast": "🔓 Kids Lock unlocked.",
      "lock.sub": "Hold 3 seconds to unlock",
      "showKo.label": "Show Korean",
      "fallback.badge": "원곡 오디오 · 영어 자막",
      "fallback.title": "English audio isn't ready yet, so the original Korean track plays with English lyrics and subtitles.",
      "mini.aria": "Mini player",
      "mini.return": "Back to player",
      "mini.playAria": "Play",
      "mini.pauseAria": "Pause",
      "mini.prevAria": "Previous track",
      "mini.nextAria": "Next track",
      "toast.soundOn": "🔊 Please turn on the sound! Tap the play button.",
      "toast.introSound": "🔊 Sound is off for a moment. Tap \"Listen Again\".",
      "toast.protect": "🔒 Copying or saving content from Our Little Daycare is not allowed.",
      "toast.protectShort": "© Our Little Daycare (kids.hancum.com) — Copying is not allowed.",
      "playroom.title": "Playroom",
      "playroom.sub": "4 fun play corners",
      "playroom.badge": "4",
      "playroom.backHub": "Hub",
      "playroom.backHubAria": "Back to the play hub",
      "playroom.backGrid": "Playroom",
      "playroom.backGridAria": "Back to the 4 playroom corners",
      "pr.soundboard.title": "Sound Board",
      "pr.soundboard.sub": "Animals, vehicles, fruits & colors",
      "pr.quiz.title": "Safety OX Quiz",
      "pr.quiz.sub": "12 questions · earn stickers!",
      "pr.stickers.title": "Praise Sticker Board",
      "pr.stickers.sub": "See your collected stickers",
      "pr.rhythm.title": "Rhythm & Clap",
      "pr.rhythm.sub": "Clap, drum & xylophone fun!",
      "pr.cardAria": "{title}, {sub}",
      "sb.tapHint": "Tap a card to hear the word!",
      "sb.toast": "🔊 {ko} · {en}",
      "sb.aria": "Hear the word {word}",
      "sb.speaking": "Speaking",
      "quiz.progress": "Question {i} / {n}",
      "quiz.O": "True (O)",
      "quiz.X": "False (X)",
      "quiz.Oshort": "Yes!",
      "quiz.Xshort": "No!",
      "quiz.correct": "Correct! 🎉",
      "quiz.wrong": "Oops, not quite!",
      "quiz.explainLabel": "Why?",
      "quiz.stickerEarned": "⭐ Praise sticker +1!",
      "quiz.next": "Next Question ▶",
      "quiz.finish": "See Results 🎉",
      "quiz.doneTitle": "Great Job!",
      "quiz.score": "You got {score} of {total} right!",
      "quiz.earned": "Stickers earned this round: {n}",
      "quiz.retry": "Play Again",
      "quiz.toBoard": "View Sticker Board",
      "quiz.toPlayroom": "Back to Playroom",
      "st.count": "{n} stickers collected",
      "st.empty": "No stickers yet. Finish a story or song, or get an OX quiz right!",
      "st.history": "Sticker History",
      "st.reset": "Reset Stickers",
      "st.resetConfirm": "Tap again to clear them all!",
      "st.resetDone": "Sticker board cleared.",
      "st.earnedToast": "⭐ Praise sticker +1! ({what})",
      "st.type.story": "Story finished",
      "st.type.song": "Song finished",
      "st.type.quiz": "OX quiz correct",
      "st.new": "New sticker!",
      "rh.tapHint": "Tap the beats!",
      "rh.play": "Play Rhythm ▶",
      "rh.stop": "Stop ■",
      "rh.instrumentLabel": "Instruments",
      "rh.xyloLabel": "Xylophone Notes",
      "rh.chantLabel": "Action Chants",
      "rh.beat": "Beat",
      "dance.showPicture": "🖼️ Picture",
      "dance.showDance": "💃 Dance",
      "dance.hideAria": "Show the picture instead of the dance video",
      "dance.showAria": "Show the dance video that follows the lyrics",
      "dance.ready": "Ready? Let’s dance together!",
      "dance.bubbleAria": "Dance cue right now",
      "dance.onToast": "💃 Dancing along with the lyrics!",
      "dance.offToast": "🖼️ Showing the picture now",
      "lull.showScene": "🌙 Picture scenes",
      "lull.hideAria": "Show the still picture instead of the picture scenes",
      "lull.showAria": "Show the picture scenes that follow the lyrics",
      "lull.onToast": "🌙 Showing the picture scenes along with the lyrics!",
      "lullaby.aria": "Lullaby — {title}",
      "lullaby.kicker": "5 instrumental lullabies · 30 min",
      "lullaby.tracksLabel": "5 tracks · pick one",
      "lullaby.tracksAria": "Choose one of 5 lullabies",
      "lullaby.trackAria": "{title} — {mood}",
      "lullaby.playAria": "Play {title}",
      "lullaby.pauseAria": "Pause {title}",
      "lullaby.progressAria": "Playback position",
      "lullaby.repeat": "Repeat",
      "lullaby.repeatAria": "Turn repeat on or off",
      "lullaby.repeatOnToast": "🔁 Repeat is on — it plays again after 30 minutes",
      "lullaby.repeatOffToast": "➡️ Repeat is off — it stops after one play",
      "lullaby.timerLabel": "Sleep timer",
      "lullaby.timerOff": "Off",
      "lullaby.timer10": "10 min",
      "lullaby.timer20": "20 min",
      "lullaby.timer30": "30 min",
      "lullaby.timerSetToast": "💤 Fades out in {m} min",
      "lullaby.timerOffToast": "💤 Sleep timer off",
      "lullaby.timerDoneToast": "🌙 Sleep timer done — the music faded out gently",
      "lullaby.movesLabel": "Six movements",
      "lullaby.jumpAria": "Movement {n}, {title}, jump to {time}"
    }
  },
  "playroom": {
    "soundboard": {
      "categories": [
        {
          "id": "animals",
          "emoji": "🐶",
          "tint": "#FFE9D2",
          "title": {
            "ko": "동물",
            "en": "Animals"
          },
          "words": [
            {
              "emoji": "🐶",
              "ko": "강아지",
              "en": "dog"
            },
            {
              "emoji": "🐱",
              "ko": "고양이",
              "en": "cat"
            },
            {
              "emoji": "🐰",
              "ko": "토끼",
              "en": "rabbit"
            },
            {
              "emoji": "🐷",
              "ko": "돼지",
              "en": "pig"
            },
            {
              "emoji": "🦆",
              "ko": "오리",
              "en": "duck"
            },
            {
              "emoji": "🐮",
              "ko": "소",
              "en": "cow"
            }
          ]
        },
        {
          "id": "vehicles",
          "emoji": "🚗",
          "tint": "#DCEFFF",
          "title": {
            "ko": "탈것",
            "en": "Vehicles"
          },
          "words": [
            {
              "emoji": "🚗",
              "ko": "자동차",
              "en": "car"
            },
            {
              "emoji": "🚌",
              "ko": "버스",
              "en": "bus"
            },
            {
              "emoji": "🚂",
              "ko": "기차",
              "en": "train"
            },
            {
              "emoji": "✈️",
              "ko": "비행기",
              "en": "airplane"
            },
            {
              "emoji": "⛵",
              "ko": "배",
              "en": "boat"
            },
            {
              "emoji": "🚲",
              "ko": "자전거",
              "en": "bicycle"
            }
          ]
        },
        {
          "id": "fruits",
          "emoji": "🍎",
          "tint": "#DFF5E6",
          "title": {
            "ko": "과일",
            "en": "Fruits"
          },
          "words": [
            {
              "emoji": "🍎",
              "ko": "사과",
              "en": "apple"
            },
            {
              "emoji": "🍌",
              "ko": "바나나",
              "en": "banana"
            },
            {
              "emoji": "🍓",
              "ko": "딸기",
              "en": "strawberry"
            },
            {
              "emoji": "🍉",
              "ko": "수박",
              "en": "watermelon"
            },
            {
              "emoji": "🍇",
              "ko": "포도",
              "en": "grape"
            },
            {
              "emoji": "🍊",
              "ko": "귤",
              "en": "tangerine"
            }
          ]
        },
        {
          "id": "colors",
          "emoji": "🎨",
          "tint": "#F4E4FF",
          "title": {
            "ko": "색깔",
            "en": "Colors"
          },
          "words": [
            {
              "emoji": "🔴",
              "ko": "빨간색",
              "en": "red",
              "color": "#FF6B5E"
            },
            {
              "emoji": "🔵",
              "ko": "파란색",
              "en": "blue",
              "color": "#4D9DE0"
            },
            {
              "emoji": "🟡",
              "ko": "노란색",
              "en": "yellow",
              "color": "#F7C531"
            },
            {
              "emoji": "🟢",
              "ko": "초록색",
              "en": "green",
              "color": "#57C785"
            },
            {
              "emoji": "🟣",
              "ko": "보라색",
              "en": "purple",
              "color": "#9B7EDE"
            },
            {
              "emoji": "🌸",
              "ko": "분홍색",
              "en": "pink",
              "color": "#FF8FB8"
            }
          ]
        }
      ]
    },
    "quiz": [
      {
        "id": "q1",
        "emoji": "🚦",
        "answer": true,
        "label": {
          "ko": "횡단보도 안전",
          "en": "Crosswalk safety"
        },
        "q": {
          "ko": "초록 불이 켜지면 좌우를 살피고 손을 번쩍 들어 건너요.",
          "en": "When the green light comes on, look both ways and raise your hand high to cross."
        },
        "explain": {
          "ko": "초록 불이어도 멈추고 좌우를 살핀 뒤 손을 번쩍 들어요!",
          "en": "Even on green, stop, look both ways, and raise your hand high!"
        }
      },
      {
        "id": "q2",
        "emoji": "🛑",
        "answer": false,
        "label": {
          "ko": "횡단보도 안전",
          "en": "Crosswalk safety"
        },
        "q": {
          "ko": "빨간 불일 때는 빨리 뛰어서 건너요.",
          "en": "When the light is red, run quickly across the street."
        },
        "explain": {
          "ko": "빨간 불에는 반드시 멈춰 서서 기다려요.",
          "en": "On red, always stop and wait."
        }
      },
      {
        "id": "q3",
        "emoji": "🏊",
        "answer": true,
        "label": {
          "ko": "물놀이 안전",
          "en": "Water play safety"
        },
        "q": {
          "ko": "물놀이할 때는 어른과 함께하고 구명조끼를 꼭 입어요.",
          "en": "When playing in the water, stay with a grown-up and always wear a life jacket."
        },
        "explain": {
          "ko": "준비운동을 하고 구명조끼를 입으면 물놀이가 더 안전해요!",
          "en": "Warming up and wearing a life jacket makes water play safer!"
        }
      },
      {
        "id": "q4",
        "emoji": "🚒",
        "answer": false,
        "label": {
          "ko": "불조심 대피",
          "en": "Fire safety"
        },
        "q": {
          "ko": "불이 나면 엘리베이터를 타고 내려가요.",
          "en": "When there's a fire, take the elevator down."
        },
        "explain": {
          "ko": "불이 나면 엘리베이터 말고 계단으로, 낮게 낮게 대피해요!",
          "en": "When there's a fire, take the stairs, not the elevator — crawl low, low!"
        }
      },
      {
        "id": "q5",
        "emoji": "🧻",
        "answer": true,
        "label": {
          "ko": "불조심 대피",
          "en": "Fire safety"
        },
        "q": {
          "ko": "연기가 보이면 젖은 수건으로 코와 입을 막고 낮게 기어요.",
          "en": "If you see smoke, cover your nose and mouth with a wet towel and crawl low."
        },
        "explain": {
          "ko": "연기는 위로 올라가요. 젖은 수건으로 막고 낮게 기어요!",
          "en": "Smoke rises up. Cover up with a wet towel and crawl low!"
        }
      },
      {
        "id": "q6",
        "emoji": "🛝",
        "answer": false,
        "label": {
          "ko": "놀이터 안전",
          "en": "Playground safety"
        },
        "q": {
          "ko": "미끄럼틀은 친구를 밀치고 먼저 타도 돼요.",
          "en": "At the slide, you can push friends to go first."
        },
        "explain": {
          "ko": "놀이터에서는 차례차례 줄을 서고, 손잡이를 꼭 잡아요!",
          "en": "At the playground, wait your turn in line and hold the handrail tight!"
        }
      },
      {
        "id": "q7",
        "emoji": "🙅",
        "answer": true,
        "label": {
          "ko": "낯선 사람 조심",
          "en": "Stranger safety"
        },
        "q": {
          "ko": "모르는 사람이 사탕을 주면 '안 돼요!' 하고 큰 소리로 말해요.",
          "en": "If someone you don't know offers candy, say 'No!' in a loud voice."
        },
        "explain": {
          "ko": "한 걸음 뒤로 물러서서 '안 돼요!' 하고 어른에게 바로 알려요!",
          "en": "Step back, say 'No!', and tell a grown-up right away!"
        }
      },
      {
        "id": "q8",
        "emoji": "🔗",
        "answer": true,
        "label": {
          "ko": "안전벨트",
          "en": "Seat belt"
        },
        "q": {
          "ko": "차를 탈 때는 안전벨트를 딸깍! 꼭 매요.",
          "en": "When riding in a car, click! Always buckle your seat belt."
        },
        "explain": {
          "ko": "안전벨트는 어깨와 무릎에 잘 맞춰 딸깍! 매요.",
          "en": "Fit the seat belt snug on your shoulder and knees — click!"
        }
      },
      {
        "id": "q9",
        "emoji": "♨️",
        "answer": false,
        "label": {
          "ko": "집안 안전",
          "en": "Home safety"
        },
        "q": {
          "ko": "뜨거운 냄비는 혼자서 만져도 괜찮아요.",
          "en": "It's okay to touch a hot pot by yourself."
        },
        "explain": {
          "ko": "뜨거운 냄비와 주전자는 가까이 가지 말고 어른께 도와 달라고 해요!",
          "en": "Stay away from hot pots and kettles, and ask a grown-up for help!"
        }
      },
      {
        "id": "q10",
        "emoji": "🧭",
        "answer": false,
        "label": {
          "ko": "길 잃었을 때",
          "en": "If you get lost"
        },
        "q": {
          "ko": "길을 잃으면 아무 데나 뛰어다니며 엄마를 찾아요.",
          "en": "If you get lost, run around anywhere looking for mom."
        },
        "explain": {
          "ko": "제자리에 잠시 멈추고 가게 직원·경찰관 같은 안전한 어른에게 도움을 청해요!",
          "en": "Stop where you are and ask a safe adult, like a shop clerk or police officer, for help!"
        }
      },
      {
        "id": "q11",
        "emoji": "☔",
        "answer": true,
        "label": {
          "ko": "미끄럼 조심",
          "en": "Slippery day"
        },
        "q": {
          "ko": "비 오는 날에는 물웅덩이를 피해서 천천히 걸어요.",
          "en": "On rainy days, walk slowly and go around puddles."
        },
        "explain": {
          "ko": "물웅덩이는 미끄러워요. 조심조심 천천히 걸어요!",
          "en": "Puddles are slippery. Walk slowly and carefully!"
        }
      },
      {
        "id": "q12",
        "emoji": "🧸",
        "answer": true,
        "label": {
          "ko": "삼킴·위생 안전",
          "en": "Swallowing & hygiene"
        },
        "q": {
          "ko": "작은 구슬과 블록은 사탕이 아니에요. 입에 넣으면 안 돼요.",
          "en": "Small marbles and blocks are not candy. Never put them in your mouth."
        },
        "explain": {
          "ko": "작은 장난감은 입에 넣지 말고, 음식은 잘게 잘라 앉아서 꼭꼭 씹어요!",
          "en": "Don't put small toys in your mouth, and cut food small and chew well!"
        }
      }
    ],
    "rhythm": {
      "instruments": [
        {
          "id": "clap",
          "emoji": "👏",
          "sound": "clap",
          "color": "#FFB450",
          "label": {
            "ko": "짝짝짝 박수",
            "en": "Clap Clap"
          }
        },
        {
          "id": "drum",
          "emoji": "🥁",
          "sound": "drum",
          "color": "#FF8B73",
          "label": {
            "ko": "쿵쿵 북",
            "en": "Drum"
          }
        },
        {
          "id": "tambourine",
          "emoji": "🔔",
          "sound": "tambourine",
          "color": "#7BC9A8",
          "label": {
            "ko": "짤랑 탬버린",
            "en": "Tambourine"
          }
        }
      ],
      "xylophone": [
        {
          "freq": 523.25,
          "color": "#FF7B73",
          "label": {
            "ko": "도",
            "en": "Do"
          }
        },
        {
          "freq": 587.33,
          "color": "#FFA34D",
          "label": {
            "ko": "레",
            "en": "Re"
          }
        },
        {
          "freq": 659.25,
          "color": "#FFD166",
          "label": {
            "ko": "미",
            "en": "Mi"
          }
        },
        {
          "freq": 698.46,
          "color": "#7BC9A8",
          "label": {
            "ko": "파",
            "en": "Fa"
          }
        },
        {
          "freq": 783.99,
          "color": "#5BB8E8",
          "label": {
            "ko": "솔",
            "en": "Sol"
          }
        },
        {
          "freq": 880.0,
          "color": "#8B7CE0",
          "label": {
            "ko": "라",
            "en": "La"
          }
        },
        {
          "freq": 1046.5,
          "color": "#E47BC0",
          "label": {
            "ko": "도",
            "en": "Do"
          }
        }
      ],
      "chants": [
        {
          "id": "heads",
          "emoji": "🙆",
          "title": {
            "ko": "머리 어깨 무릎 발",
            "en": "Head, Shoulders, Knees & Toes"
          },
          "steps": [
            {
              "label": {
                "ko": "머리",
                "en": "Head"
              },
              "note": 0
            },
            {
              "label": {
                "ko": "어깨",
                "en": "Shoulders"
              },
              "note": 2
            },
            {
              "label": {
                "ko": "무릎",
                "en": "Knees"
              },
              "note": 4
            },
            {
              "label": {
                "ko": "발",
                "en": "Toes"
              },
              "note": 5
            },
            {
              "label": {
                "ko": "머리",
                "en": "Head"
              },
              "note": 0
            },
            {
              "label": {
                "ko": "어깨",
                "en": "Shoulders"
              },
              "note": 2
            },
            {
              "label": {
                "ko": "무릎",
                "en": "Knees"
              },
              "note": 4
            },
            {
              "label": {
                "ko": "발",
                "en": "Toes"
              },
              "note": 5
            }
          ]
        },
        {
          "id": "bears",
          "emoji": "🐻",
          "title": {
            "ko": "곰 세 마리",
            "en": "Three Bears"
          },
          "steps": [
            {
              "label": {
                "ko": "곰",
                "en": "Three"
              },
              "note": 0
            },
            {
              "label": {
                "ko": "세",
                "en": "bears"
              },
              "note": 1
            },
            {
              "label": {
                "ko": "마리",
                "en": "live"
              },
              "note": 2
            },
            {
              "label": {
                "ko": "한",
                "en": "in"
              },
              "note": 3
            },
            {
              "label": {
                "ko": "집에",
                "en": "one"
              },
              "note": 4
            },
            {
              "label": {
                "ko": "있어",
                "en": "house"
              },
              "note": 5
            },
            {
              "label": {
                "ko": "아빠 곰",
                "en": "Daddy Bear"
              },
              "note": 3
            },
            {
              "label": {
                "ko": "애기 곰",
                "en": "Baby Bear"
              },
              "note": 0
            }
          ]
        }
      ]
    }
  },
  "danceClips": {
    "wash": {
      "src": "assets/dance_wash.mp4",
      "poster": "assets/dance_wash.webp",
      "label": {
        "ko": "손 씻기 쓱싹",
        "en": "Wash hands"
      }
    },
    "brush": {
      "src": "assets/dance_brush.mp4",
      "poster": "assets/dance_brush.webp",
      "label": {
        "ko": "치카치카 양치",
        "en": "Brush teeth"
      }
    },
    "wave": {
      "src": "assets/dance_wave.mp4",
      "poster": "assets/dance_wave.webp",
      "label": {
        "ko": "손 흔들기 안녕",
        "en": "Wave hello"
      }
    },
    "clap": {
      "src": "assets/dance_clap.mp4",
      "poster": "assets/dance_clap.webp",
      "label": {
        "ko": "짝짝짝 박수",
        "en": "Clap along"
      }
    },
    "stomp": {
      "src": "assets/dance_stomp.mp4",
      "poster": "assets/dance_stomp.webp",
      "label": {
        "ko": "쿵쿵 발구르기",
        "en": "Stomp your feet"
      }
    },
    "jump": {
      "src": "assets/dance_jump.mp4",
      "poster": "assets/dance_jump.webp",
      "label": {
        "ko": "폴짝 점프",
        "en": "Jump high"
      }
    },
    "sway": {
      "src": "assets/dance_sway.mp4",
      "poster": "assets/dance_sway.webp",
      "label": {
        "ko": "좌우로 흔들흔들",
        "en": "Sway side to side"
      }
    },
    "look": {
      "src": "assets/dance_look.mp4",
      "poster": "assets/dance_look.webp",
      "label": {
        "ko": "좌우 살피기",
        "en": "Look both ways"
      }
    },
    "tb_squeeze": {
      "src": "assets/dance_tb_squeeze.mp4",
      "poster": "assets/dance_tb_squeeze.webp",
      "label": {
        "ko": "치약 쏙 짜기",
        "en": "Squeeze toothpaste"
      }
    },
    "tb_updown": {
      "src": "assets/dance_tb_updown.mp4",
      "poster": "assets/dance_tb_updown.webp",
      "label": {
        "ko": "앞니 위아래 쓱쓱",
        "en": "Brush up and down"
      }
    },
    "tb_molar": {
      "src": "assets/dance_tb_molar.mp4",
      "poster": "assets/dance_tb_molar.webp",
      "label": {
        "ko": "어금니 동그랗게",
        "en": "Round and round molars"
      }
    },
    "tb_tongue": {
      "src": "assets/dance_tb_tongue.mp4",
      "poster": "assets/dance_tb_tongue.webp",
      "label": {
        "ko": "혀 살살 닦기",
        "en": "Brush your tongue"
      }
    },
    "tb_rinse": {
      "src": "assets/dance_tb_rinse.mp4",
      "poster": "assets/dance_tb_rinse.webp",
      "label": {
        "ko": "컵으로 헹구기",
        "en": "Rinse and wash"
      }
    },
    "tb_sparkle": {
      "src": "assets/dance_tb_sparkle.mp4",
      "poster": "assets/dance_tb_sparkle.webp",
      "label": {
        "ko": "반짝반짝 웃기",
        "en": "Sparkle smile"
      }
    },
    "hw_soap": {
      "src": "assets/dance_hw_soap.mp4",
      "poster": "assets/dance_hw_soap.webp",
      "label": {
        "ko": "비누 쏙, 물 틀기",
        "en": "Soap and running water"
      }
    },
    "hw_palms": {
      "src": "assets/dance_hw_palms.mp4",
      "poster": "assets/dance_hw_palms.webp",
      "label": {
        "ko": "손바닥 쓱쓱",
        "en": "Rub your palms"
      }
    },
    "hw_back": {
      "src": "assets/dance_hw_back.mp4",
      "poster": "assets/dance_hw_back.webp",
      "label": {
        "ko": "손등·손가락 사이",
        "en": "Back of hands and fingers"
      }
    },
    "hw_nails": {
      "src": "assets/dance_hw_nails.mp4",
      "poster": "assets/dance_hw_nails.webp",
      "label": {
        "ko": "손톱 밑 보글보글",
        "en": "Bubbles under nails"
      }
    },
    "hw_rinse": {
      "src": "assets/dance_hw_rinse.mp4",
      "poster": "assets/dance_hw_rinse.webp",
      "label": {
        "ko": "물에 헹구기",
        "en": "Rinse with water"
      }
    },
    "hw_towel": {
      "src": "assets/dance_hw_towel.mp4",
      "poster": "assets/dance_hw_towel.webp",
      "label": {
        "ko": "수건으로 싹싹",
        "en": "Dry with a towel"
      }
    },
    "dino_stomp": {
      "src": "assets/dance_dino_stomp.mp4",
      "poster": "assets/dance_dino_stomp.webp",
      "label": {
        "ko": "쿵쿵쿵 공룡 걸음",
        "en": "Dino stomp walk"
      }
    },
    "dino_tail": {
      "src": "assets/dance_dino_tail.mp4",
      "poster": "assets/dance_dino_tail.webp",
      "label": {
        "ko": "꼬리 살랑살랑",
        "en": "Swish your tail"
      }
    },
    "dino_chomp": {
      "src": "assets/dance_dino_chomp.mp4",
      "poster": "assets/dance_dino_chomp.webp",
      "label": {
        "ko": "냠냠 큰 입",
        "en": "Chomp, chomp, chomp"
      }
    },
    "dino_jump": {
      "src": "assets/dance_dino_jump.mp4",
      "poster": "assets/dance_dino_jump.webp",
      "label": {
        "ko": "폴짝 점프",
        "en": "Jump up high"
      }
    },
    "dino_fly": {
      "src": "assets/dance_dino_fly.mp4",
      "poster": "assets/dance_dino_fly.webp",
      "label": {
        "ko": "펄럭펄럭 날개",
        "en": "Flap and fly"
      }
    },
    "dino_splash": {
      "src": "assets/dance_dino_splash.mp4",
      "poster": "assets/dance_dino_splash.webp",
      "label": {
        "ko": "첨벙첨벙 물장구",
        "en": "Splash in the pond"
      }
    },
    "road_inside": {
      "src": "assets/dance_road_inside.mp4",
      "poster": "assets/dance_road_inside.webp",
      "label": {
        "ko": "보도 안쪽 걷기",
        "en": "Walk on the inside"
      }
    },
    "road_hands_out": {
      "src": "assets/dance_road_hands_out.mp4",
      "poster": "assets/dance_road_hands_out.webp",
      "label": {
        "ko": "손 흔들며 앞 보고 걷기",
        "en": "Hands out, look ahead"
      }
    },
    "road_look": {
      "src": "assets/dance_road_look.mp4",
      "poster": "assets/dance_road_look.webp",
      "label": {
        "ko": "좌우로 살펴보기",
        "en": "Look left and right"
      }
    },
    "road_stop": {
      "src": "assets/dance_road_stop.mp4",
      "poster": "assets/dance_road_stop.webp",
      "label": {
        "ko": "멈춰서 귀 기울이기",
        "en": "Stop and listen"
      }
    },
    "road_alley": {
      "src": "assets/dance_road_alley.mp4",
      "poster": "assets/dance_road_alley.webp",
      "label": {
        "ko": "골목 모퉁이 살피기",
        "en": "Peek at the alley corner"
      }
    },
    "road_cross": {
      "src": "assets/dance_road_cross.mp4",
      "poster": "assets/dance_road_cross.webp",
      "label": {
        "ko": "손 들고 건너기",
        "en": "Hand up, cross safely"
      }
    },
    "forest_rabbit": {
      "src": "assets/dance_forest_rabbit.mp4",
      "poster": "assets/dance_forest_rabbit.webp",
      "label": {
        "ko": "토끼처럼 깡충깡충",
        "en": "Hop like a bunny"
      }
    },
    "forest_bear": {
      "src": "assets/dance_forest_bear.mp4",
      "poster": "assets/dance_forest_bear.webp",
      "label": {
        "ko": "곰돌이처럼 엉금엉금",
        "en": "Waddle like a bear"
      }
    },
    "forest_squirrel": {
      "src": "assets/dance_forest_squirrel.mp4",
      "poster": "assets/dance_forest_squirrel.webp",
      "label": {
        "ko": "다람쥐처럼 도토리 모으기",
        "en": "Gather acorns like a squirrel"
      }
    },
    "forest_owl": {
      "src": "assets/dance_forest_owl.mp4",
      "poster": "assets/dance_forest_owl.webp",
      "label": {
        "ko": "부엉이처럼 깜빡깜빡",
        "en": "Blink like an owl"
      }
    },
    "forest_fox": {
      "src": "assets/dance_forest_fox.mp4",
      "poster": "assets/dance_forest_fox.webp",
      "label": {
        "ko": "여우처럼 살금살금",
        "en": "Tiptoe like a fox"
      }
    },
    "forest_jump": {
      "src": "assets/dance_forest_jump.mp4",
      "poster": "assets/dance_forest_jump.webp",
      "label": {
        "ko": "다 같이 폴짝 점프",
        "en": "Jump together, ta-da!"
      }
    },
    "forest_deer": {
      "src": "assets/dance_forest_deer.mp4",
      "poster": "assets/dance_forest_deer.webp",
      "label": {
        "ko": "사슴처럼 폴짝폴짝",
        "en": "Leap like a little deer"
      }
    },
    "forest_hedgehog": {
      "src": "assets/dance_forest_hedgehog.mp4",
      "poster": "assets/dance_forest_hedgehog.webp",
      "label": {
        "ko": "두 팔 동글동글 데굴데굴",
        "en": "Roll your arms like a hedgehog"
      }
    },
    "sleep_bed": {
      "src": "assets/dance_sleep_bed.mp4",
      "poster": "assets/dance_sleep_bed.webp",
      "label": {
        "ko": "포근한 침대에 쿨쿨",
        "en": "Cozy in bed"
      }
    },
    "sleep_moon": {
      "src": "assets/dance_sleep_moon.mp4",
      "poster": "assets/dance_sleep_moon.webp",
      "label": {
        "ko": "달빛 들어오는 창가",
        "en": "Moonlit window"
      }
    },
    "sleep_dream": {
      "src": "assets/dance_sleep_dream.mp4",
      "poster": "assets/dance_sleep_dream.webp",
      "label": {
        "ko": "쿨쿨 좋은 꿈",
        "en": "Sweet dreams"
      }
    },
    "sleep_breath": {
      "src": "assets/dance_sleep_breath.mp4",
      "poster": "assets/dance_sleep_breath.webp",
      "label": {
        "ko": "새근새근 잠든 얼굴",
        "en": "Sleepy face"
      }
    },
    "sleep_morning": {
      "src": "assets/dance_sleep_morning.mp4",
      "poster": "assets/dance_sleep_morning.webp",
      "label": {
        "ko": "내일 아침을 기다려요",
        "en": "Tomorrow morning"
      }
    },
    "sleep_star": {
      "src": "assets/dance_sleep_star.mp4",
      "poster": "assets/dance_sleep_star.webp",
      "label": {
        "ko": "꿈나라로 가요",
        "en": "Off to dreamland"
      }
    },
    "lull_forest_1": {
      "src": "assets/dance_lull_forest_1.mp4",
      "poster": "assets/dance_lull_forest_1.webp",
      "label": {
        "ko": "부엉이와 달빛 숲",
        "en": "Owl in the moonlit forest"
      }
    },
    "lull_forest_2": {
      "src": "assets/dance_lull_forest_2.mp4",
      "poster": "assets/dance_lull_forest_2.webp",
      "label": {
        "ko": "자장가 부르는 부엉이",
        "en": "Owl singing a lullaby"
      }
    },
    "lull_forest_3": {
      "src": "assets/dance_lull_forest_3.mp4",
      "poster": "assets/dance_lull_forest_3.webp",
      "label": {
        "ko": "포근한 밤바람 부엉이",
        "en": "Warm night breeze"
      }
    },
    "lull_forest_4": {
      "src": "assets/dance_lull_forest_4.mp4",
      "poster": "assets/dance_lull_forest_4.webp",
      "label": {
        "ko": "모두 잠든 숲",
        "en": "All asleep in the forest"
      }
    },
    "lull_forest_5": {
      "src": "assets/dance_lull_forest_5.mp4",
      "poster": "assets/dance_lull_forest_5.webp",
      "label": {
        "ko": "눈 감는 부엉이",
        "en": "Owl closing its eyes"
      }
    },
    "lull_forest_6": {
      "src": "assets/dance_lull_forest_6.mp4",
      "poster": "assets/dance_lull_forest_6.webp",
      "label": {
        "ko": "웅크려 잔 여우",
        "en": "Fox curled up asleep"
      }
    },
    "lull_firefly_1": {
      "src": "assets/dance_lull_firefly_1.mp4",
      "poster": "assets/dance_lull_firefly_1.webp",
      "label": {
        "ko": "개울가 반딧불",
        "en": "Fireflies by the brook"
      }
    },
    "lull_firefly_2": {
      "src": "assets/dance_lull_firefly_2.mp4",
      "poster": "assets/dance_lull_firefly_2.webp",
      "label": {
        "ko": "날아가는 반딧불",
        "en": "Fireflies flying"
      }
    },
    "lull_firefly_3": {
      "src": "assets/dance_lull_firefly_3.mp4",
      "poster": "assets/dance_lull_firefly_3.webp",
      "label": {
        "ko": "꿈길 비추는 반딧불",
        "en": "Lighting the dream path"
      }
    },
    "lull_firefly_4": {
      "src": "assets/dance_lull_firefly_4.mp4",
      "poster": "assets/dance_lull_firefly_4.webp",
      "label": {
        "ko": "꿈나라 보이는 밤하늘",
        "en": "Dreamland sky"
      }
    },
    "lull_firefly_5": {
      "src": "assets/dance_lull_firefly_5.mp4",
      "poster": "assets/dance_lull_firefly_5.webp",
      "label": {
        "ko": "풀잎 위 반딧불",
        "en": "Firefly on a leaf"
      }
    },
    "lull_firefly_6": {
      "src": "assets/dance_lull_firefly_6.mp4",
      "poster": "assets/dance_lull_firefly_6.webp",
      "label": {
        "ko": "별빛 반딧불",
        "en": "Starlight fireflies"
      }
    },
    "seatbelt_1": {
      "src": "assets/dance_seatbelt_1.mp4",
      "poster": "assets/dance_seatbelt_1.webp",
      "label": {
        "ko": "자리에 쏙 앉아요",
        "en": "Sit right down in the seat"
      }
    },
    "seatbelt_2": {
      "src": "assets/dance_seatbelt_2.mp4",
      "poster": "assets/dance_seatbelt_2.webp",
      "label": {
        "ko": "어깨와 무릎에 맞춰요",
        "en": "Snug on shoulder and knee"
      }
    },
    "seatbelt_3": {
      "src": "assets/dance_seatbelt_3.mp4",
      "poster": "assets/dance_seatbelt_3.webp",
      "label": {
        "ko": "딸깍 딸깍 안전벨트",
        "en": "Click, click, seat belt on"
      }
    },
    "seatbelt_4": {
      "src": "assets/dance_seatbelt_4.mp4",
      "poster": "assets/dance_seatbelt_4.webp",
      "label": {
        "ko": "자리에 앉아 가만히",
        "en": "Sit still and stay right there"
      }
    },
    "seatbelt_5": {
      "src": "assets/dance_seatbelt_5.mp4",
      "poster": "assets/dance_seatbelt_5.webp",
      "label": {
        "ko": "손은 창문 안쪽에",
        "en": "Hands stay inside the window"
      }
    },
    "seatbelt_6": {
      "src": "assets/dance_seatbelt_6.mp4",
      "poster": "assets/dance_seatbelt_6.webp",
      "label": {
        "ko": "엄마 손잡고 내려요",
        "en": "Hold mom's hand as you step down"
      }
    },
    "mealtime_1": {
      "src": "assets/dance_mealtime_1.mp4",
      "poster": "assets/dance_mealtime_1.webp",
      "label": {
        "ko": "손 씻고 자리에 앉아",
        "en": "Wash hands, take your seat"
      }
    },
    "mealtime_2": {
      "src": "assets/dance_mealtime_2.mp4",
      "poster": "assets/dance_mealtime_2.webp",
      "label": {
        "ko": "채소도 고기도 골고루",
        "en": "Veggies and meat, a little of each"
      }
    },
    "mealtime_3": {
      "src": "assets/dance_mealtime_3.mp4",
      "poster": "assets/dance_mealtime_3.webp",
      "label": {
        "ko": "감사하며 먹어요",
        "en": "Say thank you for your meal"
      }
    },
    "mealtime_4": {
      "src": "assets/dance_mealtime_4.mp4",
      "poster": "assets/dance_mealtime_4.webp",
      "label": {
        "ko": "맛있게 냠냠",
        "en": "Yum-yum, so tasty"
      }
    },
    "mealtime_5": {
      "src": "assets/dance_mealtime_5.mp4",
      "poster": "assets/dance_mealtime_5.webp",
      "label": {
        "ko": "뜨거운 국은 후후 불어",
        "en": "Blow, blow on hot soup"
      }
    },
    "mealtime_6": {
      "src": "assets/dance_mealtime_6.mp4",
      "poster": "assets/dance_mealtime_6.webp",
      "label": {
        "ko": "입에 음식 있으면 말하지 않아요",
        "en": "Mouth full, no talking"
      }
    },
    "frog_1": {
      "src": "assets/dance_frog_1.mp4",
      "poster": "assets/dance_frog_1.webp",
      "label": {
        "ko": "연못가 개구리",
        "en": "Frog by the pond"
      }
    },
    "frog_2": {
      "src": "assets/dance_frog_2.mp4",
      "poster": "assets/dance_frog_2.webp",
      "label": {
        "ko": "연잎 위로 폴짝폴짝",
        "en": "Hop hop on the lily pad"
      }
    },
    "frog_3": {
      "src": "assets/dance_frog_3.mp4",
      "poster": "assets/dance_frog_3.webp",
      "label": {
        "ko": "물가에서 신나게",
        "en": "Happy by the water"
      }
    },
    "frog_4": {
      "src": "assets/dance_frog_4.mp4",
      "poster": "assets/dance_frog_4.webp",
      "label": {
        "ko": "손을 모아 헤엄치고",
        "en": "Swimming hands together"
      }
    },
    "frog_5": {
      "src": "assets/dance_frog_5.mp4",
      "poster": "assets/dance_frog_5.webp",
      "label": {
        "ko": "우산 위에 촉촉",
        "en": "Rain on the umbrella"
      }
    },
    "frog_6": {
      "src": "assets/dance_frog_6.mp4",
      "poster": "assets/dance_frog_6.webp",
      "label": {
        "ko": "개구리도 올챙이도",
        "en": "Frog and little friend singing"
      }
    },
    "momhug_1": {
      "src": "assets/dance_momhug_1.mp4",
      "poster": "assets/dance_momhug_1.webp",
      "label": {
        "ko": "엄마 품에 포근히",
        "en": "Snug in mom's arms"
      }
    },
    "momhug_2": {
      "src": "assets/dance_momhug_2.mp4",
      "poster": "assets/dance_momhug_2.webp",
      "label": {
        "ko": "살며시 이야기해요",
        "en": "Talking softly together"
      }
    },
    "momhug_3": {
      "src": "assets/dance_momhug_3.mp4",
      "poster": "assets/dance_momhug_3.webp",
      "label": {
        "ko": "사랑해 우리 아가",
        "en": "Love you, my baby"
      }
    },
    "momhug_4": {
      "src": "assets/dance_momhug_4.mp4",
      "poster": "assets/dance_momhug_4.webp",
      "label": {
        "ko": "눈 감고 새근새근",
        "en": "Eyes closed, breathing softly"
      }
    },
    "momhug_5": {
      "src": "assets/dance_momhug_5.mp4",
      "poster": "assets/dance_momhug_5.webp",
      "label": {
        "ko": "엄마 노래 자장자장",
        "en": "Mom's lullaby song"
      }
    },
    "momhug_6": {
      "src": "assets/dance_momhug_6.mp4",
      "poster": "assets/dance_momhug_6.webp",
      "label": {
        "ko": "내일 아침 또 안아 줘요",
        "en": "One more hug tomorrow"
      }
    },
    "cloudblanket_1": {
      "src": "assets/dance_cloudblanket_1.mp4",
      "poster": "assets/dance_cloudblanket_1.webp",
      "label": {
        "ko": "솜사탕 같은 구름 이불",
        "en": "Fluffy cloud blanket"
      }
    },
    "cloudblanket_2": {
      "src": "assets/dance_cloudblanket_2.mp4",
      "poster": "assets/dance_cloudblanket_2.webp",
      "label": {
        "ko": "살랑살랑 잠이 와요",
        "en": "Sleep comes gently"
      }
    },
    "cloudblanket_3": {
      "src": "assets/dance_cloudblanket_3.mp4",
      "poster": "assets/dance_cloudblanket_3.webp",
      "label": {
        "ko": "걱정 없이 잘 자렴",
        "en": "Sleep without a worry"
      }
    },
    "cloudblanket_4": {
      "src": "assets/dance_cloudblanket_4.mp4",
      "poster": "assets/dance_cloudblanket_4.webp",
      "label": {
        "ko": "달빛이 노래하고",
        "en": "Moonlight sings"
      }
    },
    "cloudblanket_5": {
      "src": "assets/dance_cloudblanket_5.mp4",
      "poster": "assets/dance_cloudblanket_5.webp",
      "label": {
        "ko": "꿈나라 문을 열어요",
        "en": "Opening dreamland door"
      }
    },
    "cloudblanket_6": {
      "src": "assets/dance_cloudblanket_6.mp4",
      "poster": "assets/dance_cloudblanket_6.webp",
      "label": {
        "ko": "어느새 새근새근",
        "en": "Breathing softly asleep"
      }
    },
    "birthday_1": {
      "src": "assets/dance_birthday_1.mp4",
      "poster": "assets/dance_birthday_1.webp",
      "label": {
        "ko": "촛불이 반짝반짝",
        "en": "Candles twinkle bright"
      }
    },
    "birthday_2": {
      "src": "assets/dance_birthday_2.mp4",
      "poster": "assets/dance_birthday_2.webp",
      "label": {
        "ko": "하나 둘 셋 후후",
        "en": "Blow, blow"
      }
    },
    "birthday_3": {
      "src": "assets/dance_birthday_3.mp4",
      "poster": "assets/dance_birthday_3.webp",
      "label": {
        "ko": "오늘의 주인공",
        "en": "Today's star"
      }
    },
    "birthday_4": {
      "src": "assets/dance_birthday_4.mp4",
      "poster": "assets/dance_birthday_4.webp",
      "label": {
        "ko": "박수 치고 팡파르",
        "en": "Clap and cheer"
      }
    },
    "birthday_5": {
      "src": "assets/dance_birthday_5.mp4",
      "poster": "assets/dance_birthday_5.webp",
      "label": {
        "ko": "선물 상자 활짝",
        "en": "Open the gift box"
      }
    },
    "birthday_6": {
      "src": "assets/dance_birthday_6.mp4",
      "poster": "assets/dance_birthday_6.webp",
      "label": {
        "ko": "최고의 생일이야",
        "en": "Best birthday ever"
      }
    },
    "birthday_7": {
      "src": "assets/dance_birthday_7.mp4",
      "poster": "assets/dance_birthday_7.webp",
      "label": {
        "ko": "소원을 빌어요",
        "en": "Make a wish"
      }
    },
    "rainbow_1": {
      "src": "assets/dance_rainbow_1.mp4",
      "poster": "assets/dance_rainbow_1.webp",
      "label": {
        "ko": "빨간 딸기 주황 귤",
        "en": "Red strawberry, orange tangerine"
      }
    },
    "rainbow_2": {
      "src": "assets/dance_rainbow_2.mp4",
      "poster": "assets/dance_rainbow_2.webp",
      "label": {
        "ko": "보라 포도 알록달록",
        "en": "Purple grapes, colorful!"
      }
    },
    "rainbow_3": {
      "src": "assets/dance_rainbow_3.mp4",
      "poster": "assets/dance_rainbow_3.webp",
      "label": {
        "ko": "손으로 그려요",
        "en": "Draw with your hands"
      }
    },
    "rainbow_4": {
      "src": "assets/dance_rainbow_4.mp4",
      "poster": "assets/dance_rainbow_4.webp",
      "label": {
        "ko": "무지개 다리",
        "en": "Rainbow bridge"
      }
    },
    "rainbow_5": {
      "src": "assets/dance_rainbow_5.mp4",
      "poster": "assets/dance_rainbow_5.webp",
      "label": {
        "ko": "크레파스로 칠해요",
        "en": "Color with crayons"
      }
    },
    "rainbow_6": {
      "src": "assets/dance_rainbow_6.mp4",
      "poster": "assets/dance_rainbow_6.webp",
      "label": {
        "ko": "무지개가 떴어요",
        "en": "A rainbow appeared"
      }
    },
    "space_1": {
      "src": "assets/dance_space_1.mp4",
      "poster": "assets/dance_space_1.webp",
      "label": {
        "ko": "우주 로켓 카운트다운",
        "en": "Space rocket, countdown"
      }
    },
    "space_2": {
      "src": "assets/dance_space_2.mp4",
      "poster": "assets/dance_space_2.webp",
      "label": {
        "ko": "별들 사이 슝슝 날아",
        "en": "Zooming past the twinkling stars"
      }
    },
    "space_3": {
      "src": "assets/dance_space_3.mp4",
      "poster": "assets/dance_space_3.webp",
      "label": {
        "ko": "반짝반짝 우주 여행",
        "en": "Twinkle, twinkle, space trip"
      }
    },
    "space_4": {
      "src": "assets/dance_space_4.mp4",
      "poster": "assets/dance_space_4.webp",
      "label": {
        "ko": "행성 친구 손 흔들어",
        "en": "Wave to planet friends"
      }
    },
    "space_5": {
      "src": "assets/dance_space_5.mp4",
      "poster": "assets/dance_space_5.webp",
      "label": {
        "ko": "토성 고리 빙글빙글",
        "en": "Saturn's rings spin round"
      }
    },
    "space_6": {
      "src": "assets/dance_space_6.mp4",
      "poster": "assets/dance_space_6.webp",
      "label": {
        "ko": "우주복 입고 깡충깡충",
        "en": "In a spacesuit, boing, boing"
      }
    },
    "stars_1": {
      "src": "assets/dance_stars_1.mp4",
      "poster": "assets/dance_stars_1.webp",
      "label": {
        "ko": "포근한 밤하늘 별빛이 내려와",
        "en": "Starlight falls from the night sky"
      }
    },
    "stars_2": {
      "src": "assets/dance_stars_2.mp4",
      "poster": "assets/dance_stars_2.webp",
      "label": {
        "ko": "꿈나라 배가 살랑살랑 떠나요",
        "en": "A dreamland boat drifts away"
      }
    },
    "stars_3": {
      "src": "assets/dance_stars_3.mp4",
      "poster": "assets/dance_stars_3.webp",
      "label": {
        "ko": "별님도 달님도 너를 지켜봐요",
        "en": "Stars and moon watch over you"
      }
    },
    "stars_4": {
      "src": "assets/dance_stars_4.mp4",
      "poster": "assets/dance_stars_4.webp",
      "label": {
        "ko": "포근한 별빛 속에 꿈을 꾸렴",
        "en": "Dream inside the cozy starlight"
      }
    },
    "stars_5": {
      "src": "assets/dance_stars_5.mp4",
      "poster": "assets/dance_stars_5.webp",
      "label": {
        "ko": "작은 별 하나 둘 반짝반짝",
        "en": "Little stars twinkle one by one"
      }
    },
    "stars_6": {
      "src": "assets/dance_stars_6.mp4",
      "poster": "assets/dance_stars_6.webp",
      "label": {
        "ko": "내 사랑 잘 자요",
        "en": "My love, sleep tight"
      }
    },
    "waves_1": {
      "src": "assets/dance_waves_1.mp4",
      "poster": "assets/dance_waves_1.webp",
      "label": {
        "ko": "사알랑 사알랑 파도 소리",
        "en": "Swish, swish, gentle waves"
      }
    },
    "waves_2": {
      "src": "assets/dance_waves_2.mp4",
      "poster": "assets/dance_waves_2.webp",
      "label": {
        "ko": "꿈나라 배가 떠요",
        "en": "A dreamland boat sets sail"
      }
    },
    "waves_3": {
      "src": "assets/dance_waves_3.mp4",
      "poster": "assets/dance_waves_3.webp",
      "label": {
        "ko": "파도 소리 자장가",
        "en": "The waves sing a lullaby"
      }
    },
    "waves_4": {
      "src": "assets/dance_waves_4.mp4",
      "poster": "assets/dance_waves_4.webp",
      "label": {
        "ko": "고래 등에 기대어서",
        "en": "Leaning on a whale's back"
      }
    },
    "waves_5": {
      "src": "assets/dance_waves_5.mp4",
      "poster": "assets/dance_waves_5.webp",
      "label": {
        "ko": "조개가 노래해요",
        "en": "The seashells sing a song"
      }
    },
    "waves_6": {
      "src": "assets/dance_waves_6.mp4",
      "poster": "assets/dance_waves_6.webp",
      "label": {
        "ko": "내일 아침 해가 뜨면",
        "en": "When the morning sun rises"
      }
    },
    "rainbow_7": {
      "src": "assets/dance_rainbow_7.mp4",
      "poster": "assets/dance_rainbow_7.webp",
      "label": {
        "ko": "파란 하늘 남색 바다",
        "en": "Blue sky, indigo sea"
      }
    }
  }
};
