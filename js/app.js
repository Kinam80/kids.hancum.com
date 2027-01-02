/* 우리들의 어린이집 — 앱 동작 v3.2.52
 *  · v3.2.52: 📊 인쇄 클릭·재방문 측정(js/kids-analytics.js 신규) — 앱 로직 변경 없음. 인쇄 클릭 print_click·PDF pdf_download·재방문 return_visit 을 기존 hancumTrack() 으로만 보내고, 재방문 익명 플래그는 localStorage 'kids:revisit:v1'(KST 날짜 3개)만 저장한다. 캐시 버스터 ?v=3.2.52.
 *  · v3.2.51: 🛡️ 안전동화 11편(snow·rain 분리) + fire v2·toyfood·WARN 1·2조 이미지/대본 갱신, 한/영 TTS 8편 재녹음 · 허브 말풍선 꼬리 글자 가림 수정·놀이방 SVG 빈 말풍선 제거·저작권 푸터 <br> 줄바꿈. 앱 로직 변경 없음(데이터·CSS·SVG·HTML), 캐시 버스터 ?v=3.2.51 갱신
 *  · v3.2.51: 🩹 대문(허브) 세로 겹침 3곳(맨 위 부제·선생님 말풍선·맨 아래 문구) 수정 — 앱 로직 변경 없음(css/style.css 레이아웃만). 캐시 버스터 ?v=3.2.51 갱신, version 문자열만 3.2.51으로 갱신
 *  · v3.2.49: 🧧 2027 정미년 설날 워크북 v2(15쪽) 배포 — 앱 로직 변경 없음(새 상세 페이지·허브 카드는 정적 HTML/CSS, 대문 카드 문구 4종 71쪽은 js/data.js i18n). 인쇄 공통 print.js 에 v3.2.49 기능 추가(A4/B4 토글과 함께 PDF 다운로드 링크 전환 [data-pdf-a4], 포토존 타일 A4 고정 [data-print-paper]). 캐시 버스터 ?v=3.2.51 갱신, version 문자열만 3.2.49로 갱신
 *  · v3.2.48: 📊 W1 측정·SEO 기초 — 앱 로직 변경 없음(허브·재생·뒤로가기·딥링크 그대로). 대문 푸터 8곳에 YouTube 링크·공유 버튼(js/kids-share.js 공용) 추가, head 에 JSON-LD·hreflang 정적 추가. 캐시 버스터 ?v=3.2.51 갱신, version 문자열만 3.2.48로 갱신
 *  · v3.2.47: 🎨 색칠 워크북 허브 카드 문구를 실제 구성(워크북 3종 · 56쪽)으로 갱신 — 앱 로직 변경 없음(js/data.js i18n·index.html 정적 문구만). 캐시 버스터 ?v=3.2.47 갱신, version 문자열만 3.2.47로 갱신. 기존 40편·lists·stories·danceClips·playroom·lullaby 불변
 *  · v3.2.46: 🧼 생활 위생 순서판 5종 + 활동지 16쪽을 /coloring-workbook/hygiene-boards/ 에 추가. 앱 로직 변경 없음(색칠 워크북 목록 3카드·새 상세 페이지는 정적 HTML/CSS). 인쇄 공통(print.js/print.css)에 가로 도안(data-orient="landscape" · named page ps-land / --ps-hl) 지원 추가. 캐시 버스터 ?v=3.2.46 갱신, version 문자열만 3.2.46으로 갱신. 기존 40편·lists·stories·danceClips·playroom·lullaby 불변
 *  · v3.2.45: 🐑 2027 새해 하얀 아기 양 워크북(16쪽 + 정답지 1쪽)을 /coloring-workbook/newyear-2027-lamb/ 에 추가. 앱 로직 변경 없음(색칠 워크북 목록 2카드·새 상세 페이지는 정적 HTML/CSS, 허브 문구 변경 없음). 캐시 버스터 ?v=3.2.45 갱신, version 문자열만 3.2.45로 갱신. 기존 40편·lists·stories·danceClips·playroom·lullaby 불변
 *  · v3.2.44: 🛡️ 안전 교육 6종 — 1월 난방·화재 예방(화재 대피 v2) 3종 추가(/safety-education/jan-fire-safety/). 앱 로직 변경 없음(허브 안전 교육 카드 문구·배지 3종→6종은 data.js i18n·index.html만). 캐시 버스터 ?v=3.2.44 갱신, 기존 40편·율동·자장가·KidsPlayer 로직 불변
 *  · v3.2.43: 🛡️ 안전 교육 · 🎨 색칠 워크북 — 메뉴 허브 하단에 두 카드를 각각 독립 카드로 추가(안전 교육 → safety-education/, 색칠 워크북 → coloring-workbook/), 카드 aria·문구 ko/en 전환(hub.safetyedu.* · hub.coloringwb.*). 놀이방 안 중복 활동지 카드 제거(4가지 놀이로 복귀). 인쇄·워크북 페이지 언어는 kids.v3.lang 공유. 기존 40편·율동·자장가·KidsPlayer 로직 불변
 *  · v3.2.42: 🔙 뒤로 가기 흐름 통일 — 모든 화면의 `←`가 정확히 직전 단계로 간다(허브 `←`→닫힌 대문, 목록·자장가 `←`→허브, 동화·동요 `←`→목록, 놀이방 패널 `←`→놀이방 목록). 인사 화면에 `← 대문` 추가, 허브 버튼을 `⬅ 대문`으로 통일. URL 해시·쿼리 딥링크 진입(`#hub`·`#playroom`·`#lullaby` / `?view=hub`·`?view=playroom`) — 닫힌 대문 건너뛰고 바로 진입, 화면에 맞춰 주소 해시 유지. 기존 40편·율동·자장가·KidsPlayer 로직 불변
 *  · v3.2.41: 🖨️ 겨울 안전 활동지 · 색칠놀이 — 놀이방 그리드 끝에 카드 1장 추가(`🖨️ 겨울 안전 활동지 · 색칠놀이` / `A4 PDF 3종` → printables/winter-safety/), 대문 언어를 printablesWinter.lang으로 넘김. 대문 첫 화면(대문·허브) 새 버튼·행 0개, 기존 4가지 놀이·40편·율동·자장가·KidsPlayer 불변
 *  · v3.2.40: 🌛 자장가 5곡 시리즈 — 「숲속 반딧불이 기타 자장가」·「별빛 하프와 밤바다 파도」 추가(v2 볼륨업 +20% 음원). 3곡 시절 코드는 그대로 두고 데이터(lullabyInst.tracks 5곡)만 늘어 카드·전환·타이머가 자동 적용. 기존 40편·KidsPlayer 불변
 *  · v3.2.39: 허브 대문에 `생활 루틴 타이머` / `Routine Timer` 카드(#cardRoutineTimer → /routine-timer/) 정식 등록 — 카드 aria를 i18n(hub.routinetimer.aria)으로 ko/en 전환, 카드 클릭 시 대문 언어를 routineTimer.lang으로 넘겨 EN 대문에서는 루틴 타이머도 EN으로 열림, 캐시버스터만 갱신. 기존 코너·40편·율동·자장가·KidsPlayer 로직 불변
 *  · v3.2.38: 🌛 자장가 3곡 선택/전환 플레이어 — 「달빛 자장가」·「구름 요람 오르골」·「포근한 밤의 피아노」 선택 카드(#lullabyTracks), 곡마다 제목·분위기·설명·6악장 타임라인·커버, 고른 곡 localStorage(kids.v3.lullabyTrack) 기억, 재생 중 전환 시 새 곡 이어서 재생. 재생/시킹/반복/취침 타이머/20초 페이드아웃 그대로, 기존 40편·KidsPlayer 불변
 *  · v3.2.37: 🌛 자장가(가사 없는 30분 연주곡 「달빛 자장가」) 전용 플레이어 추가 — 허브 자장가 카드(lullabyInst)는 목록 없이 전용 화면(view-lullaby)으로 이동, 전용 <audio id="instAudio">로 재생/일시정지·시킹 진행 바·반복 재생(audio.loop)·취침 타이머(끄기/10/20/30분 · 마지막 20초 페이드아웃)·6악장 바로가기. 기존 KidsPlayer·40편 로직·가사·음원 불변
 *  · v3.2.36: 자장가 코너 표시 이름이 corners.lullaby.title(꿈나라 동요 / Dreamland Songs)로 바뀐 것에 맞춰 캐시버스터만 갱신 — 목록 헤더·곡 화면 헤더·aria는 코너 title을 그대로 읽으므로 코드 로직·가사·음원 불변.
 *  · v3.2.35: 자장가 코너(state.songCorner==='lullaby')는 율동 말풍선('같이 율동해요' 시작 안내·💃 배지·'지금 율동 포인트' aria)을 띄우지 않고, 그림 보기 토글·토스트는 자장가용 문구(lull.showScene·hideAria·showAria·onToast)로 분기. 안전동요·신나는 동요의 기존 문구·동작은 그대로 — 그림 장면 컷·가사·음원 불변.
 *  · v3.2.34: space·stars·waves 6컷 재제작·연결(space_1..6·stars_1..6·waves_1..6) + 3곡 KO/EN 정밀 싱크(lineEnds·wordTimes) 데이터, rainbow 파란 하늘 남색 바다 줄 전용 rainbow_7 추가·포도 컷(rainbow_2)은 보라 포도 줄 전용으로 분리. 코드 로직 변경 없음(가사·음원·다른 곡 불변).
 *  · v3.2.33: 카라오케 스윕 정밀 싱크 — 선택형 lineEnds(줄별 가창 끝)·wordTimes(단어별 [c0,c1,t0,t1]) 지원(없으면 기존 등속 스윕 그대로=하위 호환), CSS .line-main inline-block 으로 스윕 % 기준을 글자 폭에 맞춤. rainbow 6컷 재제작·연결(rainbow_1..6), birthday·rainbow 싱크 재실측. 가사·음원·다른 곡 불변.
 *  · v3.2.32: birthday 싱크 보정(times/timesEn) + 소원 컷(birthday_7) 분리 매핑에 따른 캐시버스터 갱신 — 코드 로직·가사·음원·다른 곡 불변.
 *  · v3.2.31: birthday 6컷 율동 재연결에 따른 캐시버스터 갱신 — 코드 로직·가사·음원·다른 곡 불변.
 *  · v3.2.30: 신규 5곡(birthday·stars·space·rainbow·waves) 6컷 율동 롤백에 따른 캐시버스터 갱신 — 코드 로직·가사·음원·합격 13곡 불변.
 *  · v3.2.29: 자장가 waves(파도 소리 꿈나라)에 6컷 수채화 컷 시퀀스(waves_* 6클립)를 기존과 같은 dance.cues/danceClips 규격으로 연결 — 12줄 cues 1:1 · 코드 로직·가사·음원·다른 곡 불변.
 *  · v3.2.28: 신나는 동요 rainbow(알록달록 무지개)에 6컷 수채화 컷 시퀀스(rainbow_* 6클립)를 기존과 같은 dance.cues/danceClips 규격으로 연결 — 16줄 cues 1:1 · 코드 로직·가사·음원·다른 곡 불변.
 *  · v3.2.27: 신나는 동요 space(반짝반짝 우주 로켓)에 6컷 수채화 컷 시퀀스(space_* 6클립)를 기존과 같은 dance.cues/danceClips 규격으로 연결 — 16줄 cues 1:1 · 코드 로직·가사·음원·다른 곡 불변.
 *  · v3.2.26: 신나는 동요 birthday(생일 축하해!)에 6컷 수채화 컷 시퀀스(birthday_* 6클립)를 기존과 같은 dance.cues/danceClips 규격으로 연결 — 16줄 cues 1:1 · 코드 로직·가사·음원·다른 곡 불변.
 *  · v3.2.25: 자장가 stars(포근한 별빛 자장가)에 6컷 수채화 컷 시퀀스(stars_* 6클립)를 기존과 같은 dance.cues/danceClips 규격으로 연결 — 12줄 cues 1:1 · 코드 로직·가사·음원·다른 곡 불변.
 *  · v3.2.24: 자장가 cloudblanket(구름 이불 덮어 줄게)에 6컷 수채화 컷 시퀀스(cloudblanket_* 6클립)를 기존과 같은 dance.cues/danceClips 규격으로 연결 — 12줄 cues 1:1 · 코드 로직·가사·음원·다른 곡 불변.
 *  · v3.2.23: 자장가 momhug(엄마 품 토닥토닥)에 6컷 수채화 컷 시퀀스(momhug_* 6클립)를 기존과 같은 dance.cues/danceClips 규격으로 연결 — 12줄 cues 1:1 · 코드 로직·가사·음원·다른 곡 불변.
 *  · v3.2.22: 신나는 동요 frog(개굴개굴 폴짝)에 6컷 수채화 컷 시퀀스(frog_* 6클립)를 기존과 같은 dance.cues/danceClips 규격으로 연결 — 16줄 cues 1:1 · 코드 로직·가사·음원·다른 곡 불변.
 *  · v3.2.21: 안전동요 mealtime(골고루 냠냠)에 6컷 수채화 컷 시퀀스(mealtime_* 6클립)를 기존과 같은 dance.cues/danceClips 규격으로 연결 — 16줄 cues 1:1 · 코드 로직·가사·음원·다른 곡 불변.
 *  · v3.2.20: 안전동요 seatbelt(딸깍! 안전벨트송)에 6컷 수채화 컷 시퀀스(seatbelt_* 6클립)를 기존과 같은 dance.cues/danceClips 규격으로 연결 — 16줄 cues 1:1 · 코드 로직·가사·음원·다른 곡 불변.
 *  · v3.2.19: 영어(EN) 화면 경력 표현 정리(data.js EN 사전 3곳 "20-Year"→"Preschool Teacher")에 따른 캐시 버스터 갱신뿐 · 코드 로직·콘텐츠 불변
 *  · v3.2.18: 안전동화 새 문구 9편(water·fire·playground·stranger·seatbelt·home·lost·rainsnow·toyfood) 한국어·영어 낭독 전면 재녹음 — data.js의 starts/startsEn·total/totalEn 실측 재계산과 음원 경로 캐시 버스터 ?v=3.2.18 반영 · 앱 로직·다른 동화 불변.
 *  · v3.2.17: 안전동화 2차 배치 4편(fire·playground·stranger·seatbelt) 17컷 재생성(+ seatbelt 1·4 선생님 복장 통일) — 동화 이미지 경로 캐시 버스터 ?v=3.2.17, 경력 문구 0건화 · 코드 로직·오디오·다른 동화 불변.
 *  · v3.2.16: 안전동화 1차 배치 4편(water·home·rainsnow·toyfood) 20컷 재생성 + 기존 경력 문구→"어린이집 선생님" 교체 — 동화 이미지 경로 캐시 버스터 ?v=3.2.16만 추가 · 코드 로직·대사·오디오·다른 동화 불변.
 *  · v3.2.15: 안전동화 1/10 「횡단보도는 손을 번쩍!」 6컷 전면 재생성(전 컷 엄마 동행·손잡기, 한국 우측통행·정지선 정차, 건너온 뒤 반대편 연속성) — 동화 이미지 경로 캐시 버스터 ?v=3.2.15만 추가 · 코드 로직·대사·오디오·다른 동화 불변.
 *  · v3.2.14: 자장가 forest(숲속 밤바람 자장가)·firefly(반딧불이 작은 불빛)에 6컷 수채화 컷 시퀀스(lull_forest_*·lull_firefly_* 12클립)를 기존과 같은 dance.cues/danceClips 규격으로 연결 — 12줄 cues 1:1 · 코드 로직·가사·음원·다른 곡 불변.
 *  · v3.2.13: 자장가 sleeptight(아침까지 쿨쿨)에 6컷 수채화 컷 시퀀스(sleep_* 6클립)를 기존 율동 클립과 같은 dance.cues/danceClips 규격으로 연결 — 가사 2줄당 1컷 · 코드 로직·가사·음원·다른 곡 불변.
 *  · v3.2.11: 표준 싱크 규격(4계층: 목소리=마스터 → 글자 전환 → 글자 흐르는 색깔 → 율동/입모양) 적용.
 *    SyncClock(ready 게이트 + 60ms 드리프트 스냅)으로 선생님 인사 립싱크(KO/EN 전용 영상)와 율동 클립을 잠그고,
 *    가사 줄 카라오케 색 스윕을 audio.currentTime으로 구동 — 가사·음원·율동 클립 내용 불변.
 *  · v3.2.10: 선생님 인사 영상(assets/teacher_hello.mp4)을 손 흔들기와 함께 말하는 듯 입이 자연스럽게 열고 닫히는 새 영상으로 교체 — 가사·음원·율동 클립 불변.
 *  · v3.2.9: 숲속 동물 친구들(funsong) 단체 컷 forest_jump를 하늘이+7친구(토끼·곰·다람쥐·부엉이·여우·아기 꽃사슴·아기 고슴도치) 전원이 모여 폴짝 점프하는 새 클립으로 교체 — 가사·음원·16줄 매핑 불변.
 *  · v3.2.8: 숲속 동물 친구들(funsong) 9번 줄 사슴 전용 forest_deer(아기 사슴)·10번 줄 고슴도치 전용 forest_hedgehog(아기 고슴도치) 2동작 추가 — 나머지 14줄·가사·음원 불변.
 *  · v3.2.7: 숲속 동물 친구들 율동송(funsong) 숲속동물 전용 율동 6동작(forest_*)으로 공용 클립 완전 교체 — 1차 5곡 전부 전용 율동 100%.
 *  · v3.2.6: 차 조심 길 조심(road) 교통안전 전용 율동 6동작(road_*)으로 공용 클립 완전 교체.
 *  · v3.2.5: 아기 공룡 쿵쿵쿵(dino) 3동작(dino_tail·dino_chomp·dino_splash) 재생성 — 하늘이 꼬리 소품 제거·풀 없는 흉내 율동·맨발 물장구+운동화 잔디 정리, dino_chomp 말풍선 문구 수정.
 *  · v3.2.4: 아기 공룡 쿵쿵쿵(dino) 공룡 전용 율동 6동작(dino_*)으로 공용 클립 완전 교체.
 *  · v3.2.3: 보글보글 손 씻기송(handwash) 손 씻기 전용 율동 6동작(hw_*)으로 공용 클립 완전 교체.
 *  · v3.2.2: 5곡 가사 수정(사용자 직접 수정) — 음원 재생성·싱크 재정렬, 오디오 URL ?v=3.2.2 캐시버스팅.
 *  · v3.2.1: 치카치카 반짝반짝(toothbrush) 양치 전용 율동 6동작(tb_*)으로 공용 클립 완전 교체.
 *  · v3.2.0: 영어 모드 전용 음원(audio/en) — 선생님 인사·안전동화 10편·동요/자장가 30곡.
 *    언어별 싱크(startsEn/timesEn)로 영어 낭독·영어 노래 가사 하이라이트·율동 큐가 정확히 맞으며
 *    영어 음원이 있는 항목은 '원곡 오디오 · 영어 자막' 폴백 배지를 표시하지 않는다.
 *  · 전체 한/영 전환(KR|EN, localStorage 유지, 영어 모드 한글 뜻 보기)
 *  · 단일 전역 오디오 컨트롤러(KidsPlayer) 연동 — 연속/반복 듣기, 이전/다음, 가사 점프, 슬립 타이머, 키즈 락
 *  · 하단 미니 플레이어 바 · 놀이방(사운드보드·안전 OX 퀴즈·칭찬 스티커판·리듬/박수 놀이)
 *  · v3.1.0 가사에 맞춘 율동 동요 — 활성 가사 줄(activeLineIdx) 전환과 같은 프레임에서 율동 클립·포인트 전환
 *  · v2.0.2 콘텐츠 보호(복사/드래그/우클릭 차단·워터마크·저작권 문구) 유지
 */
(function () {
  'use strict';

  var D = window.KIDS_DATA;
  var P = window.KidsPlayer;
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  var views = {};
  $$('.view').forEach(function (v) { views[v.dataset.view] = v; });
  var currentView = 'gate';

  var cornerMap = {};
  D.corners.forEach(function (c) { cornerMap[c.key] = c; });

  function lsGet(k, def) { try { var v = localStorage.getItem(k); return v === null ? def : v; } catch (e) { return def; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  var state = {
    lang: lsGet('kids.v3.lang', 'ko') === 'en' ? 'en' : 'ko',
    showKo: lsGet('kids.v3.showKo', '0') === '1',
    corner: 'story',
    storyIdx: 0,
    songCorner: 'safetySong',
    songIdx: 0,
    storyCut: 0,
    storyForced: false,
    songForced: false,
    danceOn: lsGet('kids.v3.dance', '1') !== '0',
    playroomPanel: null,   // null | 'soundboard' | 'quiz' | 'stickers' | 'rhythm'
    sbCat: 0,
    quiz: null,
    rhythmChant: 0,
    rhythmPlaying: false,
    rhythmTimer: null,
    locked: false,
    sleepOpen: false,
    stickerAwardedForLoad: false
  };

  /* =========================================================
     v3.2.11 표준 싱크 엔진 — SyncClock (목소리 = 마스터 시계)
     규격: docs/SYNC_SPEC.md · templates/sync-template.json
       · ready 게이트: 영상 readyState>=2(또는 1.2초 타임아웃)까지 기다렸다가 오디오·영상 같은 틱에 시작
       · exact  모드(립싱크): |video.currentTime - audio.currentTime| > 0.06초면 영상을 오디오에 스냅
       · follow 모드(율동 루프): 클립이 준비되는 즉시 재생, 재생/정지는 오디오를 따름
     ========================================================= */
  var SYNC_SNAP_THRESHOLD = 0.06;   // 60ms — 이 이상 벌어지면 영상을 오디오에 스냅
  var SYNC_START_ALIGN_THRESHOLD = 0.02; // 20ms — 재생 시작 450ms 창 안에서만 적용
  var SYNC_START_ALIGN_WINDOW = 450;     // ms — 시작 정렬 창(모바일 play() 지연 편차 상쇄)
  var SYNC_SNAP_COOLDOWN = 250;     // ms — 스냅 직후 연속 시크 방지
  var SYNC_READY_TIMEOUT = 1200;    // ms — 느린 네트워크에서도 오디오를 무한 대기시키지 않음
  var SYNC_SETTLE_MS = 180;         // ms — 스냅 직후 시크가 반영되는 동안은 드리프트 통계에서 제외

  function nowMs() {
    return (window.performance && performance.now) ? performance.now() : Date.now();
  }
  function SyncClock(video, audio, mode) {
    this.video = video;
    this.audio = audio;
    this.mode = mode || 'exact';
    this.rafId = 0;
    this.token = 0;
    this.readyTimer = null;
    this.lastSnapAt = 0;
    this.startedAt = 0;
    this.onBlocked = null;
    this.stats = { samples: 0, maxDrift: 0, snaps: 0, lastDrift: 0, starts: 0, settlingSkipped: 0 };
  }
  SyncClock.prototype.ready = function () { return !!(this.video && this.video.readyState >= 2); };
  SyncClock.prototype.cancel = function () {
    this.token++;
    if (this.readyTimer) { clearTimeout(this.readyTimer); this.readyTimer = null; }
    if (this.rafId) { cancelAnimationFrame(this.rafId); this.rafId = 0; }
  };
  SyncClock.prototype.pause = function (reset) {
    this.cancel();
    try { if (this.video) this.video.pause(); } catch (e) {}
    if (reset && this.video) { try { this.video.currentTime = 0; } catch (e) {} }
  };
  /** exact 모드: 영상이 준비(readyState>=2 또는 타임아웃)되면 오디오·영상을 같은 틱에 시작하고 60ms 잠금 루프를 건다. */
  SyncClock.prototype.start = function () {
    var self = this, v = this.video, a = this.audio;
    if (!v || !a) return false;
    this.cancel();
    var my = this.token;
    function go() {
      if (my !== self.token) return;
      if (self.readyTimer) { clearTimeout(self.readyTimer); self.readyTimer = null; }
      try { v.removeEventListener('loadeddata', go); v.removeEventListener('canplay', go); } catch (e) {}
      try { v.muted = true; v.defaultMuted = true; v.playsInline = true; } catch (e) {}
      if (self.mode === 'exact') { try { v.currentTime = a.currentTime || 0; } catch (e) {} self.startedAt = nowMs(); }
      try { var vp = v.play(); if (vp && typeof vp.catch === 'function') vp.catch(function () {}); } catch (e) {}
      try {
        var ap = a.play();
        if (ap && typeof ap.catch === 'function') ap.catch(function () { if (self.onBlocked) self.onBlocked(); });
      } catch (e) {}
      self.stats.starts++;
      if (self.mode === 'exact') self.loop();
    }
    if (this.ready()) { go(); return true; }
    try { v.addEventListener('loadeddata', go); v.addEventListener('canplay', go); } catch (e) {}
    this.readyTimer = setTimeout(go, SYNC_READY_TIMEOUT);
    return true;
  };
  /** follow 모드: 오디오는 이미 재생 중. 영상만 준비되는 즉시 재생한다(루프 클립의 자체 타임라인 유지). */
  SyncClock.prototype.follow = function () {
    var self = this, v = this.video;
    if (!v) return;
    this.cancel();
    var my = this.token;
    function go() {
      if (my !== self.token) return;
      if (self.readyTimer) { clearTimeout(self.readyTimer); self.readyTimer = null; }
      try { v.removeEventListener('loadeddata', go); v.removeEventListener('canplay', go); } catch (e) {}
      try { v.muted = true; v.defaultMuted = true; v.playsInline = true; } catch (e) {}
      try { var vp = v.play(); if (vp && typeof vp.catch === 'function') vp.catch(function () {}); } catch (e) {}
      self.stats.starts++;
    }
    if (this.ready()) { go(); return; }
    try { v.addEventListener('loadeddata', go); v.addEventListener('canplay', go); } catch (e) {}
    this.readyTimer = setTimeout(go, SYNC_READY_TIMEOUT);
  };
  SyncClock.prototype.loop = function () {
    var self = this;
    if (this.rafId) return;
    function tick() {
      self.rafId = 0;
      var v = self.video, a = self.audio;
      if (!v || !a || self.mode !== 'exact') return;
      if (a.paused || a.ended) return;
      var now = nowMs();
      if (v.readyState >= 2) {
        var d = Math.abs((v.currentTime || 0) - (a.currentTime || 0));
        if (now - self.lastSnapAt < SYNC_SETTLE_MS) {
          self.stats.settlingSkipped++;          // 방금 스냅한 시크가 반영되는 중
        } else {
          self.stats.samples++;
          self.stats.lastDrift = d;
          if (d > self.stats.maxDrift) self.stats.maxDrift = d;
          // 시작 정렬: 재생 시작 후 450ms 창 안에서는 20ms 넘게 벌어지면 맞춘다(모바일 play() 지연 편차 상쇄)
          var inStart = (now - self.startedAt) < SYNC_START_ALIGN_WINDOW;
          var thr = inStart ? SYNC_START_ALIGN_THRESHOLD : SYNC_SNAP_THRESHOLD;
          var wait = inStart ? SYNC_SETTLE_MS : SYNC_SNAP_COOLDOWN;
          if (d > thr && (now - self.lastSnapAt) > wait) {
            try { v.currentTime = a.currentTime || 0; } catch (e) {}
            self.lastSnapAt = now;
            self.stats.snaps++;
          }
        }
        // 영상이 준비됐는데 멈춰 있으면(모바일 버퍼링 자가 복구) 오디오 시점으로 맞춰 다시 재생
        if (v.paused) {
          try { v.currentTime = a.currentTime || 0; } catch (e) {}
          try { var vp = v.play(); if (vp && typeof vp.catch === 'function') vp.catch(function () {}); } catch (e) {}
        }
      }
      self.rafId = requestAnimationFrame(tick);
    }
    this.rafId = requestAnimationFrame(tick);
  };

  /* =========================================================
     i18n 도우미
     ========================================================= */
  function t(key, vars) {
    var table = (D.i18n && D.i18n[state.lang]) || {};
    var str = table[key];
    if (str == null && D.i18n && D.i18n.ko) str = D.i18n.ko[key];
    if (str == null) str = key;
    if (vars) {
      Object.keys(vars).forEach(function (k) {
        str = str.replace(new RegExp('\\{' + k + '\\}', 'g'), vars[k]);
      });
    }
    return str;
  }
  function L(obj) {
    if (obj == null) return '';
    if (typeof obj === 'string') return obj;
    if (state.lang === 'en' && obj.en != null) return obj.en;
    return obj.ko != null ? obj.ko : (obj.en || '');
  }
  function otherL(obj) {
    if (!obj || typeof obj === 'string') return '';
    return state.lang === 'en' ? obj.ko : obj.en;
  }

  /* =========================================================
     공용 유틸
     ========================================================= */
  var toastTimer = null;
  function showToast(msg, ms) {
    var el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, ms || 3000);
  }

  function formatTime(sec) {
    if (!isFinite(sec) || sec < 0) sec = 0;
    sec = Math.floor(sec);
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    return m + ':' + (s < 10 ? '0' + s : '' + s);
  }

  /* =========================================================
     Web Audio — 효과음 · 리듬 악기 · 실로폰 · 발음 피드백
     ========================================================= */
  var audioCtx = null;
  function getAudioCtx() {
    if (audioCtx) {
      if (audioCtx.state === 'suspended') { try { audioCtx.resume(); } catch (e) {} }
      return audioCtx;
    }
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try { audioCtx = new AC(); } catch (e) { audioCtx = null; }
    return audioCtx;
  }
  function noiseBuffer(ctx, dur) {
    var len = Math.max(1, Math.floor(ctx.sampleRate * dur));
    var buf = ctx.createBuffer(1, len, ctx.sampleRate);
    var d = buf.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    return buf;
  }
  function playTone(freq, dur, type, vol, delay, slideTo) {
    var ctx = getAudioCtx();
    if (!ctx) return;
    try {
      var now = ctx.currentTime + (delay || 0.01);
      var o = ctx.createOscillator();
      var g = ctx.createGain();
      o.type = type || 'sine';
      o.frequency.setValueAtTime(freq, now);
      if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, now + dur);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(vol || 0.18, now + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      o.connect(g);
      g.connect(ctx.destination);
      o.start(now);
      o.stop(now + dur + 0.03);
    } catch (e) {}
  }
  function playKnock() {
    var ctx = getAudioCtx();
    if (!ctx) return;
    try {
      var now = ctx.currentTime + 0.02;
      [0, 0.22].forEach(function (offset, i) {
        var o = ctx.createOscillator();
        var g = ctx.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(160, now + offset);
        o.frequency.exponentialRampToValueAtTime(70, now + offset + 0.12);
        g.gain.setValueAtTime(0.0001, now + offset);
        g.gain.exponentialRampToValueAtTime(i === 0 ? 0.5 : 0.4, now + offset + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.2);
        o.connect(g);
        g.connect(ctx.destination);
        o.start(now + offset);
        o.stop(now + offset + 0.24);
      });
    } catch (e) {}
  }
  function playChime() {
    [523.25, 659.25, 783.99, 1046.5].forEach(function (f, i) {
      playTone(f, 0.55, 'sine', 0.14, 0.05 + i * 0.11);
    });
  }
  function playPopTone(freq) {
    playTone(freq || 720, 0.16, 'sine', 0.16, 0.01, (freq || 720) * 1.35);
  }
  function playStickerSound() {
    [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach(function (f, i) {
      playTone(f, 0.35, 'triangle', 0.16, 0.02 + i * 0.08);
    });
  }
  function playCorrect() {
    [523.25, 659.25, 783.99, 1046.5].forEach(function (f, i) {
      playTone(f, 0.4, 'triangle', 0.18, 0.02 + i * 0.09);
    });
  }
  function playWrong() {
    playTone(330, 0.18, 'sine', 0.14, 0.01);
    playTone(262, 0.28, 'sine', 0.14, 0.17);
  }
  function playClap() {
    var ctx = getAudioCtx();
    if (!ctx) return;
    try {
      var now = ctx.currentTime + 0.01;
      var src = ctx.createBufferSource();
      src.buffer = noiseBuffer(ctx, 0.18);
      var bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 1400;
      bp.Q.value = 0.8;
      var g = ctx.createGain();
      g.gain.setValueAtTime(0.55, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      src.connect(bp); bp.connect(g); g.connect(ctx.destination);
      src.start(now);
    } catch (e) {}
    playTone(900, 0.05, 'square', 0.04, 0.01);
  }
  function playDrum() {
    var ctx = getAudioCtx();
    if (!ctx) return;
    try {
      var now = ctx.currentTime + 0.01;
      var o = ctx.createOscillator();
      var g = ctx.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(150, now);
      o.frequency.exponentialRampToValueAtTime(48, now + 0.2);
      g.gain.setValueAtTime(0.6, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      o.connect(g); g.connect(ctx.destination);
      o.start(now); o.stop(now + 0.3);
      var src = ctx.createBufferSource();
      src.buffer = noiseBuffer(ctx, 0.08);
      var lp = ctx.createBiquadFilter();
      lp.type = 'lowpass'; lp.frequency.value = 400;
      var ng = ctx.createGain();
      ng.gain.setValueAtTime(0.25, now);
      ng.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
      src.connect(lp); lp.connect(ng); ng.connect(ctx.destination);
      src.start(now);
    } catch (e) {}
  }
  function playTambourine() {
    var ctx = getAudioCtx();
    if (!ctx) return;
    try {
      var now = ctx.currentTime + 0.01;
      [0, 0.09].forEach(function (off, i) {
        var src = ctx.createBufferSource();
        src.buffer = noiseBuffer(ctx, 0.14);
        var hp = ctx.createBiquadFilter();
        hp.type = 'highpass'; hp.frequency.value = 5200;
        var g = ctx.createGain();
        g.gain.setValueAtTime(i === 0 ? 0.32 : 0.22, now + off);
        g.gain.exponentialRampToValueAtTime(0.001, now + off + 0.12);
        src.connect(hp); hp.connect(g); g.connect(ctx.destination);
        src.start(now + off);
      });
    } catch (e) {}
  }
  function playXylo(freq) {
    playTone(freq, 0.75, 'triangle', 0.24, 0.005);
    playTone(freq * 2, 0.35, 'sine', 0.07, 0.005);
  }

  /* 음성 발음 (Web Speech API) — 지원하지 않는 환경에서도 시각 피드백/토스트는 동작 */
  function speak(text, langTag) {
    var synth = window.speechSynthesis;
    if (!synth || typeof window.SpeechSynthesisUtterance === 'undefined') return false;
    try {
      if (synth.cancel) synth.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = langTag;
      u.rate = langTag.indexOf('ko') === 0 ? 0.95 : 0.82;
      u.pitch = 1.15;
      var voices = synth.getVoices ? synth.getVoices() : [];
      for (var i = 0; i < voices.length; i++) {
        if (voices[i].lang && voices[i].lang.toLowerCase().indexOf(langTag.slice(0, 2)) === 0) { u.voice = voices[i]; break; }
      }
      synth.speak(u);
      return true;
    } catch (e) { return false; }
  }

  /* =========================================================
     화면 전환 · 언어 토글 위치 이동
     ========================================================= */
  function pauseHello() {
    try { audioHello.pause(); } catch (e) {}
  }

  function placeLangToggle(viewName) {
    var slot = views[viewName] && views[viewName].querySelector('.lang-slot');
    var toggle = $('#langToggle');
    if (slot && toggle && toggle.parentNode !== slot) slot.appendChild(toggle);
  }

  /* =========================================================
     v3.2.42 뒤로 가기 흐름 통일 — URL 해시·쿼리 딥링크
     · #hub / ?view=hub           → 닫힌 대문·인사 건너뛰고 바로 메뉴 허브
     · #playroom / ?view=playroom → 바로 놀이방 목록
     · #lullaby / ?view=lullaby   → 바로 자장가
     · 화면에 맞춰 주소 해시를 바꿔 새로고침해도 같은 단계로 돌아온다
       (대문·인사는 해시 없음, 허브 안의 목록·동화·동요는 #hub)
     ========================================================= */
  function deepLinkView() {
    var v = '';
    var m = String(location.search || '').match(/[?&]view=([a-z]+)/i);
    if (m && m[1]) v = m[1].toLowerCase();
    if (!v) v = String(location.hash || '').replace(/^#\/?/, '').split(/[?&]/)[0].toLowerCase();
    if (v === 'home' || v === 'hub' || v === 'menu') return 'hub';
    if (v === 'playroom' || v === 'play') return 'playroom';
    if (v === 'lullaby' || v === 'lullabies') return 'lullaby';
    if (v === 'gate' || v === 'door') return 'gate';
    return '';
  }

  function syncViewUrl(name) {
    try {
      var parts = String(location.search || '').replace(/^\?/, '').split('&').filter(function (p) { return p && !/^view=/i.test(p); });
      var q = parts.length ? ('?' + parts.join('&')) : '';
      var h = '';
      if (name === 'hub' || name === 'list' || name === 'story' || name === 'song') h = '#hub';
      else if (name === 'playroom') h = '#playroom';
      else if (name === 'lullaby') h = '#lullaby';
      var next = location.pathname + q + h;
      if (next !== (location.pathname + location.search + location.hash)) history.replaceState(history.state, '', next);
    } catch (e) {}
  }

  function openDeepLink() {
    var target = deepLinkView();
    if (!target || target === 'gate' || state.locked) return false;
    if (target === 'playroom') state.playroomPanel = null;
    goTo(target);
    return true;
  }

  function showView(name) {
    if (currentView === 'intro') { clearIntroTimers(); pauseTeacherVideo(false); }
    if (currentView === 'playroom' && name !== 'playroom') stopChant();
    if (currentView === 'song' && name !== 'song') pauseDanceVideo();
    if (currentView === 'lullaby' && name !== 'lullaby') leaveLullaby();
    pauseHello();
    if (views[currentView] && currentView !== name) views[currentView].classList.remove('is-active');
    views[name].classList.add('is-active');
    currentView = name;
    document.body.dataset.view = name;
    document.body.dataset.currentView = name;
    syncViewUrl(name);
    placeLangToggle(name);
    try { views[name].scrollTop = 0; } catch (e) {}
    updateMiniPlayer();
    closeSleepPanel(true);
  }

  function goTo(name) {
    if (!views[name] || state.locked) return;
    showView(name);
    if (name === 'gate') resetGate();
    else if (name === 'intro') startIntro();
    else if (name === 'list') enterList();
    else if (name === 'story') enterStory();
    else if (name === 'song') enterSong();
    else if (name === 'lullaby') enterLullaby();
    else if (name === 'playroom') { if (state.playroomPanel == null) renderPlayroom(); else renderPlayroom(); }
  }

  // v3.2.42: 주소 해시가 바뀌면(예: /#hub) 같은 페이지에서도 바로 그 화면으로 이동
  window.addEventListener('hashchange', function () {
    if (state.locked) return;
    var target = deepLinkView();
    if (!target) return;
    if (target === 'gate') { if (currentView !== 'gate') goTo('gate'); return; }
    if (target === 'playroom') { state.playroomPanel = null; if (currentView !== 'playroom') goTo('playroom'); return; }
    if (currentView !== target) goTo(target);
  });

  /* =========================================================
     언어 전환 · 한글 뜻 보기
     ========================================================= */
  function applyStaticI18n() {
    document.title = t('doc.title');
    document.documentElement.lang = state.lang;
    document.body.dataset.lang = state.lang;
    $$('[data-i18n]').forEach(function (el) { el.textContent = t(el.dataset.i18n); });
    $$('[data-i18n-html]').forEach(function (el) { el.innerHTML = t(el.dataset.i18nHtml); });
    $('#btnOpenDoor').setAttribute('aria-label', t('gate.openAria'));
    $('#btnPlayroomBack').setAttribute('aria-label', state.playroomPanel ? t('playroom.backGridAria') : t('playroom.backHubAria'));
    $('#btnHubHome').setAttribute('aria-label', t('hub.homeAria'));
    if ($('#btnIntroBack')) $('#btnIntroBack').setAttribute('aria-label', t('hub.homeAria'));
    $('#miniPlayer').setAttribute('aria-label', t('mini.aria'));
    $('#miniPlay').setAttribute('aria-label', t('mini.playAria'));
    $('#miniPrev').setAttribute('aria-label', t('mini.prevAria'));
    $('#miniNext').setAttribute('aria-label', t('mini.nextAria'));
    $('#miniInfo').title = t('mini.return');
    $('#songPlayBtn').setAttribute('aria-label', t('song.playAria'));
    $('#songProgress').setAttribute('aria-label', t('song.progressAria'));
    $('#songLyrics').setAttribute('aria-label', t('song.lyricsAria'));
    $('#btnStoryPrev').setAttribute('aria-label', t('story.prevCutAria'));
    $('#btnStoryNext').setAttribute('aria-label', t('story.nextCutAria'));
    $('#storyLockBtn').setAttribute('aria-label', t('tools.lockAria'));
    $('#songLockBtn').setAttribute('aria-label', t('tools.lockAria'));
    $('#storySleepBtn').setAttribute('aria-label', t('tools.sleepAria'));
    $('#songSleepBtn').setAttribute('aria-label', t('tools.sleepAria'));
    $('#kidsLockHold').setAttribute('aria-label', t('lock.holdAria'));
    $('#sleepPanel').setAttribute('aria-label', t('sleep.title'));
    if ($('#view-lullaby')) $('#view-lullaby').setAttribute('aria-label', t('lullaby.aria', { title: instTrackTitle() }));
    if ($('#lullabyTracks')) $('#lullabyTracks').setAttribute('aria-label', t('lullaby.tracksAria'));
    if ($('#lullabyTimer')) $('#lullabyTimer').setAttribute('aria-label', t('lullaby.timerLabel'));
    if ($('#lullabyProgress')) $('#lullabyProgress').setAttribute('aria-label', t('lullaby.progressAria'));
    if ($('#lullabyRepeatBtn')) $('#lullabyRepeatBtn').setAttribute('aria-label', t('lullaby.repeatAria'));
    // 코너 카드 aria
    $$('.corner-card[data-corner]').forEach(function (c) {
      var cm = cornerMap[c.dataset.corner];
      if (cm) c.setAttribute('aria-label', L(cm.title) + ', ' + L(cm.hubSub));
    });
    if ($('#cardPlayroom')) $('#cardPlayroom').setAttribute('aria-label', t('hub.playroom.aria'));
    if ($('#cardRoutineTimer')) $('#cardRoutineTimer').setAttribute('aria-label', t('hub.routinetimer.aria'));
    if ($('#cardSafetyEdu')) $('#cardSafetyEdu').setAttribute('aria-label', t('hub.safetyedu.aria'));
    if ($('#cardColoringWB')) $('#cardColoringWB').setAttribute('aria-label', t('hub.coloringwb.aria'));
    // 언어 토글 상태
    $$('.lang-btn', $('#langToggle')).forEach(function (b) {
      var on = b.dataset.lang === state.lang;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    updateShowKoRows();
    updatePlayTools();
    updateMiniPlayer();
    updateInstUI();
  }

  function setLang(lang) {
    if (state.locked) return;
    if (lang !== 'ko' && lang !== 'en') lang = 'ko';
    if (state.lang === lang) return;
    state.lang = lang;
    lsSet('kids.v3.lang', lang);
    if (typeof P.setLang === 'function') P.setLang(lang);
    applyStaticI18n();
    renderCurrentForLang();
    warmTeacherVideo();   // v3.2.11: 바뀐 언어 인사 영상을 준비(반대 언어도 캐시에 워밍)
    if (currentView === 'intro') startIntro();   // v3.2.0: 인사 화면에서 언어를 바꾸면 그 언어 인사 음원·립싱크 영상으로 다시 재생
    showToast(lang === 'en' ? '🌍 English mode' : '🌍 한국어 모드', 1600);
  }

  function renderCurrentForLang() {
    if (currentView === 'list') enterList();
    else if (currentView === 'story') renderStory(false);
    else if (currentView === 'song') renderSong(false);
    else if (currentView === 'lullaby') renderLullaby();
    else if (currentView === 'playroom') renderPlayroom();
    refreshIntroTexts();
  }

  function setShowKo(v) {
    state.showKo = !!v;
    lsSet('kids.v3.showKo', state.showKo ? '1' : '0');
    updateShowKoRows();
    if (currentView === 'story') { updateStoryKoLine(); }
    else if (currentView === 'song') { var s = P.getState(); renderLyrics(currentSongItem()); highlightLyrics(songLineEls, $('#songLyrics'), s.currentTime, s.duration, songLineTimes); }
  }

  function updateShowKoRows() {
    var en = state.lang === 'en';
    [$('#storyShowKoRow'), $('#songShowKoRow')].forEach(function (row) { if (row) row.hidden = !en; });
    [$('#storyShowKoBtn'), $('#songShowKoBtn')].forEach(function (btn) {
      if (!btn) return;
      btn.classList.toggle('is-on', state.showKo);
      btn.setAttribute('aria-pressed', state.showKo ? 'true' : 'false');
    });
  }

  /* =========================================================
     1. 대문
     ========================================================= */
  var doorStage = $('#doorStage');
  var btnOpenDoor = $('#btnOpenDoor');
  var doorBusy = false;
  var doorTimers = [];

  function clearDoorTimers() { doorTimers.forEach(clearTimeout); doorTimers = []; }

  function resetGate() {
    clearDoorTimers();
    doorBusy = false;
    doorStage.classList.remove('is-open', 'is-knocking');
    btnOpenDoor.disabled = false;
    btnOpenDoor.classList.remove('is-pressed');
  }

  function openDoor() {
    if (doorBusy || state.locked) return;
    doorBusy = true;
    btnOpenDoor.disabled = true;
    btnOpenDoor.classList.add('is-pressed');
    playKnock();
    doorStage.classList.remove('is-open');
    doorStage.classList.add('is-knocking');
    doorTimers.push(setTimeout(function () {
      doorStage.classList.remove('is-knocking');
      doorStage.classList.add('is-open');
      playChime();
      doorTimers.push(setTimeout(function () { goTo('intro'); }, 900));
    }, 430));
  }
  btnOpenDoor.addEventListener('click', openDoor);
  doorStage.addEventListener('click', openDoor);

  /* =========================================================
     2. 선생님 인사 (v3.2.11: 음성 마스터 립싱크 영상 + SyncClock 잠금)
     ========================================================= */
  var audioHello = $('#audioHello');
  var teacherVideo = $('#teacherVideo');
  var introLine1 = $('#introLine1');
  var introLine2 = $('#introLine2');
  var autoHubTimer = null, fallbackTimer = null, line2Timer = null;
  var TEACHER_QV = '?v=3.2.52';          // v3.2.11 립싱크 영상 캐시버스팅
  var teacherClock = (audioHello && teacherVideo) ? new SyncClock(teacherVideo, audioHello, 'exact') : null;
  var teacherWarm = null;                 // 반대 언어 영상 미리 받기용 숨은 엘리먼트

  function teacherVideoSrcFor(lang) {
    var hv = (D.teacher && D.teacher.helloVideo) || {};
    if (lang === 'en') return hv.en || hv.ko || 'assets/teacher_hello_ko.mp4';
    return hv.ko || hv.en || 'assets/teacher_hello_ko.mp4';
  }
  function setTeacherVideoSrc(src) {
    if (!teacherVideo || !src) return;
    var full = src + TEACHER_QV;
    if (teacherVideo.dataset.srcFull === full) return;
    teacherVideo.dataset.srcFull = full;
    teacherVideo.dataset.lang = (src.indexOf('_en') >= 0 ? 'en' : 'ko');
    teacherVideo.setAttribute('src', full);
    try { teacherVideo.load(); } catch (e) {}
  }
  function warmTeacherVideo() {
    // 현재 언어는 #teacherVideo가 미리 받고, 반대 언어는 숨은 엘리먼트로 미리 받아 캐시에 올린다.
    if (teacherVideo && currentView !== 'intro') setTeacherVideoSrc(teacherVideoSrcFor(state.lang));
    var other = teacherVideoSrcFor(state.lang === 'en' ? 'ko' : 'en');
    if (!other) return;
    var full = other + TEACHER_QV;
    if (!teacherWarm) {
      try {
        teacherWarm = document.createElement('video');
        teacherWarm.muted = true; teacherWarm.defaultMuted = true; teacherWarm.playsInline = true;
        teacherWarm.preload = 'auto'; teacherWarm.setAttribute('aria-hidden', 'true');
      } catch (e) { teacherWarm = null; return; }
    }
    if (teacherWarm.dataset.srcFull !== full) {
      teacherWarm.dataset.srcFull = full;
      teacherWarm.setAttribute('src', full);
      try { teacherWarm.load(); } catch (e) {}
    }
  }
  function playTeacherVideo() {
    // v3.2.11: 재생은 SyncClock.start()가 음원·영상을 같은 틱에 잠가서 시작한다.
    if (teacherClock) { teacherClock.start(); return; }
    if (!teacherVideo) return;
    try {
      teacherVideo.muted = true;
      teacherVideo.defaultMuted = true;
      teacherVideo.playsInline = true;
      teacherVideo.currentTime = 0;
      var vp = teacherVideo.play();
      if (vp && typeof vp.catch === 'function') vp.catch(function () {});
    } catch (e) {}
  }
  function pauseTeacherVideo(reset) {
    if (teacherClock) { teacherClock.pause(reset); return; }
    if (!teacherVideo) return;
    try {
      teacherVideo.pause();
      if (reset) teacherVideo.currentTime = 0;
    } catch (e) {}
  }
  function clearIntroTimers() {
    clearTimeout(autoHubTimer); autoHubTimer = null;
    clearTimeout(fallbackTimer); fallbackTimer = null;
    clearTimeout(line2Timer); line2Timer = null;
  }
  function refreshIntroTexts() {
    // data-i18n으로 이미 반영되지만, 인사말이 다시 보일 수 있도록 클래스 보장
    if (currentView === 'intro') {
      introLine1.classList.add('show');
      introLine2.classList.add('show');
    }
  }
  function startIntro() {
    clearIntroTimers();
    try { if (!P.audioEl.paused) P.pause(); } catch (e) {}
    introLine1.classList.remove('show');
    introLine2.classList.remove('show');
    // v3.2.11: 선택 언어의 립싱크 전용 영상(무음)과 인사 음원을 한 마스터 시계로 잠근다
    setTeacherVideoSrc(teacherVideoSrcFor(state.lang));
    // v3.2.0: 선택한 언어(KR|EN)에 맞는 선생님 인사 음원
    var helloAudioMap = (D.teacher && D.teacher.helloAudio) || {};
    var helloSrc = (state.lang === 'en' ? (helloAudioMap.en || helloAudioMap.ko) : helloAudioMap.ko) || 'audio/teacher_hello.mp3';
    if (audioHello.getAttribute('src') !== helloSrc) {
      audioHello.setAttribute('src', helloSrc);
      try { audioHello.load(); } catch (e) {}
    }
    try { audioHello.currentTime = 0; } catch (e) {}
    requestAnimationFrame(function () { introLine1.classList.add('show'); });
    line2Timer = setTimeout(function () { introLine2.classList.add('show'); }, 950);
    if (teacherClock) {
      // ready 게이트: 영상 readyState>=2(또는 1.2초) 후 오디오·영상 같은 틱 시작 + 60ms 드리프트 스냅
      teacherClock.onBlocked = function () { if (currentView === 'intro') showToast(t('toast.introSound')); };
      teacherClock.start();
    } else {
      var p = audioHello.play();
      if (p && typeof p.catch === 'function') {
        p.catch(function () {
          if (currentView === 'intro') showToast(t('toast.introSound'));
        });
      }
    }
    fallbackTimer = setTimeout(function () { if (currentView === 'intro') finishIntro(); }, 7600);
  }
  function finishIntro() {
    if (currentView !== 'intro') return;
    clearTimeout(fallbackTimer); fallbackTimer = null;
    clearTimeout(line2Timer); line2Timer = null;
    introLine1.classList.add('show');
    introLine2.classList.add('show');
    // 인사 영상은 마지막 포근한 표정에서 자연스럽게 멈춘 뒤 허브로 넘어갑니다.
    pauseTeacherVideo(false);
    if (autoHubTimer) clearTimeout(autoHubTimer);
    autoHubTimer = setTimeout(function () { if (currentView === 'intro') goTo('hub'); }, 1050);
  }
  audioHello.addEventListener('ended', function () { if (currentView === 'intro') finishIntro(); });
  // v3.2.11: 오디오가 버퍼링으로 멈추면 영상도 즉시 멈추고, 다시 재생되면 같은 시점으로 붙여 재생
  audioHello.addEventListener('waiting', function () {
    if (currentView === 'intro' && teacherVideo) { try { teacherVideo.pause(); } catch (e) {} }
  });
  audioHello.addEventListener('playing', function () {
    if (currentView !== 'intro' || !teacherVideo || !teacherClock) return;
    if (teacherVideo.paused && !audioHello.ended) {
      try { teacherVideo.currentTime = audioHello.currentTime || 0; } catch (e) {}
      try { var vp = teacherVideo.play(); if (vp && typeof vp.catch === 'function') vp.catch(function () {}); } catch (e) {}
    }
  });
  audioHello.addEventListener('timeupdate', function () {
    if (currentView === 'intro' && audioHello.currentTime > 1.15) introLine2.classList.add('show');
  });
  $('#btnReplayHello').addEventListener('click', function () { if (!state.locked) startIntro(); });
  $('#btnGoCorners').addEventListener('click', function () {
    if (state.locked) return;
    clearIntroTimers();
    pauseTeacherVideo(false);
    goTo('hub');
  });

  /* =========================================================
     3. 허브 (4대 놀이 코너 + 놀이방)
     ========================================================= */
  $('#btnHubHome').addEventListener('click', function () { goTo('gate'); });
  // v3.2.42: 인사 화면 ← → 닫힌 대문 (인사는 잠시 뒤 자동으로 허브로 넘어가므로 직전 단계는 대문)
  $('#btnIntroBack').addEventListener('click', function () { if (!state.locked) goTo('gate'); });

  $$('.corner-card[data-corner]').forEach(function (card) {
    card.addEventListener('click', function () {
      if (state.locked) return;
      if (card.dataset.corner === 'lullabyInst') { goTo('lullaby'); return; }
      state.corner = card.dataset.corner;
      goTo('list');
    });
  });
  $('#cardPlayroom').addEventListener('click', function () {
    if (state.locked) return;
    state.playroomPanel = null;
    goTo('playroom');
  });
  // v3.2.39: 생활 루틴 타이머 카드 — 대문 언어(KR/EN)를 루틴 타이머의 저장 언어(routineTimer.lang)로 넘기고 링크 이동
  var cardRoutineTimer = $('#cardRoutineTimer');
  if (cardRoutineTimer) cardRoutineTimer.addEventListener('click', function (e) {
    if (state.locked) { e.preventDefault(); return; }
    try { localStorage.setItem('routineTimer.lang', state.lang); } catch (e2) {}
  });

  // v3.2.43: 안전 교육 · 색칠 워크북 카드 — 키즈 락 중에는 페이지 이동 잠금(언어는 kids.v3.lang 공유)
  ['#cardSafetyEdu', '#cardColoringWB'].forEach(function (sel) {
    var c = $(sel);
    if (c) c.addEventListener('click', function (e) { if (state.locked) e.preventDefault(); });
  });

  $$('[data-go]').forEach(function (b) {
    b.addEventListener('click', function () { goTo(b.dataset.go); });
  });

  /* =========================================================
     4. 상황별 목록 (코너별 카드 — 안전동화 11편, 안전동요·신나는 동요·꿈나라 동요 10곡씩)
     ========================================================= */
  var listView = views.list;
  var listGrid = $('#listGrid');

  function itemsFor(cornerKey) {
    return cornerKey === 'story' ? D.stories : D.lists[cornerKey];
  }

  function countLabel(kind, n) {
    if (state.lang === 'en') return n + (kind === 'story' ? ' stories' : ' songs');
    return n + (kind === 'story' ? '개' : '곡');
  }

  function enterList() {
    var corner = cornerMap[state.corner] || cornerMap.story;
    var items = itemsFor(corner.key);

    listView.classList.remove('theme-story', 'theme-mint', 'theme-sunny', 'theme-night');
    listView.classList.add(corner.theme);
    listView.setAttribute('aria-label', t('list.cornerAria', { title: L(corner.title) }));

    $('#listEmoji').textContent = corner.emoji;
    $('#listTitle').textContent = L(corner.title);
    $('#listHint').textContent = L(corner.listHint);
    $('#listCount').textContent = countLabel(corner.kind, items.length);
    $('#listFoot').textContent = t(corner.kind === 'story' ? 'list.foot.story' : 'list.foot.song');
    var listTeacher = $('#listTeacher');
    if (listTeacher) {
      listTeacher.textContent = L(corner.teacherLine) || '';
      listTeacher.style.display = L(corner.teacherLine) ? '' : 'none';
    }

    listGrid.innerHTML = '';
    items.forEach(function (it, i) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pick-card';
      btn.setAttribute('role', 'listitem');
      btn.setAttribute('aria-label', t('list.cardAria', { n: i + 1, situation: L(it.situation), title: L(it.title) }));
      btn.style.animationDelay = (i * 38) + 'ms';

      var thumbWrap = document.createElement('span');
      thumbWrap.className = 'pick-thumb';
      var img = document.createElement('img');
      img.src = corner.kind === 'story' ? it.thumb : it.cover;
      img.alt = '';
      img.draggable = false;
      img.setAttribute('draggable', 'false');
      img.loading = 'lazy';
      var num = document.createElement('span');
      num.className = 'pick-num';
      num.textContent = String(i + 1);
      var wm = document.createElement('span');
      wm.className = 'wm wm-thumb';
      wm.setAttribute('aria-hidden', 'true');
      wm.textContent = '우리들의 어린이집 · kids.hancum.com';
      thumbWrap.appendChild(img);
      thumbWrap.appendChild(num);
      thumbWrap.appendChild(wm);

      var body = document.createElement('span');
      body.className = 'pick-body';
      var tag = document.createElement('span');
      tag.className = 'pick-tag';
      tag.textContent = L(it.situation);
      var name = document.createElement('span');
      name.className = 'pick-name';
      name.textContent = L(it.title);
      body.appendChild(tag);
      body.appendChild(name);

      btn.appendChild(thumbWrap);
      btn.appendChild(body);
      btn.addEventListener('click', function () {
        if (state.locked) return;
        if (corner.kind === 'story') {
          state.corner = 'story';
          state.storyIdx = i;
          state.storyForced = true;
          goTo('story');
        } else {
          state.corner = corner.kind;
          state.songCorner = corner.kind;
          state.songIdx = i;
          state.songForced = true;
          goTo('song');
        }
      });
      listGrid.appendChild(btn);
    });
  }

  /* =========================================================
     공용: 재생 모드 · 슬립 · 잠금 · 플레이어 도구 버튼
     ========================================================= */
  var REPEAT_ICONS = { off: '➡️', one: '🔂', all: '🔁' };
  function repeatLabel(mode) { return t('repeat.' + mode + '.label'); }
  function repeatShort(mode) { return t('repeat.' + mode + '.short'); }

  function updateRepeatButtons() {
    var s = P.getState();
    var mode = s.repeatMode;
    document.body.dataset.repeatMode = mode;
    var icon = REPEAT_ICONS[mode] || '➡️';
    var aria = t('repeat.aria', { label: repeatLabel(mode) });
    var storyBtn = $('#storyRepeatBtn');
    if (storyBtn) {
      storyBtn.querySelector('.tool-icon').textContent = icon;
      storyBtn.querySelector('.tool-label').textContent = repeatShort(mode);
      storyBtn.setAttribute('aria-label', aria);
      storyBtn.dataset.mode = mode;
    }
    var songBtn = $('#songRepeatBtn');
    if (songBtn) {
      songBtn.querySelector('.rm-icon').textContent = icon;
      songBtn.querySelector('.rm-label').textContent = repeatShort(mode);
      songBtn.setAttribute('aria-label', aria);
      songBtn.dataset.mode = mode;
    }
    updateItemNavButtons('#storyPrevItem', '#storyNextItem');
    updateItemNavButtons('#songPrevItem', '#songNextItem');
    updateMiniPlayer();
  }

  function onRepeatClick() {
    if (state.locked) return;
    var mode = P.cycleRepeatMode();
    showToast(t('repeat.toast', { icon: REPEAT_ICONS[mode], label: repeatLabel(mode) }), 2200);
    playPopTone(660);
  }
  $('#storyRepeatBtn').addEventListener('click', onRepeatClick);
  $('#songRepeatBtn').addEventListener('click', onRepeatClick);

  function updateItemNavButtons(prevSel, nextSel) {
    var prev = $(prevSel), next = $(nextSel);
    if (prev) prev.disabled = !P.canPrev();
    if (next) next.disabled = !P.canNext();
  }

  /* ---------------- 슬립 타이머 ---------------- */
  function updateSleepUI(s) {
    s = s || P.getState();
    var active = s.sleepMinutes > 0 && s.sleepRemaining > 0;
    var remainTxt = active ? formatTime(Math.ceil(s.sleepRemaining)) : '';
    var remainEl = $('#sleepRemain');
    if (remainEl) {
      remainEl.textContent = t('sleep.remaining') + ' ' + (active ? remainTxt : '—');
      remainEl.classList.toggle('is-active', active);
    }
    ['#storySleepBadge', '#songSleepBadge'].forEach(function (sel) {
      var el = $(sel);
      if (!el) return;
      el.hidden = !active;
      el.textContent = active ? remainTxt : '';
    });
    $$('.sleep-chip').forEach(function (chip) {
      var m = Number(chip.dataset.sleep) || 0;
      chip.classList.toggle('is-active', active ? m === s.sleepMinutes : m === 0);
    });
    document.body.dataset.sleep = active ? String(s.sleepMinutes) : 'off';
    document.body.dataset.sleepRemaining = active ? String(Math.ceil(s.sleepRemaining)) : '0';
    document.body.classList.toggle('is-sleep-active', active);
  }

  function openSleepPanel() {
    if (state.locked) return;
    state.sleepOpen = true;
    var p = $('#sleepPanel');
    p.hidden = false;
    requestAnimationFrame(function () { p.classList.add('show'); });
    updateSleepUI();
  }
  function closeSleepPanel(silent) {
    state.sleepOpen = false;
    var p = $('#sleepPanel');
    if (!p) return;
    p.classList.remove('show');
    p.hidden = true;
  }
  function toggleSleepPanel() {
    if (state.locked) return;
    if (state.sleepOpen) closeSleepPanel(); else openSleepPanel();
  }
  $('#storySleepBtn').addEventListener('click', function (e) { e.stopPropagation(); toggleSleepPanel(); });
  $('#songSleepBtn').addEventListener('click', function (e) { e.stopPropagation(); toggleSleepPanel(); });
  $$('.sleep-chip').forEach(function (chip) {
    chip.addEventListener('click', function (e) {
      e.stopPropagation();
      if (state.locked) return;
      var m = Number(chip.dataset.sleep) || 0;
      P.setSleepTimer(m);
      if (m > 0) showToast(t('sleep.setToast', { m: m }), 2200);
      else showToast(t('sleep.offToast'), 1800);
      closeSleepPanel();
    });
  });
  document.addEventListener('pointerdown', function (e) {
    if (!state.sleepOpen) return;
    if (e.target.closest && (e.target.closest('#sleepPanel') || e.target.closest('.sleep-tool'))) return;
    closeSleepPanel();
  });

  function updatePlayTools() {
    updateRepeatButtons();
    updateSleepUI();
  }

  /* =========================================================
     키즈 락 (화면 잠금)
     ========================================================= */
  var HOLD_MS = 3000;
  var RING_LEN = 2 * Math.PI * 52;
  var holdRaf = 0, holdStart = 0, holdActive = false, holdDone = false;

  function setLockHintDefault() {
    var hint = $('#kidsLockHint');
    if (hint) { hint.textContent = t('lock.hint'); hint.classList.remove('is-holding'); }
  }
  function resetLockHoldUI() {
    if (holdRaf) { cancelAnimationFrame(holdRaf); holdRaf = 0; }
    holdActive = false; holdDone = false; holdStart = 0;
    var ring = $('#kidsLockRing');
    if (ring) { ring.style.strokeDasharray = String(RING_LEN); ring.style.strokeDashoffset = String(RING_LEN); }
    var btn = $('#kidsLockHold');
    if (btn) btn.classList.remove('is-holding');
    var icon = $('#kidsLockIcon');
    if (icon) icon.textContent = '🔒';
    setLockHintDefault();
    document.body.dataset.lockHold = '0';
  }
  function activateKidsLock() {
    if (state.locked) return;
    state.locked = true;
    closeSleepPanel(true);
    stopChant();
    pauseDanceVideo();
    resetLockHoldUI();
    document.body.classList.add('kids-locked');
    document.body.dataset.kidsLock = 'on';
    var ov = $('#kidsLockOverlay');
    ov.hidden = false;
    ov.setAttribute('aria-hidden', 'false');
    var s = P.getState();
    var tr = $('#kidsLockTrack');
    if (tr) {
      tr.textContent = s.hasTrack
        ? ((s.kind === 'story' ? '🛡️ ' : '🎵 ') + L(s.track.title) + ' · ' + (s.index + 1) + ' / ' + s.total)
        : '';
    }
    updateMiniPlayer();
    showToast(t('lock.onToast'), 2600);
    try { history.pushState({ kidsLock: true }, '', location.href); } catch (e) {}
    playPopTone(520);
  }
  function unlockKidsLock() {
    if (!state.locked) return;
    state.locked = false;
    document.body.classList.remove('kids-locked');
    document.body.dataset.kidsLock = 'off';
    var ov = $('#kidsLockOverlay');
    ov.hidden = true;
    ov.setAttribute('aria-hidden', 'true');
    resetLockHoldUI();
    syncDancePlayback();
    updateMiniPlayer();
    showToast(t('lock.offToast'), 1900);
    playChime();
  }
  function startLockHold(e) {
    if (!state.locked) return;
    if (e && e.cancelable) e.preventDefault();
    if (holdActive || holdDone) return;
    holdActive = true;
    holdStart = (window.performance && performance.now) ? performance.now() : Date.now();
    $('#kidsLockHold').classList.add('is-holding');
    $('#kidsLockIcon').textContent = '🔓';
    var hint = $('#kidsLockHint');
    hint.textContent = t('lock.holding');
    hint.classList.add('is-holding');
    function step(now) {
      if (!holdActive) return;
      var k = Math.min(1, (now - holdStart) / HOLD_MS);
      var ring = $('#kidsLockRing');
      if (ring) ring.style.strokeDashoffset = String(RING_LEN * (1 - k));
      document.body.dataset.lockHold = String(Math.round(k * 100));
      if (k >= 1) {
        holdActive = false; holdRaf = 0; holdDone = true;
        unlockKidsLock();
        return;
      }
      holdRaf = requestAnimationFrame(step);
    }
    holdRaf = requestAnimationFrame(step);
  }
  function endLockHold() {
    if (!state.locked || holdDone || !holdActive) return;
    holdActive = false;
    if (holdRaf) { cancelAnimationFrame(holdRaf); holdRaf = 0; }
    resetLockHoldUI();
  }
  var lockHoldBtn = $('#kidsLockHold');
  lockHoldBtn.addEventListener('pointerdown', startLockHold);
  lockHoldBtn.addEventListener('pointerleave', function () { if (holdActive) endLockHold(); });
  window.addEventListener('pointerup', function () { if (state.locked && holdActive) endLockHold(); });
  window.addEventListener('pointercancel', function () { if (state.locked && holdActive) endLockHold(); });
  lockHoldBtn.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  lockHoldBtn.addEventListener('click', function (e) { e.preventDefault(); });

  $('#storyLockBtn').addEventListener('click', activateKidsLock);
  $('#songLockBtn').addEventListener('click', activateKidsLock);

  window.addEventListener('popstate', function () {
    if (state.locked) {
      try { history.pushState({ kidsLock: true }, '', location.href); } catch (e) {}
    }
  });

  /* =========================================================
     오디오 컨트롤러 이벤트 → UI 동기화
     ========================================================= */
  var storyView = views.story;
  var songView = views.song;
  var storyImg = $('#storyImg');
  var storySubtitle = $('#storySubtitle');
  var storyPageCount = $('#storyPageCount');
  var storyPlayIcon = $('#storyPlayIcon');
  var storyPlayText = $('#storyPlayText');
  var storyDots = $('#storyDots');
  var storyCut = 0;
  var story = D.stories[0];
  var storyCuts = story.cuts;

  var songLineEls = [];
  var songLineTimes = null;
  var songSweepMeta = null;   // v3.2.33: 선택형 줄끝/단어 시각(lineEnds·wordTimes) — 없으면 기존 등속 스윕 그대로
  var lastHiEls = null;
  var lastHiIdx = -1;
  var lyricRaf = 0;
  var LYRIC_LEAD = 0.05;

  P.on('trackchange', function (s) {
    var langOnly = s.reason === 'lang';
    if (!langOnly) state.stickerAwardedForLoad = false;
    if (s.kind === 'story') {
      state.corner = 'story';
      state.storyIdx = s.index;
    } else if (s.kind === 'song') {
      state.corner = s.corner;
      state.songCorner = s.corner;
      state.songIdx = s.index;
    }
    updateMiniPlayer();
    updatePlayTools();
    updateFallbackBadges(s);
    if (currentView === 'story' && s.kind === 'story') renderStory(!langOnly);
    if (currentView === 'song' && s.kind === 'song') renderSong(!langOnly);
    if (state.sleepMinutes == null) updateSleepUI(s);
  });

  P.on('play', function (s) {
    if (instAudio && !instAudio.paused) { try { instAudio.pause(); } catch (e) {} }
    updateStoryPlayUI();
    updateSongUI();
    updateMiniPlayer();
    if (currentView === 'song' && s.kind === 'song') { startLyricLoop(); syncDancePlayback(); }
  });
  P.on('pause', function (s) {
    updateStoryPlayUI();
    updateSongUI();
    updateMiniPlayer();
    stopLyricLoop();
    pauseDanceVideo();
  });
  P.on('stopped', function (s) {
    updateStoryPlayUI();
    updateSongUI();
    updateMiniPlayer();
    updateSongProgress(s);
    pauseDanceVideo();
  });
  P.on('ended', function (s) {
    awardIfComplete(s);
    updateStoryPlayUI();
    updateSongUI();
    updateMiniPlayer();
    pauseDanceVideo();
  });
  P.on('blocked', function () { showToast(t('toast.soundOn'), 2600); });
  P.on('meta', function (s) {
    if (currentView === 'song' && s.kind === 'song') updateSongProgress(s);
  });
  P.on('timeupdate', function (s) {
    if (currentView === 'story' && s.kind === 'story') {
      syncStoryCutByTime(s.currentTime);
      maybeAwardNearEnd(s);
    }
    if (currentView === 'song' && s.kind === 'song') {
      updateSongProgress(s);
      highlightLyrics(songLineEls, $('#songLyrics'), s.currentTime, s.duration, songLineTimes);
      maybeAwardNearEnd(s);
    }
  });
  P.on('repeatmode', function () { updateRepeatButtons(); });
  P.on('sleep', function (s) { updateSleepUI(s); });
  P.on('sleeptick', function (s) { updateSleepUI(s); });
  P.on('fade', function () { document.body.classList.add('is-sleep-fading'); });
  P.on('sleepdone', function (s) {
    document.body.classList.remove('is-sleep-fading');
    updateSleepUI(s);
    updateStoryPlayUI();
    updateSongUI();
    updateMiniPlayer();
    showToast(t('sleep.doneToast'), 2800);
  });
  P.on('boundary', function () { showToast(t('repeat.endToast'), 1800); });
  P.on('audiofallback', function (s) { updateFallbackBadges(s); renderCurrentForLang(); });
  P.on('audioerror', function () { showToast('⚠️ 오디오를 불러오지 못했어요.', 2200); });

  function updateFallbackBadges(s) {
    s = s || P.getState();
    var on = state.lang === 'en' && s.hasTrack && s.fallback;
    var storyRow = $('#storyFallbackRow');
    var songFb = $('#songFallback');
    if (storyRow) storyRow.hidden = !on;
    if ($('#storyFallback')) { $('#storyFallback').textContent = t('fallback.badge'); $('#storyFallback').title = t('fallback.title'); }
    if (songFb) { songFb.hidden = !on; songFb.textContent = t('fallback.badge'); songFb.title = t('fallback.title'); }
  }

  /* =========================================================
     5. 안전동화 (플립북 동화책)
     ========================================================= */
  function buildStoryDots() {
    storyDots.innerHTML = '';
    storyCuts.forEach(function (cut, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'dot';
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-label', t('story.cutAria', { n: i + 1 }));
      b.addEventListener('click', function () { if (state.locked) return; jumpStoryToCut(i); });
      storyDots.appendChild(b);
    });
  }

  function preloadStoryNeighbors(idx) {
    [idx + 1, idx - 1].forEach(function (i) {
      if (i >= 0 && i < storyCuts.length) { var im = new Image(); im.src = storyCuts[i].img; }
    });
  }

  function updateStoryKoLine() {
    var el = $('#storyKo');
    if (!el) return;
    var show = state.lang === 'en' && state.showKo;
    el.hidden = !show;
    if (show && storyCuts[storyCut]) el.innerHTML = storyCuts[storyCut].text.ko;
  }

  function renderStoryCut(idx, animate) {
    idx = Math.max(0, Math.min(storyCuts.length - 1, idx));
    storyCut = idx;
    var cut = storyCuts[idx];
    if (storyImg.getAttribute('src') !== cut.img) storyImg.src = cut.img;
    storyImg.alt = L(cut.alt);
    storySubtitle.innerHTML = L(cut.text);
    storyPageCount.textContent = (idx + 1) + ' / ' + storyCuts.length;
    $$('.dot', storyDots).forEach(function (d, i) {
      d.classList.toggle('is-active', i === idx);
      d.setAttribute('aria-selected', i === idx ? 'true' : 'false');
    });
    if (animate) {
      storyImg.classList.remove('is-flipping');
      void storyImg.offsetWidth;
      storyImg.classList.add('is-flipping');
      storySubtitle.classList.remove('is-pop');
      void storySubtitle.offsetWidth;
      storySubtitle.classList.add('is-pop');
    }
    updateStoryKoLine();
    preloadStoryNeighbors(idx);
  }

  function updateStoryPlayUI() {
    var s = P.getState();
    if (!storyPlayIcon) return;
    var playing = s.playing && !s.ended;
    storyPlayIcon.textContent = playing ? '⏸' : (s.ended ? '🔁' : '▶');
    storyPlayText.textContent = playing ? t('story.pause') : (s.ended ? t('story.replay') : t('story.resume'));
  }

  /* v3.2.0: 현재 언어에 맞는 컷 시작 시각 — 영어 모드는 영어 낭독 전용 startsEn을 쓴다 */
  function storyStartsOf(st) {
    if (state.lang === 'en' && st && st.startsEn && st.startsEn.length === st.cuts.length) return st.startsEn;
    return (st && st.starts) || [];
  }

  function syncStoryCutByTime(t) {
    var starts = storyStartsOf(story);
    if (!isFinite(t) || t < 0.05 || !starts.length) return;
    var idx = 0;
    for (var i = 0; i < starts.length; i++) {
      if (t >= starts[i] - 0.04) idx = i;
    }
    if (idx !== storyCut && idx < storyCuts.length) renderStoryCut(idx, true);
  }

  function jumpStoryToCut(idx) {
    idx = Math.max(0, Math.min(storyCuts.length - 1, idx));
    renderStoryCut(idx, true);
    var starts = storyStartsOf(story);
    P.seek((starts[idx] != null ? starts[idx] : 0) + 0.01);
    if (P.audioEl.paused) P.play();
    updateStoryPlayUI();
  }

  function renderStory(newTrack) {
    var s = P.getState();
    story = D.stories[state.storyIdx] || D.stories[0];
    storyCuts = story.cuts;
    if (newTrack) storyCut = 0;

    $('#storyTitleSmall').textContent = L(story.title);
    storyView.setAttribute('aria-label', t('story.aria', { title: L(story.title) }));
    $('#storyLesson').innerHTML = t('story.lessonHtml', { label: t('story.lessonLabel'), lesson: L(story.lesson) });
    $('#storyItemPos').textContent = (state.storyIdx + 1) + ' / ' + D.stories.length;
    $('#btnStoryPrev').textContent = t('story.prevCut');
    $('#btnStoryNext').textContent = t('story.nextCut');
    $('#storyPrevItem').textContent = t('story.prevItem');
    $('#storyNextItem').textContent = t('story.nextItem');
    updateItemNavButtons('#storyPrevItem', '#storyNextItem');

    buildStoryDots();
    var cutIdx = storyCut;
    if (!newTrack && isFinite(s.currentTime) && s.currentTime > 0.05) {
      // 언어 전환 등: 현재 시각에 맞는 컷 유지
      var idx = 0;
      var startsNow = storyStartsOf(story);
      for (var i = 0; i < startsNow.length; i++) { if (s.currentTime >= startsNow[i] - 0.04) idx = i; }
      cutIdx = idx;
    }
    renderStoryCut(cutIdx, false);
    updateStoryPlayUI();
    updateFallbackBadges(s);
    updateShowKoRows();
    updatePlayTools();
  }

  function enterStory() {
    var s = P.getState();
    var same = s.hasTrack && s.kind === 'story' && s.corner === 'story' && s.index === state.storyIdx;
    if (state.storyForced || !same) {
      state.storyForced = false;
      P.loadQueue('story', state.storyIdx, { autoplay: true });
    } else {
      renderStory(false);
    }
  }

  $('#btnStoryPlay').addEventListener('click', function () { if (!state.locked) { P.toggle(); } });
  $('#btnStoryPrev').addEventListener('click', function () { if (!state.locked) jumpStoryToCut(storyCut - 1); });
  $('#btnStoryNext').addEventListener('click', function () { if (!state.locked) jumpStoryToCut(storyCut + 1); });
  $('#storyPrevItem').addEventListener('click', function () { if (!state.locked) P.prev(); });
  $('#storyNextItem').addEventListener('click', function () { if (!state.locked) P.next(); });
  $('#storyShowKoBtn').addEventListener('click', function () { if (!state.locked) setShowKo(!state.showKo); });

  /* =========================================================
     6. 동요·자장가 (공용 플레이어)
     ========================================================= */
  var songProgress = $('#songProgress');

  function currentSongItem() {
    var list = D.lists[state.songCorner] || D.lists.safetySong;
    return list[state.songIdx] || list[0];
  }

  /* ---------- v3.1.0 율동 동요 — 가사 times 1:1 직결 ----------
   * 별도 타이머 없이 highlightLyrics가 계산한 활성 가사 줄 idx가 바뀌는 바로 그 순간
   * (= 같은 JS 실행, 같은 프레임)에 율동 클립과 율동 포인트를 함께 바꾼다.
   * → 가사 하이라이트 ↔ 율동 전환 오차 0.00초.
   */
  var DANCE_QV = '?v=3.2.52';
  var danceVideo = $('#danceVideo');
  var danceClock = (danceVideo && P.audioEl) ? new SyncClock(danceVideo, P.audioEl, 'follow') : null;
  var danceToggle = $('#danceToggle');
  var danceBubble = $('#danceBubble');
  var danceBubbleText = $('#danceBubbleText');
  var danceBadge = $('#danceBadge');
  var danceCueIdx = -2;      // -2: 없음 · -1: 노래 시작 전(준비) · 0~: 활성 가사 줄
  var danceAction = '';

  function danceCuesFor(item) {
    var c = item && item.dance && item.dance.cues;
    if (!c || !c.length) return null;
    if (c.length !== totalLinesOf(item)) return null;   // 1:1 구조가 어긋나면 율동을 켜지 않는다
    return c;
  }

  function danceOnNow() {
    return currentView === 'song' && state.danceOn && !!danceCuesFor(currentSongItem());
  }

  function pauseDanceVideo() {
    if (!danceVideo) return;
    if (danceClock) { danceClock.pause(false); return; }
    try { danceVideo.pause(); } catch (e) {}
  }

  function syncDancePlayback() {
    if (!danceVideo) return;
    if (!danceOnNow() || state.locked) { pauseDanceVideo(); return; }
    var s = P.getState();
    var shouldPlay = s.kind === 'song' && s.playing && !s.ended;
    if (shouldPlay) {
      // v3.2.11 SyncClock(follow): 클립이 준비(readyState>=2)되는 즉시 재생 — 음원이 클립보다 앞서 달리지 않는다
      if (danceClock) danceClock.follow();
      else { try { var vp = danceVideo.play(); if (vp && typeof vp.catch === 'function') vp.catch(function () {}); } catch (e) {} }
    } else {
      pauseDanceVideo();
    }
  }

  function setDanceBubble(cue, ready, item) {
    if (!danceBubble) return;
    danceBadge.textContent = ready ? '💃' : '🎵';
    var txt = ready ? t('dance.ready') : L(cue.point);
    if (danceBubbleText.textContent !== txt) {
      danceBubbleText.textContent = txt;
      danceBubbleText.classList.remove('is-pop');
      void danceBubbleText.offsetWidth;
      danceBubbleText.classList.add('is-pop');
    }
    danceBubble.dataset.action = cue.action;
    danceBubble.dataset.line = String(danceCueIdx);
    danceBubble.dataset.lang = state.lang;
    danceBubble.dataset.song = item.id;
    danceBubble.setAttribute('aria-label', t('dance.bubbleAria') + ': ' + txt);
  }

  // v3.2.35: 자장가 코너는 '같이 율동해요' 안내 말풍선·배지를 띄우지 않는다(그림 장면 컷·그림 보기 토글은 유지).
  function isLullabyCorner() {
    return state.songCorner === 'lullaby';
  }

  function syncDanceCue(idx) {
    var item = currentSongItem();
    var cues = danceCuesFor(item);
    var inSong = currentView === 'song';
    var on = !!(cues && state.danceOn && inSong);
    var lull = isLullabyCorner();
    if (danceToggle) {
      danceToggle.hidden = !cues || !inSong;
      danceToggle.setAttribute('aria-pressed', on ? 'true' : 'false');
      danceToggle.textContent = on ? t('dance.showPicture') : t(lull ? 'lull.showScene' : 'dance.showDance');
      danceToggle.setAttribute('aria-label', on ? t(lull ? 'lull.hideAria' : 'dance.hideAria') : t(lull ? 'lull.showAria' : 'dance.showAria'));
    }
    var coverBox = $('#songCoverBox');
    if (coverBox) coverBox.classList.toggle('is-dance', on);
    if (danceBubble) {
      danceBubble.hidden = !on || lull;
      if (lull) {
        if (danceBubbleText.textContent) danceBubbleText.textContent = '';
        danceBubble.removeAttribute('aria-label');
        delete danceBubble.dataset.action;
        delete danceBubble.dataset.line;
        delete danceBubble.dataset.lang;
        delete danceBubble.dataset.song;
      }
    }
    if (danceVideo) danceVideo.hidden = !on;
    if (!on) {
      pauseDanceVideo();
      danceCueIdx = -2;
      danceAction = '';
      return;
    }
    var ready = idx < 0;
    var ci = Math.max(0, Math.min(idx, cues.length - 1));
    var cue = cues[ci];
    var prev = danceCueIdx;
    if (lull) {
      danceCueIdx = idx;
    } else if (prev !== idx || danceBubble.dataset.song !== item.id || danceBubble.dataset.lang !== state.lang) {
      danceCueIdx = idx;
      setDanceBubble(cue, ready, item);
    }
    var clip = (D.danceClips || {})[cue.action];
    if (!clip) { pauseDanceVideo(); return; }
    if (danceAction !== cue.action || danceVideo.dataset.song !== item.id) {
      danceAction = cue.action;
      danceVideo.dataset.action = cue.action;
      danceVideo.dataset.song = item.id;
      danceVideo.poster = clip.poster + DANCE_QV;
      if (danceClock) danceClock.pause(true);   // 이전 클립의 대기 중 시작 예약 취소
      danceVideo.src = clip.src + DANCE_QV;
      try { danceVideo.load(); } catch (e) {}
    } else if (ready && prev >= 0) {
      try { danceVideo.currentTime = 0; } catch (e) {}
    }
    syncDancePlayback();
  }

  if (danceToggle) {
    danceToggle.addEventListener('click', function () {
      if (state.locked) return;
      state.danceOn = !state.danceOn;
      lsSet('kids.v3.dance', state.danceOn ? '1' : '0');
      playPopTone(660);
      var s = P.getState();
      var idx = songLineTimes ? lyricIndexAt(s.currentTime, songLineTimes) : -1;
      syncDanceCue(idx);
      var lullToast = isLullabyCorner();
      showToast(t(state.danceOn ? (lullToast ? 'lull.onToast' : 'dance.onToast') : 'dance.offToast'), 1500);
    });
  }
  if (danceVideo) {
    danceVideo.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    danceVideo.addEventListener('dragstart', function (e) { e.preventDefault(); });
  }

  function stopLyricLoop() {
    if (lyricRaf) { cancelAnimationFrame(lyricRaf); lyricRaf = 0; }
  }
  function lyricTick() {
    lyricRaf = 0;
    var s = P.getState();
    if (currentView !== 'song' || s.kind !== 'song' || !s.playing) return;
    highlightLyrics(songLineEls, $('#songLyrics'), s.currentTime, s.duration, songLineTimes);
    lyricRaf = requestAnimationFrame(lyricTick);
  }
  function startLyricLoop() {
    if (!lyricRaf) lyricRaf = requestAnimationFrame(lyricTick);
  }

  /* v3.2.0: 현재 언어에 맞는 가사 줄 시작 시각 — 영어 모드는 영어 보컬 전용 timesEn을 쓴다 */
  function songTimesOf(item) {
    var n = totalLinesOf(item);
    if (state.lang === 'en' && item && item.timesEn && item.timesEn.length === n) return item.timesEn;
    return (item && item.times && item.times.length === n) ? item.times : null;
  }

  /* v3.2.33: 선택형 카라오케 정밀 싱크.
   *  - lineEnds / lineEndsEn : 줄별 실제 가창 끝(초). 있으면 스윕이 다음 줄 시작이 아니라 가창 끝에서 100%에 닿는다.
   *  - wordTimes / wordTimesEn : 줄별 단어 시각 [[c0,c1,t0,t1], ...] (글자 인덱스 c0~c1, 시작 t0, 끝 t1).
   * 둘 다 없으면 v3.2.33 이전 방식(times[i]→times[i+1] 등속)을 그대로 쓴다 = 100% 하위 호환. */
  function songSweepMetaOf(item) {
    if (!item) return null;
    var n = totalLinesOf(item);
    var en = state.lang === 'en';
    var ends = en ? item.lineEndsEn : item.lineEnds;
    var words = en ? item.wordTimesEn : item.wordTimes;
    var out = { ends: null, words: null };
    if (ends && ends.length === n) out.ends = ends;
    if (words && words.length === n) out.words = words;
    if (!out.ends && !out.words) return null;
    return out;
  }

  function renderLyrics(item) {
    var container = $('#songLyrics');
    container.innerHTML = '';
    songLineEls = [];
    lastHiEls = null;
    lastHiIdx = -1;
    sweepEl = null;
    var timesSrc = songTimesOf(item);
    var flat = 0;
    item.sections.forEach(function (sec) {
      var secEl = document.createElement('div');
      secEl.className = 'lyric-section' + (sec.tag === 'Chorus' ? ' chorus' : '');
      var tag = document.createElement('span');
      tag.className = 'lyric-tag';
      tag.textContent = sec.tag === 'Chorus' ? t('section.chorus') : t('section.verse');
      secEl.appendChild(tag);
      sec.lines.forEach(function (lineObj) {
        var p = document.createElement('p');
        p.className = 'lyric-line';
        var idx = flat++;
        var tm = timesSrc ? timesSrc[idx] : null;
        var hasTime = tm != null && isFinite(tm);
        var main = document.createElement('span');
        main.className = 'line-main';
        main.textContent = L(lineObj);
        if (main.textContent.length > 40) main.classList.add('is-long');   // v3.2.33: 긴 영어 줄(2줄 줄바꿈)은 글자를 조금 줄여 한 줄로 — 가로 스윕이 글자 순서와 어긋나지 않게
        p.appendChild(main);
        if (state.lang === 'en' && state.showKo) {
          var ko = document.createElement('span');
          ko.className = 'line-ko';
          ko.textContent = lineObj.ko;
          p.appendChild(ko);
        }
        if (hasTime) {
          p.classList.add('is-jumpable');
          p.setAttribute('role', 'button');
          p.tabIndex = 0;
          p.dataset.time = String(tm);
          p.title = t('song.tapHint');
          p.addEventListener('click', function () {
            if (state.locked) return;
            P.seek(tm + 0.01);
            if (P.audioEl.paused) P.play();
            p.classList.remove('is-jumped');
            void p.offsetWidth;
            p.classList.add('is-jumped');
            setTimeout(function () { p.classList.remove('is-jumped'); }, 650);
            playPopTone(660);
          });
          p.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              if (state.locked) return;
              P.seek(tm + 0.01);
              if (P.audioEl.paused) P.play();
            }
          });
        } else {
          p.classList.add('is-nojump');
          p.setAttribute('aria-disabled', 'true');
        }
        secEl.appendChild(p);
        songLineEls.push(p);
      });
      container.appendChild(secEl);
    });
    songLineTimes = timesSrc;
    songSweepMeta = timesSrc ? songSweepMetaOf(item) : null;
  }
  function totalLinesOf(item) {
    var n = 0;
    item.sections.forEach(function (sec) { n += sec.lines.length; });
    return n;
  }

  function lyricIndexAt(t, times) {
    var idx = -1;
    for (var i = 0; i < times.length; i++) {
      var ti = times[i];
      if (ti == null || !isFinite(ti)) continue;
      if (t >= ti - LYRIC_LEAD) idx = i;
      else break;
    }
    return idx;
  }

  function sweepPctByWords(words, textLen, tNow) {
    if (!words || !words.length || !textLen) return null;
    var lead = LYRIC_LEAD;
    if (tNow < words[0][2] - lead) return 0;
    var prevC = 0;
    for (var i = 0; i < words.length; i++) {
      var w = words[i];
      var c0 = w[0], c1 = w[1], t0 = w[2] - lead, t1 = w[3] - lead;
      if (tNow < t0) return Math.max(0, Math.min(1, prevC / textLen));   // 단어 사이 공백·숨쉬기: 색을 멈춘다
      if (tNow <= t1) {
        if (t1 <= t0) return Math.max(0, Math.min(1, c1 / textLen));
        var f = (tNow - t0) / (t1 - t0);
        return Math.max(0, Math.min(1, (c0 + (c1 - c0) * f) / textLen));
      }
      if (c1 > prevC) prevC = c1;
    }
    return 1;
  }

  /* v3.2.11 규격 3계층: 글자 흐르는 색깔(카라오케 스윕)
   * v3.2.33: wordTimes(단어별) → lineEnds(가창 끝) → 기존 times[i]→times[i+1] 순으로 선택 적용. */
  var sweepEl = null;
  function updateLyricSweep(els, idx, tNow, dur, times) {
    var el = (idx >= 0 && idx < els.length) ? els[idx] : null;
    if (sweepEl && sweepEl !== el) sweepEl.style.removeProperty('--ly-p');
    sweepEl = el;
    if (!el) return;
    var start = (times && times[idx] != null && isFinite(times[idx])) ? times[idx] - LYRIC_LEAD : null;
    var meta = (els === songLineEls) ? songSweepMeta : null;
    if (meta && meta.words && meta.words[idx]) {
      var mainEl = el.querySelector ? el.querySelector('.line-main') : null;
      var textLen = mainEl ? mainEl.textContent.length : 0;
      var pctW = sweepPctByWords(meta.words[idx], textLen, tNow);
      if (pctW != null) { el.style.setProperty('--ly-p', (pctW * 100).toFixed(1) + '%'); return; }
    }
    var end = null;
    if (meta && meta.ends && meta.ends[idx] != null && isFinite(meta.ends[idx])) {
      end = meta.ends[idx] - LYRIC_LEAD;   // 실제 가창 끝에서 100%
    } else if (times) {
      for (var j = idx + 1; j < times.length; j++) {
        if (times[j] != null && isFinite(times[j]) && times[j] > (times[idx] || 0)) { end = times[j] - LYRIC_LEAD; break; }
      }
    }
    if (end == null) end = (isFinite(dur) && dur > 0) ? dur : null;
    if (start == null || end == null || end <= start) { el.style.setProperty('--ly-p', '0%'); return; }
    var k = (tNow - start) / (end - start);
    k = Math.max(0, Math.min(1, k));
    el.style.setProperty('--ly-p', (k * 100).toFixed(1) + '%');
  }

  function highlightLyrics(els, container, tNow, dur, times) {
    if (!els || !els.length) return;
    var useTimes = times && times.length === els.length;
    if (!useTimes && (!isFinite(dur) || dur <= 0)) return;
    var idx = useTimes ? lyricIndexAt(tNow, times) : Math.max(0, Math.min(els.length - 1, Math.floor((tNow / dur) * els.length)));
    // v3.2.11: 줄이 바뀌지 않아도 매 프레임 스윕 진행률은 갱신해야 한다
    if (els === songLineEls) {
      try { updateLyricSweep(els, idx, tNow, dur, times); } catch (e) {}
    }
    if (els === lastHiEls && idx === lastHiIdx) return;
    lastHiEls = els;
    lastHiIdx = idx;
    els.forEach(function (el, i) { el.classList.toggle('is-current', i === idx); });
    // v3.1.0: 가사 하이라이트가 바뀐 바로 이 시점에 율동 클립·포인트도 함께 전환 (오차 0)
    if (els === songLineEls) {
      try { syncDanceCue(idx); } catch (e) {}
    }
    if (idx < 0) return;
    var target = els[idx];
    if (!target || !container) return;
    var contRect = container.getBoundingClientRect();
    var tRect = target.getBoundingClientRect();
    var delta = tRect.top - contRect.top + container.scrollTop;
    var top = delta - container.clientHeight / 2 + target.clientHeight / 2;
    try { container.scrollTo({ top: Math.max(0, top), behavior: 'smooth' }); } catch (e) { container.scrollTop = Math.max(0, top); }
  }

  function updateRangeUI(s) {
    var dur = s.duration || 0;
    var pct = dur > 0 ? Math.min(100, (s.currentTime / dur) * 100) : 0;
    if (songProgress) {
      if (songProgress.dataset.dragging !== '1') songProgress.value = pct;
      songProgress.style.setProperty('--p', pct + '%');
    }
    $('#songTimeCur').textContent = formatTime(s.currentTime);
    $('#songTimeDur').textContent = formatTime(dur);
  }
  function updateSongProgress(s) {
    if (currentView !== 'song') return;
    updateRangeUI(s || P.getState());
  }

  function updateSongUI() {
    var s = P.getState();
    var playing = s.playing && !s.ended;
    var iconEl = $('#songPlayIcon');
    if (!iconEl) return;
    iconEl.textContent = playing ? '⏸' : '▶';
    $('#songPlayBtn').classList.toggle('is-playing', playing);
  }

  function renderSong(newTrack) {
    var s = P.getState();
    var corner = cornerMap[state.songCorner] || cornerMap.safetySong;
    var list = D.lists[state.songCorner] || D.lists.safetySong;
    var item = list[state.songIdx] || list[0];

    songView.classList.remove('theme-mint', 'theme-sunny', 'theme-night');
    songView.classList.add(corner.theme);
    songView.setAttribute('aria-label', t('song.aria', { corner: L(corner.title), title: L(item.title) }));

    $('#songEmoji').textContent = corner.emoji;
    $('#songTitleText').textContent = L(corner.title);
    $('#songSubtitle').textContent = L(item.title);
    $('#songCover').src = item.cover;
    $('#songCover').alt = L(item.coverAlt) || L(item.title);
    $('#songCoverNote').textContent = L(item.note) || t('song.defaultNote');
    $('#songPlayerTitle').textContent = L(item.title);
    $('#songItemPos').textContent = (state.songIdx + 1) + ' / ' + list.length;
    $('#songPrevItem').textContent = t('song.prevItem');
    $('#songNextItem').textContent = t('song.nextItem');
    $('#songRestartBtn').innerHTML = '⏮ <span>' + t('song.restart') + '</span>';
    $('#songShowKoBtn').setAttribute('aria-pressed', state.showKo ? 'true' : 'false');
    if (danceToggle) { danceToggle.textContent = state.danceOn ? t('dance.showPicture') : t(state.songCorner === 'lullaby' ? 'lull.showScene' : 'dance.showDance'); }

    renderLyrics(item);
    if (newTrack) { $('#songLyrics').scrollTop = 0; }
    updateSongProgress(s);
    updateSongUI();
    updateFallbackBadges(s);
    updateShowKoRows();
    updatePlayTools();
    highlightLyrics(songLineEls, $('#songLyrics'), s.currentTime, s.duration, songLineTimes);
    if (s.playing && !s.ended) startLyricLoop(); else stopLyricLoop();
  }

  function enterSong() {
    var s = P.getState();
    var same = s.hasTrack && s.kind === 'song' && s.corner === state.songCorner && s.index === state.songIdx;
    if (state.songForced || !same) {
      state.songForced = false;
      P.loadQueue(state.songCorner, state.songIdx, { autoplay: true });
    } else {
      renderSong(false);
    }
  }

  $('#songPlayBtn').addEventListener('click', function () { if (!state.locked) P.toggle(); });
  $('#songRestartBtn').addEventListener('click', function () {
    if (state.locked) return;
    P.seek(0);
    P.play();
  });
  $('#songPrevItem').addEventListener('click', function () { if (!state.locked) P.prev(); });
  $('#songNextItem').addEventListener('click', function () { if (!state.locked) P.next(); });
  $('#songShowKoBtn').addEventListener('click', function () { if (!state.locked) setShowKo(!state.showKo); });

  songProgress.addEventListener('pointerdown', function () { songProgress.dataset.dragging = '1'; });
  window.addEventListener('pointerup', function () { songProgress.dataset.dragging = '0'; });
  songProgress.addEventListener('input', function () {
    if (state.locked) return;
    var s = P.getState();
    var dur = s.duration || 0;
    if (dur > 0) {
      var tm = (parseFloat(songProgress.value) / 100) * dur;
      P.seek(tm);
      songProgress.style.setProperty('--p', songProgress.value + '%');
      $('#songTimeCur').textContent = formatTime(tm);
      highlightLyrics(songLineEls, $('#songLyrics'), tm, dur, songLineTimes);
    }
  });

  /* =========================================================
     하단 미니 플레이어 바
     ========================================================= */
  function updateMiniPlayer() {
    var s = P.getState();
    var bar = $('#miniPlayer');
    if (!bar) return;
    var show = s.hasTrack && currentView !== 'story' && currentView !== 'song' && currentView !== 'lullaby' && !state.locked;
    bar.hidden = !show;
    document.body.classList.toggle('has-mini-player', show);
    if (!show) return;
    var item = s.track;
    var cover = s.kind === 'story'
      ? (item.thumb || (item.cuts && item.cuts[0] && item.cuts[0].img))
      : item.cover;
    if (cover) $('#miniCover').src = cover;
    $('#miniCover').alt = '';
    $('#miniTitle').textContent = L(item.title);
    var cornerTitle = s.kind === 'story' ? L(cornerMap.story.title) : L((cornerMap[s.corner] || {}).title || '');
    $('#miniSub').textContent = cornerTitle + ' · ' + (s.index + 1) + ' / ' + s.total;
    $('#miniPlay').textContent = s.playing && !s.ended ? '⏸' : '▶';
    $('#miniPlay').setAttribute('aria-label', s.playing && !s.ended ? t('mini.pauseAria') : t('mini.playAria'));
    $('#miniPrev').disabled = !P.canPrev();
    $('#miniNext').disabled = !P.canNext();
    $('#miniInfo').title = t('mini.return');
    $('#miniInfo').setAttribute('aria-label', t('mini.return') + ': ' + L(item.title));
  }

  function returnToPlayer() {
    if (state.locked) return;
    var s = P.getState();
    if (!s.hasTrack) return;
    if (s.kind === 'story') {
      state.corner = 'story';
      state.storyIdx = s.index;
      state.storyForced = false;
      goTo('story');
    } else {
      state.corner = s.corner;
      state.songCorner = s.corner;
      state.songIdx = s.index;
      state.songForced = false;
      goTo('song');
    }
  }
  $('#miniInfo').addEventListener('click', returnToPlayer);
  $('#miniPlay').addEventListener('click', function () { if (!state.locked) P.toggle(); });
  $('#miniPrev').addEventListener('click', function () { if (!state.locked) P.prev(); });
  $('#miniNext').addEventListener('click', function () { if (!state.locked) P.next(); });

  /* =========================================================
     칭찬 스티커 (localStorage 영구 저장)
     ========================================================= */
  var stickers = loadStickers();

  function loadStickers() {
    try {
      var a = JSON.parse(lsGet('kids.v3.stickers', '[]'));
      if (!Array.isArray(a)) return [];
      return a.filter(function (x) { return x && (x.type === 'story' || x.type === 'song' || x.type === 'quiz') && x.id; });
    } catch (e) { return []; }
  }
  function saveStickers() { lsSet('kids.v3.stickers', JSON.stringify(stickers)); }

  function findSongById(id) {
    var found = null;
    ['safetySong', 'funSong', 'lullaby'].forEach(function (k) {
      (D.lists[k] || []).forEach(function (x) { if (x.id === id) found = x; });
    });
    return found;
  }
  function stickerInfo(entry) {
    if (entry.type === 'story') {
      var st = null;
      D.stories.forEach(function (x) { if (x.id === entry.id) st = x; });
      return { emoji: '📖', badge: '⭐', color: '#FF8B73', typeLabel: t('st.type.story'), title: st ? L(st.title) : entry.id };
    }
    if (entry.type === 'song') {
      var sg = findSongById(entry.id);
      return { emoji: '🎵', badge: '🌟', color: '#FFB450', typeLabel: t('st.type.song'), title: sg ? L(sg.title) : entry.id };
    }
    var q = null;
    D.playroom.quiz.forEach(function (x) { if (x.id === entry.id) q = x; });
    return { emoji: '⭕', badge: '🏅', color: '#57B894', typeLabel: t('st.type.quiz'), title: q ? L(q.label) : entry.id };
  }
  function addSticker(type, id) {
    var entry = { type: type, id: id, ts: Date.now() };
    stickers.push(entry);
    saveStickers();
    var info = stickerInfo(entry);
    showToast(t('st.earnedToast', { what: info.typeLabel + ' · ' + info.title }), 2600);
    playStickerSound();
    document.body.dataset.stickerCount = String(stickers.length);
    if (currentView === 'playroom') {
      if (state.playroomPanel === 'stickers') renderStickerPanel();
      else if (state.playroomPanel === null) renderPlayroomGrid();
      // quiz 패널은 답 선택 직후 renderQuizPanel이 이어서 그리므로 여기서 다시 그리지 않음
    }
    return entry;
  }
  function awardIfComplete(s) {
    if (!s || !s.hasTrack || state.stickerAwardedForLoad) return;
    state.stickerAwardedForLoad = true;
    addSticker(s.kind === 'story' ? 'story' : 'song', s.track.id);
  }
  function maybeAwardNearEnd(s) {
    if (!s || !s.hasTrack || state.stickerAwardedForLoad) return;
    var dur = s.duration || 0;
    if (dur > 0 && s.currentTime >= dur - 0.35) awardIfComplete(s);
  }

  /* =========================================================
     7. 놀이방 (4가지 코너)
     ========================================================= */
  var PLAYROOM_META = {
    soundboard: { emoji: '🔊', titleKey: 'pr.soundboard.title', subKey: 'pr.soundboard.sub' },
    quiz: { emoji: '⭕', titleKey: 'pr.quiz.title', subKey: 'pr.quiz.sub' },
    stickers: { emoji: '⭐', titleKey: 'pr.stickers.title', subKey: 'pr.stickers.sub' },
    rhythm: { emoji: '👏', titleKey: 'pr.rhythm.title', subKey: 'pr.rhythm.sub' }
  };

  function enterPlayroom() {
    // 허브에서 새로 들어올 때는 4가지 코너 목록부터
    state.playroomPanel = null;
    stopChant();
    renderPlayroom();
  }

  function openPlayroomPanel(id) {
    if (state.locked) return;
    state.playroomPanel = id;
    if (id === 'quiz' && !state.quiz) resetQuiz();
    stopChant();
    renderPlayroom();
    try { views.playroom.scrollTop = 0; } catch (e) {}
    playPopTone(700);
  }
  function closePlayroomPanel() {
    if (state.locked) return;
    state.playroomPanel = null;
    stopChant();
    renderPlayroom();
    try { views.playroom.scrollTop = 0; } catch (e) {}
  }

  function renderPlayroom() {
    var inPanel = !!state.playroomPanel;
    var meta = inPanel ? PLAYROOM_META[state.playroomPanel] : null;

    $('#btnPlayroomBack').setAttribute('aria-label', inPanel ? t('playroom.backGridAria') : t('playroom.backHubAria'));
    $('#playroomBackLabel').textContent = inPanel ? t('playroom.backGrid') : t('playroom.backHub');
    $('#playroomEmoji').textContent = inPanel && meta ? meta.emoji : '🎪';
    $('#playroomTitle').textContent = inPanel && meta ? t(meta.titleKey) : t('playroom.title');
    $('#playroomSub').textContent = inPanel && meta ? t(meta.subKey) : t('playroom.sub');
    var badge = $('#playroomBadge');
    badge.hidden = inPanel;
    badge.textContent = t('playroom.badge');

    var grid = $('#playroomGrid');
    grid.hidden = inPanel;
    if (!inPanel) renderPlayroomGrid();

    var panels = ['soundboard', 'quiz', 'stickers', 'rhythm'];
    panels.forEach(function (id) {
      var el = $('#panel-' + id);
      if (!el) return;
      var active = inPanel && state.playroomPanel === id;
      el.hidden = !active;
      if (active) {
        if (id === 'soundboard') renderSoundboardPanel();
        else if (id === 'quiz') renderQuizPanel();
        else if (id === 'stickers') renderStickerPanel();
        else if (id === 'rhythm') renderRhythmPanel();
      } else if (id !== 'rhythm') {
        // 패널 비우기 (리듬 타이머 정리는 stopChant에서)
        el.innerHTML = '';
      }
    });
  }

  function renderPlayroomGrid() {
    var grid = $('#playroomGrid');
    grid.innerHTML = '';
    var cards = [
      { id: 'soundboard', emoji: '🔊', titleKey: 'pr.soundboard.title', subKey: 'pr.soundboard.sub', cls: 'prc-soundboard' },
      { id: 'quiz', emoji: '⭕', titleKey: 'pr.quiz.title', subKey: 'pr.quiz.sub', cls: 'prc-quiz' },
      { id: 'stickers', emoji: '⭐', titleKey: 'pr.stickers.title', subKey: 'pr.stickers.sub', cls: 'prc-stickers' },
      { id: 'rhythm', emoji: '👏', titleKey: 'pr.rhythm.title', subKey: 'pr.rhythm.sub', cls: 'prc-rhythm' }
      // v3.2.43: 겨울 안전 활동지는 메뉴 허브의 🛡️ 안전 교육 · 🎨 색칠 워크북 카드로 분리 → 놀이방은 다시 4가지 놀이
    ];
    cards.forEach(function (c) {
      var btn = document.createElement(c.href ? 'a' : 'button');
      if (c.href) {
        btn.href = c.href;
        btn.addEventListener('click', function (e) {
          if (state.locked) { e.preventDefault(); return; }
        });
      } else {
        btn.type = 'button';
        btn.dataset.panel = c.id;
        btn.addEventListener('click', function () { openPlayroomPanel(c.id); });
      }
      btn.className = 'playroom-card ' + c.cls;
      btn.setAttribute('aria-label', t('pr.cardAria', { title: t(c.titleKey), sub: t(c.subKey) }));
      var em = document.createElement('span');
      em.className = 'pc-emoji';
      em.setAttribute('aria-hidden', 'true');
      em.textContent = c.emoji;
      var body = document.createElement('span');
      body.className = 'pc-body';
      var tt = document.createElement('span');
      tt.className = 'pc-title';
      tt.textContent = t(c.titleKey);
      var ss = document.createElement('span');
      ss.className = 'pc-sub';
      ss.textContent = t(c.subKey);
      body.appendChild(tt); body.appendChild(ss);
      var go = document.createElement('span');
      go.className = 'pc-go';
      go.setAttribute('aria-hidden', 'true');
      go.textContent = c.href ? '⬇' : '▶';
      btn.appendChild(em); btn.appendChild(body); btn.appendChild(go);
      if (c.id === 'stickers' && stickers.length > 0) {
        var b = document.createElement('span');
        b.className = 'pc-badge';
        b.textContent = String(stickers.length);
        btn.appendChild(b);
      }
      grid.appendChild(btn);
    });
  }

  /* ---------------- 놀이방 1: 사운드 보드 ---------------- */
  function renderSoundboardPanel() {
    var panel = $('#panel-soundboard');
    panel.innerHTML = '';
    var cats = D.playroom.soundboard.categories;
    if (state.sbCat < 0 || state.sbCat >= cats.length) state.sbCat = 0;
    var cat = cats[state.sbCat];

    var tabs = document.createElement('div');
    tabs.className = 'sb-tabs';
    tabs.setAttribute('role', 'tablist');
    cats.forEach(function (c, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'sb-tab' + (i === state.sbCat ? ' is-active' : '');
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-selected', i === state.sbCat ? 'true' : 'false');
      b.innerHTML = '<span aria-hidden="true">' + c.emoji + '</span> <span>' + L(c.title) + '</span>';
      b.addEventListener('click', function () {
        if (state.locked) return;
        state.sbCat = i;
        playPopTone(620 + i * 60);
        renderSoundboardPanel();
      });
      tabs.appendChild(b);
    });
    panel.appendChild(tabs);

    var hint = document.createElement('p');
    hint.className = 'panel-hint';
    hint.textContent = t('sb.tapHint');
    panel.appendChild(hint);

    var grid = document.createElement('div');
    grid.className = 'sb-grid';
    grid.style.setProperty('--sb-tint', cat.tint || '#FFE9D2');
    cat.words.forEach(function (w) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sb-word';
      var wordPrimary = state.lang === 'en' ? w.en : w.ko;
      var wordOther = state.lang === 'en' ? w.ko : w.en;
      btn.dataset.word = wordPrimary;
      btn.dataset.lang = state.lang;
      btn.setAttribute('aria-label', t('sb.aria', { word: wordPrimary }));
      var dotStyle = w.color ? ' style="--dot-color:' + w.color + '"' : '';
      btn.innerHTML =
        '<span class="sb-emoji" aria-hidden="true">' + w.emoji + '</span>' +
        '<span class="sb-word-main">' + escapeHtml(wordPrimary) + '</span>' +
        '<span class="sb-word-other">' + escapeHtml(wordOther) + '</span>' +
        '<span class="sb-speaker" aria-hidden="true"' + dotStyle + '>🔊</span>';
      btn.addEventListener('click', function () {
        if (state.locked) return;
        speakWord(w, btn);
      });
      grid.appendChild(btn);
    });
    panel.appendChild(grid);
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function speakWord(w, btn) {
    var word = state.lang === 'en' ? w.en : w.ko;
    var langTag = state.lang === 'en' ? 'en-US' : 'ko-KR';
    btn.classList.remove('is-speaking');
    void btn.offsetWidth;
    btn.classList.add('is-speaking');
    setTimeout(function () { btn.classList.remove('is-speaking'); }, 800);
    playPopTone(state.lang === 'en' ? 880 : 660);
    var spoken = speak(word, langTag);
    try { document.body.dataset.lastSpoken = word; document.body.dataset.lastSpokenEngine = spoken ? 'speechSynthesis' : 'tone'; } catch (e) {}
    showToast(t('sb.toast', { ko: w.ko, en: w.en }), 1700);
  }

  /* ---------------- 놀이방 2: 안전 OX 퀴즈 ---------------- */
  function resetQuiz() {
    state.quiz = { idx: 0, score: 0, answered: false, chosen: null, done: false, earned: 0 };
  }
  function renderQuizPanel() {
    var panel = $('#panel-quiz');
    panel.innerHTML = '';
    if (!state.quiz) resetQuiz();
    var quiz = D.playroom.quiz;
    var sq = state.quiz;

    if (sq.done) { renderQuizResult(panel); return; }

    var q = quiz[sq.idx];
    var total = quiz.length;

    var top = document.createElement('div');
    top.className = 'quiz-top';
    var prog = document.createElement('span');
    prog.className = 'quiz-progress';
    prog.id = 'quizProgress';
    prog.textContent = t('quiz.progress', { i: sq.idx + 1, n: total });
    var scoreEl = document.createElement('span');
    scoreEl.className = 'quiz-score-mini';
    scoreEl.textContent = '⭐ ' + sq.score;
    top.appendChild(prog); top.appendChild(scoreEl);
    panel.appendChild(top);

    var barWrap = document.createElement('div');
    barWrap.className = 'quiz-bar';
    var barFill = document.createElement('div');
    barFill.className = 'quiz-bar-fill';
    barFill.style.width = Math.round((sq.idx / total) * 100) + '%';
    barWrap.appendChild(barFill);
    panel.appendChild(barWrap);

    var card = document.createElement('div');
    card.className = 'quiz-card';
    var qEmoji = document.createElement('div');
    qEmoji.className = 'quiz-emoji';
    qEmoji.setAttribute('aria-hidden', 'true');
    qEmoji.textContent = q.emoji;
    var qText = document.createElement('p');
    qText.className = 'quiz-question';
    qText.id = 'quizQuestion';
    qText.textContent = L(q.q);
    card.appendChild(qEmoji); card.appendChild(qText);
    panel.appendChild(card);

    var opts = document.createElement('div');
    opts.className = 'quiz-opts';
    [true, false].forEach(function (val) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'quiz-opt ' + (val ? 'quiz-o' : 'quiz-x');
      b.dataset.answer = val ? 'O' : 'X';
      b.setAttribute('aria-label', val ? t('quiz.O') : t('quiz.X'));
      b.disabled = sq.answered;
      if (sq.answered) {
        if (sq.chosen === val) b.classList.add(val === q.answer ? 'is-correct' : 'is-wrong');
        if (q.answer === val) b.classList.add('is-answer');
      }
      b.innerHTML = '<span class="opt-mark" aria-hidden="true">' + (val ? '⭕' : '❌') + '</span><span class="opt-label">' + escapeHtml(val ? t('quiz.Oshort') : t('quiz.Xshort')) + '</span>';
      b.addEventListener('click', function () { chooseQuizAnswer(val); });
      opts.appendChild(b);
    });
    panel.appendChild(opts);

    if (sq.answered) {
      var correct = sq.chosen === q.answer;
      var fb = document.createElement('div');
      fb.className = 'quiz-feedback ' + (correct ? 'is-correct' : 'is-wrong');
      fb.id = 'quizFeedback';
      var fbTitle = document.createElement('p');
      fbTitle.className = 'quiz-fb-title';
      fbTitle.textContent = correct ? t('quiz.correct') : t('quiz.wrong');
      fb.appendChild(fbTitle);
      if (correct) {
        var earned = document.createElement('p');
        earned.className = 'quiz-fb-earned';
        earned.textContent = t('quiz.stickerEarned');
        fb.appendChild(earned);
      }
      var ex = document.createElement('p');
      ex.className = 'quiz-explain';
      ex.innerHTML = '<b>' + escapeHtml(t('quiz.explainLabel')) + '</b> ' + escapeHtml(L(q.explain));
      fb.appendChild(ex);
      panel.appendChild(fb);

      var nextBtn = document.createElement('button');
      nextBtn.type = 'button';
      nextBtn.className = 'btn btn-primary quiz-next';
      nextBtn.id = 'quizNextBtn';
      nextBtn.textContent = sq.idx < total - 1 ? t('quiz.next') : t('quiz.finish');
      nextBtn.addEventListener('click', function () {
        if (state.locked) return;
        if (sq.idx < total - 1) {
          sq.idx += 1; sq.answered = false; sq.chosen = null;
          renderQuizPanel();
          try { views.playroom.scrollTop = 0; } catch (e) {}
        } else {
          sq.done = true;
          renderQuizPanel();
          try { views.playroom.scrollTop = 0; } catch (e) {}
        }
      });
      panel.appendChild(nextBtn);
    }
  }

  function chooseQuizAnswer(val) {
    if (state.locked) return;
    var sq = state.quiz;
    if (!sq || sq.answered || sq.done) return;
    var q = D.playroom.quiz[sq.idx];
    sq.answered = true;
    sq.chosen = val;
    var correct = val === q.answer;
    if (correct) {
      sq.score += 1;
      sq.earned += 1;
      playCorrect();
      addSticker('quiz', q.id);
    } else {
      playWrong();
    }
    renderQuizPanel();
  }

  function renderQuizResult(panel) {
    var sq = state.quiz;
    var quiz = D.playroom.quiz;
    var total = quiz.length;
    var ratio = total ? sq.score / total : 0;
    var emoji = ratio >= 0.9 ? '🏆' : (ratio >= 0.6 ? '🌟' : '💪');

    var box = document.createElement('div');
    box.className = 'quiz-result';
    box.id = 'quizResult';
    box.innerHTML =
      '<div class="quiz-result-emoji" aria-hidden="true">' + emoji + '</div>' +
      '<h3 class="quiz-result-title">' + escapeHtml(t('quiz.doneTitle')) + '</h3>' +
      '<p class="quiz-result-score">' + escapeHtml(t('quiz.score', { score: sq.score, total: total })) + '</p>' +
      '<p class="quiz-result-earned">' + escapeHtml(t('quiz.earned', { n: sq.earned })) + '</p>';
    panel.appendChild(box);

    var actions = document.createElement('div');
    actions.className = 'quiz-result-actions';
    var retry = document.createElement('button');
    retry.type = 'button';
    retry.className = 'btn btn-primary';
    retry.id = 'quizRetryBtn';
    retry.textContent = t('quiz.retry');
    retry.addEventListener('click', function () { if (state.locked) return; resetQuiz(); renderQuizPanel(); });
    var toBoard = document.createElement('button');
    toBoard.type = 'button';
    toBoard.className = 'btn btn-soft';
    toBoard.id = 'quizToBoardBtn';
    toBoard.textContent = t('quiz.toBoard');
    toBoard.addEventListener('click', function () { openPlayroomPanel('stickers'); });
    var toRoom = document.createElement('button');
    toRoom.type = 'button';
    toRoom.className = 'btn btn-soft';
    toRoom.textContent = t('quiz.toPlayroom');
    toRoom.addEventListener('click', function () { closePlayroomPanel(); });
    actions.appendChild(retry);
    actions.appendChild(toBoard);
    actions.appendChild(toRoom);
    panel.appendChild(actions);
  }

  /* ---------------- 놀이방 3: 칭찬 스티커판 ---------------- */
  var resetArmed = false, resetTimer = null;

  function fmtStampDate(ts) {
    var d = new Date(ts || Date.now());
    var mm = d.getMonth() + 1, dd = d.getDate(), hh = d.getHours(), mi = d.getMinutes();
    return (mm < 10 ? '0' + mm : mm) + '/' + (dd < 10 ? '0' + dd : dd) + ' ' + (hh < 10 ? '0' + hh : hh) + ':' + (mi < 10 ? '0' + mi : mi);
  }

  function renderStickerPanel() {
    var panel = $('#panel-stickers');
    panel.innerHTML = '';
    resetArmed = false;
    clearTimeout(resetTimer);

    var head = document.createElement('div');
    head.className = 'st-head';
    var count = document.createElement('div');
    count.className = 'st-count';
    count.id = 'stickerCount';
    count.innerHTML = '<span class="st-count-emoji" aria-hidden="true">⭐</span> <span>' + escapeHtml(t('st.count', { n: stickers.length })) + '</span>';
    var resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className = 'st-reset';
    resetBtn.id = 'stickerResetBtn';
    resetBtn.textContent = t('st.reset');
    resetBtn.addEventListener('click', function () {
      if (state.locked) return;
      if (!resetArmed) {
        resetArmed = true;
        resetBtn.textContent = t('st.resetConfirm');
        resetBtn.classList.add('is-arming');
        clearTimeout(resetTimer);
        resetTimer = setTimeout(function () { resetArmed = false; renderStickerPanel(); }, 3200);
        return;
      }
      stickers = [];
      saveStickers();
      resetArmed = false;
      clearTimeout(resetTimer);
      showToast(t('st.resetDone'), 1800);
      document.body.dataset.stickerCount = '0';
      renderStickerPanel();
      playPopTone(420);
    });
    head.appendChild(count);
    head.appendChild(resetBtn);
    panel.appendChild(head);

    var board = document.createElement('div');
    board.className = 'st-board';
    board.id = 'stickerBoard';
    var cells = Math.max(24, Math.ceil(stickers.length / 8) * 8);
    cells = Math.min(cells, 120);
    var shown = stickers.slice(-cells);
    for (var i = 0; i < cells; i++) {
      var cell = document.createElement('div');
      cell.className = 'st-cell';
      var entry = shown[i];
      if (entry) {
        var info = stickerInfo(entry);
        cell.classList.add('is-filled');
        cell.style.setProperty('--stamp-color', info.color);
        cell.style.setProperty('--stamp-tilt', ((i % 5) - 2) * 2.4 + 'deg');
        cell.dataset.type = entry.type;
        cell.dataset.id = entry.id;
        cell.title = info.typeLabel + ' · ' + info.title;
        cell.innerHTML = '<span class="st-stamp" aria-hidden="true">' + info.emoji + '</span><span class="st-spark" aria-hidden="true">✨</span>';
        if (Date.now() - (entry.ts || 0) < 4000) cell.classList.add('is-new');
      } else {
        cell.classList.add('is-empty');
        cell.innerHTML = '<span class="st-empty-star" aria-hidden="true">☆</span>';
      }
      board.appendChild(cell);
    }
    panel.appendChild(board);

    var histTitle = document.createElement('h3');
    histTitle.className = 'st-hist-title';
    histTitle.textContent = t('st.history');
    panel.appendChild(histTitle);

    var hist = document.createElement('ul');
    hist.className = 'st-history';
    hist.id = 'stickerHistory';
    if (!stickers.length) {
      var empty = document.createElement('li');
      empty.className = 'st-empty-msg';
      empty.textContent = t('st.empty');
      hist.appendChild(empty);
    } else {
      stickers.slice().reverse().forEach(function (entry) {
        var info = stickerInfo(entry);
        var li = document.createElement('li');
        li.className = 'st-history-item';
        li.dataset.type = entry.type;
        li.innerHTML =
          '<span class="st-h-emoji" aria-hidden="true" style="background:' + info.color + '22;border-color:' + info.color + '">' + info.emoji + '</span>' +
          '<span class="st-h-body"><b>' + escapeHtml(info.typeLabel) + '</b><span>' + escapeHtml(info.title) + '</span></span>' +
          '<time class="st-h-time">' + escapeHtml(fmtStampDate(entry.ts)) + '</time>';
        hist.appendChild(li);
      });
    }
    panel.appendChild(hist);
    document.body.dataset.stickerCount = String(stickers.length);
  }

  /* ---------------- 놀이방 4: 리듬·박수 놀이 ---------------- */
  function stopChant() {
    state.rhythmPlaying = false;
    if (state.rhythmTimer) { clearTimeout(state.rhythmTimer); state.rhythmTimer = null; }
    $$('.chant-step.is-beat').forEach(function (el) { el.classList.remove('is-beat'); });
    updateChantPlayBtn();
  }

  function updateChantPlayBtn() {
    var btn = $('#rhythmPlayBtn');
    if (!btn) return;
    btn.textContent = state.rhythmPlaying ? t('rh.stop') : t('rh.play');
    btn.classList.toggle('is-playing', state.rhythmPlaying);
  }

  function bounceStage() {
    var stage = $('#rhythmBounce');
    if (!stage) return;
    stage.classList.remove('is-bounce');
    void stage.offsetWidth;
    stage.classList.add('is-bounce');
  }

  function renderRhythmPanel() {
    var panel = $('#panel-rhythm');
    stopChant();
    panel.innerHTML = '';
    var R = D.playroom.rhythm;
    if (state.rhythmChant < 0 || state.rhythmChant >= R.chants.length) state.rhythmChant = 0;
    var chant = R.chants[state.rhythmChant];

    var hint = document.createElement('p');
    hint.className = 'panel-hint';
    hint.textContent = t('rh.tapHint');
    panel.appendChild(hint);

    /* 챈트 선택 */
    var chantLabel = document.createElement('p');
    chantLabel.className = 'rh-section-label';
    chantLabel.textContent = t('rh.chantLabel');
    panel.appendChild(chantLabel);

    var chantTabs = document.createElement('div');
    chantTabs.className = 'rh-chant-tabs';
    R.chants.forEach(function (c, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'rh-chant-tab' + (i === state.rhythmChant ? ' is-active' : '');
      b.dataset.chant = c.id;
      b.innerHTML = '<span aria-hidden="true">' + c.emoji + '</span> <span>' + escapeHtml(L(c.title)) + '</span>';
      b.addEventListener('click', function () {
        if (state.locked) return;
        stopChant();
        state.rhythmChant = i;
        playPopTone(640 + i * 80);
        renderRhythmPanel();
      });
      chantTabs.appendChild(b);
    });
    panel.appendChild(chantTabs);

    var chantBox = document.createElement('div');
    chantBox.className = 'rh-chant-box';
    var bounce = document.createElement('div');
    bounce.className = 'rhythm-bounce';
    bounce.id = 'rhythmBounce';
    bounce.setAttribute('aria-hidden', 'true');
    bounce.textContent = chant.emoji;
    chantBox.appendChild(bounce);

    var steps = document.createElement('div');
    steps.className = 'chant-steps';
    steps.setAttribute('role', 'group');
    steps.setAttribute('aria-label', L(chant.title));
    chant.steps.forEach(function (step, idx) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'chant-step';
      b.dataset.step = String(idx);
      var note = R.xylophone[step.note % R.xylophone.length];
      b.style.setProperty('--step-color', note ? note.color : '#FFB450');
      b.innerHTML = '<span class="step-num">' + (idx + 1) + '</span><span class="step-label">' + escapeHtml(L(step.label)) + '</span>';
      b.addEventListener('click', function () {
        if (state.locked) return;
        triggerChantStep(idx, true);
      });
      steps.appendChild(b);
    });
    chantBox.appendChild(steps);
    panel.appendChild(chantBox);

    var playBtn = document.createElement('button');
    playBtn.type = 'button';
    playBtn.className = 'btn btn-primary rh-play-btn';
    playBtn.id = 'rhythmPlayBtn';
    playBtn.textContent = state.rhythmPlaying ? t('rh.stop') : t('rh.play');
    playBtn.addEventListener('click', function () {
      if (state.locked) return;
      if (state.rhythmPlaying) stopChant(); else playChant();
    });
    panel.appendChild(playBtn);

    /* 악기 패드 */
    var instLabel = document.createElement('p');
    instLabel.className = 'rh-section-label';
    instLabel.textContent = t('rh.instrumentLabel');
    panel.appendChild(instLabel);

    var pads = document.createElement('div');
    pads.className = 'rh-pads';
    R.instruments.forEach(function (inst) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'rh-pad rh-pad-' + inst.sound;
      b.dataset.sound = inst.sound;
      b.style.setProperty('--pad-color', inst.color);
      b.setAttribute('aria-label', L(inst.label));
      b.innerHTML = '<span class="pad-emoji" aria-hidden="true">' + inst.emoji + '</span><span class="pad-label">' + escapeHtml(L(inst.label)) + '</span>';
      b.addEventListener('click', function () {
        if (state.locked) return;
        playInstrument(inst.sound);
        b.classList.remove('is-hit'); void b.offsetWidth; b.classList.add('is-hit');
        bounceStage();
      });
      pads.appendChild(b);
    });
    panel.appendChild(pads);

    /* 실로폰 음계 */
    var xLabel = document.createElement('p');
    xLabel.className = 'rh-section-label';
    xLabel.textContent = t('rh.xyloLabel');
    panel.appendChild(xLabel);

    var xylo = document.createElement('div');
    xylo.className = 'rh-xylo';
    R.xylophone.forEach(function (note, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'xylo-key';
      b.dataset.freq = String(note.freq);
      b.style.setProperty('--key-color', note.color);
      b.style.height = (108 - i * 6) + 'px';
      b.setAttribute('aria-label', L(note.label));
      b.textContent = L(note.label);
      b.addEventListener('click', function () {
        if (state.locked) return;
        playXylo(note.freq);
        b.classList.remove('is-hit'); void b.offsetWidth; b.classList.add('is-hit');
        bounceStage();
      });
      xylo.appendChild(b);
    });
    panel.appendChild(xylo);
  }

  function playInstrument(sound) {
    if (sound === 'clap') playClap();
    else if (sound === 'drum') playDrum();
    else if (sound === 'tambourine') playTambourine();
    else playClap();
  }

  function triggerChantStep(idx, manual) {
    var R = D.playroom.rhythm;
    var chant = R.chants[state.rhythmChant];
    if (!chant) return;
    var step = chant.steps[idx];
    var els = $$('.chant-step', $('#panel-rhythm'));
    els.forEach(function (el, i) { el.classList.toggle('is-beat', i === idx); });
    var el = els[idx];
    if (el) { el.classList.remove('is-pop'); void el.offsetWidth; el.classList.add('is-pop'); }
    bounceStage();
    if (step && typeof step.note === 'number') {
      var note = R.xylophone[step.note % R.xylophone.length];
      if (note) playXylo(note.freq); else playClap();
    } else {
      playClap();
    }
    try { document.body.dataset.lastBeat = String(idx + 1); } catch (e) {}
  }

  function playChant() {
    if (state.locked) return;
    stopChant();
    state.rhythmPlaying = true;
    updateChantPlayBtn();
    var i = 0;
    var stepsLen = D.playroom.rhythm.chants[state.rhythmChant].steps.length;
    function stepNext() {
      if (!state.rhythmPlaying) return;
      if (i >= stepsLen) { stopChant(); return; }
      var idx = i++;
      if (state.playroomPanel === 'rhythm') triggerChantStep(idx, false);
      state.rhythmTimer = setTimeout(stepNext, 480);
    }
    stepNext();
  }

  $('#btnPlayroomBack').addEventListener('click', function () {
    if (state.locked) return;
    if (state.playroomPanel) closePlayroomPanel(); else goTo('hub');
  });

  /* =========================================================
     키보드 · 전역 핸들러
     ========================================================= */
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (state.locked) { e.preventDefault(); return; }
    if (state.sleepOpen) { closeSleepPanel(); return; }
    if (currentView === 'intro') goTo('gate');
    else if (currentView === 'story' || currentView === 'song') goTo('list');
    else if (currentView === 'lullaby') goTo('hub');
    else if (currentView === 'list') goTo('hub');
    else if (currentView === 'playroom') { if (state.playroomPanel) closePlayroomPanel(); else goTo('hub'); }
  });

  $$('.lang-btn', $('#langToggle')).forEach(function (b) {
    b.addEventListener('click', function (e) {
      e.stopPropagation();
      if (state.locked) return;
      setLang(b.dataset.lang);
      playPopTone(b.dataset.lang === 'en' ? 780 : 640);
    });
  });

  /* =========================================================
     v3.2.38 🌛 자장가 — 가사 없는 30분 연주곡 3곡 선택/전환 플레이어
     · 기존 KidsPlayer와 분리된 전용 <audio id="instAudio"> 하나만 사용
     · 곡 선택(달빛 자장가 · 구름 요람 오르골 · 포근한 밤의 피아노) · 재생 중 전환
     · 큰 재생/일시정지 · 진행 바(시킹) · 반복 재생 · 취침 타이머(끄기/10/20/30분)
     · 타이머 종료 20초 전부터 서서히 볼륨을 줄여 조용히 멈춘다
     ========================================================= */
  var instAudio = $('#instAudio');
  var INST_FADE_SEC = 20;
  var INST_QV = '?v=3.2.52';
  var LULLABY_TRACKS = (D.lullabyInst && D.lullabyInst.tracks) || [];
  var inst = {
    track: Math.max(0, Math.min(LULLABY_TRACKS.length - 1, parseInt(lsGet('kids.v3.lullabyTrack', '0'), 10) || 0)),
    loop: lsGet('kids.v3.lullabyRepeat', '0') === '1',
    timerMinutes: 0,
    timerEndsAt: 0,
    timerInterval: null,
    scrubbing: false
  };

  function fmtClock(sec) {
    sec = Math.max(0, Math.floor(Number(sec) || 0));
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
  }
  function instTrack() { return LULLABY_TRACKS[inst.track] || LULLABY_TRACKS[0] || null; }
  function instTrackTitle() { var tr = instTrack(); return tr ? L(tr.title) : ''; }
  function instDuration() {
    var d = (instAudio && isFinite(instAudio.duration) && instAudio.duration > 0) ? instAudio.duration : 0;
    if (!d) { var tr = instTrack(); d = (tr && tr.duration) || 1822; }
    return d;
  }
  function instPlaying() { return !!(instAudio && !instAudio.paused && !instAudio.ended); }
  function instRemainingSec() { return inst.timerEndsAt ? Math.max(0, (inst.timerEndsAt - Date.now()) / 1000) : 0; }

  function instSnapshot() {
    var tr = instTrack();
    return {
      playing: instPlaying(),
      currentTime: instAudio ? (instAudio.currentTime || 0) : 0,
      duration: instDuration(),
      loop: !!inst.loop,
      timerMinutes: inst.timerMinutes,
      timerRemaining: instRemainingSec(),
      volume: instAudio ? instAudio.volume : 1,
      track: inst.track,
      trackId: tr ? tr.id : '',
      trackTitle: instTrackTitle(),
      trackCount: LULLABY_TRACKS.length,
      src: instAudio ? String(instAudio.currentSrc || instAudio.src || '').split('/').pop() : ''
    };
  }

  function updateInstUI() {
    if (!instAudio) return;
    var tr = instTrack();
    var dur = instDuration();
    var cur = instAudio.currentTime || 0;
    var playing = instPlaying();
    var tt = instTrackTitle();
    var snow = $('#view-lullaby');
    if (snow) snow.setAttribute('aria-label', t('lullaby.aria', { title: tt }));
    var tiEl = $('.lullaby-song-title');
    if (tiEl && tiEl.textContent !== tt) tiEl.textContent = tt;
    if (tr) {
      var moodTxt = L(tr.mood);
      var moEl = $('.lullaby-mood');
      if (moEl && moEl.textContent !== moodTxt) moEl.textContent = moodTxt;
      var descTxt = L(tr.desc);
      var deEl = $('.lullaby-desc');
      if (deEl && deEl.textContent !== descTxt) deEl.textContent = descTxt;
    }
    $$('.lullaby-track').forEach(function (b, bi) {
      var on = bi === inst.track;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var btn = $('#lullabyPlayBtn');
    if (btn) {
      btn.classList.toggle('is-playing', playing);
      btn.setAttribute('aria-label', t(playing ? 'lullaby.pauseAria' : 'lullaby.playAria', { title: tt }));
    }
    var icon = $('#lullabyPlayIcon');
    if (icon) icon.textContent = playing ? '⏸' : '▶';
    var durEl = $('#lullabyTimeDur');
    if (durEl) durEl.textContent = fmtClock(dur);
    var pr = $('#lullabyProgress');
    if (!inst.scrubbing) {
      var curEl = $('#lullabyTimeCur');
      if (curEl) curEl.textContent = fmtClock(cur);
      if (pr) {
        if (Math.floor(Number(pr.max)) !== Math.floor(dur)) pr.max = String(Math.floor(dur));
        pr.value = String(Math.floor(cur));
        pr.style.setProperty('--p', (dur > 0 ? Math.min(100, (cur / dur) * 100) : 0).toFixed(2) + '%');
      }
      var mv = (tr && tr.movements) || [];
      var idx = 0;
      for (var i = 0; i < mv.length; i++) { if (cur >= mv[i].t) idx = i; }
      $$('.lullaby-move').forEach(function (b, bi) {
        b.classList.toggle('is-current', bi === idx && (playing || cur > 0));
      });
    }
    var rep = $('#lullabyRepeatBtn');
    if (rep) {
      rep.classList.toggle('is-on', !!inst.loop);
      rep.setAttribute('aria-pressed', inst.loop ? 'true' : 'false');
    }
    var activeMin = inst.timerMinutes;
    $$('#lullabyTimerChips .lullaby-chip').forEach(function (c) {
      var on = (Number(c.dataset.min) || 0) === activeMin;
      c.classList.toggle('is-active', on);
      c.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var st = $('#lullabyTimerStatus');
    if (st) {
      if (inst.timerMinutes > 0 && inst.timerEndsAt) {
        st.textContent = t('sleep.remaining') + ' ' + fmtClock(instRemainingSec());
        st.classList.add('is-active');
      } else {
        st.textContent = '';
        st.classList.remove('is-active');
      }
    }
  }

  function renderLullaby() {
    if (!instAudio) return;
    var tBox = $('#lullabyTracks');
    if (tBox) {
      tBox.innerHTML = '';
      LULLABY_TRACKS.forEach(function (tr, i) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'lullaby-track';
        b.dataset.track = String(i);
        b.setAttribute('aria-pressed', i === inst.track ? 'true' : 'false');
        b.setAttribute('aria-label', t('lullaby.trackAria', { title: L(tr.title), mood: L(tr.mood) }));
        var art = document.createElement('span');
        art.className = 'lt-art';
        var im = document.createElement('img');
        im.src = tr.cover;
        im.alt = L(tr.alt);
        im.draggable = false;
        var wm = document.createElement('span');
        wm.className = 'wm wm-thumb';
        wm.setAttribute('aria-hidden', 'true');
        wm.textContent = 'kids.hancum.com';
        var now = document.createElement('span');
        now.className = 'lt-now';
        now.setAttribute('aria-hidden', 'true');
        now.textContent = '♪';
        art.appendChild(im);
        art.appendChild(wm);
        art.appendChild(now);
        var nm = document.createElement('span');
        nm.className = 'lt-name';
        nm.textContent = L(tr.title);
        b.appendChild(art);
        b.appendChild(nm);
        b.addEventListener('click', function () {
          if (state.locked) return;
          if (i === inst.track) {
            if (instAudio.paused || instAudio.ended) instPlay();
            return;
          }
          switchInstTrack(i);
        });
        tBox.appendChild(b);
      });
    }
    var box = $('#lullabyMoves');
    if (box) {
      box.innerHTML = '';
      var trc = instTrack();
      var mv = (trc && trc.movements) || [];
      mv.forEach(function (m, i) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'lullaby-move';
        b.dataset.t = String(m.t);
        b.setAttribute('aria-label', t('lullaby.jumpAria', { n: i + 1, title: L(m.title), time: m.time }));
        var num = document.createElement('span');
        num.className = 'lm-num';
        num.textContent = String(i + 1);
        var body = document.createElement('span');
        body.className = 'lm-body';
        var tm = document.createElement('span');
        tm.className = 'lm-time';
        tm.textContent = m.time;
        var ti = document.createElement('span');
        ti.className = 'lm-title';
        ti.textContent = L(m.title);
        body.appendChild(tm);
        body.appendChild(ti);
        b.appendChild(num);
        b.appendChild(body);
        b.addEventListener('click', function () {
          if (state.locked) return;
          seekInst(m.t);
          instPlay();
          showToast('▶ ' + L(m.title), 1500);
        });
        box.appendChild(b);
      });
    }
    // 저장된 곡(=inst.track)과 실제 오디오 src 맞춤 (처음 한 번)
    var tr = instTrack();
    if (tr) {
      var want = tr.audio + INST_QV;
      var have = instAudio.getAttribute('src') || '';
      if (have !== want) {
        try { instAudio.pause(); } catch (e) {}
        try { instAudio.volume = 1; } catch (e) {}
        instAudio.setAttribute('src', want);
        try { instAudio.load(); } catch (e) {}
      }
    }
    updateInstUI();
  }

  function instPlay() {
    if (!instAudio) return;
    if (P.getState().playing) P.pause();
    var p = instAudio.play();
    if (p && typeof p.catch === 'function') {
      p.catch(function () { showToast(t('toast.soundOn'), 2600); });
    }
  }
  function instPause() {
    if (!instAudio) return;
    try { instAudio.pause(); } catch (e) {}
  }
  function clearInstTimer() {
    if (inst.timerInterval) { clearInterval(inst.timerInterval); inst.timerInterval = null; }
    inst.timerMinutes = 0;
    inst.timerEndsAt = 0;
    if (instAudio) { try { instAudio.volume = 1; } catch (e) {} }
  }
  function leaveLullaby() {
    instPause();
    clearInstTimer();
    inst.scrubbing = false;
    updateInstUI();
  }
  function enterLullaby() {
    if (P.getState().playing) P.pause();
    renderLullaby();
  }
  function seekInst(sec) {
    if (!instAudio) return;
    var dur = instDuration();
    sec = Math.max(0, Math.min(Math.max(0, dur - 0.05), Number(sec) || 0));
    try { instAudio.currentTime = sec; } catch (e) {}
    updateInstUI();
  }
  function switchInstTrack(i) {
    var tr = LULLABY_TRACKS[i];
    if (!tr || !instAudio) return;
    var wasPlaying = instPlaying();
    inst.track = i;
    lsSet('kids.v3.lullabyTrack', String(i));
    inst.scrubbing = false;
    try { instAudio.pause(); } catch (e) {}
    try { instAudio.volume = 1; } catch (e) {}
    instAudio.setAttribute('src', tr.audio + INST_QV);
    try { instAudio.load(); } catch (e) {}
    renderLullaby();
    if (wasPlaying) instPlay();
    playPopTone(660);
    showToast('🎵 ' + L(tr.title), 1500);
  }
  function setInstTimer(min) {
    min = Number(min) || 0;
    clearInstTimer();
    if (min <= 0) {
      updateInstUI();
      showToast(t('lullaby.timerOffToast'), 1500);
      return;
    }
    inst.timerMinutes = min;
    inst.timerEndsAt = Date.now() + min * 60000;
    inst.timerInterval = setInterval(instTimerTick, 250);
    updateInstUI();
    showToast(t('lullaby.timerSetToast', { m: min }), 1800);
  }
  function instTimerTick() {
    if (!inst.timerEndsAt) return;
    var remain = (inst.timerEndsAt - Date.now()) / 1000;
    if (remain <= 0) {
      clearInstTimer();
      try { instAudio.pause(); instAudio.currentTime = 0; instAudio.volume = 1; } catch (e) {}
      updateInstUI();
      showToast(t('lullaby.timerDoneToast'), 2800);
      return;
    }
    if (instAudio && !instAudio.paused) {
      var v = remain < INST_FADE_SEC ? remain / INST_FADE_SEC : 1;
      try { instAudio.volume = Math.max(0, Math.min(1, v)); } catch (e) {}
    }
    updateInstUI();
  }

  if (instAudio) {
    instAudio.loop = !!inst.loop;
    instAudio.addEventListener('play', function () {
      if (P.getState().playing) P.pause();
      updateInstUI();
    });
    instAudio.addEventListener('pause', function () {
      if (inst.timerEndsAt && instRemainingSec() > 0) { try { instAudio.volume = 1; } catch (e) {} }
      updateInstUI();
    });
    instAudio.addEventListener('timeupdate', function () { updateInstUI(); });
    instAudio.addEventListener('loadedmetadata', updateInstUI);
    instAudio.addEventListener('durationchange', updateInstUI);
    instAudio.addEventListener('ended', function () {
      try { instAudio.currentTime = 0; } catch (e) {}
      updateInstUI();
    });
    instAudio.addEventListener('error', function () {
      showToast('⚠️ 오디오를 불러오지 못했어요.', 2200);
    });

    $('#lullabyPlayBtn').addEventListener('click', function () {
      if (state.locked) return;
      if (instAudio.paused || instAudio.ended) instPlay(); else instPause();
    });
    $('#lullabyRepeatBtn').addEventListener('click', function () {
      if (state.locked) return;
      inst.loop = !inst.loop;
      instAudio.loop = inst.loop;
      lsSet('kids.v3.lullabyRepeat', inst.loop ? '1' : '0');
      playPopTone(inst.loop ? 720 : 560);
      showToast(t(inst.loop ? 'lullaby.repeatOnToast' : 'lullaby.repeatOffToast'), 1600);
      updateInstUI();
    });
    var instPr = $('#lullabyProgress');
    if (instPr) {
      instPr.addEventListener('input', function () {
        if (state.locked) return;
        inst.scrubbing = true;
        var v = Number(instPr.value) || 0;
        try { instAudio.currentTime = v; } catch (e) {}
        var dur = instDuration();
        var curEl = $('#lullabyTimeCur');
        if (curEl) curEl.textContent = fmtClock(v);
        instPr.style.setProperty('--p', (dur > 0 ? Math.min(100, (v / dur) * 100) : 0).toFixed(2) + '%');
      });
      var endScrub = function () {
        if (!inst.scrubbing) return;
        inst.scrubbing = false;
        seekInst(Number(instPr.value) || 0);
      };
      instPr.addEventListener('change', endScrub);
      instPr.addEventListener('pointerup', endScrub);
      instPr.addEventListener('touchend', endScrub);
      instPr.addEventListener('keyup', endScrub);
    }
    var instChips = $('#lullabyTimerChips');
    if (instChips) {
      instChips.addEventListener('click', function (e) {
        if (state.locked) return;
        var c = e.target && e.target.closest ? e.target.closest('.lullaby-chip') : null;
        if (!c) return;
        setInstTimer(Number(c.dataset.min) || 0);
      });
    }
  }

  /* =========================================================
     콘텐츠 보호 — 복사·선택·드래그·우클릭/길게 눌러 저장 방지
     (SEO를 위해 HTML 본문 구조와 텍스트는 그대로 유지)
     ========================================================= */
  function isEditableTarget(target) {
    if (!target || !target.tagName) return false;
    var tag = target.tagName.toLowerCase();
    return tag === 'input' || tag === 'textarea' || tag === 'select' || target.isContentEditable === true;
  }
  function blockProtectEvent(e) {
    if (isEditableTarget(e.target)) return;
    e.preventDefault();
    return false;
  }

  ['copy', 'cut'].forEach(function (evt) {
    document.addEventListener(evt, function (e) {
      if (isEditableTarget(e.target)) return;
      e.preventDefault();
      try {
        if (e.clipboardData) e.clipboardData.setData('text/plain', t('toast.protectShort'));
      } catch (err) {}
      showToast(t('toast.protect'));
    }, true);
  });
  document.addEventListener('selectstart', blockProtectEvent, true);
  document.addEventListener('dragstart', blockProtectEvent, true);

  document.addEventListener('contextmenu', function (e) {
    if (isEditableTarget(e.target)) return;
    e.preventDefault();
    var tg = e.target;
    var onMedia = tg && (tg.tagName === 'IMG' || tg.tagName === 'AUDIO' || tg.tagName === 'VIDEO' ||
      (tg.closest && tg.closest('.story-art-wrap, .song-cover, .pick-thumb, .teacher-book, .corner-card, .hub-teacher, .playroom-card, .sb-word, .mini-cover, .st-board')));
    if (onMedia) showToast(t('toast.protect'));
    return false;
  }, true);

  function hardenImages(root) {
    $$('img', root || document).forEach(function (img) {
      img.setAttribute('draggable', 'false');
      img.draggable = false;
    });
  }
  hardenImages();
  var imgObserver = new MutationObserver(function () { hardenImages(); hardenVideos(); });
  imgObserver.observe(document.getElementById('app'), { childList: true, subtree: true });

  function hardenAudios() {
    $$('audio').forEach(function (a) {
      a.setAttribute('controlsList', 'nodownload noplaybackrate');
      a.setAttribute('disablePictureInPicture', '');
      a.setAttribute('oncontextmenu', 'return false');
      if (!a.dataset.hardened) {
        a.dataset.hardened = '1';
        a.addEventListener('contextmenu', function (e) { e.preventDefault(); });
      }
    });
  }
  hardenAudios();

  function hardenVideos() {
    $$('video').forEach(function (v) {
      v.setAttribute('controlsList', 'nodownload noplaybackrate');
      v.setAttribute('disablePictureInPicture', '');
      v.setAttribute('draggable', 'false');
      v.draggable = false;
      v.setAttribute('oncontextmenu', 'return false');
      v.style.pointerEvents = 'none';
      if (!v.dataset.hardened) {
        v.dataset.hardened = '1';
        v.addEventListener('contextmenu', function (e) { e.preventDefault(); });
        v.addEventListener('dragstart', function (e) { e.preventDefault(); });
      }
    });
  }
  hardenVideos();

  document.addEventListener('keydown', function (e) {
    if (isEditableTarget(e.target)) return;
    var k = (e.key || '').toLowerCase();
    if ((e.ctrlKey || e.metaKey) && (k === 'c' || k === 's' || k === 'u')) {
      e.preventDefault();
      showToast(t('toast.protect'));
    }
  }, true);

  /* =========================================================
     초기화
     ========================================================= */
  if (D.teacher && D.teacher.frames && D.teacher.frames[0]) {
    var posterImg = new Image(); posterImg.src = D.teacher.frames[0];
  }

  applyStaticI18n();
  renderLullaby();
  placeLangToggle('gate');
  if (typeof P.setLang === 'function' && state.lang !== 'ko') P.setLang(state.lang);
  warmTeacherVideo();   // v3.2.11: 현재 언어 인사 영상 + 반대 언어 영상 미리 받기
  document.body.dataset.repeatMode = P.getState().repeatMode;
  document.body.dataset.kidsLock = 'off';
  document.body.dataset.songCount = String(D.lists && D.lists.safetySong ? D.lists.safetySong.length : 0);
  updateRepeatButtons();
  updateSleepUI();
  updateMiniPlayer();
  document.body.dataset.stickerCount = String(stickers.length);

  // v3.2.42: 주소에 #hub·#playroom·#lullaby(?view=...)가 있으면 닫힌 대문을 건너뛰고 바로 그 화면으로
  openDeepLink();

  // QA/디버그용 읽기 전용 노출 (비밀 아님 — 현재 앱 상태)
  window.KidsApp = {
    getState: function () {
      return {
        lang: state.lang, showKo: state.showKo, view: currentView, locked: state.locked,
        storyIdx: state.storyIdx, songCorner: state.songCorner, songIdx: state.songIdx,
        danceOn: state.danceOn,
        playroomPanel: state.playroomPanel, stickers: stickers.slice(),
        repeatMode: P.getState().repeatMode, sleepMinutes: P.getState().sleepMinutes,
        sleepRemaining: P.getState().sleepRemaining,
        lullaby: instSnapshot()
      };
    },
    goTo: goTo, setLang: setLang, setShowKo: setShowKo,
    getLullabyState: instSnapshot,
    getSyncStats: function () {
      function cp(s) { return s ? { mode: s.mode, samples: s.stats.samples, maxDrift: s.stats.maxDrift, lastDrift: s.stats.lastDrift, snaps: s.stats.snaps, starts: s.stats.starts } : null; }
      return { threshold: SYNC_SNAP_THRESHOLD, teacher: cp(teacherClock), dance: cp(danceClock) };
    },
    resetSyncStats: function () {
      [teacherClock, danceClock].forEach(function (c) { if (c) { c.stats.samples = 0; c.stats.maxDrift = 0; c.stats.lastDrift = 0; c.stats.snaps = 0; c.stats.starts = 0; c.stats.settlingSkipped = 0; } });
    }
  };
  window.__syncClocks = { teacher: teacherClock, dance: danceClock };
})();
