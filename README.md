# 🏫 우리들의 어린이집 (kids.hancum.com)

**어린이집 선생님이 직접 만든 무료 안전동화·동요·자장가 놀이터**입니다.
아이들이 문을 똑똑 두드리면 선생님이 플립북으로 반겨 주고, 네 가지 놀이 코너와 **놀이방**에서
상황별 동화와 노래를 한글·영어로 골라 보는 **초경량 정적 웹 놀이터**입니다.
정적 HTML/CSS/JS만 사용하며, 선생님 인사는 수채화 인사 영상(무음·720×960·KO/EN 전용 립싱크 `assets/teacher_hello_ko.mp4`·`assets/teacher_hello_en.mp4`)으로 동작합니다.

## 화면 흐름 (v3.2.52)
1. **대문** — 파스텔 어린이집 나무문 + `🚪 똑똑, 문 열기` 버튼 (문이 좌우로 열림)
2. **선생님 인사** — 손 흔들기 영상 + **음성 RMS 엔벨로프에 1:1로 잠긴 입 모양**(조용하면 다문 미소, 말소리 피크면 크게 벌림) + `audio/teacher_hello.mp3` 나레이션(SyncClock 60ms 잠금) + 말풍선 페이드인 후 자동으로 허브로 이동
3. **허브** — 상단 2×2 놀이 코너 카드(안전동화 `11개` · 안전동요·신나는 동요·꿈나라 동요 `10곡`씩) + 선생님 영역 + 하단 2×2 넓은 카드(**`🌛 자장가`** · **`⏱️ 생활 루틴 타이머`** / **`🛡️ 안전 교육`** · **`🎨 색칠 워크북`**) + 맨 아래 전체 폭 슬림 **`🎪 놀이방`** — 데스크톱은 하단 4카드 한 줄 + 놀이방 슬림 줄, 모바일 390×844는 세로 스크롤 없이 한 화면에 딱 맞게(푸터·개인정보처리방침 보존) — v3.2.50: 360×780·390×844·412×915·430×932 모두 **세로 겹침 0px·스크롤 0**(짧은 화면은 자연 스크롤), 761~1023px은 하단 wide 카드 2열 + 놀이방 전체 폭
4. **상황별 목록** — 코너 카드를 누르면 항목을 고르는 카드 목록(안전동화 **11편** · 동요 10곡씩)
5. **안전동화 (플립북)** — 컷 그림 + 자막 + 컷별 낭독 동기화 + 안전 약속 + `◀ 이전 동화 / 1/11 / 다음 동화 ▶` + 도구(재생 모드·슬립·키즈 락)
6. **안전동요 · 신나는 동요 · 꿈나라 동요 (공용 플레이어)** — 표지(또는 가사에 맞춘 **율동 영상** / 꿈나라 동요는 **그림 장면 컷**·`같이 율동해요` 말풍선 없음) + 가사 하이라이트/줄 탭 점프 + 재생 바 + 이전/다음 곡 + 도구
7. **놀이방** — 내부 4가지 코너
   - 🔊 **사운드 보드**: 동물·탈것·과일·색깔 4개 카테고리 × 6단어. 카드를 누르면 현재 언어에 맞는 발음(Web Speech API `speechSynthesis`) + Web Audio 효과음 + 시각 피드백/토스트
   - ⭕ **안전 OX 퀴즈**: 기존 안전동화·안전동요 기반 12문제. O/X 선택 즉시 정답·해설 표시, 정답 시 칭찬 스티커 +1
   - ⭐ **칭찬 스티커판**: 동화·동요 완청, OX 퀴즈 정답 시 도장 적립(localStorage 영구 저장). 도장 그리드 + 받은 내역 + 초기화(2단계 확인)
   - 👏 **리듬·박수 놀이**: 짝짝짝 박수·북·탬버린 패드, 7음 실로폰 건반, 손유희 챈트 2종(`머리 어깨 무릎 발`, `곰 세 마리`) 자동 재생/박자 탭 + 바운스 피드백 (Web Audio 합성)
   - *(v3.2.43: v3.2.41의 겨울 안전 활동지 카드는 메뉴 허브의 `🛡️ 안전 교육` · `🎨 색칠 워크북` 독립 카드로 분리 → 놀이방은 다시 `4가지 신나는 놀이`)*
8. **🌛 자장가 (가사 없는 30분 연주곡 5곡 선택/전환 플레이어)** — 「달빛 자장가」·「구름 요람 오르골」·「포근한 밤의 피아노」·「숲속 반딧불이 기타 자장가」·「별빛 하프와 밤바다 파도」(각 30분) 전용 화면. 밤하늘·달·구름 배경, 5곡 선택 카드(3+2 가운데 정렬 · 곡별 썸네일·제목), 큰 재생/일시정지 · 진행 바(시킹) · `00:00 / 30:22` · 반복 재생 · 취침 타이머(끄기/10/20/30분 · 서서히 페이드아웃) · 6악장 바로가기. 가사·율동 문구 없음

9. **⏱️ 생활 루틴 타이머 (`/routine-timer/`)** — 대문 허브 카드에서 들어가는 6가지 생활 루틴 타이머(양치하기·등원·외출 준비·손 씻기·**영상·놀이 끄기 예고**·장난감 정리·잠자리 마무리). 루틴별 배경음악·다정한 음성 안내·별 스티커·잠자리 완료 `🌙 자장가 들으러 가기` 링크. 검색 노출(index, follow) · sitemap 등록

10. **🛡️ 안전 교육 (`/safety-education/`)** — 메뉴 허브의 `🛡️ 안전 교육` 카드(배지 `6종`)로 들어가는 안전 교육 활동지 목록 페이지. 현재 **`1월 난방·화재 예방 (3종)`** 카드 → `/safety-education/jan-fire-safety/`(활동지 1 + 화재 대피 색칠 도안 1 + 교실용 컬러 포스터 1 · v3.2.44)와 **`겨울철 안전 수칙 (3종)`** 카드 → `/safety-education/winter-safety/`(활동지 1 + 색칠 도안 1 + 교실용 컬러 포스터 1) = **6종** (앞으로 봄·여름·교통 등 카드 추가 구조 · `⬅ 뒤로` → 메뉴 허브 `../#hub`) · KR/EN · `index, follow` · sitemap 등록 · 하위 상세 `⬅ 뒤로` → `../`(안전 교육 목록)
11. **🎨 색칠 워크북 (`/coloring-workbook/`)** — 메뉴 허브의 `🎨 색칠 워크북` 카드(부제 `워크북 4종 · 71쪽` · 배지 `71쪽` · v3.2.49)로 들어가는 색칠 워크북 목록 페이지. 카드 4장: **`2027 정미년 설날 워크북 (15쪽)`** → `/coloring-workbook/seollal-2027/` (v3.2.49 · 탭 4개: 컬러 완성본 6 / 활동지 6 / 정답지·가이드 2 / 부록 포토존 1(1·4·9장 분할) · 전체 15쪽 한 번에 인쇄 · A4/B4 합본 PDF — 용지 토글과 링크 동시 전환) + `2027 새해 하얀 아기 양 워크북 (16쪽)` → `/coloring-workbook/newyear-2027-lamb/` (v3.2.45 · 탭 4개: 색칠 놀이 6 / 교실용 컬러 포스터 6 / 소근육·두뇌 활동지 4 / 교사·부모용 정답지 1 = 17장 · 전체 16쪽 한 번에 인쇄 · 합본 PDF 5종) + `겨울방학 집콕 워크북 (24쪽)` → `/coloring-workbook/winter-vacation/` (탭 3개: 색칠 놀이 8 / 교실용 컬러 포스터 8 / 소근육·두뇌 활동지 8) + **`생활 위생 순서판 5종 + 활동지 (16쪽)`** → `/coloring-workbook/hygiene-boards/` (v3.2.46 · 탭 3개: 부착판 5 / 활동지 10 / 교사용 정답 1 · 16쪽 전체 인쇄 · 합본 PDF) · `⬅ 뒤로` → 메뉴 허브 `../#hub` · KR/EN · `index, follow` · sitemap 등록 · 하위 상세 `⬅ 뒤로` → `../`(색칠 워크북 목록)
12. **🖨️ 인쇄 공통 (`css/print.css` · `js/print.js`)** — **A4(210×297mm) / B4(257×364mm)** 용지 선택 토글(저장값 `kids.print.paper`, `@page { size: 210mm 297mm | 257mm 364mm; margin: 0 }` 동적 주입 · v3.2.46: 가로 도안 `data-orient="landscape"`는 같은 용지의 가로 방향 named page `ps-land`(297×210mm · 364×257mm, `--ps-hl`)로 출력) · 도안 카드마다 고해상도 미리보기(클릭 → 확대 모달 + `🖨️ 바로 인쇄하기` + `📄 PDF 저장`) · 큰 주 버튼 **`🖨️ 바로 인쇄하기`**(`#printStage` 전용 레이어에 1장씩 채워 `@media print`에서 UI 전부 숨기고 정확히 1장만 출력) · 묶음 버튼(**3종 전체**, **색칠 8쪽**, **포스터 8쪽**, **활동지 8쪽**, **전체 24쪽**) · 보조 `📄 PDF 저장`(원본 PDF 유지) · 구 `/printables/winter-safety/`는 메타 리프레시·안내 링크로 `/safety-education/winter-safety/`로 연결(기존 PDF 링크 유지) · v3.2.49: **A4/B4 토글과 PDF 다운로드 링크 동시 전환**(`[data-pdf-a4]` → `data-pdf-a4`/`data-pdf-b4`·`data-label-a4`/`data-label-b4`, `href`·`download`·문구) · `[data-print-paper="A4"]` 도안은 용지 선택과 무관하게 A4 100% 인쇄 후 `afterprint`에 원래 용지로 복원(설날 포토존 타일)
13. **🔙 뒤로 가기 흐름 통일 (v3.2.42)** — 모든 화면의 `←`가 바로 직전 단계로 간다. 대문(닫힌 문)에는 뒤로가기 없음 · 인사 `⬅ 대문` → 닫힌 대문 · 허브 `⬅ 대문` → 닫힌 대문 · 목록 `⬅ 코너` → 허브 · 동화·동요 `⬅ 목록` → 목록 · 자장가 `⬅ 코너` → 허브 · 놀이방 목록 `⬅ 허브` → 허브 · 놀이방 4개 패널 `⬅ 놀이방` → 놀이방 목록. 생활 루틴 타이머는 타이머/완료 화면 `‹ 루틴 고르기` → 루틴 6종 선택 화면, 선택 화면 `‹ 허브` → 메뉴 허브(`../#hub`). 딥링크 진입 지원: `/#hub`·`/?view=hub` → 메뉴 허브, `/#playroom`·`/?view=playroom` → 놀이방 목록, `/#lullaby`·`/?view=lullaby` → 자장가 (닫힌 대문·인사 건너뜀)
14. **📊 인쇄 클릭·재방문 측정 (v3.2.52 · `js/kids-analytics.js`)** — 10개 페이지 모두 `hancum-track.js` 바로 뒤에서 인쇄 버튼·PDF 링크 클릭을 기존 `window.hancumTrack()` 으로 `print_click` · `pdf_download`(라벨 `{슬러그}_{용지}_{범위}`)로, 날짜가 바뀐 뒤 첫 방문을 `return_visit`(라벨 `d1` · `d2_7` · `d8plus`)로 기록한다. 재방문 플래그는 localStorage `kids:revisit:v1`(최초·마지막 방문일·방문 일수 — KST 날짜 3개뿐 · ID·IP·쿠키 없음). QA 모드(`?qa=1` · `hancum_qa=1` · webdriver)에서는 전송·저장 0.

## v3.2.52 변경 — 📊 인쇄 클릭·재방문 측정 코드 배포 (`js/kids-analytics.js` · print_click · pdf_download · return_visit) (2027-01-02)

불보라 님 승인(2027-01-02)으로 `kids.hancum.com`에 인쇄 클릭·재방문율 측정 코드를 적용하고 `v3.2.52`로 라이브 배포했다. 개인정보처리방침 `1.3`(시행 2027-01-01 · `https://hancum.com/privacy/` 03항 재방문 익명 플래그 · 04항 인쇄 클릭 이벤트) 범위 안에서만 동작하며 `hancum.com/privacy/`는 수정하지 않았다(이미 라이브 반영).

- **새 스크립트 `js/kids-analytics.js` (v3.2.52 · 10,486 B · md5 `809fa9ad31c2b7013b1e7ad44204b0f7`)**
  - 새 전송 경로 없음 — 기존 트래커 `window.hancumTrack(이벤트, 라벨)`(hancum-track.js v1.1) 만 호출한다. 자체 `fetch`/`sendBeacon`/XHR/쿠키 0.
  - 10개 HTML 페이지(대문 1 + 색칠 워크북 5 + 안전 교육 3 + 생활 루틴 타이머 1) 모두 `hancum-track.js` 바로 뒤에 `<script src="…/js/kids-analytics.js?v=3.2.52" defer>` 로 부착. (`printables/winter-safety/` 는 1초 리다이렉트 안내 스텁 · 트래커 없음 → 제외)
- **인쇄 클릭 — `print_click` / `pdf_download`** (라벨 `{페이지슬러그}_{용지}_{범위}`)
  - 페이지 슬러그 = 경로 마지막 칸: `home`(대문) · `coloring-workbook` · `hygiene-boards` · `seollal-2027` · `winter-vacation` · `newyear-2027-lamb` · `safety-education` · `jan-fire-safety` · `winter-safety` · `routine-timer`
  - `print_click` 범위: `all`(전체 묶음) · `boards`/`activity`/`answer`/`coloring`/`posters`(탭 묶음 `#panel-…`) · `photozone4`/`photozone9`(설날 포토존 타일 묶음) · `single`(낱장 바로 인쇄) · `modal`(크게 보기 안 바로 인쇄 `#pzPrint`) · `browser`(브라우저 단축키 Ctrl+P · 메뉴 인쇄 — 인쇄 버튼이 부른 `window.print()` 가 아닌 `beforeprint` 일 때 1회)
  - `pdf_download` 범위: `bundle`(합본) · `coloring`/`posters`/`activity`/`answer`(묶음 PDF) · `single`(낱장 `a.sheet-pdf`) · `modal`(크게 보기 안 `#pzPdf`) · `file`(기타 `.pdf` 링크)
  - 용지: 그 도안이 실제로 쓰는 용지 — `data-print-paper`(설날 포토존 카드·타일은 A4 100% 고정) > 현재 고른 용지(`KidsPrint.getPaper()` ← localStorage `kids.print.paper`) · PDF 는 링크 파일명(`_A4`/`_B4`) 기준. 묶음은 `print.js` `printImages` 와 같은 규칙으로 '먼저 `data-print-paper` 가 붙은 항목'이 기준(설날 전체 15쪽은 15번 포토존 카드 때문에 A4 로 출력되므로 `seollal-2027_a4_all`).
  - 예: `hygiene-boards_a4_single` · `hygiene-boards_b4_boards` · `seollal-2027_a4_photozone4` · `seollal-2027_b4_bundle` · `winter-vacation_a4_coloring` · `newyear-2027-lamb_a4_answer` · `jan-fire-safety_a4_browser`
  - `js/print.js`(v3.2.52): `printImages` 가 `window.print()` 직전에 `window.__kidsPrintIntent` 를 1 올린다 → 측정 스크립트는 `beforeprint` 때 이 값이 올라 있으면(인쇄 버튼이 부른 인쇄 — 클릭 때 이미 1회 기록) 중복 기록하지 않고, 그대로면 `browser` 로 1회 기록한다. 이미지 로딩이 오래 걸려도 중복·누락 없음.
- **재방문 익명 플래그 — `return_visit`** (개인정보 1.3 03항)
  - localStorage `kids:revisit:v1` = `{"first":"YYYY-MM-DD","last":"YYYY-MM-DD","days":N}` — KST 날짜 3개(최초 방문일·마지막 방문일·방문 일수)뿐. 개인 식별 정보·IP·영구 방문자 ID(`vid`)·쿠키 없음.
  - 날짜가 바뀐 뒤 그날 첫 페이지에서 1회만 `return_visit` 전송, 라벨은 직전 방문과의 날짜 차이 — `d1`(다음 날) · `d2_7`(2~7일 뒤) · `d8plus`(8일 이상). 같은 날 다시 열면 이벤트 없음(방문 일수 그대로). 첫 방문은 플래그만 만들고 이벤트 없음.
  - 깨진 값·`days` 누락은 첫 방문/1일차로 보정, 기기 시계가 뒤로 간 경우(마지막 방문일이 미래)는 이벤트 없이 날짜만 맞춤.
- **QA 제외 — `?qa=1` · `hancum_qa=1`(쿠키/localStorage) · `navigator.webdriver` · headless UA**: hancum-track.js v1.1 과 같은 순서로 판정. QA 모드에서는 `print_click`/`pdf_download`/`return_visit` 을 아예 호출하지 않고 `kids:revisit:v1` 도 저장하지 않는다(전송 0 · 더미 기록 0). `?qa=0` 이면 해제 후 정상 동작.
- **버전** — `version.json` **3.2.52**(updated 2027-01-02) · 10페이지 `?v=3.2.52` 42곳 · `ver-badge`/`gate-ver` 4곳(index) · `js/app.js` 헤더·QV 3곳 · `js/data.js` version·헤더·`?v=` 77곳 · `js/print.js`·`css/print.css`·`js/kids-share.js` 헤더 · `docs/SYNC_SPEC.md` · `templates/sync-template.json` · `scripts/check_sync.py` · `scripts/build_teacher_lipsync.py` · `printables/winter-safety/index.html` print.css 쿼리. 과거 체인지로그(`· v3.2.51:` 줄)는 그대로.
- **정적 검증(`work/kids_analytics_20270102/validate_static.py` → `static_report.json`)**: **108/108 PASS** — 10페이지 kids-analytics 태그 1개·트래커 바로 뒤·스크립트 순서(share < track < analytics)·상대 경로 실제 파일·3.2.51 잔존 0 · kids-analytics.js 자체 네트워크 0·쿠키 쓰기 0·저장 키 1개·3필드·QA 가드 · 버전 표기 17곳 · data.js JSON 파싱.
- **사전 검사(`scripts/check_sync.py` → `check_sync_local.json`)**: **RESULT: PASS** — FAIL 0 · WARN 4(레거시 null 그대로) · 동화 11/11 · 곡 30/30.
- **로컬 Playwright QA(`qa_v3252.py local` → `qa_report_local.json`)**: **98/98 PASS** — `api.hancum.com/api/*` 네트워크 요청 **0건**(sendBeacon/fetch 를 가로채 `window.__track` 에만 모으고 라우트로도 차단).
  - 재방문: 첫 방문 플래그·같은 날 재로드/다른 페이지 0건 · 어제→오늘 `d1` · 4일 뒤 `d2_7` · 10일 뒤 `d8plus` · 깨진 값/`days` 누락/시계 역행 보정 · 하루 1회.
  - 인쇄: 6개 인쇄 페이지에서 `print_click` 28건 · `pdf_download` 15건(낱장·전체·탭 묶음·포토존 4/9·모달·브라우저 인쇄·합본/묶음/낱장/모달 PDF) — 페이로드가 모두 정확히 1건, `print.js` 가 부른 `window.print()` 뒤에도 중복 0.
  - QA: `?qa=1` · `navigator.webdriver=true` · `localStorage.hancum_qa=1` 세 경로 모두 전송 0 · 저장 0(인쇄 자체는 정상 동작) · `?qa=0` 해제 후 `return_visit d1` 정상 기록.
  - 10페이지 스캔: `KidsAnalytics.version 3.2.52` · 슬러그 일치 · `page_view` 1건(qa=false) · 콘솔/페이지 에러 0 · HTTP 4xx/5xx 0.
- **커밋·배포**: **`558e747`** — `main` = `gh-pages` = `558e747`(20:34:16 KST 푸시 → **20:36:06 KST** 라이브 `version.json` 3.2.52 · 약 1분 50초).
- **md5 로컬=라이브 22/22**(`md5_live_v3252.json`) — 커밋 22개 파일 전부 HTTP 200 · md5 일치(HTML 11 · js 4 · css 1 · docs/템플릿/스크립트/version 6).
- **라이브 검증(`qa_v3252.py live` → `qa_report_live.json`)**: **102/102 PASS** — 실서버 더미 POST **0건**(같은 가로채기 + 라우트 차단 · `api.hancum.com/api/*` 요청 0) · 10페이지 스캔 · 라이브 실동작: 어제→오늘 시드 후 재방문 `return_visit d1` · 낱장 인쇄 `print_click hygiene-boards_a4_single` · 합본 PDF `pdf_download hygiene-boards_a4_bundle` · 콘솔 에러 0.
- **라이브 대표 스크린샷**: `work/kids_analytics_20270102/shots/live_check_hub_390x844.png`(대문 v3.2.52) · `live_check_hygiene_390x844.png` · `live_check_hygiene_toolbar.png`(인쇄 용지·전체 인쇄·합본 PDF) · `live_check_hygiene_after.png`.
- **서버(`api.hancum.com`) 측 후속 — 권기남(@kwonginam1) 님 전달용**: 클라이언트는 기존 트래커 규격(`hancumTrack(event,label)`)만 사용했다. `print_click` · `pdf_download` · `return_visit` 은 기존 범용 집계(`events_by_name` · `labels` · `top_labels` · 범용 퍼널)에 이벤트 이름/라벨로 그대로 들어간다. 다만 대시보드의 **D1·D7 재방문율(`visitors.d1_returned`·`d7_returned`)** 은 영구 `vid` 기준 집계라 kids 는 지금 구조상 0 이다(현재 요약 응답 `sites.kids.hancum.com.funnel.all.visitors = {"unique":0,…}` · mbti 만 `mbti:vid:v1` 을 보냄). 해결책 2가지 중 선택 필요: ① 대시보드에서 `return_visit` 라벨(`d1`·`d2_7`·`d8plus`)을 읽어 재방문 요약 카드 표시(서버 집계만 추가 · 클라이언트 변경 0) ② `hancum-track.js` v1.2 가 익명 `vid`(무작위 20자)를 payload 에 싣도록 확장(전 사이트 공용이라 적용 범위 결정 필요). 라벨 최대 길이 32자(`newyear-2027-lamb_a4_photozone9`).

## v3.2.51 변경 — 🛡️ 안전동화 11편(snow·rain 분리 · fire v2 · toyfood 4등분 포도 · WARN 1·2조) 한/영 TTS 8편 재녹음 + 허브 말풍선 꼬리·놀이방 SVG·저작권 푸터 줄바꿈 (2027-01-02)

불보라 님 승인(2027-01-02)으로 수정·재제작 완료 산출물을 그대로 배포했다. 원본 산출물(`safety_fix_fire_20270102` · `safety_fix_toyfood_20270102` · `safety_fix_warn1_20270102` · `safety_fix_warn2_20270102` · `safety_split_snow_rain_20270102`)은 수정 없이 바이트 그대로 복사(md5 일치).

- **안전동화 10편 → 11편** (`js/data.js` `stories`)
  - `rainsnow` → **`snow` ❄️ 「눈 오는 날, 빙판길 조심조심!」**(5컷) · **`rain` ☔ 「비 오는 날, 우산 쓰고 조심조심!」**(5컷) 2편으로 분리. `assets/story_snow_1..5.webp` · `assets/story_rain_1..5.webp` 신규 10장(1024×576 · rain 1컷은 기존 `story_rainsnow_1` 재활용). 옛 `assets/story_rainsnow_*` · `audio/story_rainsnow.mp3` · `audio/en/story_rainsnow.mp3` 는 옛 링크/캐시 호환용으로 그대로 보존.
  - **`fire` v2 전면 재제작 5컷** — 교실→복도→비상계단→놀이터 한 흐름, 대본·교훈·상황·ALT 갱신(`fire_story_v2_script.json`). `assets/story_fire_1..5.webp` 교체.
  - **`toyfood` 5컷** — 통포도 → 4등분 포도(`fixed/story_toyfood_1..5.webp`), 대본·교훈 변경 없음 → 음성 재녹음 없음.
  - **WARN 1조 10컷** — seatbelt 3·5, crosswalk 2·3·4, home 1~5. 대본·ALT: seatbelt 컷5(`차가 멈췄는지 꼭 확인하고` + ALT), crosswalk 교훈·컷2(`빨간 불이 환하게 켜져 있어요!`)·컷4(`차가 멈췄는지 꼭 확인해요` + ALT)·컷5(`차를 보면서 건너요`), home 컷4 ALT(닫힌 높은 벽장).
  - **WARN 2조 9컷** — stranger 2·3·4·5, lost 3·4·5, water 1·2. 대본·ALT: stranger 교훈(`싫어요! 안 돼요! 도와주세요!`)·컷2·컷3·컷5 + ALT, lost 교훈(`안내데스크 직원·경찰 … 낯선 사람은 따라가지 않아요`)·컷3·컷4 + ALT, water 교훈(가랑이 끈·아쿠아슈즈)·컷2(`가랑이 끈까지 꼭 채워요`) + 컷1·컷2 ALT.
  - 이미지 합계: 교체 **29장** + 신규 **10장** = 웹 배포 WebP **39장**(1024×576). 수정한 편의 컷 이미지·썸네일 URL 전부에 `?v=3.2.51` 캐시 버스터.
- **한/영 음성 재녹음 8편 + 싱크 실측** — `fire`·`snow`·`rain`·`seatbelt`·`crosswalk`·`stranger`·`lost`·`water`
  - 컷별 `speech` TTS(ko `ko-kr-storyteller-9` / en `Sulafat`) → 44.1kHz mono WAV 디코드 → LEAD 0.40s·GAP 0.55s 이어 붙이기 → 2-pass `loudnorm`(I=-15 LUFS · TP=-1.5 · linear) → libmp3lame 96k MP3. `starts`/`startsEn` 는 이어 붙인 WAV 클립 경계에서 그대로 계산(컷 전환 오차 0ms), `total`/`totalEn` 은 ffprobe 실측.
  - 실측 길이(KO / EN): crosswalk **34.52 / 30.38s** · water **31.51 / 30.34s** · fire **48.72 / 42.99s** · stranger **33.95 / 31.03s** · seatbelt **32.55 / 29.49s** · lost **32.39 / 27.94s** · snow **52.68 / 47.28s** · rain **39.69 / 33.76s** — 16개 파일 통합 라우드니스 -15.3~-15.8 LUFS · 44.1kHz mono 96k.
  - 재녹음 82클립(41컷×2언어) · 음원 경로 `?v=3.2.51` · 대본 변경 없는 `toyfood`·`home`·`playground` 음원·타이밍 불변.
- **허브 UI 2곳 + 저작권 푸터 수정**
  - 말풍선 `하나 골라 볼까요?` 의 `라` 받침 가림: `.teacher-bubble` 에 `isolation:isolate` + 모바일 `padding:5px 12px`, 꼬리 `.teacher-bubble::after` 에 `z-index:-1` · `bottom:-8px`. 꼬리가 항상 글자 뒤에 그려져 어떤 뷰포트에서도 글자를 가리지 않음(확대 크롭 확인).
  - `assets/card_playroom.svg` 의 `<!-- 말풍선 -->` 그룹(빈 말풍선 ABC + 점 2개) 제거, `index.html` 에 `?v=3.2.51` 캐시 버스터.
  - 저작권 푸터 `…자체 창작 콘텐츠입니다.<br>무단 복제, 전재, AI 학습, 상업적 재배포를 금지합니다.` — `index.html`(8곳, `data-i18n-html="copyright.text"`) · `js/data.js` i18n ko/en(EN `…daycare teacher.<br>Unauthorized…`) · 하위 페이지 8개(`UI.copyright` + `copy.textContent`→`innerHTML`) · `printables/winter-safety/index.html` · 400px 이하에서 첫 문장이 한 줄에 들어가 두 줄로 시작하도록 `.copyright-foot p{font-size:9.2px;letter-spacing:-.02em}`. 데스크톱(761px~)에서는 2줄로 늘어난 높이를 푸터 여백·줄높이로 보정해 1280×800 한 화면 핏 유지(스크롤 0).
- **개수 표기 11편 / 41가지** — `index.html` meta·OG·JSON-LD(`안전동화 11편` · `모두 41가지`)·카드 배지 `11개`·카드 부제 `11가지 상황 안전동화`·목록 기본 `11개`·동화 `1 / 11`·`hub.foot` → `카드를 콕 누르면 재미가 쏙쏙!`(숫자 제거), `data.js` `corners.story.hubSub`·`i18n hub.story.sub` ko/en(EN `11 safety stories`), `hub.foot` en `Tap a card for a world of fun!`.
- **버전** — `version.json` **3.2.51**(updated 2027-01-02) · `index.html` `?v=3.2.51` 12곳 · `js/app.js` QV 3곳·헤더 · `js/data.js` version·헤더 · `js/print.js`·`css/print.css`·`js/kids-share.js` 헤더 · `docs/SYNC_SPEC.md` · `templates/sync-template.json` · `scripts/check_sync.py`·`build_teacher_lipsync.py` · `css/style.css`(v3.2.51 블록) · 하위 페이지 공용 스크립트 `?v=3.2.51` · `routine-timer/index.html` 공용 스크립트 `?v=3.2.51`. (sitemap `/` lastmod 는 이미 2027-01-02)
- **사전 검사(`scripts/check_sync.py` → `work/kids_v3251_deploy_20270102/check_sync_local.json`)**: **RESULT: PASS** — FAIL 0 · WARN 4(레거시 null 그대로) · **동화 11/11 PASS** · 곡 30/30 PASS.
- **로컬 검증(`work/kids_v3251_deploy_20270102/qa_v3251.py local` → `qa_report_local.json`)**: **98/98 PASS** — 데스크톱 허브(`check_hub.py` → `check_hub_local_ko.json`) 1280×800·1440×900·390×844·412×915 **겹침 0 · 화면밖 0 · 스크롤 0**(1366×768은 18px 자연 스크롤) — 390×844·412×915 KO/EN 허브 겹침 0 · 화면 밖 0 · 한 화면 핏(KO 스크롤 0) · 말풍선 `isolation:isolate`/꼬리 `z-index:-1`/글자 온전 · 놀이방 SVG `?v=3.2.51` 로드 · 저작권 `<br>` 2줄(390·412 모두 첫 문장 1줄 + 둘째 줄 `무단 복제…` 1줄) · 목록 `11개`·snow/rain 분리·썸네일 11/11 로드 · snow·rain·fire·toyfood 1컷 1024 로드·전 컷 넘김 1024·KO 음원 길이 일치·이미지/한영 음원 HTTP 200 · 옛 rainsnow 에셋/음원 200 · 콘솔/페이지/HTTP≥400/요청 실패 0 · api.hancum.com/api 실제 요청 0.
- **로컬 스크린샷**: `work/kids_v3251_deploy_20270102/shots/local_hub_390x844.png` · `local_hub_412x915.png` · `local_list_390x844.png` · `local_story_{snow,rain,fire,toyfood}_390x844.png` · `local_zoom_{bubble,playroom,copyright}_390x844.png` 등.
- **커밋·배포**: **`565826a`** — `main` = `gh-pages` = `565826a`, 라이브 반영 **약 2분**(16:50:05 푸시 → 16:52:00 KST `version.json` 3.2.51)
- **라이브 검증(`qa_v3251.py live` → `qa_report_live.json`)**: **98/98 PASS** — 390×844·412×915 KO/EN 허브 겹침 0 · 화면 밖 0 · KO 스크롤 0 · 말풍선 isolation/z-index/글자 · 놀이방 SVG `?v=3.2.51` · 저작권 `<br>` 2줄 · 목록 `11개`·snow/rain 분리 · snow·rain·fire·toyfood 1컷 1024·전 컷 1024·KO 음원 길이 일치(52.68/39.69/48.72/31.34s)·이미지/한영 음원 HTTP 200 · 옛 rainsnow 200 · 콘솔/페이지/HTTP≥400/요청 실패 0 · api.hancum.com/api 실제 요청 0
- **md5 로컬=라이브 79/79**(`md5_live_v3251.json`) — 커밋 79개 파일 전부 HTTP 200 · md5 일치(index·data.js·app.js·style.css·card_playroom.svg·webp 39·mp3 16·하위 HTML 9·문서 등)
- **라이브 대표 스크린샷**: `work/kids_v3251_deploy_20270102/shots/live_hub_390x844.png` · `live_hub_412x915.png` · **`qa_hub_bubble_playroom_zoom.png`**(말풍선·놀이방 카드 라이브 390·412 확대) · `live_list_390x844.png` · `live_story_{snow,rain,fire,toyfood}_390x844.png`

## v3.2.50 변경 — 🩹 대문(허브) 세로 겹침 3곳 수정 (부제·선생님 말풍선·하단 문구) (2027-01-02)

불보라 님 실제 Android 폰 스크린샷(`attachments/2027-01-02/32790-e3b587f40cc24471bacc2592bfa45ffa.jpg`, 11:33 KST)에서 지적한 대문(허브 `/#hub`) 겹침 3곳과, 전수 점검에서 함께 나온 카드 안 텍스트 겹침을 레이아웃(CSS)만으로 수정했다. 콘텐츠·문구·앱 로직·음원·에셋 변경 **0건**.

- **원인(재현·측정으로 확정)**
  - `.hub-stage{flex:1; min-height:0}` — `flex:1` = `flex-grow:1 · flex-shrink:1 · flex-basis:0%`. 화면 높이가 콘텐츠(≈812px)보다 짧으면 격자 박스가 **줄어들고**, `align-content:center` 인 격자 내용이 그 박스 위아래로 **똑같이 삐져나와** 위로는 부제(`.hub-credit`)를, 아래로는 하단 문구(`.hub-foot`)·푸터를 카드가 덮었다.
  - 헤드리스 실측: 412×915(주소창 없는 dvh)에서는 겹침 0이지만 **같은 폭에서 높이가 815px 아래로 내려가면 즉시 겹침 시작**(800px → 6px, 780px → 16px, 720px → 46px …). 휴대폰 크롬은 주소창을 뺀 **실제 dvh ≈ 800px 안팎**이라 스크린샷과 같은 상태가 됐다(부제 절반 가림·놀이방 카드가 `카드를 콕 누르면 10가지가 쏙쏙!`을 덮음).
  - 말풍선은 `.hub-teacher{gap:4px}`(모바일) vs 꼬리 `::after` 길이 약 10px → 꼬리가 선생님 머리에 닿았고, `bubble→teacherImg` 간격 4px뿐이었다.
- **수정 CSS (`css/style.css`)**
  - `.hub-stage{ flex:1 0 auto; overflow:visible; }` (기존 `flex:1; min-height:0`) — **줄어들지 않음**. 남는 공간은 그대로 채워 중앙 정렬을 유지하고, 화면보다 길면 `.view{overflow-y:auto}` 자연 스크롤로 이어진다(겹침 0).
  - 여백: `.hub-credit{margin:4px 16px 2px}` · `.hub-foot{padding:8px 16px calc(12px + env(safe-area-inset-bottom))}` · `.hub-teacher{gap:11px}`(데스크톱 761px 이상도 11px) · 모바일 `.view-hub .hub-stage{padding:5px 10px 4px}` · `.view-hub .hub-teacher{margin:2px 0 0}` · `.view-hub .hub-foot{padding:7px 12px calc(5px + env(safe-area-inset-bottom))}`.
  - 모바일(≤760px) 카드 높이를 **dvh 비례 clamp** 로: 상단 4카드 `height:clamp(108px, 15.1dvh, 138px)` · 선생님 `clamp(64px, 9.4dvh, 86px)` · 놀이방 `clamp(52px, 7.5dvh, 68px)` · wide 4카드 `78px` 고정(카드 안 배지+제목+부제가 들어가는 최소 높이). 915px 이상은 v3.2.49와 같은 138/86/68px, 844px → 127/79/63px, 780px → 118/73/58px.
  - ≤380px: `.hub-title 14.5px`(한 줄) · `.lang-btn` 축소 · `.hub-header` padding 6/10/2 · 상단 카드 `clamp(108px, 14.4dvh, 130px)` · 선생님 `clamp(62px, 8.9dvh, 86px)` · 놀이방 `clamp(50px, 7dvh, 68px)` · wide 제목·부제 소폭 축소.
- **전수 점검에서 함께 잡은 카드 안 겹침(모두 `getBoundingClientRect` 실측)**
  - `🛡️ 안전 교육` · `🎨 색칠 워크북` 제목↔부제 글자 상자 **1.6px 겹침**(`line-height:1.12` 탓에 제목 글리프 상자가 부제 위로) → 모바일 `.card-sub{margin-top:3px}`.
  - `⏱️ 생활 루틴 타이머` 제목이 `6` 배지 밑으로 파고듦(390×844 8×3.8px, 360×780 23×3.8px) → `.card-label{padding-bottom:4px}` · `.card-sub{margin-top:2px}` · 배지 `top:5px; right:6px; height:24px; min-width:28px` · ≤380 제목 13px.
  - `🌛 자장가` 부제↔`30분` 배지·제목 간격 → `.card-sub{margin-top:1px}` · 배지 `top:5px; right:6px; height:24px; min-width:40px`.
  - 761~1023px(태블릿 세로·작은 가로) wide 카드 4열(카드 폭 ~170px)에서 `생활 루틴 타이머`·`색칠 워크북` 제목이 배지와 겹침 → `.hub-wide-row{grid-template-columns:repeat(2,minmax(0,1fr))}` + 놀이방 전체 폭(모바일과 같은 2열).
  - 영어(EN)는 제목·부제가 더 길어(390×844 EN 10건·360×780 EN 40건이 원래 겹침) → `html[lang="en"]`일 때만 wide 카드 제목·부제를 살짝 줄이고 `🎨/🛡️` 영문 제목은 `max-width:calc(100% - 36px)`로 접어 배지 폭을 비움.
- **사전 검사(`python3 scripts/check_sync.py --json work/kids_hub_fix_v3250/check_sync_local.json`)**: **RESULT: PASS** — FAIL 0 · WARN 4(레거시 null 그대로)
- **로컬 검증(`work/kids_hub_fix_v3250/check_hub.py`, Playwright `getBoundingClientRect` 텍스트 글리프(Range)·배지·구조 박스 전수 충돌 검사)**: **KO 4/4 · EN 4/4 뷰포트 겹침 0건 · 화면 밖 0**
  - 360×780 · 390×844 · 412×915 · 430×932 (KO): 전부 **겹침 0 · 가로넘침 0 · `viewScrollable 0`(한 화면 핏)** → `report_local_ko.json`
  - 같은 4뷰포트 EN: 전부 겹침 0 (EN은 글이 길어 360·390에서 자연 스크롤 19/13px) → `report_local_en.json`
  - 추가 스윕 17종(KO): 320×568 · 375×667 · 412×800 · 412×760 · 390×740 · 360×700 · 412×600 · 844×390 · 932×430 · 768×1024 · 900×700 · 1000×700 · 1024×768 · 1280×800 · 1280×700 · 1366×768 · 1440×900 — **전부 겹침 0** → `report_local_sweep.json` (짧은 화면은 자연 스크롤: 412×800·768×1024·1280×800·1440×900 스크롤 0 · 412×760 12px · 390×740 22px · 360×700 39px · 412×600 146px · 844×390 363px — 수정 전에는 스크롤 대신 겹침이 났다)
  - 간격 실측(KO): 부제→첫 카드 17.2/23.4/42.7/51.2px · 말풍선→선생님 11px · 놀이방→하단 문구 14.2/20.5/39.7/48.2px (수정 전 360×780은 −32.5px 겹침)
  - 회귀: 대문(닫힌 문)·목록 화면 박스 겹침 0 · `#hub` 딥링크→목록 이동 정상 · 게이트 `v3.2.50` 표기 확인
  - 로컬 스크린샷: `work/kids_hub_fix_v3250/local_shots/local_{360x780,390x844,412x915,430x932}.png` · EN `local_en_*.png`
- **버전·문서** — `version.json` **3.2.50**(updated 2027-01-02) · `?v=3.2.50` 캐시 버스터(전 페이지 11개) · `js/app.js` QV 3곳·헤더 · `js/data.js` version·헤더 · `js/print.js`·`css/print.css`·`js/kids-share.js` 헤더 · `docs/SYNC_SPEC.md` · `templates/sync-template.json` · `scripts/check_sync.py`·`build_teacher_lipsync.py` · `css/style.css`(v3.2.50 블록) · `README.md` (sitemap은 `/` lastmod 이미 2027-01-02라 변경 없음)
- **커밋·배포(1커밋)**: **`af1b8da`** — `main` = `gh-pages` = `af1b8da`, 라이브 반영 **약 2분**(11:54:54 푸시 → 11:56:31 KST `version.json` 3.2.50)
- **라이브 검증(`check_hub.py --base https://kids.hancum.com`, `work/kids_hub_fix_v3250/report_live_ko.json`·`report_live_en.json`·`report_live_short.json`)**: **KO 4/4 · EN 4/4 · 짧은 높이 4/4 겹침 0건 · 화면 밖 0 · 스크롤 0(360×780~430×932 KO)**
  - 360×780 · 390×844 · 412×915 · 430×932 (KO 라이브): 겹침 0 · `viewScrollable 0` · 간격 17.2/23.4/42.7/51.2px(부제→카드) · 14.2/20.5/39.7/48.2px(놀이방→문구) · 말풍선→선생님 11px
  - 같은 4뷰포트 EN 라이브: 겹침 0 · 412×800 · 412×760 · 390×740 · 360×700 라이브: 겹침 0
  - md5 로컬=라이브 8/8: `css/style.css 0491001f8a58` · `index.html 2e0c9515eb6b` · `version.json f9966c05e3c6` · `js/data.js 094bcc4883f3` · `js/app.js 4c18ae7eecd5` · `js/kids-share.js 93dc53953f68` · `js/print.js 6d57ebf78b44` · `css/print.css 102e48d1f042`
  - **라이브 스크린샷 2장**: `work/kids_hub_fix_v3250/live_shots/live_home_412x915.png`(불보라님 폰 비율) · `work/kids_hub_fix_v3250/live_shots/live_home_390x844.png` (+ `live_360x780.png` · `live_430x932.png` · `live_en_*.png`)
- 미확인: 불보라님 **실제 Android 폰(주소창 포함 dvh ≈ 800px) 실기 확인** 전 — 헤드리스 크롬 412×915·412×800 등 실측 기준. 실기 폰트(시스템 글꼴 크기 설정)에 따라 글자 폭이 조금 다를 수 있으나, 배치·간격은 `dvh`·`flex` 기반이라 겹침 0 여유(모든 쌍 0.5px 초과 겹침 없음)는 유지된다.

## v3.2.49 변경 — 🧧 2027 정미년 설날 워크북 v2(15쪽) 배포 · 허브 4종 71쪽 · A4/B4 PDF 동시 전환 · 포토존 1/4/9장 (2027-01-02)

불보라 님 최종 승인(2027-01-02 09:32 KST)에 따라 v2 확정본(`work/seollal_2027_full_20270102/`)만 배포했다. 원본 수정 0건(복사본 md5 = 원본). `2027 정미년 설날 워크북` 외 다른 콘텐츠·문구는 그대로.

- **새 페이지 `/coloring-workbook/seollal-2027/`** (`index, follow` · canonical · OG 7종 · hreflang `ko`/`x-default` · JSON-LD `LearningResource`+`BreadcrumbList` · sitemap · `hancum-track.js` · `js/kids-share.js` · 푸터 `개인정보처리방침 · 📺 유튜브 · 🔗 링크 복사` · KR/EN)
  - 탭 4개(`.wtabs-4`): **`🎨 컬러 완성본` 6쪽(01~06)** · **`✂️ 활동지` 6쪽(07~12)** · **`🔑 정답지·가이드` 2쪽(13~14)** · **`📸 부록 포토존` 1쪽(15)**
  - 카드 15장 · 인쇄용 PNG 15장(300dpi 2480×3508) · 썸네일 webp 420×594 15장: 01 정미년 붉은 아기 양의 설빔(v2) · 02 새해 복 많이 받으세요! · 03 김이 모락모락 떡국 한 그릇(v2) · 04 복이 가득한 전통 복주머니(v2) · 05 신나는 윷놀이 세트 · 06 하늘에 뜬 방패연과 전통 팽이(v2) · 07 방패연 연줄 따라 선긋기(v2) · 08 복주머니와 떡국 고명 오리기(v2) · 09 아기 양이 떡국을 먹으러 가는 길(v2) · 10 설날 소품 세어 보기(v2) · 11 설날 그림 짝 찾기(v2) · 12 설날 놀이 칭찬 스티커판(v2) · 13 정답지(v2) · 14 교사·가정 활용 가이드 · 15 정미년 설날 포토존(v2)
  - 상단 도구줄: A4(210×297mm)/B4(257×364mm) 토글 · `🖨️ 전체 15쪽 한 번에 인쇄하기`(`.sheet-item` 15장) · 합본 PDF 링크 **`📚 전체 15쪽 합본 PDF · A4 (22MB)` ↔ `· B4 (32MB)`** — **용지를 바꾸면 `@page` 규격과 PDF 링크(`href`·`download`·문구)가 동시에 바뀐다**
  - 탭 묶음 인쇄: 컬러 완성본 6쪽(`is-blue`) · 활동지 6쪽(`is-green`) · 정답지·가이드 2쪽 · 개별 쪽 `🖨️ 바로 인쇄하기` · 확대 모달(2480px · A4/B4 토글). 인쇄는 `@page { size: 210mm 297mm | 257mm 364mm; margin: 0 }` + `#printStage` 1쪽=1페이지(`break-after: page`, 여백 0)
  - **부록 포토존 3가지 크기 선택 탭(`.ptz-tabs`/`.ptz-tab`)**: `🖼️ A4 1장 미니 (21×29.7cm)` · `🧩 2×2 · 4장 (A2급 · 42×59.4cm)` · `🏫 3×3 · 9장 (교실 벽면급 · 63×89.1cm)` — 탭마다 완성 크기 안내 · 완성 미리보기 webp(620×877) · 타일 카드(썸네일 420×594 · `🔍 크게 보기` 확대 모달 · `🖨️ 바로 인쇄하기`) · 묶음 인쇄(`4장 한 번에 인쇄하기 (A4 100%)` / `9장 한 번에 인쇄하기 (A4 100%)`)
  - 포토존 타일 13장(2×2 ①~④ · 3×3 ①~⑨, A4 300dpi 2480×3508) — 번호·10mm 겹침 점선·풀칠선 유지. 타일 인쇄는 이음매가 정확히 맞도록 `data-print-paper="A4"` 로 **용지 선택과 무관하게 A4 100% 고정**(인쇄 후 원래 용지로 복원)
  - 합본 PDF 2종: `pdf/seollal_2027_workbook_A4.pdf`(15쪽 210×297mm · 21.9MB · md5 `ead044bac5f4`) · `pdf/seollal_2027_workbook_B4.pdf`(15쪽 257×364mm · 32.2MB · md5 `3dbc60c49305`) — 모두 GitHub 단일 파일 100MB 제한 미만
  - 문구: 금지어 5종 0건(`만 3~5세`·`무료 활동지`·`20년 차`·`광고 없는`·`#광고없는동요`) · `⬅ 뒤로` → `../`(색칠 워크북 목록)
- **인쇄 공통 v3.2.49 (`js/print.js` · `css/print.css`)**
  - `applyPdfLinks()` — `[data-pdf-a4]` 요소의 `data-pdf-a4`/`data-pdf-b4`·`data-label-a4`/`data-label-b4` 를 A4/B4 선택에 맞춰 전환(`KidsPrint.refreshPaperLinks()` — KR/EN 언어 전환도 반영). 기존 페이지는 해당 속성이 없어 동작 변화 0
  - `[data-print-paper="A4"]` 를 가진 개별·묶음·확대 모달 인쇄는 잠시 A4 용지로 바꿔 인쇄하고 `afterprint` 뒤 원래 용지로 복원
  - `css/print.css`: `.cat-cc-seollal`(목록 카드 색) · `.wtab[data-tab="photozone"]` · `.ptz-tabs`/`.ptz-tab`/`.ptz-panel`/`.ptz-info`/`.ptz-actions`/`.ptz-preview`/`.ptz-note`(확대 모달 `.pz-*` 와 이름 분리)
- **목록 `/coloring-workbook/index.html`** — 카드 4장(설날 → 하얀 아기 양 → 겨울방학 → 생활 위생): **`🧧 설날 · 15쪽` `2027 정미년 설날 워크북 (15쪽)`** → `seollal-2027/` (`.cat-cc-seollal` · 썸네일 `seollal-2027/thumbs/01_seollal_red_lamb_poster_v2.webp` · 칩 `🎨 컬러 6`·`✂️ 활동지 6`·`📸 포토존 1`). meta description·keywords·og:image(설날 01)·og:description·JSON-LD `ItemList` 4장으로 갱신
- **대문 허브 카드** — `🎨 색칠 워크북` 문구를 실제 합계 **`워크북 4종 · 71쪽`**(배지 `71쪽` · aria `색칠 워크북, 워크북 4종 71쪽`, EN `4 workbooks · 71 pages`/`71`)으로 갱신(설날 15 + 하얀 아기 양 16 + 겨울방학 24 + 생활 위생 16 = 71). `index.html` 정적 3곳 + `js/data.js` `hub.coloringwb.*` ko/en 6값
- **버전·문서** — `version.json` **3.2.49**(updated 2027-01-02) · `?v=3.2.49` 캐시 버스터(전 페이지 + `printables/winter-safety/`) · `js/app.js` QV 3곳·헤더 · `js/data.js` version·헤더 · `js/print.js`·`css/print.css`·`js/kids-share.js` 헤더 · `docs/SYNC_SPEC.md` · `templates/sync-template.json` · `scripts/check_sync.py`·`build_teacher_lipsync.py` · `sitemap.xml`(설날 URL 추가 · `/`·`/coloring-workbook/`·설날 `lastmod 2027-01-02`, 10 URL) · `README.md`
- **사전 검사(`python3 scripts/check_sync.py`)**: **RESULT: PASS** — FAIL 0 · WARN 4(레거시 null 그대로)
- **정적 검증(`work/seollal_web_v3249/validate_static.py` → `report_static.json`)**: **121/121 PASS** — 10페이지 3.2.48 잔존 0·canonical/OG/hreflang/JSON-LD/트래커 1·공유 스크립트·푸터, 설날 상세(탭 4·카드 15·타일 13·포토존 탭 3·`data-pdf-a4/b4`·`data-print-paper` 28곳·금지어 0), 목록 4카드·JSON-LD 4장, 대문 71쪽·data.js ko/en, sitemap 10 URL, print.js/print.css 기능, 에셋 60종 md5·PDF 15쪽/규격
- **로컬 QA(Playwright `work/seollal_web_v3249/qa_local.py` → `report_local.json`)**: **89/89 PASS** (390×844 KO · 1280×800 KO · 390×844 EN)
  - 목록: 카드 4장(15·16·24·16쪽) · 썸네일 4장 420×594 · 설날 카드 문구/aria/alt · JSON-LD 4장 · 금지어 0 · 가로 넘침 0 → 카드 탭 → `/coloring-workbook/seollal-2027/`
  - 상세: 탭 4개 한 줄 균등 · 패널 6/6/2/1 = `.sheet-item` 15장 · 카드 제목 15개·이미지/인쇄 경로 1:1 · 썸네일 15장 로드 · 트래커·공유·푸터
  - A4/B4: B4 → `257mm 364mm`·`--ps-h` 363.5mm·PDF 링크 `B4.pdf`/`B4 (32MB)` 동시 전환 / A4 → `210mm 297mm`·296.5mm·`A4.pdf`/`A4 (22MB)`
  - 인쇄: 01 개별 **A4 1장 210×297** · 전체 15쪽 **15장 모두 210×297(01~15 순서)** · 컬러 6쪽 · 활동지 6쪽 · 정답지·가이드 2쪽 · B4에서 03 개별 **1장 257×364** · 확대 모달(2480px·PDF 숨김·A4/B4)
  - 포토존: 1/4/9장 탭 라벨·`21×29.7cm`/`42×59.4cm`/`63×89.1cm` · 4장 타일 4장(썸네일 420×594·확대 모달 2480px) · **B4 상태에서 4장 묶음 인쇄 → @page A4 296.5mm 강제·PDF 4장 A4** · `afterprint` 후 B4 복원 · 9장 타일 9장 로드·묶음 인쇄 PDF 9장 A4
  - EN: h1·탭·카드·합본 PDF 문구(A4/B4)·포토존 탭·타일·캡션 번역 · 금지어 0
  - 대문 허브: 배지 `71쪽`·부제 `워크북 4종 · 71쪽`·aria · `v3.2.49` · 카드 넘침 0 · 390×844 한 화면 핏 · EN `71`/`4 workbooks · 71 pages`
  - 회귀: 생활 위생 상세(16장·3탭·가로 A4 1장 297×210) · 하얀 아기 양 상세(17장·4탭·A4 1장 210×297) · 콘솔/페이지/네트워크/HTTP≥400 에러 0
  - **트래커 목 차단**: 테스트 동안 `navigator.sendBeacon`/`fetch`(api.hancum.com) JS 차단 + `https://api.hancum.com/api/**` 라우트 → **`api.hancum.com/api` 도달 0건** · `window.hancumTrack` 함수 로드 확인
  - 로컬 스크린샷: `work/seollal_web_v3249/local_shots/local_m390_seollal_top.png` · `local_m390_seollal_photozone.png` · `local_m390_coloring_hub.png` · `local_d1280_seollal_top.png` · `local_d1280_seollal_photozone.png` · `local_m390_print_01.png`
- **커밋·배포(7커밋, 용량 분할 푸시)**: `d7ae5ae`(페이지·허브·대문·print.js/css·버전) → `0066ec8`(썸네일 30) → `d846c7b`(인쇄 PNG 01~06) → `7ade2af`(인쇄 PNG 07~15) → `bc4b5b1`(포토존 타일 13) → `41f1c76`(PDF A4) → **`ceb0b0e`**(PDF B4) — **`main` = `gh-pages` = `ceb0b0e`**, 라이브 반영 약 122초(09:56 KST)
- **라이브 검증(`work/seollal_web_v3249/verify_live.py` → `report_live.json`)**: **46/46 PASS** · **md5 69/69 로컬=라이브**(에셋 60 + version·index·목록·설날 페이지·print.js·print.css·data.js·app.js·sitemap)
  - 라이브 390×844 KO: 목록 4카드 → 설날 상세(탭 4·카드 15·썸네일 15) → A4/B4 + PDF 링크 전환 → 01 인쇄 PDF 1장 210×297 → 전체 15쪽 PDF 15장 210×297 → 포토존 4장(B4 상태에서 A4 강제) PDF 4장 A4 · 9장 PDF 9장 A4 · 타일 ⑤ 확대 모달 → EN → `⬅` 목록 → `⬅` 허브(4종 71쪽·v3.2.49·390×844 한 화면 핏) → 기존 3개 상세(16·17·24장) 회귀 · 콘솔/페이지/네트워크/HTTP≥400 에러 0
  - 라이브 PDF: A4 15쪽 210×297mm · B4 15쪽 257×364mm (다운로드 md5 = 로컬) · 라이브 `hancum-track.js` = 로컬 사본(md5 `e8c6559e1f21`), **`api.hancum.com/api` 도달 0건**
  - 라이브 데스크톱 1280×800: 설날 상세 h1·가로 넘침 0·탭 4 균등·포토존 4장 패널
  - **라이브 스크린샷(390×844)**: `work/seollal_web_v3249/live_shots/live_m390_seollal_top.png` · `live_m390_seollal_photozone.png` · `live_m390_coloring_hub.png` (+ `live_d1280_seollal_top.png` · `live_d1280_seollal_photozone.png`)
- 미확인: 불보라님 **폰 실기 터치·실제 프린터 출력**(포토존 4·9장 인쇄·10mm 겹쳐 붙이기 실물 포함) 전 — 헤드리스 크롬 클릭·`printToPDF` 기준.

## v3.2.48 변경 — 📊 W1 측정·SEO 기초 배포 (트래커 9/9 · 공유 버튼 · YouTube 링크 · JSON-LD) (2027-01-01)

성장 계획(W1)의 안전 기초 항목만 반영했다. 방침 04항 갱신 전이라 새 이벤트(인쇄 클릭·재방문 플래그)와 `hancum.com/privacy/` 파일은 건드리지 않았다.

- **트래커 9/9**: 대문(`/`)에만 있던 `<script src="https://api.hancum.com/static/hancum-track.js" defer></script>` 를 하위 8개 HTML 페이지(생활 루틴 타이머 1 · 안전 교육 3 · 색칠 워크북 4)에 같은 태그 그대로 추가. 스크립트 자체는 v1.1 그대로이고, 보내는 이벤트는 기존 `page_view`·`outbound_click` 만. (`printables/winter-safety/` 는 `noindex` 안내 리다이렉트 페이지라 9페이지에서 제외 — `print.css?v=` 만 3.2.48로 갱신)
- **금지 명칭 삭제**: `/safety-education/winter-safety/` `<meta name="keywords">` 에 남아 있던 금지 명칭 1건 삭제(키워드 13 → 12개). 나머지 8페이지와 사이트 파일 전체(README 제외)에서 금지 문구 6종 + 금지 명칭 1종 0건 재확인.
- **SEO 기초**:
  - `/routine-timer/` 에 **canonical** + **Open Graph** 7종(og:title·og:description·og:type·og:url·og:site_name·og:locale·og:image) 추가. og:image 는 기존 `assets/card_routinetimer.svg` 를 로컬 크로미움으로 1200×600 렌더한 `assets/og_routinetimer.webp`(13,854 B · 비용 0).
  - 9페이지 모두 **hreflang** `ko`·`x-default`(자기 URL) 추가. 영문은 같은 URL 안의 JS 토글이라 별도 EN URL 이 없어 `hreflang="en"` 은 넣지 않았다 — 운영 규칙 "EN은 URL화할 때만 hreflang 추가".
  - 9페이지 모두 **JSON-LD**: 대문 `WebSite`+`Organization`+`WebPage`, 목록 허브 2곳 `CollectionPage`+`ItemList`(카드 3장·2장의 실제 제목·링크 그대로), 상세 5곳 `LearningResource`(학습 자료 유형·무료 접근·게시자·상위 목록), `/routine-timer/` `WebApplication`(EducationalApplication · 0원 Offer), 그리고 9페이지 모두 `BreadcrumbList`. Organization `sameAs` = YouTube 채널.
  - `sitemap.xml` 은 공개 URL 9개 그대로, `lastmod` 를 9개 모두 `2027-01-01` 로 갱신.
- **사이트 → YouTube**: 9페이지 푸터에 `📺 유튜브` 링크(`https://www.youtube.com/@우리들의어린이집?sub_confirmation=1`, 새 창·`rel="noopener"`) 추가 — 대문은 화면별 푸터 8곳. 클릭하면 트래커가 `outbound_click`(label `www.youtube.com`)으로 자동 집계(로컬 QA 확인).
- **공유 버튼 (`js/kids-share.js` 신규)**: 푸터의 버튼 하나 — `navigator.share` 가 있으면 공유 창, 없으면 링크 복사(`navigator.clipboard` → `execCommand` 폴백) + 「링크를 복사했어요!」 토스트(2.2초). 공유 링크에는 트래커가 share 유입으로 읽는 `?c=share` 를 붙인다(`/coloring-workbook/?c=share` · `/?c=share#hub` → `ref=share`). 링크 문자열만 만들 뿐 외부 전송 0, 라벨은 `html[lang]` 을 따라 한/영 전환(EN `📺 YouTube` · `🔗 Copy link`).
- **버전** — `version.json` 3.2.48(updated 2027-01-01) · `?v=3.2.48` 캐시 버스터(전 페이지 + `printables/winter-safety/`) · `js/app.js` QV 3곳 · `js/data.js` version · `css/print.css`·`js/print.js` 헤더 · `docs/SYNC_SPEC.md` · `templates/sync-template.json` · `scripts/check_sync.py`·`build_teacher_lipsync.py` 주석 · `README.md`.
- **사전 검사(`python3 scripts/check_sync.py`)**: **RESULT: PASS** — FAIL 0 · WARN 4(레거시 null 그대로).
- **정적 검증(`work/kids_w1_20270101/validate_static.py` → `report_static.json`)**: **319/319 PASS** — 9페이지 canonical/OG/hreflang/JSON-LD(파싱·타입·자기 URL)·트래커 1개·공유 버튼·YouTube 링크·`3.2.47` 잔존 0·금지어 0, sitemap 9 URL/lastmod, version.json·data.js·app.js QV.
- **로컬 QA(Playwright, `work/kids_w1_20270101/qa_local.py` → `report_local.json`)**: **365/365 PASS** — 390×844 9페이지: `window.hancumTrack` 함수 · `page_view` path/site/qa · 실제 `api.hancum.com/api` 요청 0건 · JSON-LD · 공유 버튼(navigator.share 스텁 → `?c=share` URL, 클립보드 폴백 → 클립보드 값 일치 + 토스트) · YouTube 클릭 → `outbound_click` · `?c=share` 진입 시 `ref=share` · EN 라벨 · 콘솔/페이지/HTTP≥400 에러 0 · 가로 넘침 0 · 허브 390×844 한 화면 핏 유지 · 금지어 0.
- **로컬 스크린샷**: `work/kids_w1_20270101/local_shots/local_m390_hub.png` · `local_m390_coloring.png` · `local_m390_routine.png` · `local_d1280_hub.png`.
- **커밋·배포**: 코드 커밋 **`ad21645`** — **`main` = `gh-pages` = `ad21645`**.
- **라이브 검증(`work/kids_w1_20270101/verify_live.py` → `report_live.json`)**: **484/484 PASS** — 9 URL HTTP 200 · 각 페이지 `hancum-track.js` 태그 1개·`kids-share.js`·canonical·OG·hreflang 2개·JSON-LD 파싱·YouTube 링크·공유 버튼·금지어 0 · `version.json` 3.2.48 · sitemap 9 URL lastmod 2027-01-01 · **md5 22/22 로컬=라이브**(`md5_live.json`) · 라이브 트래커 스크립트 = 로컬 사본.
  - 라이브 390×844 9페이지 Playwright: 트래커 스크립트 200 · `window.hancumTrack` · `page_view`(site `kids.hancum.com` · path 일치 · qa=true) · `api.hancum.com/api` 실제 요청 **0건** · 공유 URL `?c=share` · 클립보드 복사 일치 · 허브 390×844 한 화면 핏 · 콘솔/페이지/HTTP≥400 에러 0 · `/?c=share#hub` → `ref=share`.
  - **라이브 스크린샷(390×844)**: `work/kids_w1_20270101/live_m390_hub.png` · `live_m390_coloring.png` · `live_m390_routine.png`.
- 미확인·다음 단계: 불보라님 **폰 실기 터치·공유 시트 확인** 전(헤드리스 크롬 기준 — 안드로이드 크롬의 `navigator.share` 실제 공유 창은 스텁으로만 확인). Search Console·네이버 서치어드바이저 제출/색인은 로그인 필요라 이번 범위 밖(W1 T05 중 사이트 작업만 함). 인쇄 클릭·재방문 플래그(방침 04항 개정 후)와 `hreflang="en"`(EN URL화 후)은 넣지 않았다.

## v3.2.47 변경 — 🎨 허브 `색칠 워크북` 카드 문구를 실제 구성(워크북 3종 · 56쪽)으로 수정 (2027-01-01)
- **저장소 실제 파일로 쪽수 확인**: 겨울방학 집콕 워크북 **24쪽**(`coloring-workbook/winter-vacation/` · `.sheet-card` 24장 · 인쇄 이미지 24장) + 2027 새해 하얀 아기 양 워크북 **16쪽**(`newyear-2027-lamb/` · 인쇄 16쪽 + 교사용 정답지 1쪽 = `.sheet-card` 17장) + 생활 위생 순서판 5종 + 활동지 **16쪽**(`hygiene-boards/` · `.sheet-card` 16장 · 부착판 5 + 활동지 10 + 교사용 정답 1) = **워크북 3종 · 총 56쪽**.
- **허브 `🎨 색칠 워크북` 카드 문구 최소 수정** (`index.html` 정적 문구 3곳 + `js/data.js` `hub.coloringwb.*` ko/en 6값):
  - 부제 `겨울방학 24쪽` → **`워크북 3종 · 56쪽`** (EN `24 winter pages` → `3 workbooks · 56 pages`)
  - 배지 `24쪽` → **`56쪽`** (EN `24` → `56`)
  - `aria-label` `색칠 워크북, 겨울방학 24쪽` → **`색칠 워크북, 워크북 3종 56쪽`** (EN `Coloring Workbook, 3 workbooks, 56 pages`)
  - 카드 그림 `alt`(`눈 위의 아기 펭귄 친구들 — 겨울방학 색칠 워크북`)는 그림 설명이라 그대로 유지.
- 그 밖의 페이지·에셋·문구는 그대로(**`2027 정미년 설날 워크북` 파일 0건**) · 금지어(`무료 활동지`·`20년`·`광고 없는`) 0건 · 구 문구 `겨울방학 24쪽` 잔존 0건.
- **버전** — `version.json` 3.2.47(updated 2027-01-01) · `?v=3.2.47` 캐시 버스터(전 페이지) · `js/app.js` QV 3곳 · `js/data.js` version · `css/print.css`·`js/print.js` 헤더 · `docs/SYNC_SPEC.md` · `templates/sync-template.json` · `scripts/check_sync.py`·`build_teacher_lipsync.py` 주석 · `README.md`.
- **사전 검사(`python3 scripts/check_sync.py`)**: **RESULT: PASS** — FAIL 0 · WARN 4(레거시 null 그대로).
- **로컬 QA(Playwright, `work/hub_card_fix_20270101/qa_local.py` → `report_local.json`)**: **120/120 PASS** (390×844 KO · 390×844 EN · 1280×800 · 1366×768 · 1920×1080 KO) — 카드 부제·배지·aria 문구 1:1 · 부제 한 줄 · 배지가 제목·부제 가림 0 · 카드·라벨 안에 들어감 · 390×844 한 화면 핏 유지(스크롤 0) · 목록 3카드(16+24+16=56) · 금지어 0 · 구 문구 0 · 콘솔/페이지/HTTP≥400 에러 0.
- **로컬 스크린샷**: `work/hub_card_fix_20270101/local_shots/local_m390_hub.png` · `local_m390_hub_en.png` · `local_d1280_hub.png` · `local_d1366_hub.png` · `local_d1920_hub.png` · `local_m390_list.png`.
- **커밋·배포**: 코드 커밋 **`a59b9d5`** — **`main` = `gh-pages` = `a59b9d5`**.
- **라이브 검증(`work/hub_card_fix_20270101/verify_live.py` → `report_live.json`)**: **90/90 PASS** · **md5 16/16 로컬=라이브 일치**(`md5_live.json` — version·index·data.js·app.js·print.js·print.css·목록/상세 4페이지·안전 교육 3페이지·printables·sync-template·SYNC_SPEC) · `https://kids.hancum.com/` HTTP 200 · `version.json` 3.2.47 · 라이브 `js/data.js` 새 i18n 6값(구 값 0).
  - 라이브 390×844 KO/EN · 1280×800 KO: 카드 배지 `56쪽`/`56` · 부제 `워크북 3종 · 56쪽`/`3 workbooks · 56 pages` · aria 일치 · 부제 한 줄 · 배지 가림 0 · 390×844 한 화면 핏 유지 · 카드 탭 → `/coloring-workbook/` 3카드(16·24·16쪽) · 금지어 0 · 구 문구 0 · 콘솔/페이지/네트워크/HTTP≥400 에러 0.
  - **라이브 스크린샷**: `work/hub_card_fix_20270101/live_m390_hub.png`(390×844 KO 허브 — 로컬 캡처와 픽셀 동일) · `live_shots/live_m390_hub_en.png` · `live_shots/live_d1280_hub.png`.
- 미확인: 불보라님 **폰 실기 터치 확인** 전(헤드리스 크롬·Playwright 기준). 참고로 `safety-education/winter-safety/index.html` meta keywords에 이전부터 있던 `무료 활동지` 1건은 이번 범위(다른 페이지) 밖이라 손대지 않았다.

## v3.2.46 변경 — 🧼 생활 위생 순서판 5종 + 활동지 16쪽 — 색칠 워크북 신규 상세 페이지 · 가로 도안 인쇄 (2027-01-01)
- 불보라님 승인 v4 완성본(`work/hygiene_boards_20261231/`)만 배포. **로컬 v4 원본 수정 0건**(배포한 PDF 12종 md5 = 원본과 일치), `2027 정미년 설날 워크북` 파일 0건, 기존 3개 페이지(하얀 아기 양·겨울방학·안전 교육 6종) 그대로 유지. 스레드 게시 없음.
- **새 페이지 `/coloring-workbook/hygiene-boards/`** (`index, follow` · canonical · OG · sitemap):
  - 탭 3개(`.wtabs`): `🧼 부착판 5쪽`(01~05) · `✂️ 활동지 10쪽`(06~15) · `🔑 교사용 정답 1쪽`(16) = **카드 16장**
    - 부착판 01 소변기 순서(4단계) · 02 좌변기 순서(6단계) · 03 양치질 순서(8단계) — **A4 가로 297×210mm**(`.is-landscape`, 2칸 스팬) / 04 손씻기 6단계(만 3~5세) · 05 손씻기 4단계(만 0~2세) — A4 세로 210×297mm
    - 활동지 06~15 = 활동지 1~10(번호 없는 순서 카드 + 빈칸 순서판, 각 활동지 2쪽 · 흑백) · 16 교사용 정답·활용 안내 1쪽
  - 카드마다 고해상도 미리보기(클릭 → 확대 모달 · `🖨️ 바로 인쇄하기` · `📄 PDF 저장`) + 썸네일 16장 webp(**가로 594×420 ×3 · 세로 420×594 ×13**) + 인쇄용 PNG 16장(300dpi · 부착판 3장 3508×2481 · 나머지 13장 2481×3508 · `imgs/01_board_urinal_order.png`~`16_answer_key.png`)
  - 상단 도구줄: A4(210×297mm)/B4(257×364mm) 토글 · `🖨️ 전체 16쪽 한 번에 인쇄하기`(`.sheet-item` 16장) · `📚 전체 16쪽 합본 PDF (17MB)` → `pdf/hygiene_boards_full_A4.pdf`
  - 탭 묶음 인쇄: `🖨️ 부착판 5장 한 번에 인쇄하기` · `🖨️ 활동지 10쪽 한 번에 인쇄하기` · `🖨️ 교사용 정답 1쪽 인쇄하기`
  - 카드별 PDF 저장(**12종**): 부착판 5종 개별 PDF(A4 · 가로 3 + 세로 2, 1쪽) · 활동지 5종 개별 PDF(각 2쪽 A4 세로, 카드+빈칸) · `teacher_answer_key_A4.pdf`(1쪽) · `hygiene_boards_full_A4.pdf`(16쪽 · 앞 3쪽 가로 + 13쪽 세로)
  - 문구: 부착판·활동지·교사용 모두 v4 = **금지어 0건**(`무료 활동지` 포함) · KR/EN · `⬅ 뒤로` → `../`(색칠 워크북 목록)
- **🖨️ 가로 도안 인쇄 지원 (`js/print.js` · `css/print.css`)** — `data-orient="landscape"` 도안은 같은 용지의 **가로 방향**으로 출력: 동적 `@page`에 named page `ps-port` / `ps-land` 주입, `#printStage .ps-page.is-landscape{ height:var(--ps-hl) }`(A4 `209.5mm` · B4 `256.5mm`) · `--ps-hl` 변수 · 확대 모달 인쇄도 `data-orient` 유지. 기존 페이지(가로 없는 도안)는 `ps-port`로 그대로 A4·B4 세로 출력(회귀 확인).
- **`/coloring-workbook/index.html` 목록** — 카드 3장: 하얀 아기 양(16쪽) → 겨울방학(24쪽) → **`🧼 생활 위생 · 16쪽` `생활 위생 순서판 5종 + 활동지 (16쪽)`** → `hygiene-boards/`(새 카드 색 `.cat-cc-hygiene`, 썸네일 `hygiene-boards/thumbs/04_board_handwash_6steps.webp`, 칩 `🧼 부착판 5`·`✂️ 활동지 10`·`🔑 정답 1`). 카드별 aria/alt 언어 전환(`data-ui-aria`·`data-ui-alt`), 머리말 meta(keywords·description·og)를 3개 워크북에 맞게 갱신.
- **버전·문서** — `version.json` 3.2.46(updated 2027-01-01) · `?v=3.2.46` 캐시 버스터(전 페이지) · `js/app.js` QV 3곳 · `js/data.js` version(허브 i18n·콘텐츠 불변) · `docs/SYNC_SPEC.md` · `templates/sync-template.json` · `scripts/check_sync.py`·`build_teacher_lipsync.py` 주석 · `sitemap.xml`(신규 주소 · `/`·`/coloring-workbook/` lastmod 2027-01-01) · `README.md`.
- **사전 검사(`python3 scripts/check_sync.py`)**: **RESULT: PASS** — FAIL 0 · WARN 4(레거시 null 그대로).
- **로컬 QA(Playwright, `work/hygiene_v3246/qa_local.py` → `report_local.json`)**: **244/244 PASS** (390×844 KO · 1280×800 KO · 390×844 EN)
  - 목록: h1 · 카드 3장(하얀 아기 양 → 겨울방학 → 생활 위생 순서판) · 썸네일 3장 420×594 로드 · 새 카드 문구(16쪽·부착판 5·교사용 정답 1) · 뒤로 `../#hub` · 금지어 0 · 넘침 0.
  - 상세: 탭 3개·라벨 폭 안에 들어감 · 초기 부착판 패널만 · 카드 5/10/1=16 · 인쇄 이미지 16장(가로 3508×2481 ×3 · 세로 2481×3508 ×13) · 썸네일 16장(가로 594×420 · 세로 420×594) · 가로 카드 2칸 스팬 · 카드별 PDF 경로 11종 1:1.
  - A4/B4: `@page` 210×297 / 257×364 + 가로 named page `297×210` / `364×257` · `--ps-h` 296.5/363.5mm · `--ps-hl` 209.5/256.5mm.
  - 인쇄: 부착판 01 바로 인쇄 **A4 1장 297×210mm**(가로) · 부착판 04 **210×297mm**(세로) · 부착판 02 **B4 가로 1장 364×257mm** · 활동지 06 **B4 세로 1장 257×364mm** · 묶음 부착판 **5장(가로3+세로2)** · 활동지 **10장(210×297)** · 정답 **1장** · **전체 16쪽 16장(앞 3장 가로 297×210 · 나머지 13장 세로 210×297)** · 모달 인쇄 1장 가로 · 확대 모달(3508px·PDF 링크·ESC 닫기) · PDF 12종 200·쪽수·규격.
  - 회귀: 하얀 아기 양 01 바로 인쇄 → 1장 210×297mm(print.js v3.2.46 호환) · 화재 대피 색칠 → 1장 210×297mm · 겨울방학 24장·하얀 아기 양 17장 그대로 · 안전 교육 2카드 · 콘솔/페이지/네트워크/HTTP≥400 에러 0.
- **커밋·배포**: 에셋 8개 커밋(1/9 썸네일 → 2/9~4/9 인쇄용 PNG 16장 → 5/9~8/9 PDF 12종) 뒤 코드 커밋 **`63ac172`** — **`main` = `gh-pages` = `63ac172`**, 라이브 반영 89.2초.
- **라이브 검증(`work/hygiene_v3246/verify_live.py` → `report_live.json`)**: **68/68 PASS** · **md5 53/53 로컬=라이브 일치**(`md5_live.json` — version·index·css/js·sitemap·목록·상세 + PNG 16 + 썸네일 16 + PDF 12)
  - 라이브 동선(390×844 KO): `/coloring-workbook/` 카드 3장 → `생활 위생 순서판 5종 + 활동지` → 상세 · 부착판 01 가로 인쇄 **A4 1장 297×210mm** · B4 가로 **1장 364×257mm** · 부착판 5장 **5장(가로3+세로2)** · 활동지 10쪽 **10장 210×297mm** · 전체 16쪽 **16장(가로3+세로13)** · 확대 모달(3508px·PDF 링크) · PDF 12종 200·쪽수·규격 · `⬅` → 목록 → `⬅` → 허브(v3.2.46 · 390×844 한 화면 핏) · EN 상세 · 안전 교육 6종·겨울방학 24장·하얀 아기 양 17장 그대로 + 하얀 아기 양 인쇄 회귀 1장 210×297mm · 콘솔/페이지/네트워크/HTTP≥400 에러 0.
  - 라이브 데스크톱(1280×800): 상세 h1·가로 넘침 0 · 가로 카드 2칸 스팬 · 탭 3개 한 줄 균등 · 에러 0.
  - **라이브 스크린샷**: `work/hygiene_v3246/live_shots/live_m390_list.png`(목록 카드 3장) · `live_m390_detail.png`(상세 상단 + A4/B4·전체 인쇄 UI) · `live_desktop_detail.png`(데스크톱 상세) · `live_m390_detail_activity.png` · `live_m390_print_board1.png`(가로 인쇄 화면) · `live_m390_zoom_board1.png` · `live_m390_hub.png` · `live_m390_detail_en.png` · `live_desktop_detail_activity.png`.
- 미확인: 불보라님 **폰 실기 터치·실제 프린터 출력** 전(헤드리스 크롬 클릭·`printToPDF` 용지 크기·장 수 기준). 허브 `🎨 색칠 워크북` 카드 문구(`겨울방학 24쪽`/배지 `24쪽`)는 v3.2.45와 같이 이번 범위 밖이라 그대로 유지(워크북 3종 56쪽으로 바꿀지는 별도 판단).

## v3.2.45 변경 — 🐑 2027 새해 하얀 아기 양 워크북(16쪽 + 교사용 정답지 1쪽) — 색칠 워크북 카테고리 신규 상세 페이지 (2026-12-31)
- 불보라님 승인 워크북(`work/newyear_2027_lamb_workbook/`) 산출물만 배포. **`2027 정미년 설날 워크북` 파일 0건**(저장소 미포함), 기존 `겨울방학 집콕 워크북 24쪽`·`안전 교육 6종` 그대로 유지.
- **새 페이지 `/coloring-workbook/newyear-2027-lamb/`** (`index, follow` · canonical · OG · sitemap):
  - 탭 4개(`.wtabs-4`): `🖍️ 색칠 놀이 6쪽`(01~06) · `🎨 컬러 포스터 6쪽`(07~12) · `✂️ 활동지 4쪽`(13~16) · `🔑 정답지 1쪽`(보너스 · 16쪽 본문에 미포함) = **카드 17장**
  - 카드마다 고해상도 미리보기(클릭 → 확대 모달 · `🖨️ 바로 인쇄하기`) + 썸네일 420×594 webp(17장) + 인쇄용 PNG 17장(300dpi 2481×3508 · `imgs/00_answer_key.png`·`01~06_coloring.png`·`07~12_poster.png`·`13~16_activity.png`)
  - 상단 도구줄: A4(210×297mm)/B4(257×364mm) 토글 · `🖨️ 전체 16쪽 한 번에 인쇄하기`(`.wtab-panel:not(.wtab-panel-answer) .sheet-item` = 16장 · 정답지 제외) · `📚 전체 16쪽 합본 PDF (34MB)`
  - 탭마다 `🖨️ ○○ 한 번에 인쇄하기` + 합본 PDF: 색칠 6쪽 `newyear_2027_lamb_coloring_6_A4.pdf`(18.37MB · md5 `51ea24333303`) · 포스터 6쪽 `newyear_2027_lamb_posters_6_A4.pdf`(14.81MB · md5 `afe8146f18d3`) · 활동지 4쪽 `newyear_2027_lamb_activity_4_A4.pdf`(2.04MB · md5 `4427f2e4e1c8`) · 정답지 `newyear_2027_lamb_answer_key_A4.pdf`(0.82MB · md5 `48a148601891`) · 전체 16쪽 `newyear_2027_lamb_full_16_A4.pdf`(35.22MB · 16쪽 전부 210×297mm · md5 `b97255d535c0`)
  - 문구: 아이용은 **“하얀 아기 양”**만 사용, **“2027 정미년(붉은 양의 해)”는 교사·부모용 안내 메모(가이드 마지막 줄·EN `Red Sheep (Jeongmi)`)에만** · 금지어 0건 · KR/EN · `⬅ 뒤로` → `../`(색칠 워크북 목록)
- **`/coloring-workbook/index.html` 목록** — 카드 2장: `🐑 2027 새해 · 16쪽` `2027 새해 하얀 아기 양 워크북 (16쪽)` → `newyear-2027-lamb/`(새 카드 색 `.cat-cc-newyear`, 썸네일 `newyear-2027-lamb/thumbs/07_poster.webp`) + `❄️ 겨울 · 24쪽` `겨울방학 집콕 워크북 (24쪽)` → `winter-vacation/`. 카드별 aria/alt 언어 전환(`data-ui-aria`·`data-ui-alt`), 머리말 meta(keywords·description·og) 두 워크북에 맞게 갱신.
- **버전·문서** — `version.json` 3.2.45(updated 2026-12-31) · `?v=3.2.45` 캐시 버스터(전 페이지) · `js/app.js` QV 3곳 · `js/data.js` version(허브 i18n·콘텐츠 불변) · `css/print.css`(헤더 · `.cat-cc-newyear` · 정답지 탭 색 · `.wtabs-4` 4탭) · `js/print.js` 헤더 · `docs/SYNC_SPEC.md` · `templates/sync-template.json` · `scripts/check_sync.py`·`build_teacher_lipsync.py` 주석 · `sitemap.xml`(신규 주소 · `/`·`/coloring-workbook/` lastmod 2026-12-31) · `README.md`.
- **사전 검사(`python3 scripts/check_sync.py`)**: **RESULT: PASS** — FAIL 0 · WARN 4(레거시 null 그대로).
- **로컬 QA(Playwright, `work/newyear_lamb_v3245/qa_local.py` → `report_local.json`)**: **189/189 PASS** (390×844 KO · 1280×800 KO · 390×844 EN)
  - 목록: h1 · 카드 2장(하얀 아기 양 → 겨울방학) · 썸네일 2장 로드 · 문구/칩 · 뒤로 `../#hub` · 금지어 0 · 정미년 문구 0 · 넘침 0.
  - 상세: 탭 4개·라벨 폭 안에 들어감 · 초기 색칠 패널만 · 카드 6/6/4/1=17 · 인쇄 이미지 17장 2481×3508 · 썸네일 17장 420×594 · A4↔B4(`@page` 210mm 297mm / 257mm 364mm · `--ps-h` 296.5/363.5mm) · 개별 인쇄 1장(A4 `printToPDF` 1장 210×297 · B4 1장 257×364) · 탭 묶음 6/6/4/1장 · 전체 16쪽 16장(정답지 제외 · order 01→16 · PDF 16장 210×297) · 확대 모달(2481px · A4/B4 · ESC 닫기) · 합본 PDF 5종 200·쪽수·규격 · EN 전환 · `⬅` → 목록 → `⬅` → `/#hub` · 허브 v3.2.45·한 화면 핏(844/844) · 기존 안전 교육 2카드·겨울방학 24장 그대로 · 콘솔/페이지/네트워크/HTTP≥400 에러 0.
- **커밋·배포**: 코드·페이지 `f1b957f` — 에셋은 8개 커밋(1/9 썸네일·활동지·정답지 → 2/9~5/9 색칠·포스터 인쇄용 PNG → 6/9~8/9 합본 PDF)으로 분할한 뒤 코드 커밋, **`main` = `gh-pages` = `f1b957f`**. 라이브 반영 96.6초.
- **라이브 검증(`work/newyear_lamb_v3245/verify_live.py` → `report_live.json`)**: **51/51 PASS** · **md5 49/49 로컬=라이브 일치**(`md5_live.json` — index·version·css/js·sitemap·목록·겨울방학·새 상세 + PNG 17 + 썸네일 17 + PDF 5)
  - 라이브 동선(390×844 KO): `/coloring-workbook/` 카드 2장 → `2027 새해 하얀 아기 양 워크북` → 상세 · 01 색칠 A4 인쇄 **1장 210×297mm** · B4 **1장 257×364mm** · 포스터 6쪽 **6장** · 전체 16쪽 **16장**(정답지 제외) · 확대 모달 · PDF 5종 200 · `⬅` → 목록 → `⬅` → 허브(v3.2.45 · 390×844 한 화면 핏) · EN 상세 · 안전 교육 6종·겨울방학 24장 그대로 · 콘솔/페이지/네트워크/HTTP≥400 에러 0.
  - **라이브 스크린샷(390×844)**: `work/newyear_lamb_v3245/live_shots/live_m390_01_coloring_list.png`(목록 카드 2장) · `live_m390_02_detail_lamb.png`(하얀 아기 양 상세 상단 + A4/B4·바로 인쇄 UI) · `live_m390_03_print_a4_01.png`(01 색칠 A4 인쇄 화면) · `live_m390_04_print_posters_6.png` · `live_m390_05_zoom_01.png` · `live_m390_06_hub.png` · `live_m390_07_detail_en.png`.
- 미확인: 불보라님 **폰 실기 터치·실제 프린터 출력** 전(헤드리스 크롬 클릭·`printToPDF` 용지 크기·장 수 기준). 허브 `🎨 색칠 워크북` 카드 문구(`겨울방학 24쪽`/배지 `24쪽`)는 이번 범위 밖이라 그대로 유지(두 워크북 40쪽으로 바꿀지는 별도 판단).

## v3.2.44 변경 — 🛡️ 안전 교육 6종: 1월 난방·화재 예방(화재 대피 v2) 3종 추가 (2026-12-30)
- 불보라님 지시(2026-12-30 밤): **`1월 난방·화재 예방(화재 대피 v2)` 3종만 먼저 `안전 교육` 칸에 업로드** — `2027 정미년 설날 워크북` 12쪽은 오늘 올리지 않고 로컬 보관(사이트 반영 0쪽), 도안 그림은 화재 대피 v2 원화만 사용(난방기 앞 v1 장면 0건).
- **새 페이지 `/safety-education/jan-fire-safety/`** (`index, follow` · canonical · OG · sitemap):
  - `1쪽 · 1월 난방·화재 예방 활동지` → `01_jan_fire_safety_worksheet_A4.pdf` (1.42MB · md5 `978df1bca341` — 기존 활동지 원문 그대로)
  - `2쪽 · 화재 대피 색칠 놀이` → `02_jan_fire_safety_coloring_A4.pdf` (3.38MB · md5 `6128aef8389b` = v2 색칠 `02_jan_fire_safety_coloring_v2_A4.pdf`)
  - `3쪽 · 화재 대피 색칠 완성본` → `03_jan_fire_safety_color_poster_A4.pdf` (2.39MB · md5 `871a9f9f2fba` = v2 포스터 `03_jan_fire_safety_color_poster_v2_A4.pdf`)
  - `📚 합본 PDF (3쪽)` → `jan_fire_safety_3pages_bundle_A4.pdf` (4.84MB · md5 `c8fbe89a6e0d` = v2 합본)
  - 인쇄용 이미지: `imgs/page_01_worksheet.png`(1.36MB) · `imgs/page_02_coloring.png`(2.44MB) 300dpi PNG(2481×3508) · `imgs/page_03_poster.jpg`(1.74MB) 300dpi JPEG q92 + `thumbs/*.webp`(420×594)
  - A4(210×297mm)/B4(257×364mm) 토글 · `🖨️ 바로 인쇄하기`(카드 3장 + `🖨️ 3종 전체 한 번에 인쇄하기`) · `🔍 크게 보기` 확대 모달 · `📄 PDF 저장` · KR/EN · `⬅ 뒤로` → `../`(안전 교육 목록). 내용: 1월 난방 안전 약속 4(난로·히터 / 전기장판 / 뜨거운 물 / 뜨거운 국물) + 화재 대피 3단계 + O/X 4문항(정답 1. O · 2. X · 3. O · 4. X) + 색칠하며 이야기해요 질문 3개 + 교실 게시용 컬러 완성본.
- **`/safety-education/index.html` 목록** — 카드 2장: `🔥 1월 · 3종` `1월 난방·화재 예방 (3종)` → `jan-fire-safety/` (새 카테고리 색 `.cat-cc-fire`) + `❄️ 겨울 · 3종` `겨울철 안전 수칙 (3종)` → `winter-safety/` = **6종**. 머리말·설명·keywords·OG를 6종에 맞게 갱신, 카드별 aria/alt 언어 전환(`data-ui-aria`/`data-ui-alt`).
- **메뉴 허브(`index.html` · `js/data.js`)** — `🛡️ 안전 교육` 카드 배지 `3종 → 6종`, 부제 `겨울 안전 등 → 겨울 안전·화재 대피 6종`(EN `Winter & fire safety, 6 items` · badge `6`), aria 갱신. 카드 아트·레이아웃 변경 없음(390×844 한 화면 핏 유지).
- **버전·문서** — `version.json` 3.2.44 · `?v=3.2.44` 캐시 버스터(전 페이지 · `js/app.js` QV 3곳) · `js/data.js` version·`hub.safetyedu.*` · `js/app.js` 헤더 주석 · `css/print.css`(헤더 · `.cat-cc-fire`) · `js/print.js` 헤더 · `docs/SYNC_SPEC.md` · `templates/sync-template.json` · `scripts/check_sync.py`·`build_teacher_lipsync.py` 주석 · `sitemap.xml`(신규 주소) · `README.md`.
- **사전 검사(`python3 scripts/check_sync.py`)**: **RESULT: PASS** — FAIL 0 · WARN 4(레거시 null 그대로).
- **로컬 QA(Playwright, `work/jan_fire_v3244/qa_local.py` → `report_local.json`)**: **163/163 PASS** (390×844 KO · 1280×800 KO · 390×844 EN)
  - 목록: h1 `안전 교육` · 카드 2장(화재 대피 → 겨울) · 썸네일 로드 · 뒤로 `../#hub` · 금지어 0 · 가로 넘침 0.
  - 상세: h1 `1월 난방·화재 예방` · 카드 3장(제목·썸네일·인쇄/보기/PDF 경로) · 인쇄 이미지 2481×3508 3장 로드 · PDF 4종 200·쪽수·210×297mm · A4↔B4 토글(`@page` `210mm 297mm`/`257mm 364mm` · `--ps-h` 296.5/363.5mm) · `바로 인쇄하기` 1장 + window.print · 3종 묶음 3장 · printToPDF A4 1장 210×297mm / 3장 210×297mm · B4 1장 257×364mm · 확대 모달(2481px · PDF · A4/B4 · 인쇄 · ESC 닫기) · EN 전환 · `⬅` → 목록 → `⬅` → `/#hub` · 콘솔/페이지/네트워크/HTTP≥400 에러 0 · 금지어 0 · 로컬 참조 누락 0.
  - 허브: v3.2.44 · 안전 교육 카드 `6종`/`겨울 안전·화재 대피 6종` · 제목↔배지·부제↔배지 겹침 0 · 부제 한 줄 · 넘침 0.
- **커밋·배포**: `a09df24` — **`main` = `gh-pages` = `a09df24`**, 푸시 1회 성공(분할 불필요, 라이브 반영 76.5초).
- **라이브 검증(`work/jan_fire_v3244/verify_live.py` → `report_live.json`)**: **56/56 PASS** · **md5 19/19 로컬=라이브 일치**(`md5_live.json`)
  - 라이브 동선(390×844 KO): `/safety-education/` 카드 2장 → `1월 난방·화재 예방` → 3장 · A4↔B4 · 화재 대피 색칠 바로 인쇄 **1장 210×297mm** · 3종 묶음 **3장 210×297mm** · 확대 모달 · PDF 4종 200 · `⬅` → 목록 → `⬅` → 허브(v3.2.44 · 6종 · 390×844 한 화면 핏) · EN 상세 확인 · 콘솔/페이지/네트워크/HTTP≥400 에러 0.
  - **라이브 스크린샷(390×844)**: `work/jan_fire_v3244/live_shots/live_m390_01_safety_list.png`(목록 2카드) · `live_m390_02_detail_fire_v2.png`(화재 대피 v2 상세) · `live_m390_03_detail_fire_v2_cards.png`(3종 카드) · `live_m390_05_zoom_coloring_fire_v2.png`(확대 모달) · `live_m390_06_hub_6종.png`(허브 6종) · `live_m390_07_detail_en.png`(EN).
- 미확인: 불보라님 **폰 실기 터치·실제 프린터 출력** 전(헤드리스 크롬 클릭·`printToPDF` 용지 크기·장 수 기준). 허브 `안전 교육` 카드 아트는 기존 겨울 일러스트 유지(배지·부제만 6종으로 갱신).

## v3.2.43 변경 — 🛡️ 안전 교육 · 🎨 색칠 워크북 허브 분리 + A4/B4 바로 인쇄 (2026-12-30)
- 불보라님 지시(2026-12-30 08:15 KST → 08:16 정정): **"무료 활동지 안에 2개 카테고리가 분리되는 게 아니라, 각각 카테고리가 따로 분리되게. `안전 교육` 카테고리 하나, `색칠 워크북` 하나 이렇게. `무료 활동지`라는 거는 붙이지 말고!"** → 메뉴 허브에 두 카드를 **각각 독립 카드**로 배치하고, 각자 전용 목록·상세 페이지와 A4/B4 바로 인쇄 UI를 만들었습니다. (`무료 활동지` 문구는 사이트 어디에도 없음)
- **메뉴 허브 (`index.html` · `css/style.css` · `js/app.js` · `js/data.js`)**:
  - 하단을 **`[🌛 자장가]` | `[⏱️ 생활 루틴 타이머]` / `[🛡️ 안전 교육]` | `[🎨 색칠 워크북]` / `[🎪 놀이방]`(전체 폭 슬림)** 구조로 변경. `안전 교육` 카드 → `safety-education/` (부제 `겨울 안전 등`, 배지 `3종`, EN `Safety Education` / `Winter safety & more`), `색칠 워크북` 카드 → `coloring-workbook/` (부제 `겨울방학 24쪽`, 배지 `24쪽`, EN `Coloring Workbook` / `24 winter pages`). 카드 아트는 승인된 겨울 일러스트(`01_color_master` 눈사람·`03_color_master` 펭귄)로 800×400 webp(`assets/card_safetyedu.webp`·`assets/card_coloringwb.webp`) 제작.
  - i18n 키 `hub.safetyedu.title·sub·badge·aria` · `hub.coloringwb.title·sub·badge·aria`(ko/en) 추가, 카드 aria도 언어 전환. 놀이방의 중복 활동지 카드(`pr.printables.*`) 제거 → **놀이방은 다시 `4가지 신나는 놀이`**.
  - 상단 2×2 카드·선생님 영역 컴팩트 조정(데스크톱 카드 372×202 · 하단 4카드 한 줄 282×84 + 놀이방 슬림 56px, 모바일 상단 카드 181×138 · 하단 카드 181×78 · 놀이방 68px · 선생님 86px) → **모바일 390×844 한 화면 핏 유지(스크롤 0, 겹침 0, 가로 넘침 0), 푸터·개인정보처리방침 보존**.
- **새 페이지 `/safety-education/` · `/safety-education/winter-safety/`** (`index, follow` · canonical · OG · sitemap):
  - `/safety-education/index.html` — `🛡️ 안전 교육` 목록: `겨울철 안전 수칙 (3종)` 카드(`활동지 1 + 색칠 도안 1 + 교실용 컬러 포스터 1`) + 안내 "봄·여름·교통 등 새 안전 교육 활동지가 계속 추가돼요" · `⬅ 뒤로` → `../#hub` · KR/EN 토글(`kids.v3.lang` 공유).
  - `/safety-education/winter-safety/index.html` — 3종 도안 카드(고해상도 미리보기·`🔍 크게 보기` 확대 모달·`🖨️ 바로 인쇄하기`·`📄 PDF 저장`) + 상단 도구줄(A4/B4 토글 · `🖨️ 3종 전체 한 번에 인쇄하기` · `📚 합본 PDF(3쪽)`) + 가이드·저작권 · `⬅ 뒤로` → `../`(안전 교육 목록). 인쇄용 이미지: `imgs/page_01_worksheet.png`·`page_02_coloring.png`(300dpi PNG)·`page_03_poster.jpg`(300dpi JPEG q92) + `thumbs/*.webp`(420px) · 원본 PDF 4종 그대로(활동지 683KB · 색칠 2.38MB · 포스터 1.80MB · 합본 2.99MB).
- **새 페이지 `/coloring-workbook/` · `/coloring-workbook/winter-vacation/`** (`index, follow` · canonical · OG · sitemap):
  - `/coloring-workbook/index.html` — `🎨 색칠 워크북` 목록: `겨울방학 집콕 워크북 (24쪽)` 카드(색칠 8 + 컬러 포스터 8 + 소근육·두뇌 활동지 8) · `⬅ 뒤로` → `../#hub` · KR/EN.
  - `/coloring-workbook/winter-vacation/index.html` — **탭 3개**(`🖍️ 색칠 놀이 8` · `🎨 컬러 포스터 8` · `✂️ 활동지 8` · ARIA tablist · 좌우 방향키) × 카드 8장씩 총 24장(각 카드: 미리보기·확대 모달·`🖨️ 바로 인쇄하기`·`📄 PDF 저장`) + 상단 도구줄(A4/B4 토글 · `🖨️ 전체 24쪽 한 번에 인쇄하기` · `📚 색칠+활동지 16쪽 합본 PDF(26MB)`) + 탭마다 `🖨️ ○○ 8쪽 한 번에 인쇄하기`·`📚 ○○ 8쪽 합본 PDF` · `⬅ 뒤로` → `../`(색칠 워크북 목록). 인쇄용 이미지 24장(200dpi: 색칠·활동지 PNG / 포스터 JPEG q92) + `thumbs/*.webp` · 원본 PDF 24종(`pdf/coloring_01~08.pdf`·`posters_01~08.pdf`·`activity_09~16.pdf`, 각 0.15~3.9MB) + 합본 4종(`coloring_8` 23MB · `posters_8` 19MB · `activity_8` 3MB · `full_16` 26MB — 모두 GitHub 100MB 제한 이내 확인).
- **인쇄 공통 (`css/print.css` · `js/print.js`)**: A4/B4 용지 선택 토글(저장값 `kids.print.paper`, `@page` 규칙을 선택에 맞춰 동적 주입) · `#printStage` 전용 레이어(도안 이미지를 `.ps-page` 1장씩 `296.5mm`/`363.5mm` 높이·`break-after: page`) → `@media print`에서 `body > *:not(#printStage){display:none}` 후 **정확히 1장씩만** 출력 · `data-print-src`(개별) / `data-print-group`(묶음) / `data-zoom-src`(확대 모달) 위임 · 모달 안에도 A4/B4 토글·`🖨️ 바로 인쇄하기`·`📄 PDF 저장` · ESC/배경 클릭 닫기 · 미리보기 우클릭·드래그 차단 · 강제 다크 방어(`light only`).
- **구 페이지 `/printables/winter-safety/`**: `index.html`을 `noindex, follow` + `meta refresh 1초` + `⬅ 뒤로 → ../../#hub` + 안내 버튼(`/safety-education/winter-safety/`)으로 교체. 기존 PDF 4종·미리보기 파일은 그대로 두어 **기존 PDF 바로가기 링크 유지**.
- **버전·문서**: `version.json` 3.2.43(updated 2026-12-30) · `index.html` 11곳 · `js/app.js`(헤더·`TEACHER_QV`·`DANCE_QV`·`INST_QV`) · `js/data.js`(버전·신규 i18n 8키·`pr.printables.*` 제거) · `css/style.css`(v3.2.43 블록 추가) · `docs/SYNC_SPEC.md` · `templates/sync-template.json` · `scripts/check_sync.py` · `scripts/build_teacher_lipsync.py` · `sitemap.xml`(신규 4개 주소) · `README.md`.
- **사전 검사(`python3 scripts/check_sync.py`)**: **RESULT: PASS** — FAIL 0 · WARN 4(레거시 null 그대로).
- **로컬 QA(Playwright, `work/kids_printables_v3243/qa_local.py` → `report_local.json`)**: **178/178 PASS** (390×844 KO · 1280×800 KO · 390×844 EN) + 보충 `qa_supp.py` 8/8(놀이방 4카드 복귀·딥링크·EN 전파) + 링크 전수 `qa_links.py` 117개 로컬 참조 누락 0.
  - 허브: v3.2.43 · 카드 9장(상단 4 + 하단 5) · `무료 활동지` 문구 0 · 안전 교육/색칠 워크북 카드 href·라벨·aria · 390×844 한 화면 핏(844/844) · 하단 2×2 배치·놀이방 전체 폭·겹침 0.
  - 동선: 허브 → `/safety-education/` → `⬅` → `/#hub` / 허브 → 안전 교육 → `/safety-education/winter-safety/` → `⬅` → `/safety-education/` → `⬅` → `/#hub` / 허브 → `/coloring-workbook/` → `winter-vacation/` → `⬅` → `/coloring-workbook/` → `⬅` → `/#hub` / 구 `/printables/winter-safety/` → 새 주소 자동 이동 · 대문 튕김 0.
  - 인쇄: 개별 1장(A4 `printToPDF` **1장 210×297mm** · B4 **1장 257×364mm**) · `@media print`에서 `body` 자식 중 `#printStage`만 표시·`.pp-page` display:none · A4 페이지 폭 794px×높이 1121px(296.5mm) · 안전교육 3종 묶음 **3장** · 활동지 09 개별 **1장** · 색칠 8쪽 묶음 **8장** · 전체 24쪽 `#printStage` 24장(색칠 01→08, 포스터 01→08, 활동지 09→16 순서) · 확대 모달(고해상도·A4/B4·인쇄·PDF·ESC 닫기) · 모달 인쇄 1장.
  - 탭: 초기 색칠 패널만 표시 · 포스터/활동지 탭 전환 · 카드 24장(8/8/8) · PDF 링크 28개.
  - 콘솔 에러 0 · 페이지 에러 0 · 네트워크 실패 0 · HTTP 4xx/5xx 0.
- 로컬 스크린샷: `work/kids_printables_v3243/local_shots/` (m390_ko · d1280_ko · m390_en 각 8장 — `*_04_print_a4.png`·`*_05_print_b4.png`는 실제 `emulate_media(media="print")` 캡처).
- **데스크톱 보정(추가 커밋 `0757db8`·`5016576`)**: 다른 검증(1920px)에서 하단 넓은 카드의 `생활 루틴 타이머` 제목이 배지에 가려진다는 제보 → ① 놀이방 슬림 카드를 SVG 아트 대신 파스텔 배너(아이콘 `🎪 🎵 ⭐ 👏`)로, ② **하단 넓은 카드 제목을 한 줄 고정(`clamp(15px, 1.25vw, 17px)` · nowrap) + 라벨 오른쪽 여백 80px** 확보해 배지 영역과 겹침 0, ③ 카드 간격 `clamp(14px, 1.5vw, 24px)`로 확대, ④ 카드 높이 `clamp(78px, 10vh, 92px)`로 재조정. **1280×800 · 1366×768 · 1920×1080(KO/EN) · 2560×1440 · 390×844 전 뷰포트에서 제목↔배지 사각형 겹침 0건 · 줄바꿈 0건 · 허브 한 화면 핫 유지**(라이브 `css/style.css` md5 `30e5e308…` = 로컬 일치, `live_shots/live_hub_1920x1080_ko.png`·`live_hub_1280x800_ko.png`·`live_hub_1920x1080_en.png` 확인). 최종 라이브 재검증 **67/67 PASS** · md5 20/20 일치.
- **커밋·배포**: `b9d1928`(코드·페이지·안전교육 에셋) → `2ecab68`(색칠 워크북 인쇄용 이미지 16MB) → `0064a95`(활동지·포스터 PDF) → `58f6334`(색칠 PDF·활동지 합본) → `48bc985`(색칠 8쪽 합본 23MB) → `a04db53`(포스터 8쪽 합본 19MB) → `f241446`(16쪽 합본 26MB) → `748dcbb`(README) → `0757db8`·`5016576`(데스크톱 보정) — **`main` = `gh-pages` = `5016576`**. 첫 푸시에서 대용량 파일 때문에 HTTP 413이 나 7개 커밋으로 나눠 올렸고(각 파일 26MB 이하), `main` → `gh-pages` 동기화 완료. 라이브 반영 70.1초.
- **라이브 검증(`work/kids_printables_v3243/verify_live.py`, `https://kids.hancum.com/`, 390×844 KO 전체 + 1280×800 KO · 390×844 EN)**: **67/67 PASS** → `report_live.json` · **md5 20/20 라이브=로컬 일치**(index · version · style.css · print.css · app.js · data.js · print.js · sitemap · 안전교육 2 · 색칠 워크북 2 · 카드 아트 2 · 인쇄 이미지 5 · 구 페이지)
  - 라이브 동선: 허브 v3.2.43(카드 9장 · 844/844 한 화면) → `🛡️ 안전 교육` → `/safety-education/` → `⬅` → `/#hub` → 다시 → `겨울철 안전 수칙` → 3장 · A4 인쇄 **1장 210×297mm** · B4 인쇄 **1장 257×364mm** · 3종 묶음 **3장** · 확대 모달 → `⬅` → `/safety-education/` → `⬅` → `/#hub` → `🎨 색칠 워크북` → `/coloring-workbook/` → `겨울방학 집콕 워크북` → 탭 3개 · 24장 · 색칠 8쪽 묶음 **8장** · 전체 24쪽 **24장** → `⬅` → `/coloring-workbook/` → `⬅` → `/#hub` / 구 `/printables/winter-safety/` → 새 주소 자동 이동 · 콘솔/페이지/네트워크/HTTP≥400 에러 0.
  - **라이브 스크린샷(직접 열어 확인 완료)** — `work/kids_printables_v3243/live_shots/`: `live_hub_separate_cards_ko.png`(390×844, 안전 교육·색칠 워크북 카드 분리) · `live_safety_education_ko.png` · `live_coloring_workbook_ko.png` · `live_preview`/`live_winter_vacation_ko.png` · `live_print_preview_a4.png`(실제 print 캡처) · `live_print_preview_b4.png` · EN `live_hub_separate_cards_en.png` · 데스크톱 `d1280_ko_live_hub_separate_cards_ko.png`.
- 미확인: 불보라님 **폰 실기 터치·실제 프린터 출력** 전입니다(라이브 헤드리스 크롬 클릭·`emulate_media(print)`·`printToPDF` 용지 크기·장 수 기준).

## v3.2.42 변경 — 🔙 전 화면 뒤로 가기 흐름 통일 + 해시·쿼리 딥링크 진입 (2026-12-29)
- 불보라님 지적(2026-12-29 23:50 KST): 겨울 활동지에는 `대문으로`만 있고 뒤로 가기가 없으며, `생활 루틴 타이머`의 뒤로가기는 바로 닫힌 대문으로 튐 — **"뭐든 화면에 다 뒤로 가기 버튼을 만들고, 뒤로 가기 버튼을 누르면 그 바로 전 단계로 들어가게 해 줘. 바로 대문으로 가지 말고."** → `kids.hancum.com` 전 화면(대문·인사·허브·목록·동화·동요·꿈나라 동요·자장가·놀이방 4패널·활동지·생활 루틴 타이머)의 뒤로 가기 흐름을 한 번에 통일했습니다.
- **메인 앱 (`index.html`·`js/app.js`·`css/style.css`)**:
  - **인사 화면(`#view-intro`)**: 왼쪽 위 `⬅ 대문`(`#btnIntroBack`, `.intro-back`) 신규 — 클릭하면 닫힌 대문(`gate`)으로, 인사 타이머·영상 정지. 모바일 390×844에서 선생님 책·KR/EN 토글과 겹침 0, 데스크톱은 `⬅ 대문` 캡슐로 보임. `Escape`도 대문으로.
  - **허브(`#view-hub`)**: 왼쪽 위 버튼을 `🏠 대문` → **`⬅ 대문`**(`#btnHubHome`, 글리프만 교체) — 클릭하면 닫힌 대문. 허브만 닫힌 대문으로 가고, 나머지 모든 화면은 절대 대문으로 튕기지 않음.
  - **기존 `⬅` 버튼 전수 확인(동작 그대로)**: 상황별 목록(`⬅ 코너`) → 허브 · 안전동화/동요 플레이어(`⬅ 목록`) → 그 코너 목록 · 자장가(`⬅ 코너`) → 허브 · 놀이방 목록(`⬅ 허브`) → 허브 · 놀이방 4개 패널(사운드 보드·안전 OX 퀴즈·칭찬 스티커판·리듬·박수, `⬅ 놀이방`) → 놀이방 목록.
  - **URL 해시·쿼리 딥링크 진입**: `/#hub`·`/?view=hub` → 닫힌 대문·인사 건너뛰고 메뉴 허브, `/#playroom`·`/?view=playroom` → 놀이방 목록, `/#lullaby`·`/?view=lullaby` → 자장가. `hashchange`로 같은 페이지에서 해시가 바뀌어도 바로 이동. 화면에 맞춰 주소 해시를 `history.replaceState`로 유지(대문·인사는 해시 없음, 허브 안의 목록·동화·동요는 `#hub`, 놀이방 `#playroom`, 자장가 `#lullaby`) → 새로고침해도 같은 단계. 딥링크로 들어오면 인사 오디오는 재생되지 않음.
- **`/routine-timer/index.html` (생활 루틴 타이머)**:
  - 루틴 6종 선택 화면 왼쪽 위에 원형 `‹` 뒤로 링크 **`#btnHubBack`**(`href="../#hub"`, aria `메뉴 허브로 돌아가기` / EN `Back to the menu hub`, 560px 이상에서는 `허브`/`Hub` 라벨 캡슐) 추가 → 메뉴 허브. 타이머 화면에서는 숨김(타이머의 `‹`는 루틴 고르기).
  - 실행·완료 화면의 `‹ 루틴 고르기`(`#btnBack`) → 루틴 6종 선택 화면(기존 그대로, 완료 화면에서도 확인).
  - `잠자리 마무리` 완료 `🌙 자장가 들으러 가기` 링크 href `https://kids.hancum.com/` → **`../#lullaby`**(자장가 화면으로 바로 진입). i18n `backHub`·`backHubAria` ko/en 추가.
- **`/printables/winter-safety/index.html` (겨울 안전 활동지 · 색칠놀이)**: 상단 좌측 `🏠 대문으로` → **`⬅ 뒤로`**(EN `⬅ Back`, aria `놀이방으로 돌아가기` / `Back to the playroom`), href `../../` → **`../../#playroom`** → 누르면 바로 놀이방 목록(거기서 `⬅` 한 번이면 허브).
- **버전·문서**: `version.json` 3.2.42(updated 2026-12-29) · `index.html` 11곳 · `js/app.js`(헤더·`TEACHER_QV`·`DANCE_QV`·`INST_QV`) · `js/data.js` · `css/style.css`(v3.2.42 `.intro-back` 블록 — 기존 규칙 불변) · `docs/SYNC_SPEC.md` · `templates/sync-template.json` · `scripts/check_sync.py` · `scripts/build_teacher_lipsync.py` · `README.md`. `js/data.js` 데이터·i18n 변경 0(버전 문자열만).
- **커밋**: `25f901e`(v3.2.42 코드) — `main` = `gh-pages` = `25f901e`(이후 README 커밋 포함). 라이브 반영 64.1초.
- **사전 검사(`python3 scripts/check_sync.py`)**: **RESULT: PASS** — FAIL 0 · WARN 4(레거시 null 그대로) → `work/kids_backflow_v3242/check_sync_local.json`.
- **로컬 QA(Playwright, `work/kids_backflow_v3242/local_qa_v3242.py` → `report_local.json`)**: **222/222 PASS** (390×844 KO · 1280×800 KO · 390×844 EN)
  - 대문 → 문 열기 → 인사 `⬅ 대문` → 닫힌 대문(허브로 안 튐) · 인사 버튼이 책·KR/EN 토글과 겹침 0 · 인사 → 허브 `⬅ 대문` aria/글리프 · 허브 카드 7장 그대로 · 390×844 한 화면(844/844).
  - 4대 코너(안전동화·안전동요·신나는 동요·꿈나라 동요) + 자장가: 목록 → 첫 항목 → 상세 → `⬅` → 목록 → `⬅` → 허브 (왕복마다 정확한 화면·대문 튕김 0).
  - 놀이방: 카드 5장 · 4개 패널(사운드 보드·OX 퀴즈·칭찬 스티커판·리듬·박수) 각각 `⬅ 놀이방` → 놀이방 목록(그리드) · 놀이방 목록 `⬅ 허브` → 허브.
  - 활동지: 상단 좌측 `⬅ 뒤로`(aria·href `../../#playroom`) · 🏠 대문으로 0 · 클릭 → 놀이방 목록(`/#playroom`) → `⬅` → 허브(`/#hub`) → `⬅` → 닫힌 대문(`/`).
  - 생활 루틴 타이머: 선택 화면 `‹ 허브`(`#btnHubBack`, href `../#hub`, aria) · 390×844·1280×800 한 화면 핏(가로 넘침 0) · 루틴 진입 → 타이머 화면에서 허브 링크 숨김 · `‹ 루틴 고르기` → 선택 화면 · 잠자리 완료(시간 가속) 화면 `⬅` → 선택 화면 · `🌙 자장가` href `../#lullaby` → 클릭 → `/#lullaby` 자장가 화면 · 선택 화면 `‹ 허브` → 메뉴 허브(`/#hub`).
  - 딥링크: `/#hub`·`/?view=hub` → 허브, `/#playroom`·`/?view=playroom` → 놀이방 목록, `/#lullaby`·`/?view=lullaby` → 자장가 (모두 닫힌 대문·인사 건너뜀, 주소는 `#hub`·`#playroom`·`#lullaby`로 정규화) · 같은 페이지 `hashchange` 전환 · `#playroom` 새로고침 → 놀이방 유지 · 콘솔/페이지/HTTP≥400 에러 0.
- **라이브 검증(`verify_live_v3242.py`, `https://kids.hancum.com/`, 390×844 KO/EN + 1280×800 KO)**: **157/157 PASS** → `work/kids_backflow_v3242/report_live.json`
  - 반영 대기 64.1초(version.json 3.2.42 · updated 2026-12-29) · **md5 8종 라이브=로컬 일치**: `index.html` `295d94d6…` · `version.json` `169262d6…` · `js/app.js` `9556368b…` · `js/data.js` `d60f2281…` · `js/player.js` `4e328148…` · `css/style.css` `c24006b2…` · `routine-timer/index.html` `c9fda5bc…` · `printables/winter-safety/index.html` `1aa7475c…`
  - 라이브 동선: 대문 v3.2.42 → 문 열기 → 인사 `⬅ 대문` → 닫힌 대문 → 다시 허브 → 놀이방 → 활동지 `⬅ 뒤로` → 놀이방 → `⬅` → 허브 → `⬅` → 닫힌 대문 / 허브 → 생활 루틴 타이머 → 루틴 → `‹ 루틴 고르기` → 선택 → `‹ 허브` → 허브 / 4대 코너·자장가·놀이방 4패널 왕복 / 딥링크 5종 / EN(허브 `Home`·활동지 `Back`·루틴 aria `Back to the menu hub`) 모두 PASS · 콘솔/페이지/HTTP≥400 에러 0.
  - 라이브 스크린샷(`work/kids_backflow_v3242/live_shots/`): `live_printable_back_btn.png`(390×844 활동지 `⬅ 뒤로`) · `live_routine_back_btn.png`(390×844 루틴 선택 `‹` 원형) · `live_hub_after_back.png`(390×844 활동지→놀이방→`⬅` 허브 도착) · `m_ko_live_intro_back_btn.png` · `live_printable_back_btn_desktop.png` · `live_hub_after_back_desktop.png` · `live_routine_back_btn_desktop.png`(1280×800 `‹ 허브`) · `m_en_live_hub.png` · `live_playroom_after_printable_back.png` · `live_deeplink_playroom.png`.
- 미확인: 불보라님 폰 실기 터치 확인 전입니다(라이브 헤드리스 크롬 390×844·1280×800 클릭 검증).

## v3.2.41 변경 — 🖨️ 겨울 안전 활동지 · 색칠놀이 A4 PDF 3종 배포 + 놀이방 안쪽 카드 1장 (2026-12-29)
- 불보라님 승인(2026-12-29 23:30 KST)에 따라 `work/winter_safety_printables_v4_20261229/`의 **겨울 안전 놀이 v4 최종 A4 PDF 3종 + 3쪽 합본**을 정식 배포했습니다. 불보라님이 "사이트가 너무 복잡해질까 봐 걱정"이라고 하셔서 **대문 첫 화면(대문·허브)에는 새 버튼·행 추가 0개**이고, 검색 전용 페이지 `/printables/winter-safety/`와 **놀이방 안쪽 목록의 카드 1장**만 더했습니다.
- **새 페이지 `/printables/winter-safety/index.html`** (`index, follow` · canonical · OG · sitemap 등록): `🖨️ 겨울 안전 활동지 · 색칠놀이` — 미리보기 `preview_all_3pages_v4.webp`(원본 `preview_all_3pages_v4.png`, 워터마크 `우리들의 어린이집 · kids.hancum.com`) + **A4 PDF 다운로드 버튼 4개**(1쪽 활동지 · 2쪽 색칠 놀이 · 3쪽 색칠 완성본 · 3쪽 합본, `download` · `type="application/pdf"` · 크기 표기) + 가정·어린이집 인쇄 안내 5줄 + 저작권 안내 + `🏠 대문으로`(`../../`) + 개인정보처리방침 푸터(`https://hancum.com/privacy/`). **KR | EN 토글**(저장값 `printablesWinter.lang` → `kids.v3.lang` → ko, 대문에서 들어오면 대문 언어로 열림). 자체 CSS/JS 인라인 · 외부 요청 0 · 강제 다크 방어(`light only`) · 미리보기 그림 우클릭·드래그 차단.
- **PDF 파일 배치 (`printables/winter-safety/`)** — 승인 원본 `work/winter_safety_printables_v4_20261229/`와 바이트 동일(재인코딩 0):

| 파일 | 내용 | 크기 | md5 |
|---|---|---|---|
| `01_winter_safety_worksheet_A4.pdf` | 1쪽 겨울철 안전 수칙 활동지 (A4 · 1쪽) | 683,304 B | `3574b2f4044fd5c717e176a61a563fbe` |
| `02_winter_safety_coloring_A4.pdf` | 2쪽 겨울 안전 색칠 놀이 (A4 · 1쪽) | 2,383,794 B | `b5f262b7588fd8fce7592d48994332da` |
| `03_winter_safety_color_poster_A4.pdf` | 3쪽 겨울 안전 색칠 완성본 · 교실 게시용 (A4 · 1쪽) | 1,801,695 B | `622f6c4fb57fda594f544ca53afe0a50` |
| `winter_safety_3pages_bundle_A4.pdf` | 1·2·3쪽 합본 (A4 · 3쪽) | 2,994,827 B | `f33881ae376c00fbac91caaf475fda74` |

  - 미리보기 이미지(원본 PNG에서 변환, PIL WebP q84): `preview_all_3pages_v4.webp` 297,996 B · `preview_coloring_v4.webp` 178,302 B · `preview_color_poster_v4.webp` 169,368 B (+ `preview_all_3pages_v4.png` 원본 2,064,243 B, OG 이미지 겸용).
- **놀이방 안쪽 목록 카드 1장 (`js/app.js` `renderPlayroomGrid`)**: 기존 4가지 카드(사운드 보드·안전 OX 퀴즈·칭찬 스티커판·리듬·박수 놀이) 아래에 **`🖨️ 겨울 안전 활동지 · 색칠놀이` / `A4 PDF 3종`** 링크 카드(`a.playroom-card.prc-printables`, `href="printables/winter-safety/"`) 추가. i18n `pr.printables.title`·`pr.printables.sub` ko/en 추가 — EN `Winter Safety Printables & Coloring` / `3 A4 PDFs`. 카드 클릭 시 대문 언어를 `printablesWinter.lang`으로 넘김. 데스크톱 1280×800은 2×2 + 전체 폭 1장(한 화면), 모바일 390×844는 1열 5장(한 화면·가로 넘침 0). 놀이방 제목·배지(`4가지 신나는 놀이`/`4가지`)와 기존 4패널은 그대로.
- **대문·허브 불변**: `index.html`은 버전 문자열 11곳(`3.2.40`→`3.2.41`)만 바뀌었고 대문(`#view-gate`) 버튼 1개(`#btnOpenDoor`)+KR/EN 토글·허브 카드 7장(4대 코너 + 자장가 + 생활 루틴 타이머 + 놀이방)·`hub-wide-row` 3장 그대로. `js/data.js`는 version 문자열과 신규 i18n 2키씩만, 기존 40편·lists·stories·danceClips·playroom·lullaby 데이터 불변.
- **버전·문서**: `version.json` 3.2.41(updated 2026-12-29) · `index.html` 11곳 · `js/app.js`(헤더·v3.2.41 주석·`TEACHER_QV`·`DANCE_QV`·`INST_QV`) · `js/data.js` · `css/style.css`(v3.2.41 `.prc-printables` 블록 추가, 기존 규칙 불변) · `sitemap.xml`(`/printables/winter-safety/` lastmod 2026-12-29) · `docs/SYNC_SPEC.md` · `templates/sync-template.json` · `scripts/check_sync.py` · `scripts/build_teacher_lipsync.py` · `README.md`.
- **커밋**: `65f51d6`(v3.2.41 코드·PDF·페이지) — `main` = `gh-pages` = `65f51d6`(이후 README 커밋 포함). 라이브 반영 86.5초.
- **사전 검사(`python3 scripts/check_sync.py`)**: **RESULT: PASS** — FAIL 0 · 곡 30/30 · 율동 있는 곡 18곡 · 클립 120종 · 동화 10/10 · WARN 4(레거시 null 그대로) → `work/winter_printables_v3241/check_sync_local.json`.
- **로컬 QA(Playwright, `work/winter_printables_v3241/local_qa.py` → `report_local.json`)**: **74/74 PASS**
  - 390×844 모바일 KO/EN + 1280×800 데스크톱: 대문 v3.2.41(버튼 3개=KR·EN 토글+`#btnOpenDoor`, 새 링크 0) · 허브 카드 7·넓은 카드 3 그대로 · `#cardPlayroom` 클릭 → 놀이방 5장(버튼 4 + 링크 1, 기존 `soundboard` 패널 열기·뒤로 가기 회귀 정상) · 카드 `🖨️ 겨울 안전 활동지 · 색칠놀이`/`A4 PDF 3종`/aria 일치 · 전체 폭·겹침 0·가로 넘침 0 · 카드 클릭 → `/printables/winter-safety/` 이동
  - 활동지 페이지: 제목·h1 · 미리보기 `preview_all_3pages_v4.webp` 로드(naturalWidth 2882) · 다운로드 4장 href/download/type/크기 표기 일치 · 안내 5줄 · 저작권·프라이버시 링크 · 대문 링크 복귀 · EN 전환·저장 유지 · EN 대문 → 놀이방 → 활동지 EN 열림 · 콘솔/페이지/실패 요청(내비게이션 중단 제외)/HTTP≥400/외부 요청 0 · 페이지 자체 리소스는 미리보기 webp 1건뿐.
  - 파일: PDF 4종 HEAD/GET 200 · `application/pdf` · Content-Length=실제 바이트 수 일치 · 승인 원본과 바이트 동일 · 미리보기 4종 200 · 금지어 6종 0.
- **라이브 검증(`verify_live_v3241.py`, `https://kids.hancum.com/`, 390×844 KO/EN + 1280×800)**: **70/70 PASS** → `work/winter_printables_v3241/report_live.json`
  - 반영 확인(version.json 3.2.41 · updated 2026-12-29, push 후 86.5초) · **md5 12종 라이브=로컬 일치**: `index.html` `36d0384a…` · `version.json` `392e2b4d…` · `js/app.js` `d16d4223…` · `js/data.js` `cd2283c4…` · `js/player.js` `4e328148…` · `css/style.css` `b6b47d4a…` · `sitemap.xml` `8a64142c…` · `printables/winter-safety/index.html` `c3e2ddda…`(23,900 B) · 미리보기 4종
  - 라이브 PDF 4종: HEAD·GET 200 · `application/pdf` · Content-Length 683,304 / 2,383,794 / 1,801,695 / 2,994,827 일치 · 승인 원본과 바이트 동일(md5 `3574b2f4…`·`b5f262b7…`·`622f6c4f…`·`f33881ae…`).
  - 라이브 화면: 대문 v3.2.41·허브 7/3 그대로(새 버튼 0) · 모바일 놀이방 5장(카드 전체 폭·겹침 0·가로 넘침 0) · 데스크톱 놀이방 2×2+전체 폭 1장 한 화면 · 카드 실제 클릭 → `/printables/winter-safety/` · 미리보기 webp 로드 · 다운로드 4장 메타(667 / 2,328 / 1,760 / 2,925 KB) 일치 · KR↔EN 전환 · `대문으로` → 라이브 홈 복귀 · 콘솔/페이지/실패/HTTP≥400 0 · 활동지 페이지 리소스 1건(미리보기 webp)만 · 금지어 6종 0.
  - 금지어(`20년 차`·`광고 없는`·`#광고없는동요`·`20 years`·`ad-free`·`#adfree`) 라이브 HTML·로컬 파일 0건.
  - 라이브 스크린샷(`work/winter_printables_v3241/live_shots/`): `live_home_ko.png`(1280×800 대문 v3.2.41) · `live_playroom_with_card.png`(390×844 놀이방 5장) · `live_printable_page_ko.png`(390×844 활동지 페이지) · `live_printable_page_ko_full.png` · `live_printable_page_en.png` · `live_playroom_with_card_desktop.png` · `live_hub_mobile_ko.png` · `live_hub_desktop_ko.png` · `live_printable_page_ko_desktop(_full).png`.
- 미확인: 실제 프린터 인쇄 품질(A4 실제 크기·색감)·폰에서 PDF 다운로드 버튼을 눌러 저장되는 실기 동작은 불보라님 폰 확인 전입니다(파일은 승인 원본과 바이트 동일, 라이브 HTTP 200·Content-Type·크기 확인).

## v3.2.40 변경 — 🌛 자장가 5곡 시리즈 (「숲속 반딧불이 기타 자장가」·「별빛 하프와 밤바다 파도」 추가 · v2 볼륨 +20% 리마스터) (2026-12-29)
- 불보라님 지시(2026-12-29): 새로 만든 30분 자장가 2곡을 듣고 **"두 곡 다 좋은데, 볼륨을 한 20% 정도만 조금 더 크게 키워서 수정해서 업로드해 줘"** → 두 곡을 **+20%(+1.59 dB) 볼륨업 리마스터**해 `자장가` 코너 4·5번 곡으로 올렸습니다.
- **볼륨 +20% 리마스터(v2)**: 원본 `firefly_guitar_30min_full.mp3`·`starlight_harp_waves_30min_full.mp3`(-19.34 LUFS) → 선형 게인(`volume=1.2372`, +1.85 dB ÷ MP3 재인코딩 손실 0.26 dB 보정) → **`-17.75 LUFS`**(델타 **+1.590 dB** · 구간 RMS 델타 +1.584 dB 균일) · True Peak **-1.28 / -2.52 dBTP** · 클리핑 0 · LRA 2.8/2.4 불변 · 192 kbps CBR 48 kHz 스테레오 · 길이 1820.412 / 1819.964초 원본과 동일 · 5개 구간 상호상관 지연 0샘플 · ID3 태그·페이드인/아웃·6악장 경계 불변.
- **음원**: `work/lullaby_batch3_20261229/firefly_guitar_30min_v2.mp3` → `audio/lullaby_firefly_guitar_30min.mp3`(43,691,724 B · md5 `c366d367752b1db1f1172506e4f0b882`) · `starlight_harp_waves_30min_v2.mp3` → `audio/lullaby_starlight_harp_waves_30min.mp3`(43,680,802 B · md5 `007cabee58a4006c500f148d73a671c6`) — 원본 그대로 복사(재인코딩 없음).
- **커버 2종**: 무료 집 PC GPU 밤 풍경 `art/final/*.png`(1280×720) → 800×500 webp 센터 크롭 `assets/card_lullaby30_firefly.webp`(20,608 B) · `assets/card_lullaby30_starlight.webp`(27,606 B). 인물·동물·글자 0.
- **데이터(`js/data.js`)**: `lullabyInst.tracks` 3→5곡 — 4번 `fireflyGuitar` 「숲속 반딧불이 기타 자장가」/ Firefly Guitar Lullaby (1820초 · 통기타·플루트·글로켄슈필 · 6악장 0/301/603/904/1206/1507초), 5번 `starlightHarpWaves` 「별빛 하프와 밤바다 파도」/ Starlight Harp and Night Sea Waves (1819초 · 하프·셀레스타·첼로·파도 소리 · 6악장 0/301/603/904/1205/1507초). 허브 부제 **`5곡 · 각 30분` / `5 tracks · 30 min each`**, `lullaby.kicker` `가사 없는 30분 연주곡 5곡`, `lullaby.tracksLabel` `5곡 · 골라서 들어요`, `lullaby.tracksAria` `자장가 5곡 선택`. 기존 3곡·40편·lists·stories·danceClips·playroom·teacher 불변.
- **레이아웃(`css/style.css`)**: 5곡 카드 **3 + 2 가운데 정렬**(`.lullaby-tracks` grid 3열 → flex-wrap, 카드 폭은 기존 3열과 동일) + 390×844 한 화면 유지용 세로 여백 압축(카드 2줄 늘어난 만큼 stage gap·player·timer·moves·desc 여백을 조금씩 줄이고 터치 높이는 ≥38~40px 유지). **KO 844/844 · EN 844/844 · 데스크톱 1280×800 800/800 · 카드 겹침 0 · 가로 넘침 0.**
- **버전**: `version.json` 3.2.40(updated 2026-12-29) · `index.html` 11곳 · `js/app.js`(`TEACHER_QV`·`DANCE_QV`·`INST_QV = '?v=3.2.40'`) · `js/data.js` · `docs/SYNC_SPEC.md` · `templates/sync-template.json` · `scripts/check_sync.py` · `scripts/build_teacher_lipsync.py` · `css/style.css`.
- 커밋: `3d2c72f`(4번 곡 MP3) · `8f3a54b`(5번 곡 MP3) · `79362c5`(커버·코드·버전) — `main` = `gh-pages` = `79362c5`(이후 README 커밋 포함). 참고: 43MB MP3 2개를 한 push에 담으니 GitHub가 HTTP 413으로 거절해 음원을 곡별 커밋으로 나눠 push했습니다.
- 사전 검사(`python3 scripts/check_sync.py`): **RESULT: PASS** — FAIL 0 · 곡 30/30 · 율동 있는 곡 18곡 · 클립 120종 · 동화 10/10 · WARN 4(레거시 null 그대로) → `work/lullaby_batch3_20261229/site_v3240/check_sync_v3240.txt`.
- 로컬 검증(390×844 Playwright · `local_layout_check.py`·`local_functional.py`): 레이아웃 KO/EN 844/844 · 데스크톱 800/800 · 기능 **16/16 PASS** — 4번 곡 `lullaby_firefly_guitar_30min.mp3` `duration=1820.412` `30:20` · 5번 곡 `lullaby_starlight_harp_waves_30min.mp3` `duration=1819.964` `30:19` · 재생 중 전환 이어서 재생 · 5번 곡 3악장(603초) 이동 · 타이머 10분 · 기존 3곡 회귀 · 콘솔 에러 0.
- 라이브 검증(`verify_live_v3240.py`, `https://kids.hancum.com/` 390×844 KO/EN): **99/99 PASS** → `site_v3240/live/report_v3240.json`
  - 반영 대기 76초(version.json 3.2.40 · updated 2026-12-29) · **md5 16종 라이브=로컬 일치**(index.html·version.json·js/app.js·js/data.js·js/player.js·css/style.css·커버 5종·30분 자장가 MP3 5종)
  - KO·EN 홈: `🌛 자장가` 카드 부제 `5곡 · 각 30분`/`5 tracks · 30 min each` · aria `자장가, 5곡 · 각 30분`/`Lullaby, 5 tracks · 30 min each` · 배지 `30분`/`30 min` · 버전 배지 v3.2.40
  - KO·EN 자장가 화면: 5곡 카드(이미지 5장 로드 · `kids.hancum.com` 워터마크 · 기본 1번 선택) · **844/844 한 화면** · 4번 곡 재생 전환 `t=2.56` `30:20/1820` · 5번 곡 재생 전환 `t=2.57` `30:19/1819` · 5번 곡 4악장(904초) 이동 `15:04` · 시킹 600초 `10:00` · 반복 on/off · 타이머 10분 `남은 시간 09:59`/`Time left 09:59` → 끄기 · 일시정지 · 멈춘 채 1번 곡 전환 `00:00` · 뒤로 가면 정지
  - 금지어(`율동|춤|dance|along|20년 차|20 years|광고 없는|#광고없는동요`) 히트 0 · 가사 영역 0 · `controlslist="nodownload noplaybackrate"`·PiP 차단 · 콘솔/페이지/HTTP(≥400) 에러 0
  - 회귀(KO·EN): 꿈나라 동요 10곡→첫 곡 재생(`포근한 별빛 자장가`/`Cozy Starlight Lullaby`) · `생일 축하해!`/`Happy Birthday!` 율동 유지 · 놀이방 4코너 · 기존 자장가 3곡(달빛·구름·포근한 밤) 데이터·재생 그대로 · 기존 40편(lists·stories)·danceClips·playroom·teacher·앞선 4개 코너 불변 · 바뀐 i18n 키는 `lullaby.*`·`hub.lullabyInst.sub`뿐
  - HTTP: 30분 자장가 5곡 Range `206`(신규 2곡 `bytes 0-1023/43691724`·`/43680802`, `Accept-Ranges: bytes`) · HEAD `200`(`audio/mp3`, `Content-Length` 43691724·43680802) · 커버 5장 `200`(`image/webp`)
- 스크린샷(`work/lullaby_batch3_20261229/site_v3240/live_shots/`): `ko_01_hub_home.png` · `en_01_hub_home.png` · `ko_02_lullaby_5tracks.png` · `en_02_lullaby_5tracks.png` · `ko_04b_track4_firefly_playing.png` · `en_04b_track4_firefly_playing.png` · `ko_04c_track5_starlight_playing.png` · `en_04c_track5_starlight_playing.png` · `ko_05_switched_en.png` · (로컬) `site_v3240/local/shots/`.
- 미확인: headless 브라우저는 음소거라 실제 귀에 들리는 소리는 측정하지 않음(음원 실측은 `remaster_v2/verify_v2.json` — -17.75 LUFS·TP·클리핑·정렬 검증). 폰 스피커 청취 확인은 남아 있음.

## v3.2.39 변경 — ⏱️ 생활 루틴 타이머 문구 수정 + 대문 정식 등록 (2026-12-28)
- 불보라님 승인 2건을 한 번에 반영했습니다: ① `⏰ 놀이·영상 마무리 예고` → **`📺 영상·놀이 끄기 예고`**로 이름 변경(장난감 정리와 역할 구분) ② **`생활 루틴 타이머`를 kids.hancum.com 대문 정식 메뉴로 등록**.
- **`routine-timer/index.html`**: `wrapup` 카드·타이머 화면 제목 KO **`📺 영상·놀이 끄기 예고`**(이모지 📺) · EN **`Screen & Play Stop Timer`** · 1단계 팁 `천천히, 지금 보는 영상이나 놀이를 한 번만 더 하고 끌 준비를 해요` / EN `Slowly finish the video or play with one last turn`(부제·힌트·2·3단계·완료 문구는 그대로). **`체험판`/`Sample` 배지 제거**(span·CSS `.brand-tag`·i18n tag 키 삭제). `<meta name="robots">` **`noindex, nofollow` → `index, follow`** · meta description에서 `체험판` 빼고 새 이름·음성·배경음악 소개로 갱신. wrapup 제목만 좁은 화면 한 줄용 clamp 조정(KO 390px 14.2px / EN 13.1px, 360px KO 13.2px / EN 11.75px) — 줄 1·이모지 중심 일치·넘침 0. 6종 순서(brush→ready→wash→wrapup→tidy→bedtime)·음원 **147개 MP3**·별 스티커·완료 `🌙 자장가 들으러 가기` 링크·강제 다크 방어는 그대로.
- **대문(`index.html`·`css/style.css`·`js/app.js`·`js/data.js`)**: 허브 넓은 카드 줄에 **`⏱️ 생활 루틴 타이머` / `⏱️ Routine Timer`** 카드(`#cardRoutineTimer`, `<a href="routine-timer/">`, 배지 `6`, 부제 `6가지 생활 루틴` / `6 daily routines`, aria `생활 루틴 타이머, 6가지 루틴` / `Routine Timer, 6 daily routines`)를 자장가와 놀이방 사이에 추가. 데스크톱 1280×800은 넓은 카드 3열(376×96씩), 모바일 390×844는 **자장가·생활 루틴 타이머가 한 줄(178×84씩) + 놀이방 전체 폭**이라 기존과 같은 높이로 한 화면(844/844)에 딱 들어갑니다. 카드 그림은 새 AI 없이 **직접 그린 SVG `assets/card_routinetimer.svg`**(800×400, 파스텔 배경 + 루틴 타이머 앱 아이콘과 같은 알람 타이머 시계 + 반짝이, 유료 AI 0·글자 0). i18n `hub.routinetimer.title`·`sub`·`aria` ko/en 3키씩 추가, 카드 클릭 시 대문 언어를 `routineTimer.lang`으로 넘겨 **EN 대문에서 들어가면 루틴 타이머도 EN으로 열립니다**. `meta description`·`keywords`·`og:description`에 생활 루틴 타이머 추가. `sitemap.xml`에 `https://kids.hancum.com/routine-timer/`(lastmod 2026-12-28) 추가.
- 버전: `version.json`(3.2.39, 2026-12-28), `index.html`(v3.2.39 4곳·`?v=3.2.39` 8곳), `js/app.js`(헤더 주석·`TEACHER_QV`·`DANCE_QV`·`INST_QV`·cardRoutineTimer aria·언어 전달), `js/data.js`(version·i18n 6키), `css/style.css`, `docs/SYNC_SPEC.md`, `templates/sync-template.json`, `scripts/check_sync.py`, `scripts/build_teacher_lipsync.py`, `README.md`.
- 사전 검사(`python3 scripts/check_sync.py`): **RESULT: PASS** — FAIL 0 · 곡 30/30 · 율동 있는 곡 18곡 · 클립 120종 · 동화 10/10 · WARN 4(레거시 null 그대로) → `work/routine_timer_v3239/check_sync_local.json`.
- 라이브 검증(390×844 모바일 Playwright, `https://kids.hancum.com/`, v3.2.39 반영 65.7초 · md5 9종(index.html·version.json·js/app.js·js/data.js·js/player.js·css/style.css·sitemap.xml·routine-timer/index.html·assets/card_routinetimer.svg) 라이브=로컬 일치 · **86/86 PASS** → `work/routine_timer_v3239/report_live.json`; 로컬 72/72 PASS → `report_local.json`):
  - KO·EN 홈: `v3.2.39` · 허브 카드 7장(4대 코너 + `🌛 자장가` + `⏱️ 생활 루틴 타이머`/`⏱️ Routine Timer` + `🎪 놀이방`) · 카드 겹침 0 · 390×844 한 화면(844/844, 가로 스크롤 0) · 카드 그림 로드 · 데스크톱 1280×800 넓은 카드 3장 한 줄(800/800).
  - **실제 클릭 → `/routine-timer/` 진입**(KO·EN 모두): `⏱️ 생활 루틴 타이머 — 우리들의 어린이집` / `Daily Routine Timer` 화면 · EN 대문에서 진입 시 EN으로 열림.
  - 루틴 타이머 KO·EN: `robots index, follow` · `체험판`/`Sample`/`.brand-tag` 0 · 카드 6종 순서·2열×3행 유지 · `📺 영상·놀이 끄기 예고`/`📺 Screen & Play Stop Timer` 한 줄(줄 1·이모지 중심 차 0px·카드 안·넘침 0) · 다른 5종 제목·부제 그대로 · 390×844 한 화면(844/844).
  - wrapup 타이머 화면: 제목 `📺 영상·놀이 끄기 예고`(KO)·`📺 Screen & Play Stop Timer`(EN) 겹침 0 · 1단계 `마지막 한 번!`/`One last time!` · 시간 토글 5분/3분(3분 선택 → 카드 배지 `3분 · 3단계`) · 시작 → 실행·카운트다운·`bgm_tidy` 재생(덕킹 0.22)·`wrapup_ko_1.mp3` 음성 재생 · 일시정지 → 계속하기.
  - 잠자리 완료(시간 가속): 별 스티커 +1(`localStorage routineTimer.stars=1`) · `🌙 자장가 들으러 가기` 링크(`https://kids.hancum.com/`) 노출.
  - 강제 다크(`color_scheme=dark` + `forced_colors=active`): 루틴 선택·wrapup 화면 모두 `color-scheme: light only`·배경 `rgb(255,243,226)`·카드 `rgb(255,255,255)` 유지.
  - 기존 코너 회귀(KO·EN): 안전동화 10편 목록 · 신나는 동요 10곡 목록 · 자장가 3곡 플레이어 · 놀이방 4코너 · 동화 10·곡 30·율동 18곡·클립 120·자장가 3곡 데이터 불변 · i18n 추가 키 `hub.routinetimer.*` ko/en 3개씩만 · 콘솔/페이지/HTTP 에러 0 · 루틴 타이머 외부 요청 0 · 음원 MP3 147개 집계 md5 그대로.
  - 스크린샷: `work/routine_timer_v3239/01_live_hub_home_ko.png` · `02_live_hub_home_en.png` · `03_live_routine_timer_ko.png` (로컬 보조: `work/routine_timer_v3239/shots/`).
- 폰 실기 청취·화면 확인은 불보라님 확인 전입니다.

## v3.2.38 변경 — 🌛 자장가 3곡 (「구름 요람 오르골」·「포근한 밤의 피아노」 추가 + 3곡 선택/전환 플레이어)
- 불보라님 요청(2026-12-28): 오전에 완성해 둔 가사 없는 30분 연주곡 2곡을 기존 **`자장가` / `Lullaby`** 코너에 추가했습니다. 음원은 재생성 없이 원본 그대로 복사했습니다.
  - **`구름 요람 오르골` / `Cloud Cradle Music Box`** — `audio/lullaby_cloud_musicbox_30min.mp3` (1822.0초=30:22, 18,221,055 B, 80 kbps CBR, G장조 6/8 점4분 55 BPM, 오르골·글로켄슈필·셀레스타·하프, 6악장)
  - **`포근한 밤의 피아노` / `Warm Night Piano`** — `audio/lullaby_warm_night_piano_30min.mp3` (1823.1초=30:23, 18,231,768 B, 80 kbps CBR, Eb장조 4/4 52 BPM, 부드러운 피아노·첼로·현악·웜패드, 6악장)
  - 기존 **`달빛 자장가` / `Moonlight Lullaby`** — `audio/lullaby_30min_full.mp3` (1822.0초=30:22) 그대로.
- 허브: `🌛 자장가` 카드 부제를 **`3곡 · 각 30분` / `3 tracks · 30 min each`**로 갱신(배지 `30분` / `30 min` 유지). meta description·og:description·keywords에 새 두 곡 이름 추가.
- 3곡 선택/전환 플레이어(`#view-lullaby`): 기존 큰 커버 자리에 **3곡 선택 카드**(`#lullabyTracks` — 곡별 밤 풍경 썸네일 + 곡 이름, 고른 곡은 금빛 테두리·♪ 배지)를 두고, 아래 플레이어 영역(곡 제목·분위기·설명·6악장 목록)은 고른 곡에 맞춰 바뀝니다. 재생 중에 다른 곡을 누르면 새 곡으로 바로 이어서 재생하고, 멈춰 있을 때는 곡만 바꿔 둡니다. 고른 곡은 `localStorage`(`kids.v3.lullabyTrack`)에 기억합니다.
- 기존 기능 100% 유지: 큰 재생/일시정지 · 진행 바(시킹) · 반복 재생(`audio.loop`, `kids.v3.lullabyRepeat`) · 취침 타이머(끄기/10/20/30분 · 종료 20초 전 페이드아웃) · 6악장 바로가기 · 가사/율동 문구 0건 · 콘텐츠 보호(`controlslist="nodownload noplaybackrate"`, PiP 차단, 워터마크) · 화면을 떠나면 정지·타이머 정리.
- 커버 그림: **유료 AI 0건 · 새 AI 생성 0건** — 기존 밤 풍경 자산 `assets/card_lullaby30.webp`(v3.2.37 무료 GPU 작)을 잘라 색을 다듬어 `assets/card_lullaby30_sky.webp`(달빛 자장가 하늘 클로즈업 → 2번 곡) · `assets/card_lullaby30_lake.webp`(달빛 호수 반영 → 3번 곡)로 만들었습니다(인물·동물·글자 0). 집 PC GPU 워커가 꺼져 있어 flipbook 무료 폴백 2종을 시험한 결과 화풍이 맞지 않아 폐기했습니다.
- 데이터: `js/data.js` 최상위 `lullabyInst`를 `tracks` 배열(3곡 — 곡별 `id`·`title`·`audio`·`duration`·`cover`·`alt`·`mood`·`desc`·`movements` 6악장)로 확장, i18n `lullaby.*`를 곡별 안내(`{title}`·`{mood}` 자리표시자)에 맞게 정리하고 `lullaby.tracksLabel`·`tracksAria`·`trackAria` 추가(ko/en 206키). 기존 `stories`·`lists`·`danceClips`·`playroom`·`teacher`·다른 코너·기존 40편 i18n 불변.
- 사전 검사(`python3 scripts/check_sync.py`): RESULT: PASS — FAIL 0 · 곡 30/30 · 율동 있는 곡 18곡 · 클립 120종 · 동화 10/10 · WARN 4(레거시 null 그대로) → `work/lullaby_upload_v3238/check_sync_v3238.json`.
- 라이브 검증(390×844 모바일 Playwright, `https://kids.hancum.com/` `version.json` v3.2.38 반영 55.9초 · md5 12종(index.html·version.json·js/app.js·js/data.js·js/player.js·css/style.css·card_lullaby30.webp·card_lullaby30_sky.webp·card_lullaby30_lake.webp·lullaby_30min_full.mp3·lullaby_cloud_musicbox_30min.mp3·lullaby_warm_night_piano_30min.mp3) 라이브=로컬 일치 · **85/85 체크 PASS** → `work/lullaby_upload_v3238/live/report_v3238.json`):
  - KO·EN 홈: `🌛 자장가`/`Lullaby` 카드(부제 `3곡 · 각 30분`/`3 tracks · 30 min each` · aria `자장가, 3곡 · 각 30분`/`Lullaby, 3 tracks · 30 min each` · 배지 `30분`/`30 min`) · 카드 겹침 0 · `꿈나라 동요`/`Dreamland Songs`와 구분 · 버전 배지 `v3.2.38`.
  - KO·EN 자장가 3곡 화면: 3곡 카드 `달빛 자장가`·`구름 요람 오르골`·`포근한 밤의 피아노` / `Moonlight Lullaby`·`Cloud Cradle Music Box`·`Warm Night Piano`(이미지 3장 로드 · `kids.hancum.com` 워터마크 · 1번 곡 기본 선택 `aria-pressed=true`) · 390×844 스크롤 없이 한 화면(844/844).
  - 1번 곡 재생 `duration=1822.000`초 `00:00 / 30:22` → 재생 3.16초(`00:03`·⏸) → **재생 중 2번 곡 탭**: `audio.src=lullaby_cloud_musicbox_30min.mp3?v=3.2.38` · `duration=1822.000`초 `30:22`/max 1822 · 제목·분위기·설명·6악장(`구름 모빌`…`아침 구름`) 교체 · 끊김 없이 계속 재생(`t=2.57`, paused=false) → **재생 중 3번 곡 탭**: `audio.src=lullaby_warm_night_piano_30min.mp3?v=3.2.38` · `duration=1823.077`초 `30:23`/max 1823 · 제목·분위기·설명·6악장(`포근한 밤`…`새벽 꿈`) 교체 · 계속 재생(`t=2.53`).
  - 반복 토글 `loop=true/false`·aria-pressed 동기 · 진행 바 600초 시킹 `600.57`(`10:00`) · 4악장 탭 `906.80`(`15:06`, 4번 악장 활성) · 타이머 `10분` → `남은 시간 09:59`/`Time left 09:59`·10분 칩 활성, `끄기` → 해제 · 일시정지 정상 · **멈춘 상태에서 1번 곡 탭** → 곡만 바뀌고 `paused=true`·`00:00` · 뒤로 가면 오디오 정지 · 다시 들어와도 고른 곡 유지(localStorage `kids.v3.lullabyTrack`).
  - 가사·금지어: 플레이어 화면(보이는 글자·숨은 DOM·aria/title/alt·outerHTML) `율동|춤|dance|along|20년 차|20 years|광고 없는|#광고없는동요` 히트 **0** · 가사 영역 0 · 오디오 `controlslist="nodownload noplaybackrate"`·PiP 차단.
  - 로컬 검증(`local_smoke.py`, Range 지원 로컬 서버): 타이머 페이드아웃 실측 — 종료 6초 전 `vol=0.33` → 종료 시 `paused=true`·`t=0`·`vol=1`·칩 `끄기`·토스트 `🌙 취침 타이머가 끝나 음악이 조용히 멈췄어요` · 데스크톱 1280×800 3곡 카드 가로 배치·한 화면(800/800).
  - 언어 전환: 플레이어 안에서 KR→EN 시 곡 제목 `Moonlight Lullaby`·3곡 카드 이름·`3 tracks · pick one`·악장 6개·설명이 즉시 영어로 바뀜.
  - HTTP: 3곡 모두 Range `206`(`Content-Range: bytes 0-1023/18221049`·`/18221055`·`/18231768`, `Accept-Ranges: bytes`) · HEAD `200`(`Content-Length` 18221049·18221055·18231768, `audio/mp3`) · 커버 3장 `200`(`image/webp`, 23,578·14,912·12,066 B).
  - 기존 코너 회귀(KO·EN): `꿈나라 동요`/`Dreamland Songs` 목록 10곡 → 첫 곡 재생 · `생일 축하해!`/`Happy Birthday!` 율동 유지 · 놀이방 4코너 · 콘솔/페이지/HTTP(≥400) 에러 0(시킹·전환에 따른 미디어 `ERR_ABORTED`만 정상 발생).
  - 데이터: 라이브 `js/data.js`의 `stories`(10)·`lists`(30곡)·`danceClips`(120종)·`playroom`·`teacher`·기존 corners 4개·기존 40편 i18n 전부 빌드 전과 동일(바뀐 키는 `lullaby.*`·`hub.lullabyInst.sub`뿐).
  - 스크린샷 `work/lullaby_upload_v3238/shots/` (`ko_01_hub_home.png`·`en_01_hub_home.png`·`ko_02_lullaby_3tracks.png`·`en_02_lullaby_3tracks.png`·`*_03_track2_playing.png`·`*_04_track3_playing.png`·`ko_05_switched_en.png`) · 리포트 `work/lullaby_upload_v3238/live/report_v3238.json` · 변경 전 `work/lullaby_upload_v3238/before/`.
- 버전: `version.json`(2026-12-28), `index.html`, `js/app.js`(`DANCE_QV`·`TEACHER_QV = '?v=3.2.38'`), `js/data.js`, `docs/SYNC_SPEC.md`, `templates/sync-template.json`, `scripts/check_sync.py`, `scripts/build_teacher_lipsync.py`, `README.md`. 기존 40편·18곡 율동 불변.

## v3.2.37 변경 — 🌛 달빛 자장가(30:22) 업로드 + 새 「자장가」/「Lullaby」 코너
- 불보라님 요청(2026-12-28): 어제 완성한 가사 없는 30분 연주곡 **「달빛 자장가」**(`audio/lullaby_30min_full.mp3`, 1822.0초=30:22, 17.38 MiB, 80 kbps CBR, F장조 60 BPM 3/4, 6악장, 드럼 0%)를 kids.hancum.com에 새 **`자장가` / `Lullaby`** 코너로 올렸습니다. 음원은 재생성하지 않고 원본 그대로 사용했습니다.
- 허브: 기존 4대 코너 카드 아래 넓은 카드 줄에 **`🌛 자장가`**(부제 `가사 없는 30분 연주곡` / `30-min instrumental lullaby`, 배지 `30분` / `30 min`)와 **`🎪 놀이방`**을 나란히(모바일은 세로) 배치했습니다. 모바일 390×844에서 2×2 코너 카드·선생님·넓은 카드 2장 순서로 겹침·깨짐 없이 보입니다.
- 카드·커버 그림: 유료 AI 호출 0건 — 집 PC flipbook v1.2.8 무료 GPU 공장(`kids_watercolor`, 1장)으로 달·별·호수 밤 풍경을 만들어 `assets/card_lullaby30.webp`(800×500, 16:10)로 넣었습니다(인물·동물·글자 0, 첫 시안은 인물이 들어가 폐기).
- 새 전용 플레이어(`#view-lullaby`, `data-view="lullaby"`): **가사 영역 없음** · 저휘도 밤하늘·달·구름 배경 · 큰 재생/일시정지 버튼 · 진행 바(시킹, 0~1822초) · `00:00 / 30:22` · 반복 재생(`audio.loop`) · **취침 타이머(끄기 / 10분 / 20분 / 30분 — 종료 20초 전부터 서서히 페이드아웃 후 정지)** · 6악장 안내(탭하면 해당 악장으로 이동, 현재 악장 표시) · 하단 저작권 문구. `prefers-reduced-motion` 존중, 콘텐츠 보호(우클릭·길게 누르기·드래그·다운로드 차단) 동일 적용. 화면을 떠나면 재생과 타이머를 정리하고, 다른 화면에서 기존 플레이어를 재생하면 자장가 오디오가 자동으로 멈춥니다.
- 데이터: `js/data.js`에 5번째 코너 `lullabyInst`(제목 `자장가`/`Lullaby`, `kind: "lullabyInst"`)와 최상위 `lullabyInst`(곡 메타·1822초·6악장 타임라인 0:00/5:02/10:04/15:06/20:08/25:10)를 추가하고 i18n `hub.lullabyInst.*`·`lullaby.*` 키를 ko/en 26개씩 더했습니다. 기존 `lists`·`stories`·가사·음원·타임라인·율동 클립·다른 코너는 그대로입니다.
- 사전 검사(`python3 scripts/check_sync.py`): RESULT: PASS — FAIL 0 · 곡 30/30 · 율동 있는 곡 18곡 · 클립 120종 · 동화 10/10 · WARN 4(레거시 null 그대로).
- 라이브 검증(390×844 모바일 Playwright, `https://kids.hancum.com/` `version.json` v3.2.37 반영 40.7초 · md5 8종(index.html·version.json·js/app.js·js/data.js·js/player.js·css/style.css·card_lullaby30.webp·lullaby_30min_full.mp3) 라이브=로컬 일치 · 61/61 체크 PASS):
  - KO·EN 홈: `🌛 자장가`/`Lullaby` 카드(부제 `가사 없는 30분 연주곡`/`30-min instrumental lullaby` · aria `자장가, 가사 없는 30분 연주곡`/`Lullaby, 30-min instrumental lullaby` · 배지 `30분`/`30 min`)가 4대 코너·선생님 아래, `🎪 놀이방`과 나란히(모바일은 세로) 배치 · 카드 겹침 0 · `꿈나라 동요`/`Dreamland Songs`와 제목·부제 구분 · 버전 배지 `v3.2.37`.
  - KO·EN 자장가 플레이어: 오디오 로드 `ready=4` · `duration=1822.000`초 · `00:00 / 30:22`(진행 max 1822) · 재생 3.16초+ 정상(⏸·`00:03`) · 반복 토글 `loop=true/false`·aria-pressed 동기 · 진행 바 600초 시킹 `600.60`(`10:00`) · 4악장 탭 `906.80`(`15:06`, 4번 악장 활성) · 타이머 `10분` → `남은 시간 09:59`/`Time left 09:59`·10분 칩 활성, `끄기` → 해제 · 일시정지 정상 · 뒤로 가면 오디오 정지.
  - 가사·금지어: 플레이어 화면(보이는 글자·숨은 DOM·aria/title/alt·outerHTML) `율동|춤|dance|along|20년 차|20 years|광고 없는|#광고없는동요` 히트 **0** · 가사 영역 0 · 390×844에서 스크롤 없이 한 화면(844/844) · 오디오 `controlslist="nodownload noplaybackrate"`·PiP 차단.
  - 타이머 페이드아웃(로컬 390×844, `Date.now` 가속): 종료 8초 전 볼륨 0.45 → 종료 시 일시정지·`currentTime=0`·볼륨 1·칩 `끄기` 복귀·토스트 `🌙 취침 타이머가 끝나 음악이 조용히 멈췄어요`.
  - 언어 전환: 플레이어 안에서 KR→EN 시 곡 제목 `Moonlight Lullaby`·악장 6개·상태 문구가 즉시 영어로 바뀜.
  - HTTP: `audio/lullaby_30min_full.mp3` Range `206`(`Content-Range: bytes 0-1023/18221049`, `Accept-Ranges: bytes`) · HEAD `200`(`Content-Length: 18221049`, `audio/mp3`) · `assets/card_lullaby30.webp` `200`(23,578 B, `image/webp`).
  - 기존 코너 회귀(KO·EN): `꿈나라 동요`/`Dreamland Songs` 목록 10곡 → 첫 곡 `포근한 별빛 자장가`/`Cozy Starlight Lullaby` 재생 · `생일 축하해!`/`Happy Birthday!` 율동(그림 장면·`같이 율동해요` 말풍선) 유지 · 놀이방 4코너 · 콘솔/페이지/HTTP(≥400) 에러 0(시킹·이탈에 따른 미디어 `ERR_ABORTED`만 정상 발생).
  - 데이터: 라이브 `js/data.js`의 `stories`(10)·`lists`(30곡)·`danceClips`(120종)·`playroom`·`teacher`·기존 corners 4개·기존 i18n 181키 전부 빌드 전과 동일.
  - 스크린샷 `work/lullaby_upload_v3237/shots/` (`ko_01_hub_home.png`·`en_01_hub_home.png`·`ko_02_lullaby_player.png`·`en_02_lullaby_player.png`·`*_03_lullaby_playing.png`·`ko_04_lullaby_switched_en.png`) · 리포트 `work/lullaby_upload_v3237/live/report_v3237.json` · 변경 전 `work/lullaby_upload_v3237/before/`.
- 버전: `version.json`(2026-12-28), `index.html`, `js/app.js`(`DANCE_QV`·`TEACHER_QV = '?v=3.2.37'`), `js/data.js`, `docs/SYNC_SPEC.md`, `templates/sync-template.json`, `scripts/check_sync.py`, `scripts/build_teacher_lipsync.py`, `README.md`. 기존 40편 불변.

## v3.2.36 변경 — 🌙 코너명 '자장가 모음' → '꿈나라 동요' (EN: Dreamland Songs)
- 불보라님 선택(2026-12-27 10:40): 가사 있는 기존 수면 동요 코너 이름을 **`꿈나라 동요`**로 변경 — 나중에 가사 없는 30분 잔잔한 연주곡이 **`자장가`**로 들어올 자리를 구분합니다.
- `js/data.js`: `corners.lullaby.title` ko `자장가 모음`→`꿈나라 동요` · en `Lullabies`→`Dreamland Songs` · i18n `hub.lullaby.title` ko/en 같은 값으로 교체. `hub.lullaby.sub`(10곡 포근한 자장가 / 10 cozy lullabies)·`teacherLine`·`listHint` 설명 문구, 곡 제목(`포근한 별빛 자장가` 등)·가사 속 `자장가`, 내부 식별자(`lullaby` 키·`card-lullaby`·`isLullabyCorner()`·`lull.*` i18n 키)는 그대로입니다.
- `index.html`: 홈 카드 제목·`aria-label`(`꿈나라 동요, 10곡`) 정적 마크업 · `meta description`(`…신나는 동요 10곡, 꿈나라 동요 10곡…`) · `og:description`(`…신나는 동요·꿈나라 동요를 코너마다…`). 사이트 표어(`무료 안전동화·동요·자장가 놀이터`)와 `keywords`의 `자장가`는 장르 표현이라 유지.
- `README.md`·`css/style.css`(섹션 주석)의 코너 이름도 함께 교체. 목록 헤더·곡 화면 헤더·`aria-label`은 `corners.lullaby.title`을 그대로 읽으므로 코드 로직 변경은 없습니다.
- 사전 검사(`python3 scripts/check_sync.py`): **RESULT: PASS** — FAIL 0 · 곡 30/30 · 율동 있는 곡 18곡 · 클립 120종 · 동화 10/10 · WARN 4(레거시 null 그대로).
- 라이브 검증(390×844 모바일 Playwright, `version.json` v3.2.36 반영 60.9초 · md5 5종 라이브=로컬 일치):
  - KO·EN 홈 카드: `꿈나라 동요`/`Dreamland Songs` · 카드 aria `꿈나라 동요, 10곡 포근한 자장가`/`Dreamland Songs, 10 cozy lullabies` · 버전 배지 `v3.2.36`.
  - 목록 화면: 헤더 `꿈나라 동요`/`Dreamland Songs` · view aria `꿈나라 동요 목록`/`Dreamland Songs list` · 10곡.
  - 곡 재생(`stars`): 곡 화면 코너 이름 `꿈나라 동요`/`Dreamland Songs` · aria `꿈나라 동요 포근한 별빛 자장가`/`Dreamland Songs: Cozy Starlight Lullaby` · 재생 정상 · v3.2.35 상태 유지(말풍선 숨김 · `율동|춤|dance|along` 히트 0 · 토글 `🖼️ 그림 보기`↔`🌙 그림 장면 보기`/`🖼️ Picture`↔`🌙 Picture scenes`).
  - `lullaby` 10곡 × KO·EN 전수: 코너 이름 10/10 교체 · `같이 율동해요` 히트 0곡 · 잔류 `자장가 모음|Lullaby Collection` 0건(`KIDS_DATA` 포함) · 신나는 동요 `birthday`의 `같이 율동해요` 말풍선 유지 · 콘솔/페이지 에러 0.
  - 스크린샷 `work/dreamland_rename_v3236/live/shots/` · 리포트 `work/dreamland_rename_v3236/live/report_v3236.json` (변경 전 `work/dreamland_rename_v3236/before/`).
- 버전: `version.json`, `index.html`, `js/app.js`(`DANCE_QV`·`TEACHER_QV = '?v=3.2.36'`), `js/data.js`, `docs/SYNC_SPEC.md`, `templates/sync-template.json`, `scripts/check_sync.py`, `scripts/build_teacher_lipsync.py`, `README.md`. 가사·음원·컷 클립·다른 코너 불변.

## v3.2.35 변경 — 🌙 자장가 코너 '같이 율동해요' 안내 말풍선·배지 제거 (자장가 한정)
- 불보라님 지적(2026-12-27 10:19): "자장가 모음에서 맨 처음에 시작할 때 같이 율동해요라는 자막은 자장가랑 어울리지 않잖아. 그거 빼줘."
- `js/app.js`: `isLullabyCorner()`(`state.songCorner === 'lullaby'`) 분기 추가 — 자장가 곡에서는 시작 안내 말풍선(`준비됐나요? 같이 율동해요!` KO / `Ready? Let’s dance together!` EN)과 💃 배지·`지금 율동 포인트` aria를 띄우지 않습니다. 자장가에서는 말풍선을 통째로 숨기고 내용·dataset도 비워 다른 코너에서 돌아왔을 때 정상 복원됩니다(교차 전환 시험 완료). 그림 장면 컷 재생(`dance.cues`·`danceVideo`·`is-dance`)과 `그림 보기` 토글은 자장가에서도 그대로입니다.
- `js/data.js` i18n에 자장가 전용 4키 추가: `lull.showScene`(🌙 그림 장면 보기 / 🌙 Picture scenes) · `lull.hideAria`(영상 대신 그림 한 장으로 보기 / Show the still picture instead of the picture scenes) · `lull.showAria`(가사에 맞춘 그림 장면 보기 / Show the picture scenes that follow the lyrics) · `lull.onToast`(🌙 가사에 맞춰 그림 장면을 보여 줘요! / 🌙 Showing the picture scenes along with the lyrics!). 자장가에서 `그림 보기` 토글·토스트가 `💃 율동 보기`·`율동 영상`·`Dance` 문구를 쓰지 않도록 분기했습니다.
- 신나는 동요(`birthday`)의 기존 `같이 율동해요` 말풍선·💃 배지·토글(`💃 율동 보기`/`💃 Dance`)·토스트는 그대로 유지됨을 확인했습니다(안전동요는 같은 `dance.*` 경로 그대로).
- 사전 검사(`python3 scripts/check_sync.py`): **RESULT: PASS** — FAIL 0 · 곡 30/30 · 율동 있는 곡 18곡 · 클립 120종 · 동화 10/10 · WARN 4(레거시 null 그대로).
- 로컬·라이브 검증(390×844 모바일 Playwright, `version.json` v3.2.35 반영 57.1초):
  - 자장가 10곡 × KO·EN 시작 화면 전수: `율동|춤|dance|along` 히트 **0곡**(보이는 글자·숨은 DOM·aria/title/alt 모두 0) · 말풍선 `hidden=true` · 토글 `🖼️ 그림 보기`/`🖼️ Picture`(aria에 율동·dance 없음).
  - `stars`·`waves`·`sleeptight` KO·EN 재생 중(≥2.2초): 말풍선 숨김 유지·히트 0 · 그림 장면 컷 정상 재생(`is-dance=true`) · 토글 끄기 → `🌙 그림 장면 보기`/`🌙 Picture scenes`·토스트 `🖼️ 그림으로 보기로 바꿨어요`/`🖼️ Showing the picture now` · 다시 켜기 → 토스트 `🌙 가사에 맞춰 그림 장면을 보여 줘요!`/`🌙 Showing the picture scenes along with the lyrics!` — 전부 히트 0.
  - 신나는 동요 `birthday` KO·EN: 시작 말풍선 `준비됐나요? 같이 율동해요!`/`Ready? Let’s dance together!`(💃 배지) · 토글 `💃 율동 보기`/`💃 Dance` · 토스트 그대로 유지.
  - 콘솔/페이지 에러 0 · md5 5종(`index.html`·`version.json`·`js/app.js`·`js/data.js`·`css/style.css`) 라이브=로컬 일치.
  - 스크린샷 `work/lullaby_no_dance_v3235/live/shots/` · 리포트 `work/lullaby_no_dance_v3235/live/report_v3235.json` (변경 전 `work/lullaby_no_dance_v3235/before/`).
- 버전: `version.json`, `index.html`, `js/app.js`(`DANCE_QV`·`TEACHER_QV = '?v=3.2.35'`), `js/data.js`, `docs/SYNC_SPEC.md`, `templates/sync-template.json`, `scripts/check_sync.py`, `scripts/build_teacher_lipsync.py`, `README.md`. 가사·음원·컷 클립·다른 코너 불변.

## v3.2.34 변경 — 🚀✨🌊 남은 3곡(`space`·`stars`·`waves`) 6컷 재제작·연결 + 정밀 싱크 + 🌈 `rainbow` '파란 하늘 남색 바다' 컷 분리(rainbow_7)
- **남은 3곡**(v3.2.30 롤백 5곡 중 `birthday`·`rainbow` 완료분 제외)을 v3.2.33 `rainbow`와 같은 파이프라인으로 완성했습니다: 기준 1장 새 생성 + `images --edit` 5컷 파생(의상·얼굴·배경·화풍 통일), 5항목 확대 검수 PASS, 보컬 스템 실측 정밀 싱크(`times`·`timesEn`·`lineEnds`·`lineEndsEn`·`wordTimes`·`wordTimesEn`), 390×844 라이브 실시간 검증.
- **`space`(반짝반짝 우주 로켓, 16줄)** — 기준 c1 + 편집 5컷(호출 **7회**: 기준 1 + 편집 5 + c4 행성 얼굴 재생성 1): c1 로켓 발사·손가락으로 가리킴 · c2 별들 사이 비행·달 · c3 은하수(은하수 건너서) · c4 지구+행성 친구에게 손 흔들기 · c5 토성 고리+빨간 화성 · c6 달 표면 깡충깡충 점프. 주인공: 갈색 단발 여자아이 · 흰 우주복(하늘색 넥링·장갑·부츠·별 패치, 글자 0). `cues` 16개(0·1→1, 2·3→2, 4·5→3, 6·7→4, 8·9→5, 10·11→6, 12·13→3, 14·15→4).
- **`stars`(포근한 별빛 자장가, 12줄)** — 기준 c1 + 편집 5컷(호출 **6회**): c1 창가에서 별빛 보기(달님이 웃음) · c2 창밖 꿈나라 배·자장가 바람 · c3 잠이 든 아이(별님·달님이 지켜봄) · c4 엎드려 곰인형과 꿈(두 눈 또렷) · c5 손을 뻗어 작은 별 잡기 · c6 이불 덮고 잘 자요. 같은 침실·연둣빛 별잠옷·창밖 밤하늘 유지. **잠드는 대목(c3·c6)만 평온하게 감은 눈(수면 연출), 나머지 4컷과 `space` 전 컷은 두 눈 또렷**(2026-12-27 09:2x 불보라님 기준 확인). `cues` 12개(2줄/컷).
- **`waves`(파도 소리 꿈나라, 12줄)** — 기준 c1 + 편집 5컷(호출 **6회**): c1 달빛 모래사장 파도 · c2 꿈나라 돛배 · c3 모래에 앉아 바람·파도 자장가 듣기 · c4 고래 등에 기대어 잠(깊은 꿈·감은 눈) · c5 별똥별+노래하는 조개(음표) · c6 아침 해와 작별 인사. 노란 별잠옷 아이로 전 컷 통일(기존 풍경만 있던 컷을 주인공 연속성 있게 재제작). `cues` 12개(2줄/컷).
- **`rainbow` 컷 분리**(불보라님 09:21 지적: "파란 하늘 남색 바다인데 포도는 왜 들고 있어?") — `dance.cues[2]`「파란 하늘 남색 바다」→ **`rainbow_7`**(기준 c3에서 `images --edit`로 만든 포도 없는 바다 컷, 파란 하늘·바다·빈손·두 눈 또렷), `dance.cues[3]`「보라 포도 알록달록」→ **`rainbow_2`**(기존 포도 컷 전용). 클립 `dance_rainbow_7.{mp4,webp}` 추가.
- 클립: `assets/dance_{space,stars,waves}_{1..6}.{mp4,webp}` 36개 교체 + `dance_rainbow_7.{mp4,webp}` — 무음 4초·720×406·24fps·96프레임·H.264 yuv420p + 포스터 webp(같은 흔들림 궤적). `danceClips` 101 → **120종**, 율동 있는 곡 15 → **18곡**.
- **정밀 싱크 실측**(MDX `Kim_Vocal_2` 보컬 스템 16kHz · −32/−36dB 엔벨로프 · Whisper small 단어 정렬 + 에너지 딥): 기존 `times` 대비 **space** KO 평균 160ms·최대 960ms / EN 332ms·790ms, **stars** KO 66ms·250ms / EN 347ms·710ms, **waves** KO 302ms·1010ms / EN 784ms·1350ms 빨라 전면 교체. `lineEnds`·`wordTimes` 3곡 2개 언어 기록(waves KO 10~12번 줄은 한국어 음원에 실제로 안 불리는 레거시 null 유지 — `lineEnds`·`wordTimes`도 null). `scripts/check_sync.py` 정밀 검산이 이 레거시 null 줄을 허용하도록 보강(그 줄의 `lineEnds`·`wordTimes`는 반드시 null).
- 사전 검사(`python3 scripts/check_sync.py`): **RESULT: PASS** — FAIL 0 · 곡 30/30 · 율동 있는 곡 18곡 · 클립 120종 · 동화 10/10 · 정밀 싱크 5곡(space·stars·waves·rainbow·birthday)×2언어 검산 통과 · WARN 4(레거시 null 그대로).
- 라이브 검증(`https://kids.hancum.com/` v3.2.34, 390×844, 1배속 실시간, 8회):
  | 곡/언어 | 샘플 | 줄 전환 지연(중앙/최대) | 스윕 오차 최대(중앙) | (참고) 등속 방식 최대 | 컷 순서 · 불일치 | 에러 |
  |---|---|---|---|---|---|---|
  | space KO | 3,037 | 12 / 18ms | **0.12%p** (0.02) | 76.0%p | space_1→2→3→4→5→6→3→4 · 0 | 0 |
  | space EN | 3,028 | 11 / 18ms | 2.84%p* (0.02) | 77.2%p | 동일 · 0 | 0 |
  | stars KO | 3,612 | 12 / 15ms | **0.09%p** (0.02) | 62.6%p | stars_1→2→3→4→5→6 · 0 | 0 |
  | stars EN | 3,147 | 14 / 18ms | **0.22%p** (0.02) | 47.6%p | 동일 · 0 | 0 |
  | waves KO | 3,013 | 11 / 18ms | **0.11%p** (0.02) | 43.6%p | waves_1→2→3→4→5 · 0 | 0 |
  | waves EN | 3,121 | 8 / 17ms | **0.30%p** (0.02) | 64.6%p | waves_1→2→3→4→5→6 · 0 | 0 |
  | rainbow KO | 3,029 | 10 / 18ms | **0.09%p** (0.02) | 62.0%p | rainbow_1→7→2→3→4→5→6→3→4 · 0 | 0 |
  | rainbow EN | 3,044 | 13 / 16ms | 4.51%p* (0.02) | 55.3%p | 동일 · 0 | 0 |
  \* 3,000여 샘플 중 **단어 경계에서 모니터 rAF가 앱 갱신보다 한 프레임 먼저 읽힌 1건**(1글자≈2.8~4.5%p) — 다음 프레임에 정상(그 외 전 샘플 <1%p, 중앙 0.02%p, 스윕이 단어 목표보다 앞선 최대 +0.06~0.07%p=리드 0.05초분). 클립 미재생 0줄 · action 불일치 0 · 콘솔/페이지/HTTP 에러 0(인트로 영상 건너뛰기 ERR_ABORTED 무해 1건) · md5 44종 라이브=로컬 일치. `waves` KO는 레거시 null 10~12번 줄이 안 불리므로 9줄 전환(waves_1..5)·`waves_6`은 EN에서만 표시.
- 라이브 화면 캡처로 확인: `rainbow` 「파란 하늘 남색 바다」 줄 = 포도 없는 `rainbow_7`, 「보라 포도 알록달록」 줄 = 포도 든 `rainbow_2`(KO·EN). 스크린샷 `work/kids_batch3_v3234/live/shots/` · 리포트 `live/report_v3234_{space,stars,waves,rainbow}.json` · 최종 시트 `sheets/final_{space,stars,waves}.png`·`sheets/final_rainbow_v3234.png` · 상세 `work/kids_batch3_v3234/RESULT.md`.
- 버전: `version.json`, `index.html`, `js/app.js`(`DANCE_QV`·`TEACHER_QV = '?v=3.2.34'`), `js/data.js`, `docs/SYNC_SPEC.md`, `templates/sync-template.json`, `scripts/check_sync.py`, `scripts/build_teacher_lipsync.py`, `README.md`. 가사(`sections`)·음원·다른 곡 불변.

## v3.2.33 변경 — 🎨 카라오케 스윕 정밀 싱크(원인=CSS 스윕 폭) + 🌈 `rainbow` 6컷 재제작·연결
- **원인**: 불보라님 영상(`attachments/2026-12-26/32227-*.mp4`, 12.6초, 곡 0:07~0:19)을 4fps 프레임으로 분석해 실제 색칠률을 픽셀 측정한 결과, 화면 색칠률 = 앱 공식 k ÷ (글자 폭/블록 폭)과 소수점까지 일치했습니다(줄 4 「소원을 빌어요」 k=13.2% → 47.1%, 1/0.281=3.56배). `css/style.css`의 `.line-main{display:block}` 때문에 `--ly-p` %가 글자 폭이 아니라 줄 전체 블록 폭 기준이라 짧은 줄은 28~44% 시점에 이미 100%가 됐습니다 → `display:inline-block; max-width:100%` 로 수정(48자 긴 영어 줄은 `is-long` `.9em`으로 한 줄에 맞춤).
- **`js/app.js` 선택형 정밀 싱크(하위 호환)**: `updateLyricSweep()`에 `wordTimes[i]=[[c0,c1,t0,t1],...]`(단어가 들리는 동안만 c0→c1을 t0→t1에 맞춰 칠하고 단어 사이는 멈춤) → `lineEnds[i]`(실제 가창 끝에서 100%, 다음 줄 시작까지 유지) → 기존 `times[i]`→`times[i+1]` 등속 순으로 적용. `sweepPctByWords()`·`songSweepMetaOf()` 추가. 데이터 없는 다른 28곡은 코드 경로 동일.
- **실측**(MDX `Kim_Vocal_2` 보컬 스템 16kHz · 10ms 에너지 엔벨로프 −32 dB 문구/−36 dB 줄 경계 · Whisper 단어 정렬 + 에너지 딥 스냅): **rainbow** 기존 `times`/`timesEn`이 실제 가창보다 KO 평균 162.5ms·최대 560ms, EN 평균 386.2ms·최대 1080ms 빨라 전면 교체. **birthday**는 v3.2.32 값과 평균 11.2ms(KO)/13.8ms(EN) 차이(4번 줄 60ms·150ms만 딥 분할로 조정). 두 곡 모두 `times`·`timesEn`·`lineEnds`·`lineEndsEn`·`wordTimes`·`wordTimesEn` 기록.
- **`rainbow` 6컷 재제작**: 기준 1장 c3 새 생성(5살 아이 · 갈색 단발 · 하늘색 줄무늬 티 · 코랄 반바지 · 흰 운동화 · 이젤에 7색 무지개 그리기 · 수채화) + `images --edit` 5컷 파생(c1 딸기·귤·바나나·초록 잎 바구니 / c2 파란 하늘·남색 바다·보라 포도 / c4 7색 무지개 다리 건너기 / c5 크레파스 칠하고 손끝으로 물감 찍기 / c6 무지개 아래 세 아이 함께 웃음). 5항목 확대 검수 전부 PASS · 호출 6회.
- 클립: `assets/dance_rainbow_{1..6}.{mp4,webp}`(무음 4초·720×406·24fps·96프레임·H.264 yuv420p + 포스터 webp, 같은 흔들림 궤적). `dance.cues` 16개(0·1→1 · 2·3→2 · 4·5→3 · 6·7→4 · 8·9→5 · 10·11→6 · 12·13→3 · 14·15→4) · `danceClips` rainbow_1..6 추가(**95→101종**).
- `scripts/check_sync.py` [2]에 `lineEnds`/`wordTimes` 검산 추가(길이·단조·경계 일치) · `docs/SYNC_SPEC.md`·`templates/sync-template.json` 갱신.
- 버전: `version.json`, `index.html`, `js/app.js`(`DANCE_QV`·`TEACHER_QV = '?v=3.2.33'`), `js/data.js`, `docs/SYNC_SPEC.md`, `templates/sync-template.json`, `scripts/check_sync.py`, `scripts/build_teacher_lipsync.py`, `README.md`. 가사(`sections`)·음원·다른 곡 불변.
- 사전 검사(`python3 scripts/check_sync.py`): **RESULT: PASS** — FAIL 0 · 곡 30/30 · 율동 있는 곡 15곡 · 클립 101종 · 동화 10/10 · 정밀 싱크 rainbow·birthday 2개 언어 검산 통과 · WARN 4(레거시 null).
- 라이브 검증(`https://kids.hancum.com/` v3.2.33, 390×844, 1배속 실시간): **birthday KO/EN·rainbow KO/EN 4회** 완주 · 줄 전환 지연 중앙 10~12ms·최대 19ms · **스윕 오차 최대 0.12~0.36%p**(같은 샘플을 v3.2.32 등속 방식으로 계산하면 50~70%p) · 앞서감 최대 +0.05~0.06%p(=리드 0.05초) · 컷 순서 `rainbow_1→2→3→4→5→6→3→4`·`birthday_1→2→7→3→4→5→6→3→4` 불일치 0 · 클립 미재생 0줄 · 콘솔/페이지/HTTP 에러 0(인트로 영상 ERR_ABORTED 무해 2건) · md5 birthday 20종·rainbow 20종+코드/문서 라이브=로컬 일치. 스크린샷 `work/rainbow_v3233/live/shots/` · 리포트 `work/rainbow_v3233/live/report_v3233_{birthday,rainbow}.json` · 전↔후 표 `work/rainbow_v3233/sync/tables_v3233.json` · 영상 구간 비교 `sync/video_window_compare.json` · 최종 6컷 시트 `work/rainbow_v3233/sheets/final_rainbow_v3233.png`.

## v3.2.32 변경 — 🎂 `birthday`(생일 축하해!) 가사 스윕 싱크 보정 + 「소원을 빌어요」 손 모으기 컷(birthday_7) 분리
- 불보라님이 `v3.2.31` 라이브를 폰으로 녹화해 주신 12.6초 영상(`attachments/2026-12-26/32227-*.mp4`)을 분석했습니다. 영상 속 재생 시각(0:07~0:19)은 `audio.currentTime`과 정확히 일치(녹화 오디오 ↔ KO 음원 샘플 오프셋 오차 0)했고, 화면의 클립 전환도 `times[i] − 0.05`에서 일어나고 있었습니다 → **공통 로직(`js/app.js` `lyricIndexAt`/`updateLyricSweep`, `LYRIC_LEAD=0.05`)은 정상이고, `birthday`의 `times`·`timesEn` 데이터가 원인**이었습니다.
- **실측 방법**: KO/EN `fun_birthday.mp3`를 보컬 스템으로 분리(MDX `Kim_Vocal_2`, 16kHz)한 뒤 10ms 에너지 엔벨로프(−36 dB 교차)로 16줄의 실제 목소리 시작을 측정, Whisper(small) 단어 시각으로 교차 확인.
- **KO `times`**: 4줄이 실제 가창보다 크게 빨랐습니다 — 2번 줄 「생일 축하 노래 불러요」 7.70→**8.59**(−0.89초), 4번 줄 「소원을 빌어요」 13.70→**13.86**, 8번 줄 「다 같이 웃어요」 23.78→**24.92**(−1.14초), 16번 줄 「다 같이 웃어요」 45.32→**46.24**(−0.92초). 나머지 12줄은 실측과 ±20ms 이내라 그대로 두었습니다(0.02~0.03초 미세 조정 4줄 포함). 잘못된 4개 값은 옛 Whisper 단어 시각과 정확히 같아(7.70·23.78·45.32) 그때 정렬 오차가 그대로 남은 것으로 확인됐습니다. **평균 |오차| 197.5ms → 0ms, 최대 1140ms → 0ms.**
- **EN `timesEn`**: 16줄 전부가 실제보다 0.04~1.04초 빨랐습니다(예: 1번 줄 4.54→**5.57**, 4번 줄 13.14→**13.36**, 9번 줄 25.60→**26.64**, 15번 줄 41.26→**42.18**). 실측값으로 16줄 전면 교체 — **평균 |오차| 495.6ms → 0ms, 최대 1040ms → 0ms.**
- 이제 가사 줄 전환·카라오케 색 스윕·율동 클립 전환은 모두 `실제 목소리 시작 − 0.05초`에서 시작합니다(노래보다 먼저 색깔이 지나가는 구간 없음).
- **「하나 둘 셋 후후 불고」 ↔ 「소원을 빌어요」 컷 분리**: `dance.cues[2]`(하나 둘 셋 후후 불고)=`birthday_2`(케이크 앞 `오~` 후후 불기) 유지, `dance.cues[3]`(소원을 빌어요)=`birthday_7`(새 컷). `birthday_2` 라벨도 "하나 둘 셋 후후 / Blow, blow"로 맞췄습니다.
- **새 컷 `c7`(`birthday_7`)**: `c2` 기준 이미지 1장을 `images --edit` **1회**로 편집 — 같은 아이(파란 보석 금 왕관·노란 꽃무늬 티·갈색 단발·청록 배경/풍선·테이블 위 촛불 케이크 그대로), **두 손을 가슴 앞에 포개어 모으고 소원을 비는 자세**, 두 눈 크게 뜸(실눈 0)·다문 미소(입 '오' 아님)·연기 0·글자 0. 검수 5항목 PASS(확대 크롭 `work/birthday_v3232/zoom/c7_head.png`·`c7_hands_tight.png`·`c7_hands.png`).
- **새 클립**: `assets/dance_birthday_7.{mp4,webp}` — 기존 birthday 클립과 같은 규격(무음 4초 루프·720×406·24fps·96프레임 H.264 yuv420p + 포스터 webp)과 같은 흔들림 궤적(crop 970×546, x=33+19sin(2πn/96), y=19+10sin(4πn/96)).
- 컷 매핑(16줄): 0·1 `birthday_1` · 2 `birthday_2` · **3 `birthday_7`** · 4·5 `birthday_3` · 6·7 `birthday_4` · 8·9 `birthday_5` · 10·11 `birthday_6` · 12·13 `birthday_3` · 14·15 `birthday_4`.
- `js/data.js`: `version 3.2.32`, `birthday.times`·`timesEn` 교체, `dance.cues[3].action` → `birthday_7`, `danceClips`에 `birthday_7` 추가(94 → **95종**). 가사(`sections`)·음원·다른 곡 불변.
- 버전: `version.json`, `index.html`, `js/app.js`(`DANCE_QV`·`TEACHER_QV = '?v=3.2.32'`), `js/data.js`, `templates/sync-template.json`, `docs/SYNC_SPEC.md`, `scripts/check_sync.py`, `scripts/build_teacher_lipsync.py`, `README.md`.
- 사전 검사(`python3 scripts/check_sync.py`): **RESULT: PASS** — 치명 오류 0 · 곡 30/30 PASS · 율동 있는 곡 14곡(cues 1:1 · 클립 파일 OK) · 클립 95종 · 동화 10/10 PASS · 레거시 null 10개 WARN 4곡 그대로.
- 라이브 검증: Playwright 390×844 모바일에서 라이브 `https://kids.hancum.com/`의 `birthday`를 한국어·영어 모드로 1배속 실시간 재생(KO 3,010샘플 · EN 3,011샘플, `version.json` v3.2.32 반영 대기 52.7s). 줄 전환 KO·EN 각 16회 +2~+20ms(중앙값 8ms) · 스윕 최대 1.354%p(KO)·0.975%p(EN) · 컷 전환 순서 `birthday_1→2→7→3→4→5→6→3→4` 불일치 0프레임 · 클립 미재생 줄 0 · 콘솔/페이지 에러 0 · HTTP 4xx/5xx 0 · md5 20종 라이브=로컬 일치(KO 실행의 인트로 영상 건너뛰기 `ERR_ABORTED` 1건은 무해). 실제 줄 전환 시각은 측정 보컬 온셋보다 **33~48ms 이전**(설계 `LYRIC_LEAD` 0.05초) — KO 컷 전환 `birthday_2@11.199`(보컬 11.24) → `birthday_7@13.816`(13.86) → `birthday_3@16.199`(16.24). 스크린샷 `work/birthday_v3232/live/shots/` · 리포트 `work/birthday_v3232/live/live_report_v3232_birthday.json` · 측정표 `work/birthday_v3232/sync_measure_v3232.json` · 최종 7컷 시트 `work/birthday_v3232/sheets/final_birthday_v3232.png`.

## v3.2.31 변경 — 🎂 신나는 동요 `birthday`(생일 축하해!) 6컷 율동 재제작·재연결 (움직이는 곡 13곡 → 14곡)
- v3.2.30 롤백으로 정지 화면이던 `birthday`에 **6컷을 새로 만들어** 기존과 같은 `dance.cues`(16줄 1:1) + `danceClips`(`birthday_1..6`) 규격으로 다시 연결했습니다.
- 제작 방식: 합격한 `c3`(**v1.2.7 `vb2 c6`** 원본 — 갈색 단발·파란 보석 금 왕관·노란 꽃무늬 반팔 티·청록 수채화 배경·풍선·색종이·두 눈 활짝) 1장을 기준으로, 나머지 5컷(`c1`·`c2`·`c4`·`c5`·`c6`)을 **이미지 편집(`images --edit`)으로 그 1장에서 파생**했습니다(불보라님 선택지 1, 2026-12-26). `c3`는 원본 파일 그대로(md5 동일) 재사용.
- 컷별 장면: `c1` 촛불 켜진 케이크를 두 손으로 들고 노래하듯 활짝 웃음 · `c2` 케이크 앞에서 입을 `오~` 내밀고 촛불을 부는 장면(불꽃·연기, 두 눈 또렷) · `c3` `vb2 c6` 원본 그대로(오늘의 주인공) · `c4` 기준 아이(가운데, 왕관 1명) + 서로 다른 친구 3명(파란 티 남자아이·분홍 티 양갈래 여자아이·민트 티 남자아이)이 다 같이 박수 · `c5` 열린 리본 선물 상자(곰인형·색종이) 옆에서 포크로 케이크 한 입을 입가에 가져감 · `c6` `c4`와 같은 친구 3명과 손 흔들며 다 같이 웃음.
- 검수 5항목 **6/6 PASS**: ① 가사↔장면 1:1 ② 주인공 1명만 파란 보석 금 왕관 + 노란 꽃무늬 티·청록 톤 통일 ③ 친구 3명 서로 다른 얼굴·머리·옷(분신 0) ④ 두 눈 다 또렷이 뜸(실눈·눈감음 0) ⑤ 글자 깨짐·동물 귀/꼬리·손가락 왜곡 0.
- 컷 매핑(16줄): 0·1 `birthday_1` · 2·3 `birthday_2` · 4·5 `birthday_3` · 6·7 `birthday_4` · 8·9 `birthday_5` · 10·11 `birthday_6` · 12·13 `birthday_3` · 14·15 `birthday_4`.
- 새 클립 6종: `assets/dance_birthday_1..6.{mp4,webp}` — 기존 클립과 같은 규격(무음·4초 루프·720×406·24fps·H.264 yuv420p mp4 + 포스터 webp). 기존 클립에서 측정한 잔잔한 흔들림 궤적(970×546 크롭, x=33+19sin, y=19+10sin2)을 그대로 적용.
- `js/data.js`: `version 3.2.31`, `birthday`에 `dance.cues` 16개 추가, `danceClips`에 `birthday_*` 6종 추가(총 88 → 94종). 가사(`sections`)·`times`/`timesEn`·음원·다른 곡 불변.
- 버전: `version.json`, `index.html`, `js/app.js`(`DANCE_QV`·`TEACHER_QV = '?v=3.2.31'`), `js/data.js`, `templates/sync-template.json`, `docs/SYNC_SPEC.md`, `scripts/check_sync.py`, `scripts/build_teacher_lipsync.py`, `README.md`.
- 사전 검사(`python3 scripts/check_sync.py`): **RESULT: PASS** — 치명 오류 0 · 곡 30/30 PASS · 율동 있는 곡 14곡(cues 1:1 · 클립 파일 OK) · 클립 94종 · 동화 10/10 PASS · 레거시 null 10개 WARN 4곡 그대로.
- 라이브 검증: Playwright 390×844 모바일에서 라이브 `https://kids.hancum.com/`의 `birthday`를 한국어·영어 모드로 1배속 실시간 재생(KO 3,006샘플 · EN 3,020샘플)했습니다. `version.json` v3.2.31(반영 대기 55.6s) · 줄 전환 KO·EN 각 16회 +3~+18ms(중앙값 11ms) · 스윕 최대 1.089%p(KO)·0.893%p(EN) · 컷 전환 순서 `birthday_1→2→3→4→5→6→3→4` 불일치 0프레임 · 클립 미재생 줄 0 · 콘솔/페이지 에러 0 · HTTP 4xx/5xx 0 · md5 18종 라이브=로컬 일치(KO 실행의 인트로 영상 건너뛰기 `ERR_ABORTED` 1건은 무해) · 스크린샷 `work/kids_birthday_edit_v3231/live/shots/`. 최종 6컷 시트 `work/kids_birthday_edit_v3231/sheets/final_birthday_v3231.png`.

## v3.2.30 변경 — ⏪ 신규 5곡(`birthday`·`stars`·`space`·`rainbow`·`waves`) 6컷 율동 롤백 → 정지 화면 복구 (움직이는 곡 18곡 → 13곡)
- v3.2.25~v3.2.29로 새로 붙인 5곡 30컷을 전수 재검수(`work/kids_reaudit_v3229/AUDIT.md`)한 결과, 가사 1:1·의상 연속성·인원 수·표정 기준에 미달했습니다(`birthday` 0/6, `rainbow` 2/6, `space` 1/6, `stars` 2/6, `waves` 3/6). 불보라님 결정(2026-12-26 21:22, 선택지 1)에 따라 5곡을 즉시 정지 화면(표지+가사)으로 롤백했습니다.
- `js/data.js`: `birthday`·`stars`·`space`·`rainbow`·`waves` 5곡의 `dance.cues` 블록을 삭제하고, `danceClips`의 `birthday_*`·`stars_*`·`space_*`·`rainbow_*`·`waves_*` 30종 참조를 삭제했습니다(클립 118종 → 88종). 클립 파일 `assets/dance_{birthday,stars,space,rainbow,waves}_{1..6}.{mp4,webp}`은 추후 재제작용으로 남겨 두고 참조만 해제했습니다.
- 불변: 가사(`sections`)·`times`/`timesEn`·음원·합격한 13곡(`handwash`·`toothbrush`·`seatbelt`·`road`·`mealtime`·`funsong`·`dino`·`frog`·`cloudblanket`·`forest`·`momhug`·`firefly`·`sleeptight`)의 율동은 손대지 않았습니다.
- **재검수 기준 강화(AUDIT.md §5)**: 다음 배포부터 컷별 검수표 5항목 — ① 가사↔장면 명사·동작 1:1 ② 기준 컷 대비 옷·카라·리본·왕관·머리·배경 연속성 ③ `다 같이`/`친구들`/`모두 함께` 가사는 2명 이상 ④ 의도 외 눈 감김·윙크·무표정·어색한 손 ⑤ 동물 귀/꼬리·위험 행동·배 노출·가짜 글자 — 을 모두 통과해야 배포합니다. "약함 메모"는 PASS가 아니며, 한 곡은 한 배치에서 만들고 인물 컷은 `anchor_mode: "none"`을 쓰지 않습니다.
- `version.json` **3.2.30**, `index.html`, `js/app.js`(`DANCE_QV`·`TEACHER_QV = '?v=3.2.30'`), `js/data.js`, `templates/sync-template.json`, `docs/SYNC_SPEC.md`, `scripts/check_sync.py`, `scripts/build_teacher_lipsync.py`, `README.md`.
- 사전 검사(`python3 scripts/check_sync.py`): **RESULT: PASS** — 치명 오류 0 · 곡 30/30 PASS · 율동 있는 곡 13곡 · 클립 88종 · 동화 10/10 PASS · 레거시 null 10개 WARN 4곡 그대로.
- 라이브 검증: Playwright 390×844 모바일에서 라이브 `https://kids.hancum.com/` (`version.json` v3.2.30, 반영 대기 52s)의 5곡 `birthday`·`rainbow`·`space`·`stars`·`waves`를 열어 정지 화면(표지+가사, `danceVideo`·`danceToggle` 숨김, `is-dance` 0, 율동 클립 요청 0)을 확인했고, 합격 13곡 표본 2곡(`frog`·`firefly`)은 율동 클립(`frog_1`·`lull_firefly_1`)이 그대로 재생됐습니다. 콘솔/페이지 에러 0 · HTTP 4xx/5xx 0 · md5 5종 라이브=로컬 일치 · 스크린샷 `work/kids_rollback_v3230/report_live/shots/`.

## v3.2.29 변경 — 🌊 자장가 `waves`(파도 소리 꿈나라)에 6컷 수채화 컷 시퀀스 연결 (움직이는 곡 17곡 → 18곡)
- 무료 집 PC GPU `/flipbook/ v1.2.6`으로 만든 자장가 `waves`(파도 소리 꿈나라) 6컷을 라이브에 연결했습니다. 기존과 같은 `dance.cues` + `danceClips` 클립 규격으로, 6컷이 가사 2줄당 1컷씩 가사 줄 전환과 같은 프레임에 바뀝니다(12줄 cues 1:1, `python3 scripts/check_sync.py` PASS — 한국어 레거시 null 10~12번 줄은 그대로, 영어는 12줄 모두 표시).
- v1.2.6 신규 **컷별 독립 앵커(`anchor_mode: "none"`)**로, 지난 v1.2.5에서 미표현이던 컷2 '꿈나라 배'(달빛 바다 위 돛배)·컷4 '고래 등'(달빛 바다에 떠오른 고래 등)·컷5 '별똥별'(은하수에 떨어지는 별똥별)을 새로 만들고, 컷1·3·6은 기존 합격 파도 컷을 그대로 사용했습니다.
- 컷 매핑(12줄 → 2줄/컷): 0·1 `waves_1`(사알랑 사알랑 파도 소리 / 모래사장 쓸어 주고) · 2·3 `waves_2`(달빛이 반짝이는 바다 위로 / 꿈나라 배가 떠요) · 4·5 `waves_3`(파도 소리 자장가 / 살랑살랑 불어와) · 6·7 `waves_4`(고래 등에 기대어서 / 깊은 꿈을 꿔요) · 8·9 `waves_5`(별똥별 하나 둘 떨어지고 / 조개가 노래해요) · 10·11 `waves_6`(내일 아침 해가 뜨면 / 또 만나요 바다).
- 새 클립 6종: `assets/dance_waves_1..6.{mp4,webp}` — 기존 클립과 같은 규격(무음·4초 루프·720×406·24fps·H.264 yuv420p mp4 + 포스터 webp).
- 6대 안전·상식·가사 일치 검수 **6/6 PASS**: 사람 아이·동물 부위 부착·기형 생물·글자·검은 띠 0, 위험 장면 없음. (약함 메모: 컷4는 아기자기한 '고래 등'만 보이고 아이가 기대는 모습은 없음, 컷5는 별똥별 중심으로 조개는 미표현.)
- `js/data.js`: `version 3.2.29`, `waves`에 `dance.cues` 12개 추가, `danceClips`에 `waves_*` 6종 추가(총 118종). 가사(`sections`)·`times`/`timesEn`·음원·다른 곡 불변.
- 버전: `version.json`, `index.html`, `js/app.js`(`DANCE_QV`·`TEACHER_QV = '?v=3.2.29'`), `js/data.js`, `templates/sync-template.json`, `docs/SYNC_SPEC.md`, `scripts/check_sync.py`, `scripts/build_teacher_lipsync.py`, `README.md`.
- 사전 검사(`python3 scripts/check_sync.py`): **RESULT: PASS** — 치명 오류 0 · 곡 30/30 PASS · 율동 있는 곡 18곡(cues 1:1 · 클립 파일 OK) · 클립 118종 · 동화 10/10 PASS · 레거시 null 10개 WARN 4곡 그대로.
- 라이브 검증: Playwright 390×844 모바일에서 라이브 `https://kids.hancum.com/`의 `waves`를 한국어·영어 모드로 1배속 실시간 재생(KO 2,963샘플 · EN 3,075샘플)했습니다. `version.json` v3.2.29(반영 대기 56.8s) · 줄 전환 KO 9회(레거시 null 10~12번 줄 제외) +4~+19ms, EN 12회 +3~+17ms · 스윕 최대 1.071%p(KO)·0.77%p(EN) · 컷 전환 순서 KO `waves_1→2→3→4→5` · EN `waves_1→2→3→4→5→6` 불일치 0프레임 · 클립 미재생 줄 0 · 콘솔/페이지 에러 0 · HTTP 4xx/5xx 0 · md5 18종 라이브=로컬 일치 · 스크린샷 `work/kids_safety_17songs_v126/reports/v3229/shots/`.

## v3.2.28 변경 — 🌈 신나는 동요 `rainbow`(알록달록 무지개)에 6컷 수채화 컷 시퀀스 연결 (움직이는 곡 16곡 → 17곡)
- 무료 집 PC GPU `/flipbook/ v1.2.6`으로 만든 신나는 동요 `rainbow`(알록달록 무지개) 6컷을 라이브에 연결했습니다. 기존과 같은 `dance.cues` + `danceClips` 클립 규격으로, 6컷이 가사 2줄당 1컷씩(후렴 4줄은 3·4번 컷 반복) 가사 줄 전환과 같은 프레임에 바뀝니다(16줄 cues 1:1, `python3 scripts/check_sync.py` PASS).
- v1.2.6 신규 **컷별 독립 앵커(`anchor_mode: "none"`)**로 컷마다 장면을 독립 구성했습니다: 컷1 딸기·귤·바나나·초록 잎 바구니(무지개), 컷2 파란 하늘·남색 바다·보라 포도, 컷3 무지개 아래 하늘(손으로 그려요), 컷4 무지개빛 아치 다리, 컷5 물감 팔레트로 무지개 칠하기, 컷6 양팔 들고 무지개 아래 미소. 지난 v1.2.5에서 문제였던 하늘 분신술(같은 아이 2명)·가방끈을 없앴습니다.
- 컷 매핑(16줄): 0·1 `rainbow_1`(빨간 딸기 주황 귤 / 노란 바나나 초록 잎) · 2·3 `rainbow_2`(파란 하늘 남색 바다 / 보라 포도 알록달록) · 4·5 `rainbow_3`(무지개 색깔 놀이 / 손으로 그려 봐요) · 6·7 `rainbow_4`(빨주노초파남보 / 예쁜 다리 건너요) · 8·9 `rainbow_5`(크레파스로 칠하고 / 물감으로 찍어요) · 10·11 `rainbow_6`(무지개가 떴어요 / 모두 함께 웃어요) · 12·13 `rainbow_3` · 14·15 `rainbow_4`.
- 새 클립 6종: `assets/dance_rainbow_1..6.{mp4,webp}` — 기존 클립과 같은 규격(무음·4초 루프·720×406·24fps·H.264 yuv420p mp4 + 포스터 webp).
- 6대 안전·상식·가사 일치 검수 **6/6 PASS**: 하늘 1명(분신 0)·가방끈 0·얼굴 잘림 0·글자 0, 위험물·동물 부위 부착 없음, 금지어 0.
- `js/data.js`: `version 3.2.28`, `rainbow`에 `dance.cues` 16개 추가, `danceClips`에 `rainbow_*` 6종 추가(총 112종). 가사(`sections`)·`times`/`timesEn`·음원·다른 곡 불변.
- 버전: `version.json`, `index.html`, `js/app.js`(`DANCE_QV`·`TEACHER_QV = '?v=3.2.28'`), `js/data.js`, `templates/sync-template.json`, `docs/SYNC_SPEC.md`, `scripts/check_sync.py`, `scripts/build_teacher_lipsync.py`, `README.md`.
- 사전 검사(`python3 scripts/check_sync.py`): **RESULT: PASS** — 치명 오류 0 · 곡 30/30 PASS · 율동 있는 곡 17곡(cues 1:1 · 클립 파일 OK) · 클립 112종 · 동화 10/10 PASS · 레거시 null 10개 WARN 4곡 그대로.
- 라이브 검증: Playwright 390×844 모바일에서 라이브 `https://kids.hancum.com/`의 `rainbow`를 한국어·영어 모드로 1배속 실시간 재생(KO 3,006샘플 · EN 3,037샘플)했습니다. `version.json` v3.2.28(반영 대기 56.8s) · 줄 전환 KO·EN 각 16회 +2~+18ms · 스윕 최대 1.10%p(KO)·1.193%p(EN) · 컷 전환 순서 `rainbow_1→2→3→4→5→6→3→4` 불일치 0프레임 · 클립 미재생 줄 0 · 콘솔/페이지 에러 0 · HTTP 4xx/5xx 0 · md5 18종 라이브=로컬 일치(KO 실행의 인트로 영상 건너뛰기 `ERR_ABORTED` 1건은 무해) · 스크린샷 `work/kids_safety_17songs_v126/reports/v3228/shots/`.

## v3.2.27 변경 — 🚀 신나는 동요 `space`(반짝반짝 우주 로켓)에 6컷 수채화 컷 시퀀스 연결 (움직이는 곡 15곡 → 16곡)
- 무료 집 PC GPU `/flipbook/ v1.2.6`으로 만든 신나는 동요 `space`(반짝반짝 우주 로켓) 6컷을 라이브에 연결했습니다. 기존과 같은 `dance.cues` + `danceClips` 클립 규격으로, 6컷이 가사 2줄당 1컷씩(후렴 4줄은 3·4번 컷 반복) 가사 줄 전환과 같은 프레임에 바뀝니다(16줄 cues 1:1, `python3 scripts/check_sync.py` PASS).
- v1.2.6 신규 **컷별 독립 앵커(`anchor_mode: "none"`)**로 6컷을 각각 독립 생성해, 지난 v1.2.5에서 미표현이던 로켓 발사대(컷1)·별들 사이 로켓 비행(컷2)·지구 손 흔들기(컷4)·토성 고리 행성(컷5)·점프(컷6)를 모두 담았습니다. 우주복 하늘 1명으로 6컷 통일.
- 컷 매핑(16줄): 0·1 `space_1`(우주 로켓 카운트다운 / 다섯 넷 셋 둘 하나 발사!) · 2·3 `space_2`(별들 사이 슝슝 날아 / 달나라로 출발해요) · 4·5 `space_3`(반짝반짝 우주 여행 / 은하수 건너서) · 6·7 `space_4`(행성 친구 손 흔들어 / 지구로 돌아와요) · 8·9 `space_5`(토성 고리 빙글빙글 / 화성은 빨갛게) · 10·11 `space_6`(우주복 입고 깡충깡충 / 달에서 점프 점프) · 12·13 `space_3` · 14·15 `space_4`.
- 새 클립 6종: `assets/dance_space_1..6.{mp4,webp}` — 기존 클립과 같은 규격(무음·4초 루프·720×406·24fps·H.264 yuv420p mp4 + 포스터 webp).
- 6대 안전·상식·가사 일치 검수 **6/6 PASS**: 우주복 하늘 1명(분신 0), 얼굴 잘림 0, 글자 0, 위험물·동물 부위 부착 없음, 금지어 0. (약함 메모: 컷5는 토성 고리가 뚜렷하고 화성은 옅은 분홍빛 행성으로 표현, 컷6 달 표면은 배경에 없고 점프 동작 중심.)
- `js/data.js`: `version 3.2.27`, `space`에 `dance.cues` 16개 추가, `danceClips`에 `space_*` 6종 추가(총 106종). 가사(`sections`)·`times`/`timesEn`·음원·다른 곡 불변.
- 버전: `version.json`, `index.html`, `js/app.js`(`DANCE_QV`·`TEACHER_QV = '?v=3.2.27'`), `js/data.js`, `templates/sync-template.json`, `docs/SYNC_SPEC.md`, `scripts/check_sync.py`, `scripts/build_teacher_lipsync.py`, `README.md`.
- 사전 검사(`python3 scripts/check_sync.py`): **RESULT: PASS** — 치명 오류 0 · 곡 30/30 PASS · 율동 있는 곡 16곡(cues 1:1 · 클립 파일 OK) · 클립 106종 · 동화 10/10 PASS · 레거시 null 10개 WARN 4곡 그대로.
- 라이브 검증: Playwright 390×844 모바일에서 라이브 `https://kids.hancum.com/`의 `space`를 한국어·영어 모드로 1배속 실시간 재생(KO 3,013샘플 · EN 2,997샘플)했습니다. `version.json` v3.2.27 · 줄 전환 KO·EN 각 16회 +2~+19ms · 스윕 최대 0.732%p(KO)·0.582%p(EN) · 컷 전환 순서 `space_1→2→3→4→5→6→3→4` 불일치 0프레임 · 클립 미재생 줄 0 · 콘솔/페이지 에러 0 · HTTP 4xx/5xx 0 · md5 18종 라이브=로컬 일치(KO 실행의 인트로 영상 건너뛰기 `ERR_ABORTED` 1건은 무해) · 스크린샷 `work/kids_safety_17songs_v126/reports/v3227/shots/`.

## v3.2.26 변경 — 🎂 신나는 동요 `birthday`(생일 축하해!)에 6컷 수채화 컷 시퀀스 연결 (움직이는 곡 14곡 → 15곡)
- 무료 집 PC GPU `/flipbook/ v1.2.6`으로 만든 신나는 동요 `birthday`(생일 축하해!) 6컷을 라이브에 연결했습니다. 기존과 같은 `dance.cues` + `danceClips` 클립 규격으로, 6컷이 가사 2줄당 1컷씩(후렴 4줄은 3·4번 컷 반복) 가사 줄 전환과 같은 프레임에 바뀝니다(16줄 cues 1:1, `python3 scripts/check_sync.py` PASS).
- v1.2.6 신규 **컷별 독립 앵커(`anchor_mode: "none"`)**로 6컷을 각각 독립 생성해, 지난 v1.2.5에서 문제였던 하늘 분신술(같은 아이 2명)을 없애고 컷마다 하늘 1명만 나오도록 했습니다. 컷1·2는 촛불 켜진 케이크 장면(케이크 배경 강조), 컷3 왕관, 컷4 박수·풍선, 컷5 선물 상자, 컷6 풍선과 미소.
- 컷 매핑(16줄): 0·1 `birthday_1`(촛불이 반짝반짝 켜졌어요 / 생일 축하 노래 불러요) · 2·3 `birthday_2`(하나 둘 셋 후후 불고 / 소원을 빌어요) · 4·5 `birthday_3`(생일 축하해 축하해 / 오늘의 주인공) · 6·7 `birthday_4`(박수 치고 팡파르 / 다 같이 웃어요) · 8·9 `birthday_5`(선물 상자 활짝 열고 / 케이크 한 입 냠냠) · 10·11 `birthday_6`(친구들아 고마워 / 최고의 생일이야) · 12·13 `birthday_3` · 14·15 `birthday_4`.
- 새 클립 6종: `assets/dance_birthday_1..6.{mp4,webp}` — 기존 클립과 같은 규격(무음·4초 루프·720×406·24fps·H.264 yuv420p mp4 + 포스터 webp).
- 6대 안전·상식·가사 일치 검수 **6/6 PASS**: 하늘 1명(분신 0), 얼굴 잘림 0, 케이크 글자 0, 위험물·동물 부위 부착 없음, 금지어 0.
- `js/data.js`: `version 3.2.26`, `birthday`에 `dance.cues` 16개 추가, `danceClips`에 `birthday_*` 6종 추가(총 100종). 가사(`sections`)·`times`/`timesEn`·음원·다른 곡 불변.
- 버전: `version.json`, `index.html`, `js/app.js`(`DANCE_QV`·`TEACHER_QV = '?v=3.2.26'`), `js/data.js`, `templates/sync-template.json`, `docs/SYNC_SPEC.md`, `scripts/check_sync.py`, `scripts/build_teacher_lipsync.py`, `README.md`.
- 사전 검사(`python3 scripts/check_sync.py`): **RESULT: PASS** — 치명 오류 0 · 곡 30/30 PASS · 율동 있는 곡 15곡(cues 1:1 · 클립 파일 OK) · 클립 100종 · 동화 10/10 PASS · 레거시 null 10개 WARN 4곡 그대로.
- 라이브 검증: Playwright 390×844 모바일에서 라이브 `https://kids.hancum.com/`의 `birthday`를 한국어·영어 모드로 1배속 실시간 재생(KO 2,997샘플 · EN 3,009샘플)했습니다. `version.json` v3.2.26 · 줄 전환 KO·EN 각 16회 +2~+18ms · 스윕 최대 1.08%p(KO)·0.90%p(EN) · 컷 전환 순서 `birthday_1→2→3→4→5→6→3→4` 불일치 0프레임 · 클립 미재생 줄 0 · 콘솔/페이지 에러 0 · HTTP 4xx/5xx 0 · md5 18종 라이브=로컬 일치(KO 실행의 인트로 영상 건너뛰기 `ERR_ABORTED` 1건은 무해) · 스크린샷 `work/kids_safety_17songs_v126/reports/v3226/shots/`.

## v3.2.25 변경 — 🌙 자장가 `stars`(포근한 별빛 자장가)에 6컷 수채화 컷 시퀀스 연결 (움직이는 곡 13곡 → 14곡)
- 무료 집 PC GPU `/flipbook/ v1.2.6`으로 만든 자장가 `stars`(포근한 별빛 자장가) 6컷을 라이브에 연결했습니다. 기존과 같은 `dance.cues` + `danceClips` 클립 규격으로, 6컷이 가사 2줄당 1컷씩 가사 줄 전환과 같은 프레임에 바뀝니다(12줄 cues 1:1, `python3 scripts/check_sync.py` PASS).
- 이전 v1.2.5 시범에서 유일하게 미표현이던 C2 '꿈나라 배'(바람은 자장가를 불러 주고 / 꿈나라 배가 살랑살랑 떠나요)를 v1.2.6 신규 **컷별 독립 앵커**로 다시 만들었습니다(별빛 호수 위 꿈나라 배에 앉은 하늘이 · 컷2 전용 기준 이미지 img2img strength 0.7). 나머지 5컷은 기존 합격 컷을 같은 seed로 재현해 그대로 사용했습니다.
- 컷 매핑(12줄 → 2줄/컷): 0·1 `stars_1`(포근한 밤하늘 별빛이 내려와 / 구름 위 달님이 살며시 웃어요) · 2·3 `stars_2`(바람은 자장가를 불러 주고 / 꿈나라 배가 살랑살랑 떠나요) · 4·5 `stars_3`(자장자장 내 사랑 잠이 들어요 / 별님도 달님도 너를 지켜봐요) · 6·7 `stars_4`(포근한 별빛 속에 꿈을 꾸렴 / 내일 아침 또 만나요) · 8·9 `stars_5`(작은 별 하나 둘 반짝반짝 / 고운 꿈 속으로 데려가요) · 10·11 `stars_6`(자장자장 포근한 밤이 와요 / 내 사랑 잘 자요).
- 새 클립 6종: `assets/dance_stars_1..6.{mp4,webp}` — 기존 클립과 같은 규격(무음·4초 루프·720×406·24fps·H.264 yuv420p mp4 + 포스터 webp).
- 6대 안전·상식·가사 일치 검수 **6/6 PASS**: 별빛 침실의 하늘이(잠옷) 5컷 + 별빛 호수 꿈나라 배 1컷, 신발·위험물·동물 부위 부착·분신술 없음, 금지어 0.
- `js/data.js`: `version 3.2.25`, `stars`에 `dance.cues` 12개 추가, `danceClips`에 `stars_*` 6종 추가(총 94종). 가사(`sections`)·`times`/`timesEn`·음원·다른 곡 불변.
- 버전: `version.json`, `index.html`, `js/app.js`(`DANCE_QV`·`TEACHER_QV = '?v=3.2.25'`), `js/data.js`, `templates/sync-template.json`, `docs/SYNC_SPEC.md`, `scripts/check_sync.py`, `scripts/build_teacher_lipsync.py`, `README.md`.
- 사전 검사(`python3 scripts/check_sync.py`): **RESULT: PASS** — 치명 오류 0 · 곡 30/30 PASS · 율동 있는 곡 14곡(cues 1:1 · 클립 파일 OK) · 클립 94종 · 동화 10/10 PASS · 레거시 null 10개 WARN 4곡 그대로.
- 라이브 검증: Playwright 390×844 모바일에서 라이브 `https://kids.hancum.com/`의 `stars`를 한국어·영어 모드로 1배속 실시간 재생(KO 3,582샘플 · EN 3,107샘플)했습니다. `version.json` v3.2.25(반영 대기 0.0s) · 줄 전환 KO·EN 각 12회 +3~+17ms · 스윕 최대 0.533%p(KO)·0.798%p(EN) · 컷 전환 순서 `stars_1→2→3→4→5→6` 불일치 0프레임 · 클립 미재생 줄 0 · 콘솔/페이지 에러 0 · HTTP 4xx/5xx 0 · 실패 요청 0 · md5 18종 라이브=로컬 일치 · 스크린샷 `work/kids_safety_17songs_v126/reports/v3225/shots/`.

## v3.2.24 변경 — ☁️ 자장가 `cloudblanket`(구름 이불 덮어 줄게)에 6컷 수채화 컷 시퀀스 연결 (움직이는 곡 12곡 → 13곡)
- 무료 집 PC GPU `/flipbook/ v1.2.5`로 만든 자장가 `cloudblanket`(구름 이불 덮어 줄게) 6컷을 라이브에 연결했습니다. 기존과 같은 `dance.cues` + `danceClips` 클립 규격으로, 6컷이 가사 2줄당 1컷씩 가사 줄 전환과 같은 프레임에 바뀝니다(12줄 cues 1:1, `python3 scripts/check_sync.py` PASS — 기존 레거시 null 11번 줄은 그대로).
- 컷 매핑(12줄 → 2줄/컷): 0·1 `cloudblanket_1`(솜사탕 같은 구름 이불 / 하늘에서 소곤소곤 내려와) · 2·3 `cloudblanket_2`(내 어깨를 포근하게 덮어 주고 / 살랑살랑 잠이 와요) · 4·5 `cloudblanket_3`(구름 이불 덮어 줄게 / 걱정 없이 잘 자렴) · 6·7 `cloudblanket_4`(달빛이 노래하고 / 별이 지켜 봐요) · 8·9 `cloudblanket_5`(바람이 커튼을 살짝 걷고 / 꿈나라 문을 열어요) · 10·11 `cloudblanket_6`(엄마의 자장가 따라가면 / 어느새 새근새근).
- 새 클립 6종: `assets/dance_cloudblanket_1..6.{mp4,webp}` — 기존 클립과 같은 규격(무음·4초 루프·720×406·24fps·H.264 yuv420p mp4 + 포스터 webp).
- 6대 안전·상식·가사 일치 검수 **6/6 PASS**: 별과 구름이 가득한 밤 침실·구름 이불·창밖 달·커튼·잠든 하늘이 일관(실내복·신발 없음), 위험물·동물 부위 부착·분신술 없음, 금지어 0.
- `js/data.js`: `version 3.2.24`, `cloudblanket`에 `dance.cues` 12개 추가, `danceClips`에 `cloudblanket_*` 6종 추가(총 88종). 가사(`sections`)·`times`/`timesEn`·음원·다른 곡 불변.
- 버전: `version.json`, `index.html`, `js/app.js`(`DANCE_QV`·`TEACHER_QV = '?v=3.2.24'`), `js/data.js`, `templates/sync-template.json`, `docs/SYNC_SPEC.md`, `scripts/check_sync.py`, `scripts/build_teacher_lipsync.py`, `README.md`.
- 사전 검사(`python3 scripts/check_sync.py`): **RESULT: PASS** — 치명 오류 0 · 곡 30/30 PASS · 율동 있는 곡 13곡(cues 1:1 · 클립 파일 OK) · 클립 88종 · 동화 10/10 PASS · 레거시 null 10개 WARN 4곡 그대로.
- 라이브 검증: Playwright 390×844 모바일에서 라이브 `https://kids.hancum.com/`의 `cloudblanket`를 한국어·영어 모드로 1배속 실시간 재생(KO 2,978샘플 · EN 3,084샘플)했습니다. `version.json` v3.2.24(반영 대기 44.8s) · 줄 전환 KO 11회(레거시 null 11번 줄 제외) +6~+17ms, EN 12회 2~15ms(1번 줄은 기존 `timesEn[0]=0.05` 값 때문에 +653~779ms로 측정됨) · 스윕 최대 2.901%p(KO)·0.87%p(EN) · 컷 전환 순서 `cloudblanket_1→2→3→4→5→6` 불일치 0프레임 · 클립 미재생 줄 0 · 콘솔/페이지 에러 0 · HTTP 4xx/5xx 0 · 실패 요청 0 · 스크린샷 `work/kids_safety_7songs_v125/reports/v3224/shots/`.

## v3.2.23 변경 — 🤱 자장가 `momhug`(엄마 품 토닥토닥)에 6컷 수채화 컷 시퀀스 연결 (움직이는 곡 11곡 → 12곡)
- 무료 집 PC GPU `/flipbook/ v1.2.5`로 만든 자장가 `momhug`(엄마 품 토닥토닥) 6컷을 라이브에 연결했습니다. 기존과 같은 `dance.cues` + `danceClips` 클립 규격으로, 6컷이 가사 2줄당 1컷씩 가사 줄 전환과 같은 프레임에 바뀝니다(12줄 cues 1:1, `python3 scripts/check_sync.py` PASS).
- 컷 매핑(12줄 → 2줄/컷): 0·1 `momhug_1`(엄마 품에 포근히 안겨 / 따뜻하게 토닥여 줘요) · 2·3 `momhug_2`(하루 동안 즐거웠던 일 / 살며시 이야기해요) · 4·5 `momhug_3`(엄마 품 토닥토닥 / 사랑해 우리 아가) · 6·7 `momhug_4`(눈 감고 새근새근 / 좋은 꿈 꾸렴) · 8·9 `momhug_5`(엄마 노래 자장자장 / 방 안 가득 따뜻해요) · 10·11 `momhug_6`(내일 아침 또 안아 줘요 / 꼭 약속해요).
- 새 클립 6종: `assets/dance_momhug_1..6.{mp4,webp}` — 기존 클립과 같은 규격(무음·4초 루프·720×406·24fps·H.264 yuv420p mp4 + 포스터 webp).
- 6대 안전·상식·가사 일치 검수 **6/6 PASS**: 엄마와 하늘이가 달빛 드는 침실에서 함께(포근한 안기·이야기·노래·잠든 모습·또 안아 주기), 전 컷 실내복·신발 없음, 위험물·동물 부위 부착·분신술 없음, 금지어 0.
- `js/data.js`: `version 3.2.23`, `momhug`에 `dance.cues` 12개 추가, `danceClips`에 `momhug_*` 6종 추가(총 82종). 가사(`sections`)·`times`/`timesEn`·음원·다른 곡 불변.
- 버전: `version.json`, `index.html`, `js/app.js`(`DANCE_QV`·`TEACHER_QV = '?v=3.2.23'`), `js/data.js`, `templates/sync-template.json`, `docs/SYNC_SPEC.md`, `scripts/check_sync.py`, `scripts/build_teacher_lipsync.py`, `README.md`.
- 사전 검사(`python3 scripts/check_sync.py`): **RESULT: PASS** — 치명 오류 0 · 곡 30/30 PASS · 율동 있는 곡 12곡(cues 1:1 · 클립 파일 OK) · 클립 82종 · 동화 10/10 PASS · 레거시 null 10개 WARN 4곡 그대로.
- 라이브 검증: Playwright 390×844 모바일에서 라이브 `https://kids.hancum.com/`의 `momhug`를 한국어·영어 모드로 1배속 실시간 재생(KO 3,465샘플 · EN 3,072샘플)했습니다. `version.json` v3.2.23(반영 대기 48.8s) · 줄 전환 12회씩 +3~+18ms(KO 중앙값 11ms) / +2~+17ms(EN 중앙값 13ms) · 스윕 최대 0.661%p(KO)·0.657%p(EN) · 컷 전환 순서 `momhug_1→2→3→4→5→6` 불일치 0프레임 · 클립 미재생 줄 0 · 콘솔/페이지 에러 0 · HTTP 4xx/5xx 0 (인트로 영상 건너뛰기 1건 ERR_ABORTED는 무해) · 스크린샷 `work/kids_safety_7songs_v125/reports/v3223/shots/`.

## v3.2.22 변경 — 🐸 신나는 동요 `frog`(개굴개굴 폴짝)에 6컷 수채화 컷 시퀀스 연결 (움직이는 곡 10곡 → 11곡)
- 무료 집 PC GPU `/flipbook/ v1.2.5`로 만든 신나는 동요 `frog`(개굴개굴 폴짝) 6컷을 라이브에 연결했습니다. 기존과 같은 `dance.cues` + `danceClips` 클립 규격으로, 6컷이 가사 줄 전환과 같은 프레임에 바뀝니다(16줄 cues 1:1, `python3 scripts/check_sync.py` PASS).
- 컷 매핑(16줄 → `[C1,C1,C2,C2,C3,C3,C4,C2,C5,C5,C6,C6,C3,C3,C4,C2]`): 0·1 `frog_1`(비 오는 날 연못가에 / 개구리가 개굴개굴) · 2·3 `frog_2`(연잎 위로 폴짝폴짝 / 춤을 추고 놀아요) · 4·5 `frog_3`(개굴개굴 폴짝폴짝 / 물가에서 신나게) · 6 `frog_4`(손을 모아 헤엄치고) · 7 `frog_2`(높이 높이 점프) · 8·9 `frog_5`(빗방울이 톡톡톡 / 우산 위에 촉촉) · 10·11 `frog_6`(개구리도 올챙이도 / 다 같이 노래해요) · 12~15(후렴) → `frog_3`·`frog_4`·`frog_2` 재사용.
- 새 클립 6종: `assets/dance_frog_1..6.{mp4,webp}` — 기존 클립과 같은 규격(무음·4초 루프·720×406·24fps·H.264 yuv420p mp4 + 포스터 webp).
- 6대 안전·상식·가사 일치 검수 **6/6 PASS**: 비 오는 연못·연잎 위 초록 개구리 1마리(또는 아기 개구리 동반) 일관 화풍, 연잎 폴짝 점프·개굴개굴·손 모아 헤엄치기·우산 위 빗방울, 위험물·동물 부위 부착·분신술 없음, 금지어 0. (약함 메모: 10·11번 줄의 '올챙이'는 아기 개구리로 표현)
- `js/data.js`: `version 3.2.22`, `frog`에 `dance.cues` 16개 추가, `danceClips`에 `frog_*` 6종 추가(총 76종). 가사(`sections`)·`times`/`timesEn`·음원·다른 곡 불변.
- 버전: `version.json`, `index.html`, `js/app.js`(`DANCE_QV`·`TEACHER_QV = '?v=3.2.22'`), `js/data.js`, `templates/sync-template.json`, `docs/SYNC_SPEC.md`, `scripts/check_sync.py`, `scripts/build_teacher_lipsync.py`, `README.md`.
- 사전 검사(`python3 scripts/check_sync.py`): **RESULT: PASS** — 치명 오류 0 · 곡 30/30 PASS · 율동 있는 곡 11곡(cues 1:1 · 클립 파일 OK) · 클립 76종 · 동화 10/10 PASS · 레거시 null 10개 WARN 4곡 그대로.
- 라이브 검증: Playwright 390×844 모바일에서 라이브 `https://kids.hancum.com/`의 `frog`를 한국어·영어 모드로 1배속 실시간 재생(KO 3,020샘플 · EN 2,982샘플)했습니다. `version.json` v3.2.22(반영 대기 52.9s) · 줄 전환 16회씩 +3~+16ms(KO 중앙값 9ms) / +2~+18ms(EN 중앙값 13ms) · 스윕 최대 0.665%p(KO)·0.823%p(EN) · 컷 전환 순서 `frog_1→2→3→4→2→5→6→3→4→2` 불일치 0프레임 · 클립 미재생 줄 0 · 콘솔/페이지 에러 0 · HTTP 4xx/5xx 0 (인트로 영상 건너뛰기 1건 ERR_ABORTED는 무해) · 스크린샷 `work/kids_safety_7songs_v125/reports/v3222/shots/`.

## v3.2.21 변경 — 🍽️ 안전동요 `mealtime`(골고루 냠냠)에 6컷 수채화 컷 시퀀스 연결 (움직이는 곡 9곡 → 10곡)
- 무료 집 PC GPU `/flipbook/ v1.2.5`로 만든 안전동요 `mealtime`(골고루 냠냠) 6컷을 라이브에 연결했습니다. 기존과 같은 `dance.cues` + `danceClips` 클립 규격으로, 6컷이 가사 줄 전환과 같은 프레임에 바뀝니다(16줄 cues 1:1, `python3 scripts/check_sync.py` PASS).
- 컷 매핑(16줄 → `[C1,C1,C2,C2,C3,C3,C4,C4,C5,C5,C6,C6,C3,C3,C4,C4]`): 0·1 `mealtime_1`(손을 씻고 자리에 앉아 / 바른 자세로 냠냠) · 2·3 `mealtime_2`(채소도 고기도 골고루 / 씹어 먹어요) · 4·5 `mealtime_3`(골고루 냠냠 잘 씹어요 / 감사하며 먹어요) · 6·7 `mealtime_4`(뛰지 않고 남기지 않고 / 맛있게 냠냠) · 8·9 `mealtime_5`(뜨거운 국은 후후 불어 / 천천히 먹어요) · 10·11 `mealtime_6`(입에 음식 있으면 / 말하지 않아요) · 12~15(후렴) → `mealtime_3`·`mealtime_4` 재사용.
- 새 클립 6종: `assets/dance_mealtime_1..6.{mp4,webp}` — 기존 클립과 같은 규격(무음·4초 루프·720×406·24fps·H.264 yuv420p mp4 + 포스터 webp).
- 6대 안전·상식·가사 일치 검수 **6/6 PASS**: 식탁에 바르게 앉아 식사(뛰지 않음)·채소와 고기 골고루 담긴 식사·손 모은 감사 자세·김이 오르는 국을 후후 부는 모습·입 다물고 씹기, 주머니 손·꼬리/귀·위험물·가방 없음, 하늘이 1명, 금지어 0.
- `js/data.js`: `version 3.2.21`, `mealtime`에 `dance.cues` 16개 추가, `danceClips`에 `mealtime_*` 6종 추가(총 70종). 가사(`sections`)·`times`/`timesEn`·음원·다른 곡 불변.
- 버전: `version.json`, `index.html`, `js/app.js`(`DANCE_QV`·`TEACHER_QV = '?v=3.2.21'`), `js/data.js`, `templates/sync-template.json`, `docs/SYNC_SPEC.md`, `scripts/check_sync.py`, `scripts/build_teacher_lipsync.py`, `README.md`.
- 사전 검사(`python3 scripts/check_sync.py`): **RESULT: PASS** — 치명 오류 0 · 곡 30/30 PASS · 율동 있는 곡 10곡(cues 1:1 · 클립 파일 OK) · 클립 70종 · 동화 10/10 PASS · 레거시 null 10개 WARN 4곡 그대로.
- 라이브 검증: Playwright 390×844 모바일에서 라이브 `https://kids.hancum.com/`의 `mealtime`을 한국어·영어 모드로 1배속 실시간 재생(KO 3,010샘플 · EN 3,012샘플)했습니다. `version.json` v3.2.21(반영 대기 61.1s) · md5 18종 라이브=로컬 일치 · 줄 전환 16회씩 +3~+17ms(KO 중앙값 7ms) / +4~+18ms(EN 중앙값 9ms) · 스윕 최대 1.067%p(KO)·1.105%p(EN) · 6컷 전환 순서 `mealtime_1→2→3→4→5→6→3→4` 불일치 0프레임 · 클립 미재생 줄 0 · 콘솔/페이지 에러 0 · HTTP 4xx/5xx 0 · 실패 요청 0 · 스크린샷 `work/kids_safety_7songs_v125/reports/v3221/shots/`.

## v3.2.20 변경 — 🔗 안전동요 `seatbelt`(딸깍! 안전벨트송)에 6컷 수채화 컷 시퀀스 연결 (움직이는 곡 8곡 → 9곡)
- 무료 집 PC GPU `/flipbook/ v1.2.5`로 만든 안전동요 `seatbelt`(딸깍! 안전벨트송) 6컷을 라이브에 연결했습니다. 기존과 같은 `dance.cues` + `danceClips` 클립 규격으로, 6컷이 가사 줄 전환과 같은 프레임에 바뀝니다(16줄 cues 1:1, `python3 scripts/check_sync.py` PASS).
- 컷 매핑(16줄 → `[C1,C1,C2,C2,C3,C3,C4,C4,C5,C5,C6,C6,C3,C3,C4,C4]`): 0·1 `seatbelt_1`(차에 올라 자리에 쏙 앉아요 / 안전벨트 찾아서 딸깍!) · 2·3 `seatbelt_2`(목에 걸치지 않도록 / 어깨와 무릎에 잘 맞춰요) · 4·5 `seatbelt_3`(딸깍 딸깍 안전벨트 / 지켜 줘요 내 몸을) · 6·7 `seatbelt_4`(차가 움직여도 안심해요 / 자리에 앉아 가만히) · 8·9 `seatbelt_5`(창문 밖으로 손 내밀지 않고 / 버스 안에서 뛰지 않아요) · 10·11 `seatbelt_6`(차가 멈추면 좌우 살피고 / 엄마 손잡고 내려요) · 12~15(후렴) → `seatbelt_3`·`seatbelt_4` 재사용.
- 새 클립 6종: `assets/dance_seatbelt_1..6.{mp4,webp}` — 기존 클립과 같은 규격(무음·4초 루프·720×406·24fps·H.264 yuv420p mp4 + 포스터 webp).
- 6대 안전·상식·가사 일치 검수 **6/6 PASS**: 하네스형 카시트(어깨끈 2줄+가슴 버클) 허용 범위, 전 컷 하네스 착용·창문 밖 손 내밀기 없음·주머니 손 없음·동물 귀/꼬리 없음, 하늘이 1명(+마지막 컷 엄마 동반), 금지어 0.
- `js/data.js`: `version 3.2.20`, `seatbelt`에 `dance.cues` 16개 추가, `danceClips`에 `seatbelt_*` 6종 추가(총 64종). 가사(`sections`)·`times`/`timesEn`·음원·다른 곡 불변.
- 버전: `version.json`, `index.html`, `js/app.js`(`DANCE_QV`·`TEACHER_QV = '?v=3.2.20'`), `js/data.js`, `templates/sync-template.json`, `docs/SYNC_SPEC.md`, `scripts/check_sync.py`, `scripts/build_teacher_lipsync.py`, `README.md`.
- 사전 검사(`python3 scripts/check_sync.py`): **RESULT: PASS** — 치명 오류 0 · 곡 30/30 PASS · 율동 있는 곡 9곡(cues 1:1 · 클립 파일 OK) · 클립 64종 · 동화 10/10 PASS · 레거시 null 10개 WARN 4곡 그대로.
- 라이브 검증: Playwright 390×844 모바일에서 라이브 `https://kids.hancum.com/`의 `seatbelt`를 한국어·영어 모드로 처음부터 끝까지 1배속 실시간 재생(KO 3,336샘플 · EN 3,328샘플)했습니다. `version.json` v3.2.20(반영 대기 52.9s) · md5 18종(`js/data.js`·`js/app.js`·`index.html`·`version.json`·`docs/SYNC_SPEC.md`·`templates/sync-template.json` + `dance_seatbelt_*` mp4/webp 12종) 라이브=로컬 일치 · 줄 전환 16회씩 `times[i]−0.05` 기준 +2~+17ms(KO 중앙값 11ms) / +3~+19ms(EN 중앙값 12ms) · 스윕 최대 0.526%p(KO)·0.711%p(EN) · 6컷 전환 순서 `seatbelt_1→2→3→4→5→6→3→4` 불일치 0프레임 · 클립 미재생 줄 0 · 콘솔/페이지 에러 0 · HTTP 4xx/5xx 0 (인트로 영상 건너뛰기 1건 ERR_ABORTED는 무해) · 스크린샷 `work/kids_safety_7songs_v125/reports/v3220/shots/`.

## v3.2.19 변경 — 🌍 영어(EN) 화면 경력 연차 금지 표현 3곳 정리 + 모바일 대문 kicker 겹침 방지

- 라이브 `v3.2.18` 영어 모드에 남아 있던 경력 연차 표기 금지 표현 3곳을 규격 표현 **"Preschool Teacher"** 로 교체(한국어판은 `v3.2.16`/`v3.2.17`에서 정리 완료, EN 사전만 누락된 것).
  - `doc.title` → `Our Little Daycare — Free Safety Stories, Songs & Lullabies by a Preschool Teacher`
  - `gate.kicker` → `✨ Preschool Teacher's Story Playground ✨`
  - `intro.badge` → `👩‍🏫 Preschool Teacher`
- `css/style.css` `@media (max-width:760px)` 에 `.gate-heading{ padding-top:24px; }` 추가 — 대문 kicker가 우상단 `KR|EN` 토글 아래로 들어가던 문제 해결(EN·KO 공통, 데스크톱 레이아웃 불변).
- 캐시 버스터 `?v=3.2.19`(`index.html` 6곳 · `js/app.js` `TEACHER_QV`·`DANCE_QV`), `version.json` → `3.2.19`(updated `2026-12-26`), `js/data.js` `"version": "3.2.19"`, `templates/sync-template.json`·`docs/SYNC_SPEC.md`·`scripts/*.py` 라벨.
- 콘텐츠(그림·가사·동화·오디오)·로직 변경 없음. 커밋 `4c2ac42` (`main` = `gh-pages`).
- **검증**: `python3 scripts/check_sync.py` → `RESULT: PASS`(치명 오류 0 · 경고 4 = 기존 레거시) · `js/data.js` JSON 파싱 정상(EN 사전 키 177개) · 금지어 9종 카운트 0.
- **라이브 검증(2026-12-26 07:46:35 KST)**: Playwright 390×844·405×720·360×780 EN/KO에서 — md5 6/6 일치(`version.json`·`index.html`·`css/style.css`·`js/data.js`·`js/app.js`·`js/player.js`, HTTP 200) · 대문 kicker ↔ `KR|EN` 토글 **겹침 0/6** (EN 390×844 kicker y 79–92 vs toggle y 33–69 · EN 405×720 y 59–72 vs 17–53) · EN 인사 배지 `👩‍🏫 Preschool Teacher` · EN 허브 `What shall we play today?` · 화면별 금지어 히트 0 · 콘솔/페이지 에러 0.
- 푸시 후 48.6초에 라이브 `version.json` `3.2.19` 반영 확인.

## v3.2.18 변경 — 🎙️ 안전동화 새 문구 9편 한국어·영어 낭독 전면 재녹음 + `starts`/`startsEn` 실측 재계산

- `v3.2.15`~`v3.2.17`에서 대사(`cuts[].text`)가 실제로 바뀐 안전동화 **9편**의 한국어·영어 낭독을 새 문구로 다시 녹음하고, 컷 시작 시각을 실측으로 다시 계산했습니다: **water·fire·playground·stranger·seatbelt·home·lost·rainsnow·toyfood**(각 5컷 × KO/EN = 90클립 → 18트랙). `crosswalk`는 `v3.2.15`에서 그림·alt만 바뀌고 대사·lesson은 그대로임을 diff로 확인해 대상에서 제외(기존 음원·시각 유지).
- **녹음 규격(기존 안전동화와 동일)**: 컷별로 `speech` 생성 → 무음 패딩으로 이어 붙임. KO `ko-kr-storyteller-9`, EN `Sulafat`, 44.1kHz·모노·96kbps MP3, 첫 컷 앞 여유(`LEAD`) 0.40s, 컷 사이 쉼(`GAP`) 0.55s. `starts`/`startsEn`은 실제로 디코딩한 컷 길이에서 산출(`0.40 + Σ(컷 길이 + 0.55)`), `total`/`totalEn`은 완성 MP3 길이.
- **시각 변경(실측)**: 예) water KO `[0.40, 5.26, 10.35, 16.80, 22.08]` / 30.84s · EN `[0.40, 4.73, 9.65, 14.89, 20.00]` / 27.19s. 9편 × 2언어 전부 `js/data.js`의 `starts`·`startsEn`·`total`·`totalEn`에 반영.
- **캐시 버스터**: 9편의 음원 경로 `audio`(ko/en)에 `?v=3.2.18` 추가. 그림 경로(`?v=3.2.16`/`?v=3.2.17`)·대사·alt·lesson·다른 동화·동요·자장가는 불변.
- **금지어 점검**: 새 낭독 스크립트(9편 컷 90문장)에 `20년`·`20 years`·`광고` 0건.
- **검증**:
  - `python3 scripts/check_sync.py`: **RESULT: PASS** — 동화 10/10 PASS · 치명 오류 0 · 경고 4(레거시 null 그대로).
  - Whisper(faster-whisper small, 로컬)로 18트랙 전사 대조: 문장 오류율 KO 0~3.8%·EN 0~0.95%(남은 차이는 ASR 고유 오인식, 스크립트 누락·추가 없음). `en_stranger`는 꼬리 무음 구간에서 ASR가 "Thank you for watching..."를 지어낸 것 확인(실제 음원은 마지막 컷 끝 29.84s 이후 무음).
  - 에너지 기반 발화 시작점 실측: 90컷 전부 `starts`와 0.00~0.06s 이내(EN 일부 컷은 TTS 클립 자체 앞 무음으로 최대 0.30s).
- 버전: `version.json`·`index.html`·`js/app.js`(`TEACHER_QV`·`DANCE_QV='?v=3.2.18'`)·`js/data.js`·`templates/sync-template.json`·`docs/SYNC_SPEC.md`·`scripts/check_sync.py`·`scripts/build_teacher_lipsync.py`·`README.md`.
- 빌드 산출물: `work/kids_audio_v3218/`(스크립트 `build_audio.py`·`apply_data.py`, 전사 QA `qa_transcribe.py`·`qa_summary.py`, 타이밍 `timing_ko.json`·`timing_en.json`, QA `qa_intra.json`, 라이브 검증 `verify_live_v3218.py`) · `audio/story_*.mp3`·`audio/en/story_*.mp3` 18종.
- 라이브 검증(2026-12-25 20:35 KST): Playwright 390×844 모바일에서 라이브 `https://kids.hancum.com/`의 9편×KO/EN 18트랙을 직접 열어 재생·전환을 실측했습니다. `version.json` v3.2.18(반영 대기 0.0s) · md5 22종(`version.json`·`index.html`·`js/app.js`·`js/data.js` + 음원 18종) 라이브=로컬 일치 · 음원 23요청 전부 HTTP 206 · 18트랙 `readyState 4` · `duration` = `total`/`totalEn` 오차 0.000s · 컷 전환 72곳의 표시 자막 = 새 문구 1:1 일치, 전환 시각은 `starts`/`startsEn` +0.027~+0.042s(앱 전환 여유 -0.04s + timeupdate 틱) · 첫 컷 자막 18/18 일치 · 콘솔 에러 0·페이지 에러 0·요청 실패 0·4xx/5xx 0. 스크린샷 18장: `work/kids_audio_v3218/shots/live_{ko,en}_{water,fire,playground,stranger,seatbelt,home,lost,rainsnow,toyfood}.png` · 리포트 `work/kids_audio_v3218/live_report_v3218.json`.

## v3.2.17 변경 — 🛡️ 안전동화 2차 배치 4편(fire·playground·stranger·seatbelt) 17컷 전면 재생성 + 남은 경력 문구 0건화

- 불보라님 지시 "다 수정해" 2차(최종) 배치로, 1차 4편(water·home·rainsnow·toyfood)에 이어 남은 지적 4편의 필수 17컷을 같은 2D 파스텔 수채화 화풍·같은 하늘이/엄마/고정 선생님(크림 블라우스·베이지 앞치마·베이지 바지) 얼굴로 전면 재생성했습니다.
  - **playground (4/10 놀이터는 차례차례 쏙!, 5컷)**: 전 컷 노란 배낭 0, 엄마 동행. 1/5 엄마와 손잡고 놀이터 입장, 2/5 미끄럼틀 줄 옆에서 지켜보는 엄마, 3/5 **양손으로 손잡이 꼭 잡고** 엉덩이부터 앉기 + 아래 친구 한 걸음 비켜 섬, 4/5 그네 두 손 줄 잡기+엄마가 뒤에서 밀어 줌, 5/5 모래놀이에서 친구와 모래 장난감을 사이좋게 나눠 쓰기(대사·alt 1:1).
  - **seatbelt (6/10 안전벨트 딸깍!, 2·3·5 컷 + 1·4 복장 통일)**: 2/5 배낭 벗어 발치에, **어린이 카시트에서 선생님이 가슴·무릎 안전벨트를 직접 채워 주고 확인**, 3/5 가슴·무릎 벨트 단단히 체결·손은 무릎 위·창밖 손 0·아이들 배낭 0, 5/5 하차 후 노란 중앙선 한국 우측통행·정지선 뒤 정지한 통학버스·횡단보도 앞에서 선생님 손잡고 좌우 살피기. 유지 컷 1·4는 선생님 복장을 고정 복장(크림 블라우스·베이지 앞치마·베이지 바지)으로 통일.
  - **stranger (5/10 낯선 사람은 안 돼요!, 5컷)**: 전 컷 배낭 0·고정 선생님 복장. 1/5 울타리 안에서 선생님·친구들과 함께, 울타리 밖 낯선 어른이 사탕을 내밈(열린 대문 앞 혼자 X), 2/5 두 걸음 뒤로 물러서 손바닥 '안 돼요!' + 뒤에서 달려오는 선생님, 3/5 고개 저으며 거절 + 손을 들어 거절하는 선생님, 4/5 선생님에게 달려가 손을 잡고 곁에 서기, 5/5 집 소파에서 실내복+슬리퍼로 엄마에게 오늘 일 이야기(운동화·배낭 0).
  - **fire (3/10 불이 나면 낮게 낮게!, 1~4 컷, 5컷 유지)**: 1/5 소방서 견학에 고정 선생님 동석(현장학습 배낭 허용), 2/5 실내 교육장에서 배낭을 의자 옆 바닥에 벗어 두고 나란히 앉아 듣기·선생님 동석·소방관은 소화기 그림 카드를 들고 설명, 3/5 연기 낀 집 복도에서 **엄마와 하늘이 둘 다** 물방울 맺힌 파란 젖은 수건으로 코와 입을 막고 낮게 기어가기(배낭 0, 실내복·슬리퍼), 4/5 대피 계단에서 초록 비상구 표시등·대피로 안내도·소화기를 두고 엄마와 하늘이 서로 손을 잡고 나머지 손으로 손잡이를 꼭 잡고 천천히 내려가기(배낭 0).
- 문구(`js/data.js`)도 새 그림에 1:1로 맞추고 공식 영아반 안전교육 가이드의 **긍정 언어 원칙**으로 정리했습니다: playground 1/5·5/5·lesson, seatbelt 2/5·3/5·5/5·lesson, stranger 3/5, fire 4/5·5/5·lesson("어른이 119에 신고해요"), lost 2/5·4/5("'엄마, 아빠' 이름과 전화번호") 및 각 컷 alt(한/영 동기화). `starts`/`startsEn`·오디오 파일·다른 동화는 불변입니다.
- **남은 경력 연차 표기 0건화**: `index.html`(대문 서명)·`js/data.js`(선생님 한마디·gate.signature·copyright·gate.taglineHtml·gate.signature EN·intro.credit·hub.credit)·`README.md`(v3.2.16 제목)의 "20년 동안/20년간/20 years" 문구를 모두 자연스럽게 정리했습니다(로컬·라이브 grep 0건).
- 버전: `version.json`·`index.html`·`js/app.js`(`TEACHER_QV`·`DANCE_QV='?v=3.2.17'`)·`js/data.js`·`templates/sync-template.json`·`docs/SYNC_SPEC.md`·`scripts/check_sync.py`·`scripts/build_teacher_lipsync.py`·`README.md`. 4편(fire·playground·stranger·seatbelt) `thumb`·`cuts[].img` 경로에 캐시 버스터 `?v=3.2.17`.
- 사전 검사(`python3 scripts/check_sync.py`): **RESULT: PASS** — 동화 10/10 PASS · 치명 오류 0 · 경고 4(레거시 null 그대로).
- 원본 PNG(1344×756, seatbelt 1·4는 1024×576 원본 편집): `work/kids_safety_batch2_v3217/src/final/` · 비교 시트: `work/kids_safety_batch2_v3217/batch2_sheet.png`(17컷) · `batch2_kept_strip.png`(함께 손본 seatbelt 1·4·유지 fire 5).
- 라이브 검증(2026-12-25 20:16 KST): Playwright 390×844 모바일에서 라이브 `https://kids.hancum.com/`의 4편 5컷씩 총 20컷(새 17컷+유지 3컷)을 직접 열어 캡처했습니다. `version.json` v3.2.17(반영 대기 0.0s) · md5 24종(`version.json`·`index.html`·`js/app.js`·`js/data.js` + 20컷 webp) 라이브=로컬 일치 · 20컷 모두 1024×576 로드 · 컷별 자막·`n / 5` 표시 일치 · 워터마크 `우리들의 어린이집 · kids.hancum.com` 오버레이 20/20 · 콘솔 에러 0·페이지 에러 0·요청 실패 0·4xx/5xx 0 · 라이브 `index.html`·`js/data.js` 내 "20년"/"20 years" 0건. 스크린샷: `work/kids_safety_batch2_v3217/shots/live_{playground,stranger,seatbelt,fire}_{1..5}.png` · 리포트 `work/kids_safety_batch2_v3217/live_report_v3217.json`.
- 참고(오디오): 대사 자막·alt는 새 그림에 맞춰 수정했지만 기존 낭독 음원(`audio/story_{fire,playground,stranger,seatbelt,lost}.mp3`·`audio/en/...`)과 `starts`/`startsEn`은 재생성하지 않았습니다. 수정된 문장(특히 seatbelt 2·3·5/5·lesson, playground 1·5/5·lesson, fire lesson·4·5/5, stranger 3/5, lost 2·4/5)은 자막/그림과 음성이 일부 다릅니다.

## v3.2.16 변경 — 🛡️ 안전동화 1차 배치 4편(water·home·rainsnow·toyfood) 20컷 전면 재생성 + 기존 경력 연차 문구 → 「어린이집 선생님」 교체

- 불보라님 제보로 가장 심각했던 **4편 × 5컷 = 20컷**을 같은 2D 파스텔 수채화 화풍·같은 하늘이와 엄마/선생님 얼굴로 전면 재생성했습니다.
  - **water (2/10 물놀이는 안전하게!, 5컷)**: 전 컷 하늘이 민트 원피스 수영복·맨발(1~2컷 엄마가 주황 구명조끼를 들고/버클 채워 줌, 2~4컷 하늘이 구명조끼 착용, 3컷 옆 친구도 구명조끼)·엄마 코랄 수영복+흰 커버업·맨발. 3컷 얕은 물(무릎 아래)에서 손잡기, 4컷 노란 미끄럼 주의 표지판 옆 손잡고 천천히, 5컷 수영복 위 수건 두르고 엄마가 머리 말려 줌. 배낭·운동화·후드 0.
  - **home (7/10 집에서는 조심조심!, 5컷)**: 전 컷 실내복(분홍 상의·하늘색 실내 바지)+크림 실내 슬리퍼, 엄마 크림 가디건+실내복·슬리퍼. 콘센트 안전마개·가구 모서리 안전 가드·주방 안전 울타리·노란 안전선·높은 곳 주전자. 2컷 안전마개 콘센트에서 떨어져 엄마가 마른 수건으로 손을 닦아 줌, 4컷 전원 꺼진 다리미는 높은 벽장 안·뜨거운 컵은 높은 선반, 하늘이는 멀리서 손 흔들어 어른을 부름. 5컷 낮은 책상에서 그림 그리기.
  - **rainsnow (9/10 비 오는 날, 눈 오는 날 조심조심!, 5컷)**: 1~2컷 노란 우비+노란 장화+노란 우산, 엄마는 코랄 레인코트+파란 우산, 전 컷 손잡고 동행, 2컷 물웅덩이 바깥쪽 마른 길로(두 손 모두 자유 — 주머니 0). 3~5컷 겨울 패딩·긴바지·방한 부츠·목도리·장갑(3컷 엄마 손 잡고 장갑 낀 손으로 현관문, 문 손끼임 보호대), 4컷 눈 덮인 계단에서 엄마 손+난간 잡고 작은 걸음, 5컷 어린이집 현관에서 선생님이 수건·마른 옷 건넴(부츠 가지런, 패딩 옷걸이, 배낭 0).
  - **toyfood (10/10 입에 쏙? 안 돼요!, 5컷)**: 전 컷 실내복+슬리퍼, 선생님 고정 복장(크림 블라우스·베이지 앞줄 앞치마). 1컷 구슬·블록은 뚜껑 통에 담아 장난감 선반, 잘게 자른 포도는 떨어진 식탁. 2컷 구슬을 바구니에 담으며 고개 가로저음, 3컷 의자에 바르게 앉아 반·4등분 포도 천천히 먹기, 4컷 친구가 장난감을 입에 넣으려 하자 손 들어 선생님께 알림, 5컷 **하늘이 1명만** — 정리된 장난감 상자 옆 낮은 세면대에서 비누로 손 씻기.
- 문구(대사·alt·`lesson`)도 새 그림에 1:1로 맞추고 공식 영아반 안전교육 가이드의 **긍정 언어 원칙**으로 정리했습니다(예: home 4/5 "뜨거운 컵이나 다리미는 절대 만지지 않고, 뒤로 물러나 어른을 불러요!", home lesson "눈으로만 보고, 뒤로 물러나 어른을 불러요!", water "물가에서는 천천히 걸어요", toyfood "작은 장난감은 바구니에 담고…"). `starts`/`startsEn`·오디오 파일·다른 동화 6편은 불변입니다.
- **경력 문구 교체**: `index.html`(9곳)·`README.md`(1)·`css/style.css`(1)·`js/data.js`(7곳) 총 18곳의 경력 표현을 `어린이집 선생님`으로 자연스럽게 교체했습니다.
- 버전: `version.json`·`index.html`·`js/app.js`(`TEACHER_QV`·`DANCE_QV='?v=3.2.16'`)·`js/data.js`·`templates/sync-template.json`·`docs/SYNC_SPEC.md`·`scripts/check_sync.py`·`scripts/build_teacher_lipsync.py`·`README.md`. 4편 이미지 경로(thumb·cuts[].img)와 crosswalk 경로에 캐시 버스터 `?v=3.2.16`.
- 사전 검사(`python3 scripts/check_sync.py`): **RESULT: PASS** — 동화 10/10 PASS · 치명 오류 0 · 경고 4(레거시 null 그대로).
- 원본 PNG(1344×756): `work/kids_safety_batch1_v3216/src/final/` · 비교 시트: `work/kids_safety_batch1_v3216/batch1_sheet.png`.
- 라이브 검증(2026-12-25 19:55 KST): Playwright 390×844 모바일에서 라이브 `https://kids.hancum.com/`의 4편(water·home·rainsnow·toyfood) 1/5~5/5 총 20컷을 직접 열어 캡처했습니다. `version.json` v3.2.16(반영 대기 0.0s) · md5 24종(`version.json`·`index.html`·`js/app.js`·`js/data.js` + 20컷 webp) 라이브=로컬 일치 · 20컷 모두 1024×576 로드 · 컷별 자막·`n / 5` 표시 일치 · 워터마크 `우리들의 어린이집 · kids.hancum.com` 오버레이 20/20 · 콘솔 에러 0·페이지 에러 0·요청 실패 0·4xx/5xx 0 · 라이브 `index.html`·`js/data.js` 내 경력 문구 0건. 스크린샷: `work/kids_safety_batch1_v3216/shots/live_{water,home,rainsnow,toyfood}_{1..5}.png` · 리포트 `work/kids_safety_batch1_v3216/live_report_v3216.json`.
- 참고(오디오): 대사 자막·alt는 새 그림에 맞춰 수정했지만, 기존 낭독 음원(`audio/story_{water,home,rainsnow,toyfood}.mp3`·`audio/en/...`)과 `starts`/`startsEn`은 재생성하지 않았습니다. 수정된 문장(특히 home 2·4/5, water 3·4/5, rainsnow 2·4/5, toyfood 1·2/5)은 낭독 음성과 자막 문구가 일부 다를 수 있어, 추후 음원 재생성이 필요하면 별도 작업이 필요합니다.

## v3.2.15 변경 — 🚸 안전동화 1/10 「횡단보도는 손을 번쩍!」 6컷 전면 재생성 (보호자 동행·한국 우측통행·반대편 연속성)
- 불보라님 지적: ① 4세 하늘이가 혼자 등원·횡단 ② 중앙선 기준 한국 우측통행이 아닌 차선에 차가 정차 ③ 초록불에 건넌 뒤에도 6컷이 출발 인도 장면 그대로 — 6컷 전부를 같은 파스텔 수채화 화풍·같은 하늘이(갈색 단발·민트 후드·청바지 반바지·노란 배낭·빨간 운동화)·같은 엄마(갈색 묶음머리·베이지 카디건·크림 상의·베이지 바지)로 새로 만들었습니다.
- 6컷 구성: 1/6 집 앞 골목 인도에서 엄마와 손을 꼭 잡고 등원 → 2/6 횡단보도 앞 출발 인도에 도착해 손잡고 정지(빨간불) → 3/6 빨간불에 정지선 앞 출발 인도에서 손잡고 기다림(파란 차는 화면 왼쪽 다가오는 차선, 노란 차는 화면 오른쪽 멀어지는 차선) → 4/6 초록불로 바뀌어 엄마·하늘이가 좌우를 살핌(차량 정지선 뒤 정차) → 5/6 초록불에 엄마가 한 손을 잡고 하늘이는 반대 손을 번쩍 든 채 흰 줄 위를 건너는 중(정지선 뒤 차량 정지) → 6/6 반대편 인도 어린이집 문 앞에 도착, 횡단보도는 뒤쪽, 엄마가 머리를 쓰다듬으며 칭찬.
- 이미지 자체에는 글자·워터마크를 넣지 않았습니다(기존과 동일하게 CSS `.wm` 오버레이 `우리들의 어린이집 · kids.hancum.com`이 그대로 표시).
- `js/data.js`: 동화 대사·alt·`starts`/`startsEn`·오디오·다른 동화 9편은 그대로 두고, `crosswalk`의 `thumb`·`cuts[].img` 경로에만 캐시 버스터 `?v=3.2.15`를 붙였습니다(`index.html` 첫 컷 `src` 포함).
- 버전: `version.json`·`index.html`·`js/app.js`(`TEACHER_QV`·`DANCE_QV='?v=3.2.15'`)·`js/data.js`·`templates/sync-template.json`·`docs/SYNC_SPEC.md`·`scripts/check_sync.py`·`scripts/build_teacher_lipsync.py`·`README.md`.
- 사전 검사(`python3 scripts/check_sync.py`): **RESULT: PASS** — 동화 10/10 PASS · 치명 오류 0 · 경고 4(레거시 null 그대로).
- 라이브 검증(2026-12-25 19:24): Playwright 390×844 모바일에서 라이브 `https://kids.hancum.com/`의 「횡단보도는 손을 번쩍!」 1/6~6/6을 직접 열어 캐처했습니다. `version.json` v3.2.15(반영 대기 0.0s) · md5 10종(`version.json`·`index.html`·`js/app.js`·`js/data.js` + `story_crosswalk_1..6.webp`) 라이브=로컬 일치 · 6컷 모두 1024×576 로드 · 컷별 자막·`n / 6` 표시 일치 · 워터마크 `우리들의 어린이집 · kids.hancum.com` 오버레이 6/6 표시 · 콘솔 에러 0·페이지 에러 0·요청 실패 0·4xx/5xx 0. 스크린샷: `work/kids_crosswalk_v3215/shots/live_cut_1.png`~`live_cut_6.png` · 비교 시트 `work/kids_crosswalk_v3215/crosswalk_v3215_sheet.png`.

## v3.2.14 변경 — 🌲✨ 자장가 `forest`(숲속 밤바람 자장가)·`firefly`(반딧불이 작은 불빛)에 6컷 수채화 컷 시퀀스 연결 (움직이는 곡 6곡 → 8곡)
- 무료 집 PC GPU `/flipbook/ v1.2.5` 2차 배치(`kb_3c3edfbcb6a3`)에서 **6/6 컷 PASS**를 받은 자장가 `forest`·`firefly`의 6컷을 라이브에 연결했습니다. 기존과 **같은 `dance.cues` + `danceClips` 클립 규격**으로 가사 줄 전환과 같은 프레임에 컷이 바뀝니다(12줄 cues 1:1, `python3 scripts/check_sync.py` PASS — 율동 있는 곡 8곡 · 클립 58종).
- `forest` 컷 매핑(12줄 → `[C1,C1,C2,C2,C3,C3,C4,C4,C5,C6,C6,C6]`): 0·1 `lull_forest_1`(숲속을 지나는 밤바람이 / 나뭇잎에 속삭여요) · 2·3 `lull_forest_2`(사르르르 스르르르 / 자장가를 불러요) · 4·5 `lull_forest_3`(숲속 밤바람 자장가 / 포근하게 불어와) · 6·7 `lull_forest_4`(나뭇잎도 풀벌레도 / 모두 잠이 들어요) · 8 `lull_forest_5`(부엉이 눈을 감고 — 부엉이 단독 1줄 컷) · 9~11 `lull_forest_6`(여우도 웅크려 자요 / 초록 숲이 숨을 쉬어요 / 고요한 밤이에요 — 여우 웅크린 컷).
- `firefly` 컷 매핑(가사 2줄당 1컷 `[C1,C1,C2,C2,C3,C3,C4,C4,C5,C5,C6,C6]`): 0·1 `lull_firefly_1`(개울가에 반딧불이 / 작은 불빛 반짝반짝) · 2·3 `lull_firefly_2`(깜빡 깜빡 날아가며 / 길을 알려 줘요) · 4·5 `lull_firefly_3`(반딧불이 작은 불빛 / 꿈길을 비춰 줘요) · 6·7 `lull_firefly_4`(살랑살랑 날아가면 / 꿈나라가 보여요) · 8·9 `lull_firefly_5`(풀잎 위에 내려앉아 / 조그맣게 속삭여요) · 10·11 `lull_firefly_6`(잘 자렴 내 친구야 / 별빛처럼 빛나요).
- 새 클립 12종(`funsong`의 `forest_*`와 이름이 겹치지 않게 `lull_forest_*`·`lull_firefly_*`): `assets/dance_lull_forest_1..6.{mp4,webp}` · `assets/dance_lull_firefly_1..6.{mp4,webp}` — 기존 클립과 같은 규격(무음·4초 루프·720×406·24fps·H.264 mp4 + 포스터 webp 720×406). flipbook v1.2.5 배치가 6컷 PNG에서 만든 클립·포스터를 그대로 받아 배치했습니다(새 이미지·영상 생성 도구 0건, 유료 도구 0건).
- `js/data.js`: `version 3.2.14`, `forest`·`firefly`에 `dance.cues` 12개씩 추가, `danceClips`에 `lull_forest_*`·`lull_firefly_*` 12종 추가(총 58종). 가사(`sections`)·`times`/`timesEn`·음원 URL·다른 곡·기존 46클립은 **그대로**입니다.
- 버전: `version.json`, `index.html`, `js/app.js`(`DANCE_QV`·`TEACHER_QV = '?v=3.2.14'`), `js/data.js`, `templates/sync-template.json`, `docs/SYNC_SPEC.md`, `scripts/check_sync.py`, `scripts/build_teacher_lipsync.py`, `README.md`를 `v3.2.14`로 올렸습니다.
- 사전 검사(`python3 scripts/check_sync.py`): **RESULT: PASS** — 치명 오류 0 · 곡 30/30 PASS · 율동 있는 곡 8곡(cues 1:1 · 클립 파일 OK) · 클립 58종 · 동화 10/10 PASS · 레거시 null 10개 WARN 4곡 그대로.
- 라이브 검증: Playwright 390×844 모바일에서 라이브 `https://kids.hancum.com/`의 `forest`·`firefly`를 한국어·영어 모드로 처음부터 끝까지 1배속 실시간 재생(forest KO 2,954샘플·EN 3,084샘플 · firefly KO 2,949샘플·EN 3,092샘플)했습니다. `version.json` v3.2.14(반영 즉시 확인, 대기 0.0s) · md5 30종(`js/data.js`·`js/app.js`·`index.html`·`version.json`·`docs/SYNC_SPEC.md`·`templates/sync-template.json` + `dance_lull_forest_*`·`dance_lull_firefly_*` mp4/webp 24종) 라이브=로컬 일치 · 줄 전환 12회씩 `times[i]−0.05` 기준 forest KO +4~+19ms(중앙 +12ms)·EN +4~+17ms(중앙 +12ms) · firefly KO +2~+18ms(중앙 +10ms)·EN +3~+18ms(중앙 +10ms) · 카라오케 스윕 오차 최대 1.738%p(forest KO)·0.608%p(forest EN)·0.724%p(firefly KO)·0.583%p(firefly EN) · 6컷 전환 순서 `lull_forest_1→2→3→4→5→6`(KO 7.34·14.61·23.59·29.24·36.71·39.64s / EN 0.88·13.37·18.50·25.38·33.15·37.08s) · `lull_firefly_1→2→3→4→5→6`(KO 6.32·13.59·20.22·26.55·33.57·39.92s / EN 6.36·13.31·20.36·24.94·33.67·40.23s) · 줄 전환↔컷 전환 불일치 0프레임 · 모든 가사 줄에서 클립 재생 확인 · 콘솔 에러 0·페이지 에러 0·4xx/5xx 응답 0(forest EN의 요청 취소 1건은 언어 전환 시 KO 인사 영상 선로딩 중단 ERR_ABORTED로 실제 오류 아님). 스크린샷: `work/kids_batch2_v3214/shots/live_{forest,firefly}_{ko,en}_00_cover.png` ~ `live_{forest,firefly}_{ko,en}_06_lull_*.png` · `..._99_end.png`.
- 참고(이번에 바꾸지 않은 기존 값): `forest` 영어 `timesEn[0]=0.92`는 영어 음원의 실제 가창 시작(인트로 뒤 음량 상승 ~7.0s)보다 약 6초 이른 값입니다. brief에 따라 `timesEn`은 그대로 두었으며, 율동 5곡(v3.2.12)처럼 자장가 영어 음원의 실측 싱크 감사가 별도로 필요합니다.

## v3.2.13 변경 — 🛏️ 자장가 `sleeptight`(아침까지 쿨쿨)에 6컷 수채화 컷 시퀀스 연결
- 무료 집 PC GPU `/flipbook/ v1.2.5` 시범에서 **6/6 컷 PASS**를 받은 자장가 `sleeptight`(아침까지 쿨쿨) 6컷을 라이브에 연결했습니다. 기존 율동 5곡(`handwash`·`toothbrush`·`road`·`dino`·`funsong`)과 **같은 `dance.cues` + `danceClips` 클립 규격**으로, 6컷이 **가사 2줄당 1컷**씩 가사 줄 전환과 같은 프레임에 바뀝니다(12줄 cues 1:1, `python3 scripts/check_sync.py` PASS).
- 컷 구성(가사 2줄 → 컷): 0·1 `sleep_bed`(오늘 하루 참 즐거웠지 / 이제는 잠잘 시간) · 2·3 `sleep_moon`(방 안 불을 꺼 주면 / 달빛이 들어와요) · 4·5 `sleep_dream`(아침까지 쿨쿨쿨 / 좋은 꿈 꿔요) · 6·7 `sleep_breath`(새근새근 숨 쉬는 소리 / 평화로운 밤이에요) · 8·9 `sleep_morning`(내일 일어나면 또 / 신나는 하루가 기다려요) · 10·11 `sleep_star`(지금은 눈을 감고 / 꿈나라로 가요). 말풍선(`point`) 문구는 해당 가사 줄 그대로입니다.
- 새 클립 6종: `assets/dance_sleep_bed|moon|dream|breath|morning|star.{mp4,webp}` — 기존 클립과 같은 규격(무음·4초 루프·720×406·24fps·H.264 `yuv420p` mp4 + 포스터 webp 720×406). flipbook v1.2.5 배치가 6컷 PNG에서 만든 4초 무음 루프 클립·포스터를 그대로 받아 배치했습니다(새 이미지·영상 생성 도구 0건, 유료 도구 0건).
- `js/data.js`: `version 3.2.13`, `sleeptight`에 `dance.cues` 12개 추가, `danceClips`에 `sleep_*` 6종 추가(총 46종). 가사(`sections`)·`times`/`timesEn`·음원 URL·다른 곡·기존 40클립은 **그대로**입니다.
- 버전: `version.json`, `index.html`, `js/app.js`(`DANCE_QV`·`TEACHER_QV = '?v=3.2.13'`), `js/data.js`, `templates/sync-template.json`, `docs/SYNC_SPEC.md`, `scripts/check_sync.py`, `README.md`를 `v3.2.13`으로 올렸습니다.
- 사전 검사(`python3 scripts/check_sync.py`): **RESULT: PASS** — 치명 오류 0 · 곡 30/30 PASS · 율동 있는 곡 6곡(cues 1:1 · 클립 파일 OK) · 클립 46종 · 동화 10/10 PASS · 레거시 null 10개 WARN 4곡 그대로.
- 라이브 검증: Playwright 390×844 모바일에서 라이브 `https://kids.hancum.com/`의 `sleeptight`를 한국어·영어 모드로 처음부터 끝까지 1배속 실시간 재생(KO 2,948샘플 · EN 3,068샘플)했습니다. `version.json` v3.2.13(반영 대기 56.8s) · md5 18종(`js/data.js`·`js/app.js`·`index.html`·`version.json`·`docs/SYNC_SPEC.md`·`templates/sync-template.json` + `dance_sleep_*` mp4/webp 12종) 라이브=로컬 일치 · 줄 전환 12회씩 `times[i]−0.05` 기준 +3~+18ms(KO 중앙 +10ms · EN 중앙 +13ms) · 카라오케 스윕 오차 최대 0.91%p(KO)·0.813%p(EN) · 6컷 전환 순서 `sleep_bed → sleep_moon → sleep_dream → sleep_breath → sleep_morning → sleep_star`(KO 13.76·21.72·26.80·33.51·41.01s / EN 13.98·21.00·27.95·35.90·42.45s) · 줄 전환↔컷 전환 불일치 0프레임 · 모든 가사 줄에서 클립 재생 확인 · 콘솔 에러 0·페이지 에러 0·요청 실패 0·4xx/5xx 응답 0. 스크린샷: `work/kids_sleeptight_v3213/shots/live_{ko,en}_00_cover.png` ~ `live_{ko,en}_06_sleep_star.png` · `live_{ko,en}_99_end.png`.

## v3.2.12 변경 — 🎯 율동 5곡 한/영 실측 싱크 점검·보정 (전용 율동 5곡 × KO/EN 10트랙)
- 요청: 전용 율동이 있는 5곡(`handwash`·`toothbrush`·`road`·`dino`·`funsong`)의 한/영 10개 음원을 4박자 골든 싱크 규격(`docs/SYNC_SPEC.md`)대로 **실측 점검**하고, 150ms 이상 어긋난 줄을 보정해 `v3.2.12`로 배포. 새 이미지·영상·음원 생성 도구는 쓰지 않고 기존 로컬 MP3/MP4/JS + Python(로컬 보컬 분리 MDX `Kim_Vocal_2`·faster-whisper `small`·numpy)·Playwright만 사용 — 가사·음원 파일·율동 클립 MP4 내용은 불변.
- **실측 방법**: 각 트랙 원본 MP3에서 로컬 MDX로 보컬 스템(16k mono)을 분리 → 10ms 홉 30ms 창 에너지 엔벨로프의 **골(밸리)→피크 중간 상승점**을 ‘가창 시작 이벤트’로 검출(반주·숨소리 배제) → faster-whisper `small` 단어 시각을 앵커로 줄별 대응(후렴 반복 줄은 반복 간격 일치로 교차 확인: toothbrush KO 24.00s·toothbrush EN 23.98~24.02s·road EN 18.29~18.31s·funsong EN 19.20s·dino EN 18.33~18.41s) → 기존 `times`/`timesEn`과 줄별 ms 비교.
- **실측 결과(보정 전 |오차| 중앙·최대·150ms 이상 줄 수)**:

  | 곡 | KO 중앙 / 최대 / ≥150ms | EN 중앙 / 최대 / ≥150ms | 보정 |
  |---|---|---|---|
  | 보글보글 손 씻기송 (handwash) | 10ms / 320ms / 2줄 | 320ms / 400ms / 15줄 | KO 2줄·EN 16줄 |
  | 치카치카 반짝반짝 (toothbrush) | 535ms / 790ms / 15줄 | 340ms / 1130ms / 14줄 | KO 15줄·EN 16줄 |
  | 차 조심 길 조심 (road) | 130ms / 490ms / 7줄 | 380ms / 970ms / 14줄 | KO 16줄·EN 16줄 |
  | 아기 공룡 쿵쿵쿵 (dino) | 0ms / 0ms / 0줄 (변화 없음) | 480ms / 860ms / 15줄 | KO 유지·EN 16줄 |
  | 숲속 동물 친구들 율동송 (funsong) | 0ms / 380ms / 3줄 | 345ms / 750ms / 13줄 | KO 3줄·EN 16줄 |

- **원인**: ① 5곡의 `timesEn`은 v3.2.0에서 **mix 음원의 whisper 단어 시작 시각을 그대로** 쓴 값이라 실제 발성 시작보다 계통적으로 0.25~0.45s 이릅니다(가사 강조·율동 전환이 노래보다 먼저 바뀜). ② `toothbrush` KO는 v3.2.2에서 음원을 재생성한 뒤 v3.2.2 정렬 스크립트의 보컬 에너지 청크가 배경 잡음(-33dB) 때문에 6.58~20.34s가 한 덩어리로 합쳐져 **스냅이 한 번도 안 걸리고 whisper 원시값(계통 -0.57~-0.81s)** 이 그대로 들어가 있었습니다. ③ v2.0.1의 KO `times`는 대부분 에너지 경계로 맞춰져 있어 `dino` KO는 최대 오차 0ms(전 줄 정확), `handwash`·`road`·`funsong` KO는 whisper 원시값을 그대로 쓴 일부 줄(예: funsong KO 6·7·14번 줄, road KO 4·11번 줄 등)만 어긋났습니다.
- **보정 내용(`js/data.js`의 `times`/`timesEn`만 교체, 줄 수 1:1·엄격 증가·MP3 길이 이내 유지)**: 영어 5곡 80줄 전부를 실측 가창 시작 시각으로 다시 적었고(`handwash` 4.82·7.50·9.96…41.17 / `toothbrush` 10.55·12.67…51.58 / `road` 9.17·11.54…44.09 / `dino` 10.28·12.55…44.28 / `funsong` 9.20·11.67…45.88), `toothbrush` KO는 16줄 중 15줄(7.73·11.52·14.77·18.02·20.52·24.51·26.55·29.53·31.81·36.52·40.51·42.29·44.51·48.51·50.54·53.53 — 11번 줄 42.42→42.29 포함 전 줄 재정렬), `road` KO 16줄(6.67·9.06·11.46·13.17·15.99·18.43·21.07·23.50·25.89·27.62·30.68·33.09·35.23·37.64·40.27·42.70), `funsong` KO 3줄(6번 23.74→24.12·7번 26.08→26.23·14번 42.96→43.33), `handwash` KO 2줄(3번 15.70→15.86·10번 37.38→37.70)만 고쳤습니다. `dino` KO는 그대로입니다.
- **handwash KO 14·15번 줄 판정 = “미기입”이 아니라 “음원이 잘림”**: 한국어 MP3는 50.256s에 끝나는데 가창(보컬 에너지)은 49.98s에 끝나고 마지막으로 실제 불린 줄은 13번 `거품이 솔솔 피어나요`(46.68s 시작)입니다. 14번 `흐르는 물에 씻어 내면`·15번 `반짝반짝 깨끗해요`는 음원 어디에도 없습니다(whisper 전사에도 없음). 첫 후렴이 4·5·6·7번(18.97·21.80·24.72·28.00s)까지인 것과 달리 두 번째 후렴이 12·13번에서 끊깁니다. 같은 곡 영어 음원(49.896s)은 16줄까지 모두 불린 뒤 끝나므로, 한국어 음원만 두 줄을 남기고 잘린 상태입니다. 규격대로 레거시 `null` 2개를 그대로 두고(억지 시각을 넣지 않음) 이 사실을 보고합니다 — 채우려면 한국어 음원을 다시 만들어야 합니다.
- **4박자 계층 점검(코드 수정 없음)**: `app.js lyricIndexAt()`은 `t >= times[i] - 0.05`(LYRIC_LEAD 50ms)로 줄을 바꾸고, `updateLyricSweep()`은 `times[i]-0.05`→다음 유효 줄 시각−0.05(마지막 줄은 곡 끝 `duration`)까지의 진행률을 오직 `audio.currentTime`으로만 계산해 `--ly-p%`로 넣습니다(별도 타이머 없음). ④ 율동은 `highlightLyrics()`에서 줄이 바뀐 바로 그 실행에 `syncDanceCue(idx)`를 호출해 같은 프레임에 전환됩니다. 실측에서 확인한 한계: ㉠ 마지막 줄 스윕은 규격대로 곡 끝(`duration`)까지 이어져, 꼬리 반주의 길이만큼(예: dino EN 44.28→50.42s, funsong EN 45.88→50.09s) 가창 종료 뒤에도 느리게 흐릅니다(스펙 정의 그대로라 코드는 그대로 둠). ㉡ 줄 사이 여백(쉼)이 큰 구간은 스윕이 쉼 구간도 천천히 진행합니다 — 줄 시작 시각 자체가 실측 가창 시작이므로 줄 전환 시점은 맞습니다. ㉢ 레가토로 이어 부르는 줄(쉼 없이 다음 줄로 넘어가는 줄)은 ‘가창 시작’의 정의가 ±0.1~0.2s 흔들릴 수 있어, `handwash` KO 5·6·13번 줄처럼 0.3s 이상 차이가 나도 단정할 수 없는 줄은 그대로 두고 불확실로 보고합니다.
- 사전 검사(`python3 scripts/check_sync.py`): **RESULT: PASS** — 치명 오류 0 · 곡 30/30 PASS · 율동 있는 곡 5곡 cues 1:1·클립 파일 OK · 동화 10/10 PASS · 레거시 null 10개(handwash KO 2 포함) WARN 4곡 그대로.
- 버전: `version.json`, `index.html`, `js/app.js`(`DANCE_QV='?v=3.2.12'`·`TEACHER_QV='?v=3.2.12'`), `js/data.js`, `templates/sync-template.json`, `docs/SYNC_SPEC.md`, `scripts/check_sync.py`, `README.md`를 `v3.2.12`로 올렸습니다.
- 시각 증거: `/workspace/work/kids_5songs_sync_audit/sync_5songs_summary.png` (줄별 오차 막대·handwash KO 꼬리 타임라인·보정 전후 요약).
- 라이브 검증: Playwright 390×844 모바일에서 라이브 `https://kids.hancum.com/`을 직접 확인했습니다. `version.json` v3.2.12(반영 대기 0.2s) · md5 6종(`js/data.js`·`js/app.js`·`index.html`·`version.json`·`docs/SYNC_SPEC.md`·`templates/sync-template.json`) 라이브=로컬 일치 · 율동 5곡 × KO/EN 10트랙을 처음부터 끝까지 1배속 실시간 재생(rAF 샘플 31,438프레임, 줄 전환 158회): 줄 전환 시각은 `times[i]−0.05` 기준 +2ms~+19ms(중앙 +11ms, 한 프레임 이내), 카라오케 스윕 `--ly-p` 오차 중앙 0.03%p·최대 2.08%p(`dino` KO), 줄 전환과 율동 클립(`danceVideo.dataset.action`) 전환이 다른 프레임 0건(전환 불일치 0 · 모든 가사 줄에서 율동 영상 재생 확인 · 클립 종류 handwash 6·toothbrush 6·road 6·dino 6·funsong 8), 콘솔 에러 0·페이지 에러 0·요청 실패 0·4xx/5xx 응답 0.

## v3.2.11 변경 — 🎯 골든 싱크 규격(4계층 · 목소리 마스터) + 선생님 인사 립싱크 1:1 잠금
- 사용자 요청: "말소리랑 말소리가 더 빨라. 행동은 늦어. 안 맞아. 제발 좀 싱크 그거 좀 잡을 수 없어… 딱 체계화를 시켜 가지고 싱크가 딱 안 틀어지게 탁탁탁 정렬할 수는 없는 거야? 규격화 안 돼?" + "템플릿을 만들어 놔가지고 그걸 딱딱딱 끼워 넣게 해야 되는 거지" — 하나하나 손으로 맞추는 방식을 없애고, **목소리(`audio.currentTime`) 하나를 마스터 시계로 두고 글자 전환·글자 흐르는 색깔·율동/입모양이 모두 같은 타임라인에서 1:1로 잠기는 4계층 규격**을 만들었습니다.
- **① 목소리(마스터)** — 새 `SyncClock` 헬퍼(`js/app.js`): ㉠ ready 게이트(영상 `readyState>=2` 또는 1.2초 타임아웃 뒤 오디오·영상을 같은 틱에 시작) ㉡ exact 모드(재생 시작 450ms 창에서 20ms 초과 시 시작 정렬 1회, 이후 `|video.currentTime - audio.currentTime| > 60ms`면 즉시 스냅·250ms 쿨다운) ㉢ follow 모드(율동 루프 클립은 준비되는 즉시 재생·오디오 재생/정지 추종). 인사(`#audioHello`+`#teacherVideo`)와 율동(`#globalAudio`+`#danceVideo`)이 같은 SyncClock을 씁니다.
- **② 글자** — 기존 `times`/`timesEn` 그대로(줄 수 1:1·엄격 증가·음원 길이 이하). 레거시 null 10개(`handwash` 2·`seasons` 4·`cloudblanket` 1·`waves` 3)는 손대지 않고 검사기에서 WARN으로만 보고합니다.
- **③ 글자 흐르는 색깔(카라오케 스윕)** — v3.2.11에서 새로 연결: 활성 가사 줄 안쪽을 `times[i]`부터 다음 유효 줄 시각(마지막 줄은 곡 끝)까지의 진행률만큼 왼쪽→오른쪽으로 칠합니다(`js/app.js updateLyricSweep()` → CSS 변수 `--ly-p` → `css/style.css .lyric-line .line-main` background-clip:text 그라데이션). 별도 타이머 없이 `audio.currentTime`으로 매 프레임 갱신하며, 줄이 바뀌지 않아도 진행되고 밤 테마(자장가) 색도 따로 맞췄습니다. 미지원 브라우저는 기존 줄 강조만 자동 폴백.
- **④ 율동/입모양** — ㉠ 노래: 가사 줄 전환과 같은 JS 실행(같은 프레임)에서 `dance.cues[i].action` 클립 전환은 그대로, SyncClock(follow)로 클립 ready 즉시 재생. ㉡ 인사: 새 생성기 `scripts/build_teacher_lipsync.py`가 기존 로컬 프레임(`assets/teacher_base_8s.mp4` = v3.2.10 손흔들기 영상)만 재사용해(새 이미지·영상 생성 도구 0) **24fps RMS 음성 엔벨로프 → 입 3단계(다문 미소·벌린 미소·크게 벌림) 블렌드**를 만들고, 프레임마다 ECC 아핀 정합으로 고개 움직임(±20px·기울기 ±6°)을 따라가 입 주변만 교체합니다(손흔들기·눈깜빡임·호흡은 원본 그대로).
  - 산출물: `assets/teacher_hello_ko.mp4` (720×960·24fps·140프레임 5.833초·무음 H.264 CRF26 faststart·692,594B) · `assets/teacher_hello_en.mp4` (109프레임 4.542초·603,025B) · `assets/teacher_hello.mp4` = KO 복사본 · `assets/teacher_lipsync_check.png`(파형·입 벌림 곡선·실제 프레임 대조).
  - 베이스 8초 중 0~6.4초(손 흔들기~손 내리기)를 각 인사 음원 길이에 맞춰 선형 매핑 — KO는 1.10배·EN은 1.41배로 손 동작이 말과 함께 끝나고, 입은 조용한 구간에서 다문 미소로 닫힙니다.
- **규격 파일(템플릿·문서·검사기)** — `templates/sync-template.json` (4계층을 한 마스터 타임라인에 나란히 놓은 단일 원본 스키마 + 실제 `teacher_hello`·`handwash`·`crosswalk` 예시 + 끼워 넣기 3단계) · `docs/SYNC_SPEC.md` (짧은 실무 규격서) · `scripts/check_sync.py` (배포 전 자동 검사: 인사 영상 길이=음원 길이·무음, 가사 줄 수=`times`/`timesEn`/`dance.cues` 1:1, 단조 증가, 음원 길이 초과, 파일 누락, 스윕 구간 — PASS/FAIL 종료 코드).
- `js/data.js`: `teacher.helloVideo { ko, en }` 추가·`version 3.2.11` — 가사·음원·율동 클립·매핑·타이밍은 완전 불변입니다. `index.html`: 인사 영상 기본 src를 `assets/teacher_hello_ko.mp4?v=3.2.11`로, 언어 전환 시 KO/EN 전용 영상으로 즉시 교체·반대 언어 영상 미리 받기.
- 버전: `version.json`, `index.html`, `js/app.js`(`DANCE_QV='?v=3.2.11'`·`TEACHER_QV='?v=3.2.11'`), `js/data.js`, `README.md`를 `v3.2.11`으로 올렸습니다.
- 사전 검사(`python3 scripts/check_sync.py`): **RESULT: PASS** — 인사 KO 음원 5.830s↔영상 5.833s(Δ0.003s)·EN 4.530s↔4.542s(Δ0.012s)·무음 OK, 곡 30/30 PASS, 율동 있는 곡 5곡 cues 1:1·클립 파일 OK, 동화 10/10 PASS, 레거시 null 10개 WARN 4곡(수정 안 함).
- 라이브 검증: Playwright 390×844 모바일에서 라이브 `https://kids.hancum.com/`을 직접 확인했습니다. `version.json` v3.2.11 · 대문 표기 v3.2.11 · `teacher_hello_ko/en.mp4?v=3.2.11` HTTP 206 Range, `audio/teacher_hello.mp3`·`audio/en/teacher_hello.mp3` HTTP 206, 전송 파일 md5 13종 전부 로컬 산출물과 일치(`teacher_hello_ko.mp4` `49949bfed40eeac783ededea144120d7` 692,594B · `teacher_hello_en.mp4` `0a4e3c8c3fc40a6e208195dcf21ed824` 603,025B · `teacher_lipsync_check.png` `b27af68503e07930ddb36a26be7e723a` 등). **KR 인사**: 40ms 폴링 재생 샘플 138개에서 `|video.currentTime − audio.currentTime|` 중앙값 **4.9ms**·p95 5.0ms·최대 **12.0ms**·80ms 초과 0건(SyncClock 자체 기록 339샘플 최대 35.1ms·시작 정렬 스냅 1회), 음원 종료 후 1.05초에 허브(`view-hub`) 자동 이동. **EN 인사**: 샘플 108개 중앙값 **14.0ms**·최대 **29.3ms**·80ms 초과 0건(SyncClock 255샘플 최대 31.0ms·스냅 2회), 허브 자동 이동. 두 언어 모두 토스트·콘솔·페이지 에러 0건·HTTP 4xx/5xx 0건. **눈으로 확인**: 말소리 중(0.37~0.67s) 입이 벌어지고(`work/teacher_sync_v3211/live_shots/live_kr_synced.png`·`live_en_synced.png`), 문장 사이 조용한 구간(1.22~1.51s)엔 다문 미소(`live_kr_pause.png`·`live_en_pause.png`), 4.2s 말소리 구간도 입이 열린 상태(`live_kr_mid2.png`), 입 패치 이음새·얼룩·떨림 없음(`waveform_mouth_check.png`의 파형↔입 벌림 곡선↔실제 프레임 대조). **노래**: `보글보글 손 씻기송` 실시간 재생에서 줄 전환이 `times` 그대로 6.73 → 9.80 → 12.91 → 15.7초에 일어나고, ③ 카라오케 색 스윕 `--ly-p`가 146샘플에서 이론값과 최대 1.66%p 차이(폴링 지연분)로 따라갔으며(`live_song_sweep_line.png`: t≈7.5초에 "비누를"까지 주황색으로 채워지고 "물을 켜고"는 미채색), ④ 율동 클립도 `hw_soap`(38샘플)·`hw_palms`(43)·`hw_back`(38)·`hw_nails`(26) 각 구간에서 실제 재생·전환 불일치 0건입니다.

## v3.2.10 변경 — 👩‍🏫 선생님 인사 영상(`teacher_hello.mp4`) 입 모양을 말하는 듯 열고 닫히게 수정
- 사용자 요청을 반영했습니다: "이거 처음에 선생님이 말을 하잖아. 혹시 그 입 모양도 약간 뻥긋거리게 말하는 것처럼 수정해 줄 수 있니?" — 기존 영상은 손은 곱게 흔들지만 입이 닫힌 미소로 고정돼 있어 말하는 느낌이 없었습니다.
- 새 `assets/teacher_hello.mp4`는 기존 수채화 선생님 그림(`assets/teacher_1.webp`)을 첫 프레임으로 새로 생성한 8초 인사 영상입니다: 같은 얼굴·어깨 길이 갈색 머리·분홍 가디건·흰 꽃 브로치·흰 블라우스·파스텔 수채화 교실 배경 그대로, 오른손을 들어 반갑게 흔들며 고개를 살짝 끄덕이고, **"안녕 친구들! 우리들의 어린이집에 온 걸 환영해요! 오늘 무엇을 하고 놀까요?"라고 말하듯 입이 자연스럽게 크게 벌어졌다 작게 닫혔다를 반복**합니다(과장되지 않은 부드러운 말하기 입 모양).
- 규격: 무음(`-an`)·720×960(3:4)·24fps·192프레임·8.000초·H.264 Main `yuv420p` `+faststart`·CRF 25·969,231B(약 0.9MB, 기존 738,250B 대비 +0.2MB).
- 검증(육안): 0.4초 간격 얼굴 확대 접촉 시트(20컷)와 0.5초 간격 전체 접촉 시트(16컷)를 직접 확인해 입 모양이 크게 벌어짐(웃음소리 나올 듯한 입) ↔ 치아 보이는 미소 ↔ 다문 작은 미소 ↔ 'ㅁ' 모양으로 계속 바뀌는 것을 확인했습니다. 손가락 5개 정상, 꽃 브로치·배경 일관, 텍스트·왜곡·카메라 점프 0건. 마지막(7~8초)은 눈웃음 미소로 포근하게 마무리됩니다. 대표 시트는 `work/teacher_lip_shots/teacher_mouth_sheet.png`, `work/teacher_lip_shots/final_mouth_sheet.png`에 저장했습니다.
- `js/data.js`: `version 3.2.10`만 올렸으며 가사·음원·율동 클립·매핑·타이밍은 완전 불변입니다.
- 버전: `version.json`, `index.html`, `js/app.js`(`DANCE_QV = '?v=3.2.10'`), `js/data.js`(`version`), `README.md`를 `v3.2.10`으로 올렸습니다.
- 라이브 검증: Playwright 390×844 모바일에서 라이브 `https://kids.hancum.com/`의 대문을 열어 인사 화면을 확인했습니다. `version.json` v3.2.10 · `index.html`의 `assets/teacher_hello.mp4?v=3.2.10` 정상 반영, 영상은 HTTP 206 Range(`video/mp4`, 969,231B)로 로드되어 720×960·8.0초·readyState 4로 재생(`currentTime` 0.56→5.37초 구간 8컷 캡처에서 입이 벌어짐↔다문 미소로 바뀜), `audio/teacher_hello.mp3`(HTTP 206)가 끝나면 5.92초 포근한 미소(다문 입)에서 영상이 일시정지되고 허브(`view-hub`)로 자동 이동했습니다. 라이브 파일 md5 `521058f7dafda2576f50e8692e9c85a5`가 로컬 산출물과 일치하며 콘솔·페이지 에러 0건·HTTP 4xx/5xx 0건입니다. 대표 스크린샷: `work/teacher_lip_shots/live_home_v3210.png`(인사 화면 풀스크린·입 벌어짐) · `live_home_v3210_b.png`(입 다문 미소) · `teacher_mouth_sheet.png`(이전/새 입 모양 비교) · `live_frame_01~08_*.png`(실시간 재생 8컷).

## v3.2.9 변경 — 🎉 숲속 동물 친구들 단체 컷(forest_jump)을 7친구 전원 단체 율동으로 교체
- 사용자가 지적한 문제를 해결했습니다: v3.2.8에서 9번 줄 사슴(`forest_deer`)·10번 줄 고슴도치(`forest_hedgehog`)가 추가됐지만, 후렴·마지막 단체 컷 `forest_jump`(4·5·7·11·12·13·15번 줄)에는 아직 토끼·곰·다람쥐·부엉이·여우 5마리만 있어 사슴과 고슴도치가 빠져 있었습니다. 이번 v3.2.9에서 `forest_jump` 영상·포스터를 **하늘이 + 7친구 전원**이 한 화면에 모여 폴짝 점프하는 새 그림으로 교체했습니다.
- 새 단체 컷 구성: 왼쪽부터 하얀 아기 토끼 · 갈색 아기 곰 · 점무늬 아기 꽃사슴(뿔 없음), 가운데 하늘이가 두 손을 높이 번쩍 들고 환하게 웃으며 폴짝 점프, 오른쪽에 나뭇잎 위 동그란 아기 고슴도치 · 도토리를 든 아기 다람쥐 · 흰 꼬리 아기 여우, 그리고 오른쪽 나뭇가지 위에서 날개를 살짝 펼친 아기 부엉이까지 **7마리 전원이 얼굴·특징이 또렷하게** 보입니다(중복·가려짐 0건).
- **부모·교사 안전·상식 기준**: 하늘이 차림은 기존과 100% 동일(단발머리·민트 티셔츠·노란 반바지·베이지 운동화)이며 가짜 동물 귀·꼬리·머리띠·뿔은 0건입니다. 텍스트·로고·워터마크·신체 이상 0건입니다.
- 클립 규격은 기존과 동일: `assets/dance_forest_jump.{mp4,webp}` — 무음·4초 루프·720×406·24fps·96프레임·H.264 Main `yuv420p` `+faststart`, CRF 24 (mp4 457,472B) + 포스터 webp(720×406, 1.6초 프레임, 69,334B). 새 포즈를 생성한 뒤 4초 영상으로 만들었고(8프레임·16프레임 접촉 시트, 1.6초 풀프레임, 손·발·동물 확대 크롭 전수 육안 검수 완료) 이상 없는 원본을 반영했습니다.
- `js/data.js`: `version 3.2.9`만 올렸으며, `danceClips`·`funsong` `dance.cues` 16줄 매핑·가사(`sections`)·`times`/`timesEn`·음원 URL(`?v=3.2.2` 포함)은 완전 불변입니다. 기존 다른 7개 `forest_*` 클립(`rabbit`·`bear`·`squirrel`·`owl`·`fox`·`deer`·`hedgehog`)과 다른 4곡(`tb_*`·`hw_*`·`dino_*`·`road_*`)도 건드리지 않았습니다.
- 버전: `version.json`, `index.html`, `js/app.js`(`DANCE_QV = '?v=3.2.9'`), `js/data.js`(`version`), `README.md`를 `v3.2.9`으로 올렸습니다.
- 검증: Playwright 390×844 모바일에서 라이브 `https://kids.hancum.com/`의 `funsong`을 한국어·영어 모드로 처음부터 끝까지 1배속 실시간 재생(각 16줄 전부 전환·60fps 샘플 KO 2,805프레임 · EN 2,813프레임)해 `forest_jump` 7줄(4·5·7·11·12·13·15번) 모두 새 7친구 단체 컷이 정상 응답(포스터 webp HTTP 200 · 영상 mp4 HTTP 206 Range, `?v=3.2.9`)으로 실제 재생되고 가사·율동 전환 오차 최대 0.02초(KO 0.018초 · EN 0.018초, `forest_jump` 7줄 최대 0.018초), 콘솔·페이지 에러 0건·HTTP 4xx/5xx 0건임을 확인했습니다. 라이브 에셋 md5가 로컬 산출물과 일치(`dance_forest_jump.mp4` `a76b4e179bb9f4009b478fd12a5b6c9b` · `dance_forest_jump.webp` `bdfe021ff8621bd79787dbf799304e69`)하고, 기존 7개 `forest_*` 클립과 다른 4곡(`handwash` `hw_soap` · `toothbrush` `tb_squeeze` · `road` `road_inside` · `dino` `dino_stomp`)도 정상 로드되며 보호 기능(pointer-events/contextmenu/dragstart 차단·controlsList·PiP 비활성·워터마크·저작권 문구)이 유지됨을 확인했습니다. 대표 스크린샷(`15_forest_jump_7friends.png`·`11_forest_jump_7friends.png`·`06_forest_jump_7friends.png`)과 새 포스터(`forest_jump_poster_7friends.png`)는 `work/kids_forest_dance_shots/v329/`에 저장했습니다.

## v3.2.8 변경 — 🦌 숲속 동물 친구들 사슴·고슴도치 전용 율동 2동작(forest_deer·forest_hedgehog)
- 가사-그림 동물 불일치 2줄을 해소했습니다: 9번 줄 `사슴이는 폴짝폴짝 뛰어요`는 기존 `forest_rabbit`(토끼) 대신 **새 전용 클립 `forest_deer`(아기 꽃사슴)**, 10번 줄 `고슴도치는 데굴데굴 굴러`는 기존 `forest_squirrel`(다람쥐) 대신 **새 전용 클립 `forest_hedgehog`(아기 고슴도치)**로 바꿨습니다.
  `forest_deer` 하늘이가 양손을 살짝 들고 제자리에서 가볍게 폴짝폴짝 뛰기 + 옆의 점무늬 아기 꽃사슴도 함께 폴짝폴짝 · `forest_hedgehog` 하늘이가 두 팔을 가슴 앞에서 동글동글 데굴데굴 굴리는 안전 율동 + 나뭇잎 위 동그란 아기 고슴도치가 데굴데굴 놀기.
- **부모·교사 안전·상식 기준**: 하늘이는 기존과 동일한 **100% 평범한 차림**(단발머리·민트 티셔츠·노란 반바지·베이지 운동화)이며 가짜 사슴 뿔·귀·가짜 고슴도치 소품은 0건입니다. `forest_hedgehog`에서 하늘이는 두 발로 서서 두 팔만 굴리는 안전 율동만 하고(바닥·머리 구르기 없음), 고슴도치는 나뭇잎·풀밭 위에서 귀엽게 웅크리거나 데굴데굴 노는 모습만 보여 줍니다. 텍스트·로고·워터마크·신체 이상은 0건입니다.
- 햇살 비치는 **초록 숲속 빈터** 배경과 수채화 그림체는 기존 `forest_*` 6종과 동일합니다. 기존 `forest_rabbit`·`forest_bear`·`forest_squirrel`·`forest_owl`·`forest_fox`·`forest_jump` 6종과 다른 4곡(`tb_*`·`hw_*`·`dino_*`·`road_*`)은 건드리지 않았습니다.
- 클립 규격은 기존과 동일: `assets/dance_forest_deer.{mp4,webp}` · `assets/dance_forest_hedgehog.{mp4,webp}` — 무음·4초 루프·720×406·24fps·96프레임·H.264 Main `yuv420p` `+faststart`, CRF 24 (deer 369,604B · hedgehog 255,777B) + 포스터 webp(720×406, 1.6초 프레임, deer 57,090B · hedgehog 60,962B). 2개 포즈를 새로 생성한 뒤 4초 영상으로 만들었고(8프레임·16프레임 접촉 시트, 1.6초 풀프레임, 손·발·동물 확대 크롭 전수 육안 검수 완료) 이상 없는 원본을 반영했습니다.
- `js/data.js`: `version 3.2.8`, `danceClips`에 `forest_deer`(사슴처럼 폴짝폴짝 / Leap like a little deer)·`forest_hedgehog`(두 팔 동글동글 데굴데굴 / Roll your arms like a hedgehog) 2종 추가(총 40종), `funsong` `dance.cues[9]` → `forest_deer` (`사슴이처럼 폴짝폴짝 뛰어요! / Leap, leap like a little deer!`), `dance.cues[10]` → `forest_hedgehog` (`두 팔을 동글동글 데굴데굴! / Roll your arms round and round!`). 나머지 14줄과 가사(`sections`)·`times`/`timesEn`·음원 URL(`?v=3.2.2` 포함)은 완전 불변입니다.
- 버전: `version.json`, `index.html`, `js/app.js`(`DANCE_QV = '?v=3.2.8'`), `js/data.js`(`version`), `README.md`를 `v3.2.8`으로 올렸습니다.
- 검증: Playwright 390×844 모바일에서 라이브 `https://kids.hancum.com/`의 `funsong`을 한국어·영어 모드로 처음부터 끝까지 1배속 실시간 재생(각 16줄 전부 전환·60fps 샘플 약 2,800프레임)해 9번 줄 `forest_deer`·10번 줄 `forest_hedgehog`가 모두 정상 응답(포스터 webp HTTP 200 · 영상 mp4 HTTP 206 Range)으로 실제 재생되고 가사·율동 전환 오차 최대 0.02초(KO 0.017초 · EN 0.016초, 9번 줄 0.011/0.006초 · 10번 줄 0.013/0.013초), 콘솔·페이지 에러 0건·HTTP 4xx/5xx 0건임을 확인했습니다. 기존 숲속 6동작과 다른 4곡(`handwash` `hw_soap` · `toothbrush` `tb_squeeze` · `road` `road_inside` · `dino` `dino_stomp`)도 정상 로드되고 보호 기능(pointer-events/contextmenu/dragstart 차단·controlsList·PiP 비활성·워터마크·저작권 문구)이 유지됨을 확인했습니다. 대표 스크린샷(`09_forest_deer.png`·`10_forest_hedgehog.png`)과 2동작 비교 접촉 시트(`deer_hedgehog_pair.png`)는 `work/kids_forest_dance_shots/v328/`에 저장했습니다.

## v3.2.7 변경 — 🐰 숲속 동물 친구들 전용 율동 6동작(forest_*)
- 공용 클립(`jump`·`sway`·`clap`·`wave`)을 돌려 쓰던 마지막 공용 곡 `🐰 숲속 동물 친구들 율동송`(`funsong`)을 **숲속 동물 전용 수채화 클립 6종**으로 완전히 교체했습니다. 이로써 1차 율동 5곡(`toothbrush`·`handwash`·`dino`·`road`·`funsong`)이 **전부 전용 율동 100%**가 되었습니다.
  `forest_rabbit` 하늘이가 두 손을 가슴 앞에 귀엽게 모으고 제자리에서 깡충깡충 + 옆의 하얀 아기 토끼도 함께 깡충깡충 · `forest_bear` 양팔을 옆으로 둥글게 벌려 뒤뚱뒤뚱 씩씩하게 걷기 + 갈색 아기 곰도 엉금엉금 걷기 · `forest_squirrel` 빈 손으로 가슴 앞에 동그랗게 모으는 흉내 + 옆의 아기 다람쥐가 도토리를 두 손으로 꼭 안고 있기 · `forest_owl` 양손으로 눈 옆에 동그란 안경 모양을 만들며 깜빡깜빡 + 나뭇가지 위 아기 부엉이도 큰 눈을 깜빡깜빡 · `forest_fox` 까치발로 사뿐사뿐 살금살금 걷기 + 옆의 아기 여우도 살금살금 · `forest_jump` 토끼·곰·다람쥐·부엉이·여우가 모두 모인 숲속 빈터에서 하늘이가 두 손을 높이 번쩍 들고 환하게 웃으며 폴짝 점프! 짜잔!
- 햇살 비치는 **초록 숲속 빈터** 배경(파스텔 나무·풀밭·들꽃·나뭇잎 햇살, `card_funsong.webp` 참고)에서 수채화 캐릭터(하늘이)가 아기 동물 친구들과 함께 율동합니다. 욕실(`tb_*`·`hw_*`)·공룡 초원(`dino_*`)·동네 도로(`road_*`)와 분위기가 완전히 다릅니다.
- **부모·교사 안전·상식 기준**: 하늘이는 동물 귀·꼬리·머리띠 같은 소품 없이 **100% 평범한 차림**(민트 티셔츠·노란 반바지·베이지 운동화)만 유지하고, 도토리는 다람쥐만 두 손으로 들고 있으며 하늘이의 입·손에는 어떤 열매·풀도 없습니다. 고슴도치 가사(10번 줄)도 머리로 구르는 위험한 동작 대신 **"두 팔을 동글동글 데굴데굴!"** 안전 율동으로 다듬었습니다. 텍스트·로고·워터마크는 0건입니다.
- 클립 규격은 기존과 동일: `assets/dance_forest_*.mp4`(무음·4초 루프·720×406·H.264 Main `yuv420p` `+faststart`, CRF 24, 각 235~400KB) + 포스터 `assets/dance_forest_*.webp`(720×406, 1.6초 프레임, 약 59~67KB). 6개 포즈를 각각 새로 생성한 뒤 4초 영상으로 만들었고(8프레임·16프레임 접촉 시트, 1.6초 풀프레임, 손·발·동물 확대 크롭 전수 육안 검수 완료) 이상 없는 원본을 반영했습니다.
- `js/data.js`의 `danceClips`에 `forest_rabbit`·`forest_bear`·`forest_squirrel`·`forest_owl`·`forest_fox`·`forest_jump` 6종을 추가하고, `funsong` 곡의 `dance.cues` 16줄을 전용 동작으로 다시 매핑했습니다(0·9번 `forest_rabbit`, 1·6·14번 `forest_bear`, 2·10번 `forest_squirrel`, 3번 `forest_owl`, 8번 `forest_fox`, 4·5·7·11·12·13·15번 `forest_jump`). 한/영 말풍선(`point`) 문구도 가사에 맞게 다듬었습니다. 가사(`sections`)·`times`/`timesEn` 시간표·음원 URL(`?v=3.2.2` 포함)·다른 4곡과 기존 클립 32종은 **그대로** 유지했습니다.
- 버전: `version.json`, `index.html`, `js/app.js`(`DANCE_QV = '?v=3.2.7'`), `js/data.js`(`version`), `README.md`를 `v3.2.7`으로 올렸습니다.
- 검증: Playwright 390×844 모바일에서 라이브 `https://kids.hancum.com/`의 `funsong`을 한국어·영어 모드로 처음부터 끝까지 1배속 실시간 재생(각 16줄 전부 전환·60fps 샘플 약 2,800프레임)해 전용 6동작이 모두 정상 응답(포스터 webp HTTP 200 · 영상 mp4 HTTP 206 Range)으로 실제 재생되고 가사·율동 전환 오차 최대 0.02초(KO 0.019초 · EN 0.017초), 콘솔·페이지 에러 0건·HTTP 4xx/5xx 0건임을 확인했습니다. 다른 4곡(`handwash` `hw_soap` · `toothbrush` `tb_squeeze` · `road` `road_inside` · `dino` `dino_stomp`)도 정상 로드되고 보호 기능(pointer-events/contextmenu/dragstart 차단·controlsList·PiP 비활성·워터마크·저작권 문구)이 유지됨을 확인했습니다. 대표 스크린샷과 6동작 비교 접촉 시트(`forest_6actions_sheet.png`)는 `work/kids_forest_dance_shots/`에 저장했습니다.

## v3.2.6 변경 — 🚦 차 조심 길 조심 교통안전 전용 율동 6동작(road_*)
- 공용 클립(`look`·`sway`·`wave`)을 돌려 쓰던 `🚦 차 조심 길 조심`(`road`) 1곡을 **교통안전 전용 수채화 클립 6종**으로 완전히 교체했습니다.
  `road_inside` 차도에서 떨어진 보도 안쪽(담장·가로수 쪽)을 양팔 가볍게 흔들며 차분히 걷기 · `road_hands_out` 두 손을 주머니 밖으로 빼고 자연스럽게 앞뒤로 흔들며 앞을 똑바로 보고 걷기 · `road_look` 횡단보도 앞 보도 위에 멈춰 서서 고개를 왼쪽·오른쪽으로 돌리며 차 살피기 · `road_stop` 빨간 보행 신호 앞 보도 위에 두 발 모으고 서서 한 손을 귀에 대고 차 소리 듣기 · `road_alley` 동네 골목길 모퉁이에서 뛰지 않고 고개를 살짝 내밀어 차가 나오는지 살피기 · `road_cross` 초록 보행 신호와 정지선 뒤에 멈춘 노란 꼬마 자동차, 한 손을 번쩍 높이 들고 횡단보도 건너기
- 햇살 가득한 동네 보도·횡단보도 배경(파스텔 가로수·낮은 상가/주택·하얀 횡단보도 줄·노란/민트 꼬마 자동차)에서 수채화 캐릭터(하늘이)가 바른 교통안전 행동만 보여 줍니다. 아이는 항상 보도 안쪽/보도 위 대기선 안에 있고, 신호등은 글자 없이 빨강(`stop`)·초록(`cross`) 색으로만 구분되며 `cross`의 노란 자동차는 정지선 뒤에 완전히 멈춰 있습니다. 텍스트·로고·워터마크는 없습니다.
- 클립 규격은 기존과 동일: `assets/dance_road_*.mp4`(무음·4초 루프·720×406·H.264 Main `yuv420p` `+faststart`, CRF 24, 각 151~230KB) + 포스터 `assets/dance_road_*.webp`(720×406, 1.6초 프레임, 약 42~51KB). 6개 포즈를 각각 새로 생성한 뒤 4초 영상으로 만들었고(8프레임·16프레임 접촉 시트와 손·발·신호등·자동차 확대 크롭 전수 육안 검수 완료), `look`은 고개를 오른쪽·왼쪽 모두 돌리도록 재생성한 버전을 반영했습니다.
- `js/data.js`의 `danceClips`에 `road_inside`·`road_hands_out`·`road_look`·`road_stop`·`road_alley`·`road_cross` 6종을 추가하고, `road` 곡의 `dance.cues` 16줄을 전용 동작으로 다시 매핑했습니다(0·1번 보도 안쪽 `road_inside`, 2·3번 손 밖으로 `road_hands_out`, 4·6·12·14번 멈춰서 듣기 `road_stop`, 5·9·13번 좌우 살피기 `road_look`, 7·10·11·15번 손 들고 건너기 `road_cross`, 8번 골목 모퉁이 `road_alley`). 한/영 말풍선(`point`) 문구도 안전 수칙에 맞게 다듬었습니다. 가사(`sections`)·`times`/`timesEn` 시간표·음원 URL(`?v=3.2.2` 포함)은 **그대로** 유지했습니다.
- 버전: `version.json`, `index.html`, `js/app.js`(`DANCE_QV = '?v=3.2.6'`), `js/data.js`(`version`), `README.md`를 `v3.2.6`으로 올렸습니다.
- 검증: Playwright 390×844 모바일에서 라이브 `https://kids.hancum.com/`의 `road`를 한국어·영어 모드로 처음부터 끝까지 1배속 실시간 재생(각 16줄 전부 전환·60fps 샘플 약 2,600프레임)해 전용 6동작이 모두 정상 응답(포스터 webp HTTP 200 · 영상 mp4 HTTP 206 Range)으로 실제 재생되고 가사·율동 전환 오차 최대 0.02초(KO 0.016초 · EN 0.018초), 콘솔·페이지 에러 0건·HTTP 4xx/5xx 0건임을 확인했습니다. 다른 곡(`toothbrush` `tb_squeeze` · `dino` `dino_stomp`)도 정상 로드되고 보호 기능(pointer-events/contextmenu/dragstart 차단·controlsList·PiP 비활성·워터마크·저작권 문구)이 유지됨을 확인했습니다. 대표 스크린샷과 6동작 비교 접촉 시트(`road_6actions_sheet.png`)는 `work/kids_road_dance_shots/`에 저장했습니다.

## v3.2.5 변경 — 🦖 아기 공룡 쿵쿵쿵 3동작(dino_tail·dino_chomp·dino_splash) 재생성
- 사용자가 직접 지적한 **3개 클립만** 다시 만들어 교체했습니다. `dino_stomp`·`dino_jump`·`dino_fly` 3동작과 나머지 콘텐츠·가사·`times`/`timesEn`·음원 URL(`?v=3.2.2`)은 그대로 유지했습니다.
  - `dino_tail`: 하늘이에게서 공룡 꼬리 소품을 완전히 빼고, 평범한 노란 반바지 차림으로 양손을 허리·엉덩이에 얹고 엉덩이를 살랑살랑 흔드는 율동만 하도록 재생성했습니다. 꼬리를 살랑살랑 흔드는 건 옆의 아기 공룡뿐입니다.
  - `dino_chomp`: 하늘이의 입과 손에서 풀·잎사귀를 모두 뺐습니다. 하늘이는 입과 손에 풀이 전혀 없는 깨끗한 상태로 두 팔을 위아래로 크게 벌렸다 닫으며 '큰 입 벌려 냠냠' 흉내 율동만 하고, 풀잎 냠냠은 옆의 아기 공룡만 합니다.
  - `dino_splash`: 하늘이는 신발을 벗고 맨발로 얕은 연못에서 첨벙첨벙 물장구를 치며, 벗어 둔 베이지 운동화 한 켤레는 연못가 마른 잔디밭 위에 가지런히 놓여 있습니다.
- `dino_chomp` 말풍선(`dance.cues[3]`)도 아이에게 풀을 먹으라고 권하는 뉘앙스가 없도록 다듬었습니다: KO `냠냠냠, 맛있는 초록 풀!` → **`아기 공룡 냠냠냠! 손으로 따라 해 냠냠냠!`** / EN `Yum yum, tasty green grass!` → **`Baby dino munches! Chomp along with your hands!`** (16줄 `action` 매핑·가사·`times`/`timesEn`은 그대로)
- 클립 규격은 기존과 동일: `assets/dance_dino_tail/chomp/splash.{mp4,webp}` — 무음·4초 루프·720×406·H.264 Main `yuv420p` `+faststart`, 각 242~373KB / 포스터 webp 720×406, 약 41~43KB. 기존 와이드 초원 배경(`base_dino_wide.png`)을 `--edit` 기준으로 3개 포즈만 새로 생성한 뒤 4초 영상으로 만들었습니다(8프레임·16프레임 접촉 시트와 확대 크롭 전수 육안 검수 완료).
- 버전: `version.json`, `index.html`, `js/app.js`(`DANCE_QV = '?v=3.2.5'`), `js/data.js`(`version`), `README.md`를 `v3.2.5`로 올렸습니다.
- 검증: Playwright 390×844 모바일에서 라이브 `https://kids.hancum.com/`의 `dino`를 한국어·영어 모드로 처음부터 끝까지 실시간 재생해(각 16줄 전부 전환), 교체한 3동작(`dino_tail`·`dino_chomp`·`dino_splash`)을 포함한 공룡 전용 6동작이 정상 응답(포스터 webp HTTP 200 · 영상 mp4 HTTP 200/206 Range 스트리밍)으로 실제 재생되고 가사·율동 전환 오차 최대 0.02초(KO 0.018초 · EN 0.016초), 콘솔·페이지 에러 0건임을 확인했습니다. 수정 스크린샷 3장과 새 6동작 비교 접촉 시트는 `work/kids_dino_dance_shots/v325/`에 저장했습니다.

## v3.2.4 변경 — 🦖 아기 공룡 쿵쿵쿵 공룡 전용 율동 6동작
- 공용 클립(`stomp`·`sway`·`clap`·`wave`·`jump`)을 돌려 쓰던 `🦖 아기 공룡 쿵쿵쿵`(`dino`) 1곡을 **공룡 전용 수채화 클립 6종**으로 완전히 교체했습니다.
  `dino_stomp` 한 발 높이 쿵쿵쿵 공룡 걸음 · `dino_tail` 엉덩이를 살짝 돌려 연두 공룡 꼬리 소품 살랑살랑 · `dino_chomp` 두 팔을 큰 입처럼 벌렸다 닫으며 풀을 냠냠 · `dino_jump` 양손을 머리 위로 번쩍 들고 폴짝 점프 · `dino_fly` 양팔을 옆으로 활짝 펴 익룡처럼 펄럭펄럭 · `dino_splash` 초원 옆 얕은 파스텔 연못에서 첨벙첨벙 물장구
- 욕실 시리즈(tb_*·hw_*)와 분위기가 확연히 다른 **초록빛 공룡 초원** 배경(파스텔 풀밭·둥근 언덕·멀리 작은 화산·구름, `cover_fun_dino.webp` 참고)에서 수채화 캐릭터(하늘이)가 작고 귀여운 연두빛 아기 공룡 친구와 함께 율동합니다. 기준 키 비주얼 1장을 만든 뒤 같은 이미지를 편집해 6동작의 그림체·캐릭터·배경을 일관되게 맞췄습니다.
- 클립 규격은 기존과 동일: `assets/dance_dino_*.mp4`(무음·4초 루프·720×406·H.264 Main `yuv420p` `+faststart`, 각 256~410KB) + 포스터 `assets/dance_dino_*.webp`(720×406, 약 34~37KB).
- `js/data.js`의 `danceClips`에 `dino_*` 6종을 추가하고, `dino` 곡의 `dance.cues` 16줄을 전용 동작으로 다시 매핑했습니다(0·4·11·12번 공룡 걸음 `dino_stomp`, 1·5·13번 꼬리 `dino_tail`, 2·3번 냠냠 큰 입 `dino_chomp`, 6·7·14·15번 폴짝 `dino_jump`, 8·9번 날개 `dino_fly`, 10번 물장구 `dino_splash`). 한/영 말풍선(`point`) 문구도 각 줄 가사에 맞게 다듬었습니다. `times`/`timesEn` 시간표와 `sections` 가사, 음원 URL은 **그대로** 유지해 60fps 1:1 싱크를 건드리지 않았습니다. 다른 곡(`toothbrush`·`handwash`·`road`·`funsong`)의 율동은 그대로입니다.
- 버전: `version.json`, `index.html`, `js/app.js`(`DANCE_QV = '?v=3.2.4'`), `README.md`를 `v3.2.4`으로 올렸습니다. v3.2.2에서 5곡 MP3에 붙인 `?v=3.2.2`는 그대로 둡니다.
- 검증: Playwright 390×844 모바일에서 라이브 `https://kids.hancum.com/`의 `dino`를 한국어·영어 모드로 처음부터 끝까지 실시간 재생해, 16줄 전환마다 공룡 전용 클립 6종이 정상 응답(포스터 webp HTTP 200 · 영상 mp4 HTTP 200/206 Range 스트리밍)으로 실제 재생되고(가사·율동 전환 오차 최대 0.02초) 콘솔 에러 0건임을 확인했습니다.

## v3.2.3 변경 — 🧼 보글보글 손 씻기송 손 씻기 전용 율동 6동작
- 공용 클립(`wash`·`clap`·`wave`)을 돌려 쓰던 `🧼 보글보글 손 씻기송`(`handwash`) 1곡을 **손 씻기 전용 수채화 클립 6종**으로 완전히 교체했습니다.
  `hw_soap` 비누 쏙, 물 틀기(흐르는 물) · `hw_palms` 손바닥 쓱쓱(거품 시작) · `hw_back` 손등·손가락 사이 쓱쓱 · `hw_nails` 손톱 밑 보글보글(거품이 솔솔) · `hw_rinse` 흐르는 물에 헹구기(맑은 물방울) · `hw_towel` 수건으로 싹싹 닦고 반짝 깨끗하게
- 양치 전용 클립(`tb_*`)과 같은 **파스텔 민트 욕실 세면대** 배경에서 같은 수채화 캐릭터(하늘이)가 손을 씻는 모습으로, 놀이방 배경의 공용 클립과 한눈에 다릅니다. 기준 키 비주얼 1장을 만든 뒤 같은 이미지를 편집해 6동작의 그림체·캐릭터·배경을 일관되게 맞췄습니다.
- 클립 규격은 기존과 동일: `assets/dance_hw_*.mp4`(무음·4초 루프·720×406·H.264 Main `yuv420p` `+faststart`, 각 203~294KB) + 포스터 `assets/dance_hw_*.webp`(720×406, 약 22~24KB).
- `js/data.js`의 `danceClips`에 `hw_*` 6종을 추가하고, `handwash` 곡의 `dance.cues` 16줄을 전용 동작으로 다시 매핑했습니다(0번 비누·물 `hw_soap`, 1·4·12번 손바닥 `hw_palms`, 2·8번 손등·손목 `hw_back`, 3·5·13번 손톱·거품 `hw_nails`, 6·9·14번 헹구기 `hw_rinse`, 7·10·11·15번 수건·반짝 `hw_towel`). 한/영 말풍선(`point`) 문구도 각 줄 가사에 맞게 다듬었습니다. `times`/`timesEn` 시간표와 `sections` 가사, 음원 URL은 **그대로** 유지해 60fps 1:1 싱크를 건드리지 않았습니다. 다른 4곡(`toothbrush`·`road`·`dino`·`funsong`)의 율동은 그대로입니다.
- 버전: `version.json`, `index.html`, `js/app.js`(`DANCE_QV = '?v=3.2.3'`), `README.md`를 `v3.2.3`으로 올렸습니다. v3.2.2에서 5곡 MP3에 붙인 `?v=3.2.2`는 그대로 둡니다.
- 검증: Playwright 390×844 모바일에서 라이브 `https://kids.hancum.com/`의 `handwash`를 한국어·영어 모드로 처음부터 끝까지 실시간 재생해, 16줄 전환마다 손 씻기 전용 클립 6종이 정상 응답(포스터 webp HTTP 200 · 영상 mp4 HTTP 200/206 Range 스트리밍)으로 실제 재생되고(가사·율동 전환 오차 최대 0.02초) 콘솔 에러 0건임을 확인했습니다.

## v3.2.2 변경 — 사용자가 직접 고친 가사 5곡 (한/영 음원 재생성·싱크 재정렬)
전수 점검에서 어색한 가사 5곡을 사용자(사모님)가 직접 고쳐 주셨고, 한국어·영어 가사와 노래 음원을 모두 새로 만들어 반영했습니다.

| 곡 | 줄 | 바뀐 한국어 가사 | 바뀐 영어 가사 |
|---|---|---|---|
| 🚦 딸깍! 안전벨트송 (`seatbelt`) | 9 | 복도에서 뛰지 않아요 → **버스 안에서 뛰지 않아요** | No running in the aisle → **Don't run inside the bus** |
| 🚦 몰라요, 안 돼요! (`stranger`) | 11 | 거절하고 도와요 → **거절하고 돌아가요** | Say no and run for help → **Say no and walk away** |
| 🚦 불조심 119 (`fire119`) | 5·13 | 삐삐 소리가 울려요 → **삐뽀삐뽀 달려와요** | Beep-beep, the alarm rings → **Wee-oo, wee-oo, here they come!** |
| 🌙 엄마 품 토닥토닥 (`momhug`) | 1 | 토닥토닥 등을 맞아요 → **따뜻하게 토닥여 줘요** | Pat, pat goes my back → **Warmly pat, pat me** |
| 🚦 치카치카 반짝반짝 (`toothbrush`) | 7·15 | 냠냠 맛있어요 → **상쾌하고 개운해요** | Yum-yum, you can eat! → **So fresh and squeaky clean!** |

- `toothbrush`는 후렴 마지막 줄 말풍선(`dance.cues[7]`·`[15]`)도 함께 교체: KO `우와! 상쾌하고 개운해요!` / EN `So fresh and squeaky clean!` (기존 `냠냠! 맛있게 먹을 준비 완료` 제거). 양치 전용 율동 6동작(`assets/dance_tb_*`)은 v3.2.1 그대로 유지합니다.
- 5곡 모두 한국어(`audio/*.mp3`)·영어(`audio/en/*.mp3`) 노래를 16줄(자장가 `momhug`는 12줄) 전체 가사로 새로 생성하고, Whisper 전사로 바뀐 가사까지 누락 없이 불렸는지 검증했습니다. (이전에 뒷가사가 잘렸던 `momhug`도 12줄 끝까지 불리고 페이드아웃으로 마무리되는 것을 확인.)
- 새 음원에 맞춰 `times`(KO)와 `timesEn`(EN)을 각 줄 실제 발성 시작 시각으로 다시 정렬했습니다. `momhug`는 이전에 `null`이던 8~11줄 시각도 채웠습니다.
- 5곡 오디오 URL에 `?v=3.2.2` 캐시 버스팅을 붙여 브라우저가 예전 MP3를 쓰지 않도록 했습니다(`version.json`·`index.html`·`js/app.js`의 `?v=`도 3.2.2).
- 검증: Playwright 390×844 모바일에서 라이브 `https://kids.hancum.com/`의 5곡을 한국어·영어로 확인했습니다. `toothbrush`는 한국어·영어 모두 처음부터 끝까지 1배속 실시간 재생으로 16줄 가사 하이라이트·양치 전용 율동 6동작·말풍선이 같은 프레임에 전환(전환 오차 최대 0.02초)됨을 확인했고, 나머지 4곡은 16줄(자장가 `momhug`는 12줄) 전 줄 구간 탐색에서 하이라이트 줄이 시간표와 일치하고 바뀐 줄 구간 재생·스크린샷이 정상임을 확인했습니다. 5곡 모두 새 가사가 정확히 표시되고 옛 문구(`냠냠 맛있어요`·`Yum-yum`·`복도에서 뛰지 않아요` 등)가 남지 않았으며, 새 MP3가 `?v=3.2.2`로 HTTP 206 로드, 콘솔·페이지 에러 0건이었습니다.

## v3.2.1 변경 — 🦷 치카치카 반짝반짝 양치 전용 율동 6동작
- 공용 클립(`brush`·`wash`·`clap`·`wave`)을 돌려 쓰던 `🦷 치카치카 반짝반짝`(`toothbrush`) 1곡을 **양치 전용 수채화 클립 6종**으로 완전히 교체했습니다.
  `tb_squeeze` 치약 쏙 짜기 · `tb_updown` 앞니 위아래 쓱쓱 · `tb_molar` 어금니 동그랗게(거품 보글보글) · `tb_tongue` 혀 살살 닦기 · `tb_rinse` 컵으로 헹구고 씻기 · `tb_sparkle` 반짝반짝 웃기
- 같은 수채화 어린이 캐릭터가 **욕실 세면대** 배경에서 양치하는 모습으로, 놀이방 배경의 공용 클립과 한눈에 다릅니다. 기준 키 비주얼 1장을 만든 뒤 같은 이미지를 편집해 6동작의 그림체·캐릭터·배경을 일관되게 맞췄습니다.
- 클립 규격은 기존과 동일: `assets/dance_tb_*.mp4`(무음·4초 루프·720×406·H.264 Main `yuv420p` `+faststart`, 각 204~274KB) + 포스터 `assets/dance_tb_*.webp`(720×406, 약 19KB).
- `js/data.js`의 `danceClips`에 `tb_*` 6종을 추가하고, `toothbrush` 곡의 `dance.cues` 16줄을 전용 동작으로 다시 매핑했습니다(0번 치약 짜기 `tb_squeeze`, 9번 혀 닦기 `tb_tongue`, 11번 컵 정리 `tb_rinse` 등). `times`/`timesEn` 시간표와 `sections` 가사는 **그대로** 유지해 60fps 1:1 싱크를 건드리지 않았습니다. 다른 4곡의 율동은 그대로입니다.
- 검증: Playwright 390×844 모바일에서 라이브 `https://kids.hancum.com/`의 `toothbrush`를 한국어·영어 모드로 처음부터 끝까지 실시간 재생해, 16줄 전환마다 6동작 전용 클립이 정상 응답(포스터 webp HTTP 200 · 영상 mp4 HTTP 200/206 Range 스트리밍)으로 실제 재생되고(가사·율동 전환 오차 최대 0.02초) 콘솔 에러 0건임을 확인했습니다.

## v3.2.0 변경 — 영어 모드 전용 음성 (선생님 인사 · 안전동화 10편 · 동요/자장가 30곡)
- **영어 모드에서 정말 영어로 들려요**: 예전에는 `audio.en`이 한국어 원곡을 그대로 가리켜 영어(`EN`)를 눌러도 한국어 음성이 나왔습니다. 이제 `audio/en/` 폴더에 영어 전용 MP3 **41개**를 새로 만들어 넣고 모든 항목의 `audio.en`을 `audio/en/...`로 연결했습니다.
  - `audio/en/teacher_hello.mp3` — 선생님 인사(영어, 따뜻한 여성 선생님 목소리 `Sulafat` · 4.5초)
  - `audio/en/story_<id>.mp3` 10편 — 안전동화 영어 낭독(같은 선생님 목소리, 컷 사이 0.55초 여백 · 약 22~30초)
  - `audio/en/(safety|fun|lullaby)_<id>.mp3` 30곡 — 영어 가사(`lines[].en`)를 그대로 부르는 영어 동요·자장가(약 50~60초, 보컬 + 반주)
- **언어별 자막·가사 싱크**: 한국어와 영어는 음원 길이·문장 시점이 달라서, 영어용 시각표를 따로 저장합니다.
  - 안전동화: `startsEn`(컷 시작 초 배열) · `totalEn`(영어 음원 길이). `starts`/`total`은 한국어 원본 그대로.
  - 동요·자장가: `timesEn`(가사 줄 시작 초 배열, `sections`의 모든 줄과 1:1 · 안 불린 줄은 `null`). `times`는 한국어 원본 그대로.
  - `js/app.js`의 `storyStartsOf()`·`songTimesOf()`가 현재 언어에 맞는 시각표를 골라 쓰므로, `EN` 모드에서는 영어 자막·가사 하이라이트·줄 탭 점프·율동 큐(`dance.cues`)가 모두 **영어 음성에 맞춰** 움직입니다.
  - 영어 가사 줄 시각표(`timesEn`)는 생성된 영어 노래를 Whisper(단어 타임스탬프)로 전사한 뒤 가사와 정렬해 얻었고, 앞부분 무음·건너뛴 첫 단어 등 5곳은 음량 엔벨로프로 보정했습니다.
- **인사 화면도 언어를 따라가요**: `startIntro()`가 `teacher.helloAudio[state.lang]`을 골라 재생하고, 인사 화면에서 `KR | EN`을 누르면 바뀐 언어의 인사 음원으로 다시 재생합니다.
- **폴백 배지**: 영어 음원이 있는 41개 항목은 `'원곡 오디오 · 영어 자막'` 배지를 표시하지 않습니다. (영어 음원이 없거나 로드에 실패한 항목만 기존처럼 한국어 원곡으로 자동 폴백하며 배지가 나타납니다.)
- 검증: Playwright 390×844 모바일에서 EN 모드 선생님 인사·안전동화 10편·동요/자장가 30곡 전수(음원 경로·폴백 배지 숨김·`startsEn`/`timesEn` 일치)와 율동 5곡 실시간 전환(가사·율동 큐 같은 프레임)을 확인, 콘솔 에러 0건.

## v3.1.0 변경 — 가사에 맞춘 율동 동요
- **가사 시간표(`times`) 1:1 직결 율동**: 별도 타이머를 쓰지 않고, 60fps `requestAnimationFrame`으로 가사 하이라이트를 갱신하는 `highlightLyrics`가 활성 가사 줄(`activeLineIdx`)을 바꾸는 바로 그 순간(같은 JS 실행·같은 프레임)에 율동 클립과 율동 포인트를 함께 바꿉니다. 그래서 가사 하이라이트와 율동 전환 오차가 **0.00초**입니다.
- **율동 클립 라이브러리 8동작** (`assets/dance_<동작>.mp4`, 무음·4초 루프·720×406·H.264 `yuv420p` `+faststart`, 각 260~374KB / 합계 약 2.4MB):
  `wash` 손 씻기 쓱싹 · `brush` 치카치카 양치 · `wave` 손 흔들기 안녕 · `clap` 짝짝짝 박수 · `stomp` 쿵쿵 발구르기 · `jump` 폴짝 점프 · `sway` 좌우로 흔들흔들 · `look` 좌우 살피기
  (수채화 어린이 캐릭터 **하늘이**가 같은 놀이방 배경에서 부드럽게 율동. 동작별 첫 프레임 포스터 `assets/dance_<동작>.webp`)
- **1차 적용 5곡** (표지 카드 안 `💃 율동 보기` / `🖼️ 그림 보기` 버튼으로 전환, 율동 데이터가 있는 곡은 자동으로 율동 ON·기본 설정):
  1. 🚦 보글보글 손 씻기송 (`handwash`) — v3.2.3에서 손 씻기 전용 6동작(hw_*)으로 교체
  2. 🚦 치카치카 반짝반짝 (`toothbrush`) — v3.2.1에서 양치 전용 6동작(tb_*)으로 교체
  3. 🚦 차 조심 길 조심 (`road`) — v3.2.6에서 교통안전 전용 6동작(road_*)으로 교체
  4. 🎵 아기 공룡 쿵쿵쿵 (`dino`) — v3.2.4에서 공룡 전용 6동작(dino_*)으로 교체, v3.2.5에서 3동작(tail·chomp·splash) 재생성
  5. 🎵 숲속 동물 친구들 율동송 (`funsong`) — v3.2.7에서 숲속동물 전용 6동작(forest_*)으로 교체, v3.2.8에서 사슴·고슴도치 전용 2동작(forest_deer·forest_hedgehog) 추가(총 8동작), v3.2.9에서 단체 컷 forest_jump를 하늘이+7친구 전원 단체 율동으로 교체
- **율동 포인트 말풍선**: 영상 아래 말풍선이 현재 가사 줄에 맞는 율동 포인트를 보여 줍니다(한/영 지원, 예: `양손을 보글보글 비벼요!` / `Rub your palms together!`). 노래 시작 전에는 `준비됐나요? 같이 율동해요!`를 보여 줍니다.
- **보호 유지**: 율동 `<video>`에도 `pointer-events:none`, `contextmenu`·`dragstart` 차단, `controlsList="nodownload noplaybackrate"`, `disablePictureInPicture`, 워터마크·저작권 표기를 그대로 적용했습니다.
- 그 밖의 다른 곡(안전동요·신나는 동요·자장가)은 기존처럼 표지 그림으로 보이며, `js/data.js`에 `dance.cues`만 추가하면 바로 율동 모드가 켜집니다.

## v3.0.1 변경
- **선생님 인사 영상 전환**: 360ms 간격으로 5장 그림을 갈아끼우던 플립북을 부드럽게 움직이는 수채화 인사 영상(`assets/teacher_hello.mp4`)으로 교체했습니다. 인사 영상은 무음으로 재생되고 기존 `audio/teacher_hello.mp3` 목소리가 함께 나옵니다.
- **부드러운 장면 전환**: `gate → intro → hub` 화면 전환과 선생님 프레임·말풍선·안내 버튼 등장에 `opacity`·`transform` 트랜지션을 적용했습니다.
- **콘텐츠 보호 유지**: `<video>`에도 우클릭·드래그 차단, `pointer-events: none`, 워터마크·저작권 표기를 동일하게 적용했습니다.

## v3.0.0 새 기능

### 전체 한/영 전환 (`KR | EN`)
- 상단 헤더의 원터치 토글 하나가 모든 화면을 따라다닙니다. 선택 언어는 `localStorage`(`kids.v3.lang`)에 저장되어 새로고침·화면 이동 후에도 유지됩니다.
- UI 라벨, 카테고리명, 40편 제목·대본·가사, 퀴즈·스티커·사운드보드·리듬놀이 문구가 모두 `{ ko, en }` 키로 분리되어 있습니다.
- 영어(`en`) 모드에서만 **`한글 뜻 보기` (`Show Korean`)** 토글이 가사 카드/동화 대본 아래에 나타납니다(기본 OFF, `kids.v3.showKo`에 저장). 켜면 한국어 원문이 함께 표시됩니다.

### 듣기 구조 고도화
- **단일 전역 오디오 컨트롤러** `js/player.js` (`window.KidsPlayer`)가 `<audio id="globalAudio">` 하나로 동화·동요·자장가 재생을 관리합니다.
- **하단 미니 플레이어 바**: 목록·허브·놀이방 등 다른 화면에서도 현재 곡 제목/카테고리/순번, 재생·일시정지, 이전·다음 곡을 제어하고, 정보를 누르면 재생 화면으로 돌아갑니다. 재생은 화면 이동 중에도 이어집니다.
- **재생 모드 상태 머신 `repeatMode`**: `off`(1회 재생 후 정지) → `one`(한 곡 반복) → `all`(카테고리 전체 순차 재생 후 처음부터 반복). 버튼을 누를 때마다 순환하며 `kids.v3.repeatMode`에 저장됩니다.
- **이전 / 다음 곡** 버튼과 `1 / 10` 트랙 번호가 컨트롤러 상태와 동기화됩니다.
- **가사 싱크 점프**: 현재 줄 하이라이트(rAF)를 유지하고, 가사 줄을 탭하면 그 줄의 `times[i]`로 즉시 이동합니다. `times[i]`가 `null`인 미수록 줄은 비활성 표시(`is-nojump`, `aria-disabled`)됩니다.
- **슬립 타이머**: `끄기 / 15분 / 30분 / 60분`. 남은 시간이 배지와 패널에 카운트다운되며, 시간이 다 되면 1.8초 볼륨 페이드아웃 후 일시정지합니다.
- **키즈 락(화면 잠금)**: 동화·노래 재생 화면의 `🔒 키즈 락` 버튼으로 켜며, 켜진 동안에는 오버레이가 모든 터치와 뒤로가기(Esc·브라우저 back)·언어 전환·곡 변경·슬립 타이머를 차단합니다. 중앙 잠금 아이콘을 **3초간 길게 누르기(`pointerdown` 3000ms)** — 진행 링 게이지 표시 — 로만 해제됩니다.

### 오디오 트랙 매핑 (`audio: { ko, en }`) — v3.2.0 영어 전용 음원 적용
- 모든 콘텐츠의 `audio`는 `{ ko: 'audio/xxx.mp3', en: 'audio/en/xxx.mp3' }` 스키마입니다. 한국어 모드는 `audio.ko`(기존 한국어 음원), 영어 모드는 `audio.en`(v3.2.0에서 새로 만든 영어 음원)을 재생합니다.
- 영어 음원이 없는 항목(`en === ko`)이거나 영어 음원 로드에 실패하면 컨트롤러가 자동으로 `ko` 원곡으로 폴백하고 화면에 **`원곡 오디오 · 영어 자막`** 배지를 표시합니다. 현재 41개 항목 모두 영어 음원이 있어 영어 모드에서 이 배지는 보이지 않습니다.
- **영어 음원 추가·교체 방법**: `audio/en/` 폴더에 영어 MP3를 넣고 `js/data.js`에서 해당 항목의 `audio.en` 값(예: `audio/en/story_crosswalk.mp3`)과 영어 시각표(`startsEn`/`timesEn`)를 새 음원에 맞춰 바꾸면 끝입니다. (시각표가 없거나 줄 수가 맞지 않으면 한국어 시각표를 쓰지 않고 안전하게 비활성/균등 배분으로 동작합니다.)
- 파일 구조: `js/player.js`(전역 오디오 컨트롤러), `js/app.js`(화면·i18n·놀이방), `js/data.js`(콘텐츠·i18n·놀이방 데이터), `css/style.css`

## 4대 코너(안전동화 11편 + 동요 30곡) = 41가지 콘텐츠

### 🛡️ 안전동화 (11편 · 각 5~6컷)
| # | 상황 | 제목 |
|---|---|---|
| 1 | 신호등·횡단보도 | 횡단보도는 손을 번쩍! |
| 2 | 물놀이 안전 | 물놀이는 안전하게! |
| 3 | 소방서·불조심 대피 | 불이 나면 낮게 낮게! |
| 4 | 놀이터 안전 | 놀이터는 차례차례 쏙! |
| 5 | 낯선 사람 조심 | 낯선 사람은 안 돼요! |
| 6 | 통학버스·안전벨트 | 안전벨트 딸깍! |
| 7 | 집안 전기·뜨거운 물 조심 | 집에서는 조심조심! |
| 8 | 길 잃었을 때(미아 예방) | 길을 잃으면 이렇게! |
| 9 | 눈 오는 날 빙판길 안전 | 눈 오는 날, 빙판길 조심조심! ❄️ (v3.2.51 · rainsnow에서 분리) |
| 10 | 비 오는 날 우산·빗길 안전 | 비 오는 날, 우산 쓰고 조심조심! ☔ (v3.2.51 · rainsnow에서 분리) |
| 11 | 장난감·음식 삼킴·위생 안전 | 입에 쏙? 안 돼요! |

### 🚦 안전동요 (10곡)
1 보글보글 손 씻기송 · 2 치카치카 반짝반짝 · 3 딸깍! 안전벨트송 · 4 차 조심 길 조심 · 5 한 걸음 천천히 · 6 불조심 119 · 7 몰라요, 안 돼요! · 8 골고루 냠냠 · 9 정리정돈 쓱싹쓱싹 · 10 미끄럼 조심 조심

### 🎵 신나는 동요 (10곡)
1 숲속 동물 친구들 율동송 · 2 아기 공룡 쿵쿵쿵 · 3 반짝반짝 우주 로켓 · 4 알록달록 무지개 · 5 바다 속 물고기 춤 · 6 부릉부릉 탈것 친구들 · 7 사계절 꽃바람 · 8 하나 둘 셋! 숫자 율동 · 9 개굴개굴 폴짝 · 10 생일 축하해!

### 🌙 꿈나라 동요 (10곡)
1 포근한 별빛 자장가 · 2 달님 코코 · 3 구름 이불 덮어 줄게 · 4 아기 곰의 겨울잠 · 5 숲속 밤바람 자장가 · 6 파도 소리 꿈나라 · 7 엄마 품 토닥토닥 · 8 반딧불이 작은 불빛 · 9 기차 타고 꿈나라 · 10 아침까지 쿨쿨

### 🌛 자장가 (가사 없는 30분 연주곡 5곡)
- **달빛 자장가** / Moonlight Lullaby (30:22 · F장조 60 BPM 3/4 · 6악장 · 오르골·하프·펠트 피아노·현악 패드 · `audio/lullaby_30min_full.mp3`)
- **구름 요람 오르골** / Cloud Cradle Music Box (30:22 · G장조 6/8 점4분 55 BPM · 6악장 · 오르골·글로켄슈필·셀레스타·하프 · `audio/lullaby_cloud_musicbox_30min.mp3`)
- **포근한 밤의 피아노** / Warm Night Piano (30:23 · Eb장조 4/4 52 BPM · 6악장 · 부드러운 피아노·첼로·현악·웜패드 · `audio/lullaby_warm_night_piano_30min.mp3`)
- **숲속 반딧불이 기타 자장가** / Firefly Guitar Lullaby (30:20 · 1820.41초 · G장조 4/4 58.2 BPM · 6악장 · 나일론 통기타·플루트·글로켄슈필·웜패드·슬로 스트링 · **-17.75 LUFS** · TP -1.28 dBTP · `audio/lullaby_firefly_guitar_30min.mp3`, v3.2.40)
- **별빛 하프와 밤바다 파도** / Starlight Harp and Night Sea Waves (30:19 · 1819.96초 · Eb장조 4/4 55.15 BPM · 6악장 · 콘서트 하프·셀레스타·첼로·현악·웜패드 + 자체 합성 밤바다 파도 · **-17.75 LUFS** · TP -2.52 dBTP · `audio/lullaby_starlight_harp_waves_30min.mp3`, v3.2.40)

## 파일 구조
```
index.html            화면 전체 (대문·인사·허브·목록·동화·플레이어·놀이방 + 미니 플레이어·슬립 패널·키즈 락)
css/style.css         디자인·반응형(데스크톱 1280×800 / 모바일 390×844 최적화)
js/data.js            콘텐츠 데이터 v3 ({ko,en} 텍스트, audio:{ko,en}, i18n, playroom)
js/player.js          단일 전역 오디오 컨트롤러 (KidsPlayer)
js/app.js             화면 전환·목록·플립북·언어 전환·가사 싱크·미니 플레이어·슬립·키즈 락·놀이방 4종·SyncClock(표준 싱크 엔진)·카라오케 스윕
scripts/              build_teacher_lipsync.py(선생님 인사 음성 마스터 립싱크 생성기) · check_sync.py(배포 전 싱크 자동 검사)
docs/SYNC_SPEC.md     싱크 규격서(골든 싱크 4계층 · 끼워 넣기 3단계)
templates/sync-template.json  싱크 템플릿 스키마(4계층을 한 마스터 타임라인에)
assets/               그림·영상 (door.png, teacher_*.webp, teacher_hello_ko.mp4·teacher_hello_en.mp4·teacher_hello.mp4(=KO 복사본)·teacher_base_8s.mp4·teacher_lipsync_check.png — v3.2.11 립싱크, dance_<동작>.mp4·webp(공용 8동작 + 치카치카 전용 tb_* 6동작 + 손 씻기 전용 hw_* 6동작 + 공룡 전용 dino_* 6동작 + 교통안전 전용 road_* 6동작 + 숲속동물 전용 forest_* 8동작 — v3.2.9 forest_jump 7친구 단체컷 교체),
                      card_*.webp, card_lullaby30.webp(자장가 코너)·card_lullaby30_sky.webp·card_lullaby30_lake.webp·card_lullaby30_firefly.webp·card_lullaby30_starlight.webp(자장가 5곡 커버), card_playroom.svg, story_{id}_{컷}.webp, cover_{safety|fun|lullaby}_{id}.webp)
audio/                음성·동요·자장가 48종 (한국어 원본 — 안전동화 12편(옛 rainsnow 포함)·동요 30곡·선생님 인사 1) + 30분 연주 자장가 5종(lullaby_30min_full.mp3 달빛 자장가 · lullaby_cloud_musicbox_30min.mp3 구름 요람 오르골 · lullaby_warm_night_piano_30min.mp3 포근한 밤의 피아노 · lullaby_firefly_guitar_30min.mp3 숲속 반딧불이 기타 자장가 · lullaby_starlight_harp_waves_30min.mp3 별빛 하프와 밤바다 파도)
audio/en/             영어 전용 음성 43종 (teacher_hello 1 + story_* 12(옛 rainsnow 포함) + safety/fun/lullaby_* 30)
printables/winter-safety/  겨울 안전 활동지 · 색칠놀이 A4 PDF 3종 + 미리보기 (index.html · PDF 4 · preview webp/png)
CNAME                 kids.hancum.com
version.json          버전 정보 (3.2.52)
```

## ➕ 앞으로 편수 늘리기 (확장 방법)
`js/data.js`만 고치면 목록 카드, 개수 표시, 이전/다음 이동, 미니 플레이어가 자동으로 함께 늘어납니다.

- **안전동화 추가** — `assets/`에 컷 그림과 `audio/story_{새id}.mp3`를 넣고 `stories` 배열 끝에 추가합니다.
  ```js
  {
    id: '새id', emoji: '🌟',
    situation: { ko: '상황 이름', en: 'Situation' },
    title: { ko: '동화 제목', en: 'Story Title' },
    lesson: { ko: '안전 약속 한 줄', en: 'Safety promise' },
    thumb: 'assets/story_새id_1.webp',
    audio: { ko: 'audio/story_새id.mp3', en: 'audio/en/story_새id.mp3' },
    starts: [0.4, 5.1, 10.2, 15.3, 20.4], total: 26.5,
    startsEn: [0.4, 4.1, 7.8, 12.5, 17.2], totalEn: 25.6,   // 영어 낭독용 컷 시작 시각·길이
    cuts: [{ img: 'assets/story_새id_1.webp', alt: { ko: '그림 설명', en: 'Picture description' }, text: { ko: '자막 <em>강조</em>', en: 'Caption <em>highlight</em>' } }]
  }
  ```
- **동요·자장가 추가** — 표지와 `audio/{safety|fun|lullaby}_{새id}.mp3`를 넣고 `lists.safetySong` / `lists.funSong` / `lists.lullaby` 배열 끝에 추가합니다.
  ```js
  {
    id: '새id', emoji: '🎵',
    title: { ko: '노래 제목', en: 'Song Title' },
    situation: { ko: '주제', en: 'Topic' },
    cover: 'assets/cover_safety_새id.webp',
    coverAlt: { ko: '표지 그림 설명', en: 'Cover description' },
    note: { ko: '🎵 같이 불러요!', en: '🎵 Sing along!' },
    audio: { ko: 'audio/safety_새id.mp3', en: 'audio/en/safety_새id.mp3' },
    times: [6.2, 9.8, 13.4, 16.9],   // sections의 줄 순서와 1:1, 안 불린 줄은 null
    timesEn: [5.1, 8.4, 12.0, 15.3], // 영어 보컬에 맞춘 줄 시작 초 (v3.2.0)
    sections: [{ tag: 'Verse', lines: [{ ko: '가사 1', en: 'Line 1' }, { ko: '가사 2', en: 'Line 2' }] }, { tag: 'Chorus', lines: [{ ko: '후렴 1', en: 'Chorus 1' }, { ko: '후렴 2', en: 'Chorus 2' }] }]
  }
  ```
- **영어 음원 교체** — `audio/en/` 폴더에 영어 MP3를 넣고 해당 항목 `audio.en` 경로와 `startsEn`/`timesEn`을 새 음원에 맞춰 바꾸면 영어 모드에서 바로 교체됩니다.
- **율동 동요 추가** — `D.danceClips`의 기존 8동작(`wash`·`brush`·`wave`·`clap`·`stomp`·`jump`·`sway`·`look`)을 재사용해 곡 데이터에 `dance.cues`만 붙이면 됩니다. 치카치카 곡처럼 곡 전용 동작(`tb_*` 6동작)을 새로 만들어 연결할 수도 있습니다. `cues` 배열은 `sections`의 가사 줄을 한 줄로 펼친 순서와 **1:1(줄 수와 같은 길이)** 이어야 하며, 길이가 다르면 앱이 안전하게 율동을 끕니다. `times`가 `null`인(안 불린) 줄은 활성 줄이 되지 않아 바로 앞 줄의 율동이 유지됩니다.
  ```js
  dance: {
    cues: [
      { action: 'wash', point: { ko: '양손을 보글보글 비벼요!', en: 'Rub your palms together!' } }, // 0번 줄
      { action: 'wash', point: { ko: '손등도 손가락 사이도 쓱쓱!', en: 'Back of hands and between fingers!' } }, // 1번 줄
      // … 가사 줄 수와 같은 개수
    ]
  }
  ```
  새 동작 영상(무음·4초 루프)을 추가할 때는 `assets/dance_<동작>.mp4`와 포스터 `assets/dance_<동작>.webp`를 넣고 `D.danceClips['<동작>'] = { src, poster, label: { ko, en } }`을 추가합니다.
- **놀이방 데이터** — `playroom.soundboard.categories`(단어 카드), `playroom.quiz`(OX 문제), `playroom.rhythm`(악기·실로폰·챈트)에서 관리합니다.
- **UI 문구** — `i18n.ko` / `i18n.en`에 키를 추가합니다.

## 🎤 오디오 교체하기
그림·노래·낭독은 모두 이 사이트를 위해 새로 만든 자체 창작물(새 오디오는 사이트용으로 새로 생성)입니다.
- 동화 낭독을 새로 녹음할 때는 `js/data.js`의 해당 동화 `starts`(한국어)·`startsEn`(영어)을 새 오디오의 컷 시작 시각에 맞춰 조정하세요.
- 가사 줄별 시작 시각은 같은 노래의 `times`(한국어)·`timesEn`(영어)에 있습니다. 오디오를 바꾸면 해당 언어의 시각표를 새 보컬 시작 시각에 맞춰 다시 적고, 실제로 안 불린 줄은 `null`로 둡니다.
- 영어 음원은 `audio/en/`에 있고 `audio.en`이 그 경로를 가리킵니다. (영어 음원을 뺀 항목은 자동으로 한국어 원곡 + `원곡 오디오 · 영어 자막` 배지로 폴백합니다.)

## 저작권 및 콘텐츠 보호 (v2.0.2 유지)
그림·동요·자장가·낭독·가사·코드 모두 이 프로젝트를 위해 100% 새로 창작한 자체 콘텐츠입니다.
© 우리들의 어린이집 (kids.hancum.com) | 현직 교사 노하우 기반 자체 창작 콘텐츠입니다. 무단 복제, 전재, AI 학습, 상업적 재배포를 금지합니다.

- 텍스트 선택·드래그·복사 방지(CSS `user-select:none`, `copy`/`cut`/`selectstart`/`dragstart`/`contextmenu` 차단)
- 모든 일러스트 `draggable="false"` + `pointer-events:none` + `-webkit-touch-callout:none`
- 동화 컷·동요 표지·목록 썸네일에 은은한 워터마크 `우리들의 어린이집 · kids.hancum.com`
- 모든 화면 하단에 저작권·무단 사용 금지 문구 고정 표기
- `<audio>`에는 `controlsList="nodownload noplaybackrate"` 적용
- 방문·유입 기록: `https://api.hancum.com/static/hancum-track.js` — v3.2.48부터 9개 페이지 전체(대문 + 하위 8)에 부착
- 인쇄 클릭·재방문 측정(v3.2.52): `js/kids-analytics.js` — 10개 페이지 전체에 부착. 이벤트 `print_click` · `pdf_download` (라벨 `{페이지슬러그}_{용지}_{범위}` — 예 `hygiene-boards_b4_boards` · `seollal-2027_a4_photozone4` · `jan-fire-safety_a4_browser`) · `return_visit`(라벨 `d1` · `d2_7` · `d8plus`). 저장은 localStorage `kids:revisit:v1` = `{"first":"YYYY-MM-DD","last":"YYYY-MM-DD","days":N}` 뿐 — 개인 식별 정보·IP·영구 방문자 ID·쿠키 없음, QA 모드에서는 저장·전송 0. (hancum.com/privacy/ 1.3 03항 재방문 익명 플래그 · 04항 인쇄 클릭 이벤트 범위 · 방침 페이지는 수정하지 않음)

## 🧪 체험판 샘플 — ⏱️ 생활 루틴 타이머 (`routine-timer/`, noindex · 대문 미수정)

- **주소**: `https://kids.hancum.com/routine-timer/` — `routine-timer/index.html`(70,945 B) + `routine-timer/audio/` MP3 67종(자체 합성 효과음 4 + 루틴별 BGM 3 + 다정한 선생님 말투 음성 안내 60, 합 3,636,370 B ≈ 3.47 MiB). `<meta name="robots" content="noindex, nofollow">` 로 검색 색인에서 제외하며, 대문(`index.html`)·기존 40편·자장가 3곡·`version.json`(3.2.38)·`sitemap.xml`·`robots.txt` 는 바꾸지 않았습니다.
- **루틴 3종 (부모님·어린이집 교사가 매일 아침·저녁 바로 켜 놓는 실전 도구)**
  1. **🦷 양치하기 (2분 = 120초)** — 4단계 × 30초: 윗니 앞 → 아랫니 앞 → 어금니 왼쪽 → 어금니 오른쪽 → 완료 시 「마지막 헹구기 축하!」 (물로 부드럽게 헹구고 뱉어요)
  2. **🧸 장난감 정리 (3분 = 180초)** — 3단계 × 60초: 블록 담기 → 인형 제자리 → 마무리 확인 → 완료 시 「정리 완성! 최고예요!」
  3. **🧼 손 씻기 (30초 = 30초)** — 보건복지부·식약처 표준 6단계 × 5초: 손바닥 → 손등 → 손가락 사이 → 두 손 모아 → 엄지 → 손톱 밑 → 완료 시 「반짝반짝 손 씻기 완료!」
- **화면·디자인**: `kids.hancum.com` 기존 톤(크림 파스텔 배경 `#FFF8EC`·`#FFF1DC`·`#FFE9D2`, 둥근 카드, `--ink #5C4033`, Pretendard/Noto Sans KR 글꼴, 주황 `#FFB450→#FF9736` 버튼)에 맞춘 선택 화면(3카드)과 타이머 화면(원형 SVG 진행 게이지·큰 숫자 카운트다운·단계 배지/이름/팁·단계 점·시작/일시정지/계속하기/다시하기 버튼). 상단 **KR | EN** 토글(진행 중에도 즉시 전환·타이머 유지), 하단 `© 우리들의 어린이집 (kids.hancum.com)` / `© Our Little Daycare (kids.hancum.com)`.
- **일러스트**: **유료 AI 0회 · 외부 이미지·폰트·스크립트 요청 0건** — 문서 안에 인라인 SVG `#art-brush`(웃는 이+칫솔)·`#art-tidy`(곰돌이+장난감 바구니)·`#art-wash`(비누+거품+물방울)와 CSS 만 사용(키프레임·꽃가루 28개·링 채움). 라이브 요청은 문서 1건뿐입니다.
- **사운드 (2026-12-28 전면 개선 — 실제 폰 스피커에서 또렷하게)**: **자체 합성 효과음 MP3 4종**(`start.mp3` 시작 딩동 E5→C5·`step.mp3` 단계 차임벨 E5-G5-C6·`tick.mp3` 3초 카운트다운 톡톡 C6-E6·`done.mp3` 완료 팡파르 C5-E5-G5-C6-E6 아르페지오+화음)을 무료 도구(numpy/scipy 가산 합성 + ffmpeg `loudnorm`/리미터)만으로 합성(유료 AI 0회, 생성 스크립트 `work/routine_timer_audio_sfx/make_sfx.py`).
  - **음량 실측(ffmpeg `ebur128=peak=true`·`volumedetect`·`ffprobe`)**: `start` 0.84초·14,252 B·-13.2 LUFS·TP -2.0 dBTP·mean -13.4 / max -2.1 dB · `step` 0.92초·15,788 B·-13.2 LUFS·TP -2.0·mean -14.0 / max -2.0 dB · `tick` 0.18초·3,884 B·K-weighted 전체 -13.18 LUFS(0.4초 미만이라 ebur128 integrated 정의역 밖)·TP -2.0·mean -14.3 / max -2.0 dB · `done` 2.05초·33,836 B·-13.1 LUFS·TP -2.0·mean -14.8 / max -2.0 dB. 전부 -14~-12 LUFS 구간, True Peak -1.0 dBTP 이하, 클리핑 샘플 0, 128 kbps·48 kHz·모노, 500~5 kHz 폰 스피커 대역에 에너지 97~100%.
  - **재생 엔진**: **1순위 `HTMLAudioElement`**(`<audio id="sfxStart|sfxStep|sfxTick|sfxDone" preload="auto" playsinline controlslist="nodownload noplaybackrate" hidden>`)로 MP3 실제 재생 → 모바일 Chrome·Safari·인앱 WebView·블루투스 스피커 호환. 첫 사용자 제스처(카드·시작·소리 버튼) 안에서 나머지 `<audio>`를 muted 로 한 번 재생→정지해 잠금 해제(prime). **2순위 Web Audio 폴백**은 `<audio>` 오류·재생 거부 때만 사용하며 `audioCtx.resume()` 완료 후 스케줄, 배음(2배음)+큰 게인(triangle 0.32~0.36)으로 상향.
  - **언제 울리나**: 루틴 카드 진입 시 가벼운 딩동 1회(vol 0.72) · `[시작]` 딩동(vol 1) · 단계 전환 차임벨 · 단계 끝 3초마다 틱(10초 이상 단계) · 완료 팡파르 · `[계속하기]` 가벼운 딩동(vol 0.62) · 소리 버튼을 꺼짐→켜짐으로 누를 때 **확인 차임**(step.mp3) → 폰에서 소리 즉시 확인 가능.
  - **소리 토글**(상단 스피커 버튼, `aria-pressed`·localStorage `routineTimer.sound` 기억): 끄면 재생 중인 4개 `<audio>` 즉시 `pause()` + Web Audio master gain 0 = 완전 무음, 첫 로드·카드 진입·시작·단계·틱·완료까지 재생 호출 0. 첫 제스처 전 자동재생 0 · HTML5 재생 중에는 `AudioContext` 생성 0.
- **배경음악 · 단계별 음성 안내 (2026-12-28 추가 — "하는 동안 신나는 배경음악 + 단계 시작 때 말로 안내")**:
  - **루틴별 BGM 3종**(`audio/bgm_brush.mp3`·`bgm_tidy.mp3`·`bgm_wash.mp3`, `<audio loop>`): 무료 **GeneralUser GS v2.0.3 SoundFont + `tinysoundfont`** 렌더링(유료 AI 0회·외부 음원 0·악보 100% 자체 창작, 생성 스크립트 `work/routine_timer_bgm_voice/make_bgm.py`).
    1. 🦷 **양치하기 2분 — 「치카치카 행진곡」** C장조·118 BPM·4/4·16마디 = **32.542초** 루프 (마림바 멜로디 + 글로켄슈필 + 행진풍 피아노 코드 + 우쿨렐레풍 나일론 기타 스트럼 + 어쿠스틱 베이스 + 셰이커·우드블록)
    2. 🧸 **장난감 정리 3분 — 「쏙쏙 정리 송」** F장조·124 BPM·4/4·20마디 = **38.710초** 루프 (마림바·글로켄슈필·싱커페이션 피아노·우쿨렐레·핑거 베이스·16분 셰이커·우드블록·가벼운 클랩)
    3. 🧼 **손 씻기 30초 — 「보글보글 손 씻기」** G장조·120 BPM·4/4·16마디 = **32.000초** 루프 (마림바·글로켄슈필·8분 피아노 아르페지오·오프비트 우쿨렐레·피치카토 베이스·셰이커 + numpy 합성 '보글' 물방울 처프)
    - **음량·품질 실측**(ffmpeg `ebur128=peak=true`·`volumedetect`·`ffprobe`·PCM 디코딩): `bgm_brush` 32.542초·391,601 B·**-17.0 LUFS**·LRA 1.4·TP **-3.5 dBTP**·mean -20.0 / max -3.5 dB · `bgm_tidy` 38.710초·465,578 B·**-17.0 LUFS**·LRA 1.4·TP **-4.6 dBTP**·mean -20.2 / max -4.6 dB · `bgm_wash` 32.000초·385,020 B·**-17.0 LUFS**·LRA 1.3·TP **-4.3 dBTP**·mean -20.0 / max -4.4 dB. 셋 다 목표 **-18~-16 LUFS**, 스테레오 44.1 kHz·96 kbps MP3, 클리핑 0, 폰 스피커 대역(250 Hz~4 kHz) 에너지 70~78%·고역(4 kHz↑) 6%.
    - **끊김 없는 루프**: 곡 길이+꼬리 2.4초까지 렌더해 꼬리를 시작 위치로 접는(워프) 방식 + 시작 8 ms/끝 20 ms 미세 페이드 → 디코딩 PCM 끝·시작 진폭 0.002~0.006, 이음매 점프 ≤ 0.006, 마디별 RMS 편차 2 dB 이내.
  - **다정한 어린이집 선생님 말투 목소리 안내 60종 (2026-12-28 전면 교체 + 중간 응원 추가)**(`audio/voice/{routine}_{ko|en}_{1..N|done}[_m1|_m2].mp3`, 모노 48 kHz 96 kbps MP3): 무료 **`edge-tts`** `ko-KR-SunHiNeural`(KR 30개)·`en-US-AriaNeural`(EN 30개), 생성 스크립트 `work/routine_timer_bgm_voice/make_voice_soft.py`. "아이들한테 하는 말인데 너무 딱딱하다"는 지적에 맞춰 **pitch `+7Hz`**(요청 범위 +6~+10Hz), **rate `-2%`**(양치·정리) / **`+0%`**(손 씻기)로 밝고 부드러운 선생님 톤으로 재녹음. 실측 60종 전부 **-15.0~-14.5 LUFS**·TP **-3.0~-2.0 dBTP**·클리핑 0·모노(목표 -14.5 LUFS·≤-1.5 dBTP).
    - **양치하기** 4단계 × (시작 0초 + 중간 12초 `_m1` + 중간 22초 `_m2`) + 완료 (KO 2.83~6.02초 / EN 2.25~4.64초): "우리 친구들, 위 앞니를 쓱싹쓱싹 닦아 볼까요?" → 12초 "위아래로 쓱싹쓱싹! 반짝반짝해지고 있어요~" → 22초 "우와, 참 잘해요! 조금만 더 닦아 볼까요?" → 2단계 "이번엔 아래 앞니 차례예요! 치카치카 해 볼까요?" … 3단계 "아~ 크게 벌리고! 왼쪽 어금니 치카치카~" … 4단계 "이번엔 오른쪽 어금니! 우리 다 같이 치카치카~" → 완료 "우와, 반짝반짝 예쁜 치아 완성! 이제 물로 가글가글하고 뱉어 볼까요?" (EN: "Friends, let's brush our top front teeth together!" → "Up and down, scrub scrub! So shiny!" → … → "Hooray, sparkly clean teeth! Now swish with water and spit!")
    - **장난감 정리** 3단계 × (시작 0초 + 중간 20초 `_m1` + 중간 40초 `_m2`) + 완료 (KO 2.76~6.09초 / EN 2.05~4.77초): "우리 친구들, 블록을 바구니에 쏙쏙 담아 볼까요?" → 20초 "영차영차! 하나씩 쏙쏙 잘 넣고 있네요~" → 40초 "우와, 벌써 많이 담았어요! 조금만 더 모아 볼까요?" → 2단계 "이번엔 인형 친구들을 포근한 제자리로 데려가요~" … 3단계 "마지막 확인 시간! 바닥에 남은 장난감 있나 찾아볼까요?" … → 완료 "짜잔! 반짝반짝 정리 완성! 우리 친구들 정말 최고예요!" (EN: "Friends, let's pop the blocks into the basket!" → "Hooray! Putting them in one by one!" → … → "Ta-da! All tidy and sparkly! You did amazing!")
    - **손 씻기** 6단계 + 완료 — **6단계는 모두 2.5초 이내**(KO 1.415~1.873초 / EN 0.954~1.277초), 완료는 **3.0초 이내**(KO **2.886초** / EN 2.444초): "손바닥을 보글보글~" → "손등도 쓱쓱 닦아 줘요~" → "손가락 사이사이 꼼꼼히!" → "두 손을 꼭 모아 비벼요~" → "엄지손가락 빙글빙글!" → "손톱 밑도 반짝반짝!" → 완료 "우와, 반짝반짝 깨끗한 손 완성! 참 잘했어요!" (EN: "Bubbly palms!" … "Sparkly nails!" → "Sparkly clean hands! You did great!"). KO 완료만 3.0초 안에 맞추려 rate `+24%`(pitch +7Hz 유지).
    - **중간 응원 타이머(`ROUTINES.*.midCues`)**: 양치 `[{at:12,key:'m1'},{at:22,key:'m2'}]`(30초 단계), 정리 `[{at:20,key:'m1'},{at:40,key:'m2'}]`(60초 단계), 손 씻기는 없음(5초 단계). 100ms 틱에서 `stepElapsed >= at`이면 그 단계에서 **딱 1회** `scheduleVoice()` → 덕킹 0.65→0.22→0.65 그대로 적용. 같은 틱에 여러 큐를 건너뛰면 가장 최근 큐만 재생. `state.midFired`는 리셋/다시하기/단계 전환 때 초기화되고, `paused`면 틱이 멈춰 재생 0, `[계속하기]` 때는 이미 지나간 큐를 기록만 해 재재생하지 않음. 소리 끔 상태에서는 기록만 하고 재생하지 않으며, 뒤로 가기·완료·리셋 시 즉시 정지. 음성 파일은 `voiceKeyList`에 `_m1`/`_m2`가 포함돼 루틴 진입·EN 전환 때 함께 지연 로드·prime됨.
  - **믹싱·덕킹·재생 로직**:
    - `running` 중 해당 루틴 BGM `<audio loop>` 자동 재생(`bgmBrush|bgmTidy|bgmWash`, preload=auto·playsinline·hidden·controlslist) · 시작 딩동 0.48초 뒤→첫 단계 안내, 단계 차임 0.38초 뒤→새 단계 안내, 완료 팡파르 0.52초 뒤→완료 안내 순서 · 중간 응원(`_m1`/`_m2`)은 큐 시각에 바로.
    - **자동 덕킹(Ducking)**: 목소리 안내가 시작되면 BGM volume을 **0.65 → 0.22**로 180 ms 동안 부드럽게 내리고(`app.dataset.duck="1"`), 안내가 끝나면 320 ms 동안 **0.65**로 복귀(`duck="0"`). 실측 샘플: 하강 0.602→0.554→0.507→…→0.220, 복귀 0.247→0.274→…→0.650.
    - **오디오 잠금 해제(Prime)**: 첫 제스처(루틴 카드 클릭)에서 BGM 1·음성(양치 13개·정리 10개·손 씻기 7개)·효과음 3개를 `muted` 재생→정지로 한 번에 해제(양치 기준 17건, 카드 딩동 외 무음). `[시작]`·EN 전환 클릭 때도 새 음성분을 해제. 음성 `<audio>`는 루틴 진입/언어 전환 때 해당 언어분(양치 13·정리 10·손 씻기 7개)만 지연 로드(로드 직후 #voiceBank 0개).
    - **정지 규칙**: `paused`/완료 `done`/뒤로 가기/다시하기(리셋)/소리 끔 → BGM·음성을 즉시 `pause()`+`currentTime=0`(`bgm=none`, `duck=0`). 완료 시에는 BGM을 끄고 팡파르·꽃가루·완료 음성만 재생. `[계속하기]`는 BGM만 다시 시작(음성 재시작 없음).
    - **KR/EN 즉시 전환**: 실행 중 언어를 바꾸면 현재 재생 중인 안내는 그대로 두고 **이후 단계·중간 응원부터 바뀐 언어 음성**을 재생(1단계 끝 EN → 2단계 `brush_en_2.mp3`·42초 `brush_en_2_m1.mp3`·52초 `brush_en_2_m2.mp3`), BGM은 끊김 없이 계속.
    - **소리 토글**: 끄면 BGM·음성·효과음 전부 즉시 정지 = 완전 무음(끈 채 시작→단계→완료까지 재생 호출 0, 타이머는 정상 진행). 실행 중 다시 켜면 확인 차임과 함께 BGM 재개, 다음 단계부터 음성 안내 재개. localStorage `routineTimer.sound` 유지. 별도 BGM 버튼은 한 화면 핏을 위해 추가하지 않음.
    - 선택 화면 안내 문구를 "👩‍🏫 부모님·선생님과 함께 사용해요. 신나는 배경음악과 다정한 목소리로 단계를 알려 줘요." / "👩‍🏫 Use together with a parent or teacher. Cheerful music and a kind voice guide each step."로 교체(2줄, 844 핏 유지).
- **안전·원칙**: 아이가 따라 해도 안전한 문구만 사용(치약 삼킴·미끄러움 등 위험 지시 없음, 헹구고 뱉기·수건으로 닦기 안내), 금지어 6종(`20년 차`·`20 years`·`20-Year`·`광고 없는`·`#광고없는동요`·`ad-free`) 0건. **강제 다크 모드 방어** — `<meta name="color-scheme" content="light only">` + `color-scheme: light only !important; forced-color-adjust: none !important`(다크 강제 에뮬레이션에서도 라이트 색 유지). `prefers-reduced-motion` 존중(움직임·꽃가루 끔), 가능할 때 화면 켜짐 유지(`wakeLock`), 100dvh 한 화면(390×844 스크롤 0), 좁은 화면(≤640px 높이)에서만 세로 스크롤 허용.
- **동작**: 마감 시각(`Date.now()`) 기준 100ms 틱 → 탭이 가려져도 남은 시간이 어긋나지 않음. 일시정지 시 남은 시간 보존, 완료 후 큰 버튼 「다시하기」는 한 번에 재시작. 실행 중엔 버튼이 「일시정지」(초록), 일시정지 중엔 「계속하기」(주황), 완료 시 「다시하기」(산호색).
- **사전 검사(`python3 scripts/check_sync.py`)**: RESULT: PASS — FAIL 0 · 곡 30/30 · 율동 있는 곡 18곡 · 클립 120종 · 동화 10/10 · WARN 4(레거시 null 그대로, 이전과 동일) → `work/routine_timer_verify/check_sync_before.json`.
- **로컬 종합 검증(1차, 390×844 모바일 Playwright, 가상 시계 + 실시간, `work/routine_timer_verify/verify_local.py`)**: 최초 Web Audio 버전 **87/87 PASS** → `work/routine_timer_verify/report_local.json`. 가상 시계로 양치 4단계(0→30→60→90→120초)·정리 3단계(0→60→120→180초)·손 씻기 6단계(5초씩)·완료(꽃가루 28·팡파르)·일시정지/계속하기/리셋/완료→다시하기·실행 중 KR↔EN·소리 토글·저장값 복원·다크 강제·모션 줄이기·데스크톱 1280×800·360×640 검증.
- **로컬 소리 개선 검증(2026-12-28, 390×844 모바일 Playwright, `work/routine_timer_verify/verify_sound_local.py`)**: **68/68 PASS** → `work/routine_timer_verify/sound_report_local.json`. `HTMLMediaElement.play` 호출·`paused===false`·`currentTime` 진행을 실측 — ① 문서+MP3 4종 HTTP 200·md5 일치 · `<audio>` 4개 `preload=auto`·`playsinline`·`hidden`·`controlslist`, 디코딩 완료 길이 0.84/0.92/0.18/2.05초 ② 로드 시 자동재생 0·`AudioContext` 0 ③ 카드 진입 딩동(vol 0.72, muted prime 3건은 무음) ④ 시작(vol 1) ⑤ 30.5초 2단계 「아랫니 앞」 차임 ⑥ 57.0·58.1초 틱 2회(0.18초 재생 중 확인) ⑦ 120.5초 완료 팡파르·꽃가루 28 ⑧ 완료→다시하기·일시정지→계속하기(vol 0.62) ⑨ 소리 끔: 즉시 전원 paused·재생 호출 0·타이머는 완료 ⑩ 소리 켬: 확인 차임 `step.mp3` `paused===false`·localStorage 1 ⑪ EN 전환 후에도 재생·KR 복귀 ⑫ 손 씻기(5.6초 손등·30.5초 완료)·장난감 정리(60.5초 인형 제자리·180.5초 완료) ⑬ 저장된 소리 끔 복원(무음 유지→켜기 확인 차임) ⑭ `<audio>` 전면 차단 시 Web Audio 폴백(`AudioContext` 1회·오실레이터 8+4+4개 모두 `running` 상태에서 스케줄)·소리 끔 gain 0 ⑮ 강제 다크 유지·한 화면 핏 844·에러 0·외부 요청 0(요청 5건=문서 1+MP3 4).
- **라이브 검증(1차, 390×844 모바일 Playwright, `https://kids.hancum.com/routine-timer/`, `work/routine_timer_verify/verify_live.py`)**: 최초 Web Audio 버전 **73/73 PASS** → `work/routine_timer_verify/report_live.json`. 화면·단계·KR/EN·일시정지/재개/리셋·한 화면 핏·다크 강제·대문 회귀·증명 스크린샷 4장(`work/routine_timer_shots/01~04`).
- **라이브 소리 개선 검증(2026-12-28, `work/routine_timer_verify/verify_sound_live.py`)**: **38/38 PASS** → `work/routine_timer_verify/sound_report_live.json`.
  - HTTP: `/routine-timer/`·`/routine-timer/index.html` 200(`text/html`, 56,091 B) · 로컬=라이브 md5 `daa66a0ecd877acc29557aa500cadd9a` 일치 · `audio/start.mp3` 14,252 B `1b6f076befeb4c0c024f6d585cb0e2ad` · `step.mp3` 15,788 B `169adb27294350bd349054e7beeec6ab` · `tick.mp3` 3,884 B `2ff80ac0a5b7fbdaf726bc66d26525e0` · `done.mp3` 33,836 B `2060f05a0a162e8eb9bc4b88e19f49e2` (모두 200·`audio/mp3`·md5 일치) · 기존 8파일(`index.html`·`version.json`·`js/app.js`·`js/data.js`·`js/player.js`·`css/style.css`·`robots.txt`·`sitemap.xml`) 로컬=라이브 md5 일치 · 대문 `v3.2.38` 유지 · 대문에 `routine-timer` 언급 0 · sitemap 변경 0.
  - 라이브 실측: `<audio>` 4개 디코딩 완료(0.84/0.92/0.18/2.05초) · 로드 시 자동재생 0 · 카드 진입 `start.mp3` vol 0.72 `paused===false` `currentTime 0.074` · 시작 `start.mp3` vol 1 `paused===false` `ct 0.077` · 30.5초 2단계 「아랫니 앞」 `step.mp3` `paused===false` `ct 0.225` · 57.0·58.1초 `tick.mp3` 2회 `paused===false` `ct 0.036` · 120.5초 완료 `done.mp3` `paused===false` `ct 0.330`·꽃가루 28 · 소리 끔(aria-pressed false·저장 0·전원 paused·끈 채 시작→단계→틱→완료까지 재생 호출 0·타이머는 완료) · 소리 켬 확인 차임 `step.mp3` `paused===false` `ct 0.089`·저장 1 · 선택/실행/완료 모두 `docScrollH 844`·`scrollWidth 390`·요소 안쪽 · 강제 다크(`color_scheme='dark'`+`forced_colors='active'`)에서도 배경 `rgb(255,243,226)`·카드 `rgb(255,255,255)`·글자 `rgb(92,64,51)` · 콘솔/페이지/HTTP/실패 요청 0·외부 요청 0(요청 5건=문서 1+MP3 4)·금지어 6종 0 · 대문 회귀 정상(`우리들의 어린이집`·`v3.2.38`·`routine-timer` 링크 0).
  - 증명 스크린샷: `work/routine_timer_shots/05_sound_select.png` · `06_sound_timer_running.png` · `07_sound_done.png` · `08_sound_off_done.png`(로컬) · `09_live_sound_select.png` · `10_live_sound_running.png` · `11_live_sound_done.png`(라이브).
- **로컬 BGM·음성 검증(2026-12-28, 390×844 모바일 Playwright, `work/routine_timer_verify/verify_bgm_voice_local.py`)**: **106/106 PASS** → `work/routine_timer_verify/bgm_voice_report_local.json`.
  - 자산: 문서(68,782 B·md5 `faf50881c8c473343d7b3b7cb31e5797`) · BGM 3종(`bgm_brush.mp3` 391,601 B `8632ab0d…`·`bgm_tidy.mp3` 465,578 B `fc251ce1…`·`bgm_wash.mp3` 385,020 B `d35a4b63…`) · 음성 32종 · 기존 효과음 4종 모두 HTTP 200·`audio/mpeg`·로컬 md5 일치. 정적 `<audio>` 7개(preload=auto·playsinline·hidden·controlslist) + BGM 3개 `loop=true`, 로드 직후 디코딩 완료(0.84/0.92/0.18/2.05/32.542/38.710/32.000초)·자동재생 0·재생 호출 0·#voiceBank 0개·`AudioContext` 0.
  - 카드 진입: BGM 1·음성 5·효과음 3 = **muted prime 9건** + 카드 딩동 `start.mp3` vol 0.72 1건, idle 상태에서 BGM·음성 전부 paused. 양치 KR 음성 5개(1~4단계+완료)만 로드.
  - 양치 흐름(가상 시계 점프 + 실시간 재생): 시작 → `bgmBrush` `paused===false`·`loop`·vol 0.65 · currentTime 0.141→0.413초 · `dataset bgm=brush/bgmState=playing` · `duck=0` → **0.48초 뒤 `brush_ko_1` playing** → 덕킹 샘플 `0.602→0.554→0.507→0.459→0.411→0.363→0.316→0.268→0.220`(180 ms 램프) → 음성 ended → `duck=0`·복귀 샘플 `0.247→…→0.650`(320 ms) → 30.5초 2단계 「아랫니 앞」 `step.mp3`+`brush_ko_2`+덕킹 0.22 → 60.5초 3단계 「어금니 왼쪽」 `brush_ko_3` → **3단계 도중 EN 전환**: UI `Left molars · 3 / 4`·영어 음성 5개 추가 로드(ko+en=10)·BGM 끊김 없이 재생(ct 7.70→7.96)·한국어 음성 재생 0 → 90.5초 4단계 `Right molars`·**`brush_en_4` playing**+`duck=1` → 120.6초 완료: `done`·꽃가루 28·`bgmBrush` `paused`·ct 0·`bgm=none/bgmState=stopped/duck=0`·`done.mp3` 팡파르 → **0.52초 뒤 `brush_en_done` playing**(BGM 정지·duck 0 유지) → 완료→다시하기: BGM 재시작·ct 0.122·`brush_en_1` 재생 → 음성 재생 중 **일시정지**: BGM·음성 즉시 paused·ct 0·`voiceState=stopped`·700 ms 뒤에도 정지·새 재생 호출 0 → **계속하기**: `start.mp3` vol 0.62·BGM 재시작(ct 0.136·vol 0.65)·음성 재시작 없음 → **리셋**: idle·전부 paused·`bgm=none` → 시작 후 음성 재생 중 **뒤로 가기**: 선택 화면·BGM·음성 즉시 정지·`duck=0`.
  - 소리 토글(별도 컨텍스트): 음성·덕킹 중 **끔** → `aria-pressed=false`·저장 0·전부 paused·`bgm=none/duck=0`·다음 단계로 넘어가도 재생 호출 0(타이머는 「아랫니 앞」으로 진행) → 실행 중 **켬** → 확인 차임 `step.mp3`·BGM 재개(vol 0.65)·저장 1·다음 단계 `brush_ko_3` 음성 재개. **저장된 소리 꺼짐 복원**: reload 후 aria-pressed=false·로드 재생 0·카드·시작에도 재생 호출 0 → 실행 중 켜면 확인 차임+BGM 재개.
  - 손 씻기(5초 단계 × 6 + 완료 30초): 시작 `bgmWash` playing·`wash_ko_1`(1.490초) → **2.39초(elapsed)에 음성 종료·BGM 0.65 복귀** → 5.5/10.5/15.5/20.5/25.5초 2~6단계 「손등·손가락 사이·두 손 모아·엄지·손톱 밑」 각각 `wash_ko_2..6` playing·duck 1·이전 음성 paused(겹침 0) → 30.6초 완료: `done`·「반짝반짝 손 씻기 완료!」·꽃가루 28·`bgmWash` 정지·`done.mp3`·**`wash_ko_done`(2.941초) playing·duck 0** → EN 다시하기 `wash_en_1` playing·`bgmWash` 재생.
  - 장난감 정리(60초 단계 × 3 + 완료 180초): 시작 `bgmTidy` playing·`tidy_ko_1` → 60.5초 「인형 제자리」 `tidy_ko_2` → 120.5초 「마무리 확인」 `tidy_ko_3` → 180.6초 완료: `bgmTidy` 정지(ct 0)·팡파르·`tidy_ko_done` playing·duck 0.
  - 화면·안전: 선택/실행(음성·덕킹)/완료 모두 `docScrollH 844`·`docScrollW 390`·요소 안쪽. **강제 다크(`color_scheme=dark`)+forced-colors active**에서도 `color-scheme: light only`·배경 `rgb(255,243,226)`·카드 `rgb(255,255,255)`·글자 `rgb(92,64,51)` 유지. 콘솔·페이지·HTTP·실패 요청 0·외부 요청 0(요청 18건 = 문서 1 + 효과음 4 + BGM 3 + 음성 10) · 금지어 6종 0 · 대문 미수정(`v3.2.38`·`routine-timer` 링크 0). BGM·음성 MP3 차단 시에도 오류 없이 `bgmState=unavailable`·`voiceState=missing`으로 조용히 넘어감(스모크 확인).
  - 증명 스크린샷(로컬): `work/routine_timer_shots/12_bgm_select.png` · `13_bgm_brush_voice.png`(음성·덕킹 중) · `14_bgm_done.png` · `15_bgm_wash_step.png` · `16_bgm_wash_done.png` · `17_bgm_tidy_done.png`.
- **로컬 BGM·음성 오디오 실측(`work/routine_timer_verify/verify_audio_bgm_voice.py`)**: **30/30 PASS** → `work/routine_timer_verify/audio_report.json`. BGM 3종 길이·스테레오 44.1 kHz·96 kbps·-17.0 LUFS·TP -3.5/-4.6/-4.3 dBTP·클리핑 0·루프 경계(끝·시작 진폭 0.003/0.006/0.002·점프 0.003/0.006/0.002)·대역(250 Hz~4 kHz 71~78%); 음성 32종 모노 48 kHz 96 kbps·-14.4~-14.6 LUFS·TP -1.5~-2.5 dBTP·클리핑 0·손 씻기 6단계 최대 1.849초(≤2.5)·손 씻기 전체 최대 2.941초(≤3.0).
- **라이브 BGM·음성 검증(2026-12-28 20:0x KST, 390×844 모바일 Playwright, `https://kids.hancum.com/routine-timer/`, `work/routine_timer_verify/verify_bgm_voice_live.py`)**: **65/65 PASS** → `work/routine_timer_verify/bgm_voice_report_live.json`.
  - HTTP 반영: 라이브 `/routine-timer/` 200(`text/html`, 68,782 B)·md5 `faf50881c8c473343d7b3b7cb31e5797` 로컬 일치 · `audio/bgm_brush.mp3` 391,601 B `8632ab0dff3a9517fc54822948e32218` · `bgm_tidy.mp3` 465,578 B `fc251ce130e91e2a3d97da17242b7b3b` · `bgm_wash.mp3` 385,020 B `d35a4b639313cbc41e814bc824e7ea87` · 기존 효과음 4종 md5 그대로(`1b6f076b…`·`169adb27…`·`2ff80ac0…`·`2060f05a…`) · 음성 32/32 md5·크기 일치(GitHub Pages는 `audio/mp3` Content-Type으로 서빙, 모두 200). 대문 `index.html`(35,543 B) md5 = 로컬·`v3.2.38` 유지·`routine-timer` 링크 0.
  - 라이브 실측: `<audio>` 7개 디코딩 완료(0.84/0.92/0.18/2.05/32.542/38.710/32.000초) · 로드 직후 자동재생 0·#voiceBank 0개·`AudioContext` 0 · 선택/실행(음성·덕킹)/완료 모두 `docScrollH 844`·`docScrollW 390`·요소 안쪽 · 양치 시작 `bgmBrush` `paused===false`·`loop`·vol 0.65·currentTime 0.149→0.417초 → `brush_ko_1` playing → 덕킹 `0.411→0.316→0.268→0.220` → ended 후 복귀 `0.220→0.247→…→0.650` → 30.5초 2단계 `brush_ko_2`·덕킹 0.22 → 60.5초 3단계 `brush_ko_3` → 실행 중 EN 전환(영어 음성 5개 추가 로드·BGM 유지) → 90.5초 4단계 `brush_en_4` → 120초 완료: `done`·꽃가루 28·`bgmBrush` 정지(ct 0)·`bgm=none/duck=0`·`done.mp3` → `brush_en_done` playing → 다시하기 `brush_en_1` → 음성 중 일시정지(BGM·음성 즉시 정지·ct 0·600ms 뒤에도 재생 호출 0) → 계속하기(`start.mp3` vol 0.62·BGM 재시작·음성 재시작 없음) → 리셋(정지·idle) → 뒤로 가기(BGM·음성 즉시 정지).
  - 라이브 소리 토글: 음성·덕킹 중 끔 → `aria-pressed=false`·저장 0·전부 paused·`duck=0`·다음 단계 진행해도 재생 호출 0(38→38건, 타이머는 「Bottom front teeth」 2단계) → 실행 중 켬 → 확인 차임 `step.mp3`·BGM 재개(vol 0.65)·저장 1·다음 단계 `brush_en_3` 음성 재생. 손 씻기: 시작 `bgmWash` playing·`wash_ko_1`(1.490초)·종료 후 5초 경계 전 0.65 복귀 → 5.5/10.5/15.5/20.5/25.5초 2~6단계 `wash_ko_2..6`·이전 음성 정지(겹침 0) → 30초 완료 `bgmWash` 정지·`wash_ko_done`(2.941초)·duck 0. 장난감 정리: `bgmTidy`·`tidy_ko_1`→60.5초 `tidy_ko_2`→120.5초 `tidy_ko_3`→180초 완료 `bgmTidy` 정지·`tidy_ko_done`.
  - 라이브 에러 0: 콘솔·페이지·실패 요청·HTTP ≥400 0 · 외부 요청 0 · 금지어 6종 0 · 강제 다크(+forced-colors)에서도 라이트 색 유지.
  - 라이브 증명 스크린샷: `work/routine_timer_shots/18_live_bgm_select.png` · `19_live_bgm_brush_voice.png` · `20_live_bgm_done.png` · `21_live_bgm_wash_done.png`.
  - ⚠️ 자동 검증은 실제 소리 신호(디코딩·재생 상태·진행·덕킹 볼륨)까지 확인한 것이며 **BGM·음성의 실제 휴대폰 스피커 청취와 아이 반응은 불보라님 재확인 필요**.
- **로컬 다정한 말투·중간 응원 검증(2026-12-28, 390×844 모바일 Playwright, `work/routine_timer_verify/verify_soft_local.py`)**: **100/100 PASS** → `work/routine_timer_verify/soft_report_local.json`.
  - 자산: 문서(70,945 B·md5 `bc910e61de536194b9329b5935c843f8`) · 새 음성 60종 HTTP 200·`audio/mpeg`·md5/크기 일치 · BGM 3종·효과음 4종 md5 그대로(무수정). 대본 60줄 = 요청한 다정한 어린이집 말투와 1:1 일치 · pitch +7Hz 전 60종 · rate -2%(양치·정리)/+0%(손 씻기)/+24%(wash_ko_done만) · **-15.0~-14.5 LUFS · TP -3.0~-2.0 dBTP · 클리핑 0** · 모노 48 kHz 96 kbps CBR. 손 씻기 6단계 최대 **1.873초(≤2.5)** · 완료 **2.886/2.444초(≤3.0)** · 양치 시작<12초·m1<10초·m2<8초 / 정리 각 <20초 간격 안에 종료(겹침 0).
  - 양치: 카드 진입 시 KR 음성 13개(4단계×3 + 완료) 로드·muted prime 17건 + 카드 딩동 1건 → 시작 `brush_ko_1`(덕킹 샘플 `0.411→0.363→0.316→0.268→0.220`) → **12.5초 `brush_ko_1_m1` playing** + 덕킹 하강(중간값 존재, 최소 0.22±0.02)·BGM 0.65→0.22 하강 샘플·duck=1 → ended·복귀 `0.301→…→0.650` → **22.5초 `brush_ko_1_m2` playing**+덕킹 → ended·0.65 복귀 → 14.5·23.5초에 재재생 0(각 1회만) → 실행 중 EN 전환: UI `Top front teeth`·영어 음성 13개 추가(ko+en=26)·BGM 유지 → 30.5초 2단계 `Bottom front teeth`·`brush_en_2` → **42.5초 `brush_en_2_m1`** · **52.5초 `brush_en_2_m2`**(한국어 음성 재생 0) → 60.5초 3단계 `Left molars`·`brush_en_3` → 72.5초 `brush_en_3_m1` **재생 중 일시정지**: BGM·음성 즉시 paused·ct 0·duck=0·900ms간 새 재생 호출 0 → 계속하기: 중간 응원 재타격 없음(m1 재생 횟수 1회 유지)·BGM 재개 → 3단계 22초 `brush_en_3_m2` → 92.5초 4단계 `Right molars`·`brush_en_4` → 102.5초 `brush_en_4_m1` · 112.5초 `brush_en_4_m2` → 120.6초 완료: `done`·꽃가루 28·`bgmBrush` 정지·`brush_en_done` → 완료 뒤 중간 응원 재생 0 → 다시하기 12.5초 `brush_en_1_m1` 다시 1회(큐 기록 초기화) → 중간 응원 재생 중 **리셋**: idle·전부 paused·duck=0 → 시작 후 12.5초 중간 응원 재생 중 **뒤로 가기**: 선택 화면·BGM·음성 즉시 정지·700ms간 새 재생 0.
  - 장난감 정리: 카드 진입 KR 음성 10개(3단계×3 + 완료) → 시작 `tidy_ko_1` → **20.5초 `tidy_ko_1_m1`**(덕킹 0.22·duck=1) → **40.5초 `tidy_ko_1_m2`**(42.5초 재재생 0) → 60.5초 2단계 `tidy_ko_2` → **80.5초 `tidy_ko_2_m1`** → **100.5초 `tidy_ko_2_m2`** → 120.5초 3단계 `tidy_ko_3` → **140.5초 `tidy_ko_3_m1`** → **160.5초 `tidy_ko_3_m2`** → 180.6초 완료: `done`·「정리 완성! 최고예요!」·꽃가루 28·`bgmTidy` 정지·`tidy_ko_done`.
  - 손 씻기: 시작 `wash_ko_1`(1.415초) → **elapsed 2.32초에 종료**·BGM 0.65 복귀 → 5.5/10.5/15.5/20.5/25.5초 2~6단계 `wash_ko_2..6`(1.801/1.873/1.647/1.701/1.713초, 모두 ≤2.5)·이전 음성 정지 → 30.6초 완료 `wash_ko_done`(2.886초 ≤3.0)·duck 0 → EN 다시하기 `wash_en_1`(0.988초)·`bgmWash` 재생.
  - 소리 꺼짐(별도 컨텍스트): 시작 음성 중 끔 → `aria-pressed=false`·저장 0·전부 paused·duck=0 → **12.5초 중간 응원 시각에 재생 호출 0**·`dataset.voice` != `brush_ko_1_m1`·타이머는 진행 → 30.5초 2단계 전환도 재생 호출 0 → 실행 중 켬: 확인 차임 `step.mp3`·BGM 재개·저장 1 → 42.5초 `brush_ko_2_m1` 정상 재생·duck=1.
  - 화면·안전: 선택/실행(중간 응원·덕킹)/완료 모두 `docScrollH 844`·`docScrollW 390`·요소 안쪽 · 강제 다크(+forced-colors)에서도 `color-scheme: light only`·배경 `rgb(255,243,226)`·카드 `rgb(255,255,255)`·글자 `rgb(92,64,51)` · 콘솔·페이지·실패·HTTP 에러 0·외부 요청 0(양치 음성 26종만 요청, 브라우저 프리로드 재요청 1건 이하) · 금지어 6종 0 · 대문 미수정(`v3.2.38`·`routine-timer` 링크 0).
  - 증명 스크린샷(로컬): `work/routine_timer_shots/23_soft_brush_m1.png`(양치 12초 중간 응원·덕킹 중) · `24_soft_brush_m2.png` · `25_soft_brush_done.png` · `26_soft_tidy_m1.png`(정리 20초 중간 응원·덕킹 중) · `27_soft_tidy_done.png` · `28_soft_wash_step.png` · `29_soft_wash_done.png`.
- **라이브 다정한 말투·중간 응원 검증(2026-12-28 20:49 KST, 390×844 모바일 Playwright, `https://kids.hancum.com/routine-timer/`, `work/routine_timer_verify/verify_soft_live.py`)**: **100/100 PASS** → `work/routine_timer_verify/soft_report_live.json`.
  - HTTP 반영: 라이브 `/routine-timer/` 200(`text/html`, 70,945 B)·md5 `bc910e61de536194b9329b5935c843f8` = 로컬 일치 · 새 음성 60/60 HTTP 200·`audio/mp3`(GitHub Pages Content-Type)·md5/크기 일치(예: `brush_ko_1_m1.mp3` 49,205 B `43ac1317d2e23b0847180fdc09f829ef`) · BGM 3·효과음 4 md5 그대로 · 대문 `index.html`(35,543 B) md5 = 로컬·`v3.2.38` 유지·`routine-timer` 링크 0.
  - 라이브 실측: 선택/실행(중간 응원·덕킹)/완료 모두 `docScrollH 844`·`docScrollW 390`·요소 안쪽 · 양치 12.5초 `brush_ko_1_m1` playing·덕킹 샘플 `0.650→0.602→0.554→0.507→0.459→0.411→0.363→0.316→0.268→0.220`·duck=1 → ended·0.65 복귀 → 22.5초 `brush_ko_1_m2` playing·duck=1 → 14.5/23.5초 재재생 0 → 실행 중 EN 전환(영어 음성 13개 추가·ko+en=26·BGM 유지) → 30.5초 `brush_en_2` → 42.5초 `brush_en_2_m1` → 52.5초 `brush_en_2_m2` → 60.5초 `brush_en_3` → 72.5초 `brush_en_3_m1` 재생 중 일시정지(BGM·음성 즉시 정지·ct 0·duck=0·900ms간 새 재생 0) → 계속하기(m1 재타격 0·BGM 재개) → 3단계 22초 `brush_en_3_m2` → 92.5초 `brush_en_4` → 102.5초 `brush_en_4_m1` → 112.5초 `brush_en_4_m2` → 120.6초 완료(`done`·꽃가루 28·`bgmBrush` 정지·`brush_en_done`) → 다시하기 12.5초 `brush_en_1_m1` 다시 1회 → 리셋 정지 → 12.5초 중간 응원 재생 중 뒤로 가기(즉시 정지·duck=0).
  - 라이브 정리: 20.5초 `tidy_ko_1_m1`·40.5초 `tidy_ko_1_m2`(42.5초 재재생 0)·60.5초 `tidy_ko_2`·80.5초 `tidy_ko_2_m1`·100.5초 `tidy_ko_2_m2`·120.5초 `tidy_ko_3`·140.5초 `tidy_ko_3_m1`·160.5초 `tidy_ko_3_m2`·180.6초 완료(`tidy_ko_done`·`bgmTidy` 정지). 라이브 손 씻기: `wash_ko_1`(1.415초)·elapsed 2.33초에 종료·BGM 0.65 복귀 → 2~6단계 `wash_ko_2..6`(모두 ≤2.5초·이전 음성 정지) → 30.6초 완료 `wash_ko_done`(2.886초≤3.0·duck=0) → EN 다시하기 `wash_en_1`(0.988초)·`bgmWash` 재생. 소리 끔: 12.5초 중간 응원 시각에 재생 호출 0·타이머 진행(`1:47`)·실행 중 켜면 확인 차임·BGM 재개·42.5초 `brush_ko_2_m1` 재생.
  - 라이브 에러 0: 콘솔·페이지·실패·HTTP ≥400 0 · 외부 요청 0 · 양치 음성 26종만 요청(요청 36건=문서 1+효과음 4+BGM 3+음성 28, `brush_en_1.mp3` 프리로드 재요청 2건) · 금지어 6종 0 · 강제 다크(+forced-colors)에서도 `light only`·`rgb(255,243,226)`·카드 `rgb(255,255,255)`·글자 `rgb(92,64,51)` 유지.
  - 라이브 증명 스크린샷: `work/routine_timer_shots/30_live_soft_select.png` · `31_live_soft_brush_m1.png` · `32_live_soft_brush_m2.png` · `33_live_soft_brush_done.png` · `34_live_soft_tidy_m1.png` · `35_live_soft_tidy_done.png` · `36_live_soft_wash_step.png` · `37_live_soft_wash_done.png`.
  - ⚠️ 자동 검증은 재생 상태·디코딩 길이·덕킹 볼륨까지 실측한 것이며 **새 선생님 말투의 실제 폰 스피커 청취와 아이 반응은 불보라님 재확인 필요**.


### ⏱️ 루틴 타이머 v4 — 등원·잠자리·마무리예고 3종 추가 + ⭐ 별 스티커 보상 (2026-12-28, 커밋 `2ba7ffa` · 대문 v3.2.38 미수정 · 유료 AI 0회)

- **확장**: 루틴 3종 → **6종**. 선택 화면을 **2열×3행 그리드**로 바꿔 390×844 한 화면에 6장이 겹침·스크롤 없이 들어간다(카드 높이 171 px · 가로 177 px). 기존 3종(양치·정리·손 씻기)·음성 60종·BGM 3종·효과음 4종·기존 로직은 파일 md5·동작 그대로(회귀 0건).
  - 👟 **등원·외출 준비 (5분 = 300초 · 4단계 × 75초)** — ① 옷 입기 → ② 양말 신기 → ③ 신발 신기 → ④ 가방 메기 → 완료 「등원 준비 완성! 출발!」. 중간 응원 `midCues` 25초 `_m1`·50초 `_m2`(단계마다 2회). BGM `audio/bgm_ready.mp3` 「출발! 등원 준비 송」 D장조·116 BPM·4/4·16마디 = **33.103초** 루프(마림바·글로켄슈필·피아노·우쿨렐레·어쿠스틱 베이스·셰이커·우드블록·가벼운 클랩).
  - 🌙 **잠자리 마무리 (5분 = 300초 · 4단계 × 75초)** — ① 세수·화장실 → ② 잠옷 갈아입기 → ③ 이불 쏙 눕기 → ④ 불 끄고 토닥토닥(어른이 불을 꺼 주는 것으로 안내) → 완료 「꿈나라로 출발! 안녕~」. 중간 응원 30초 `_m1`·55초 `_m2`. BGM `audio/bgm_bedtime.mp3` 「별님이 토닥토닥」 F장조·76 BPM·4/4·16마디 = **50.526초** 루프(오르골·첼레스타·하프 아르페지오·워름 패드·소프트 베이스, 리버브 웻 0.20). **완료 화면에 `🌙 자장가 들으러 가기` 링크 버튼**(`<a id="btnLullaby" href="https://kids.hancum.com/">`, 잠자리 완료에서만 표시, 선택 시 대문으로 이동 — 라이브 실클릭으로 대문 도착 확인).
  - ⏰ **놀이·영상 마무리 예고 (5분 기본 300초 · 3분 선택 180초 · 3단계)** — ① 마지막 한 번! → ② 정리 준비(장난감·리모컨 내려놓기) → ③ 약속 지킬 시간!(안녕 인사) → 완료 「약속을 지켰어요! 최고예요!」(떼쓰기 방지 문구). 타이머 화면 아래 **시간 토글(5분=100초/단계 · 3분=60초/단계, idle·완료에서만, 실행 중 잠금)** · 선택한 시간은 선택 카드 배지에도 반영(`5분 · 3단계`↔`3분 · 3단계`). 중간 응원 20초 `_m1`·45초 `_m2`·72초 `_m3`(**5분에서만** 울리고 3분 60초 단계에서는 울리지 않음). BGM은 기존 `audio/bgm_tidy.mp3`(쏙쏙 정리 송) 재활용(`BGM_IDS.wrapup='bgmTidy'`, `dataset.bgm=wrapup`).
- **새 음성 78종 (KO 39 + EN 39)** — `audio/voice/{ready|bedtime|wrapup}_{ko|en}_{1..N|done}[_m1|_m2|_m3].mp3`, 모노 48 kHz 96 kbps MP3. 무료 `edge-tts` `ko-KR-SunHiNeural`/`en-US-AriaNeural`, pitch `+7Hz`·rate `-2%`(기존 다정한 선생님 톤과 동일). 실측 78종 전부 **-15.1~-14.5 LUFS · TP -2.9~-1.7 dBTP · 클리핑 0 · 길이 2.36~7.34초**(모든 중간 응원이 다음 큐·단계 끝 전에 종료: 등원 25→50→75초, 잠자리 30→55→75초, 마무리예고 3분 20→45→60초·5분 20→45→72→100초). 생성 스크립트 `work/routine_timer_v4/make_voice.py` · 매니페스트 `work/routine_timer_v4/out_voice/voice_manifest.json`. BGM 2곡은 같은 폴더 `make_bgm.py`(무료 GeneralUser GS v2.0.3 SoundFont + `tinysoundfont`, 악보 100% 자체 창작, 유료 AI 0회).
  - **새 BGM 실측**(`ffmpeg ebur128=peak=true`·`volumedetect`·`ffprobe`·PCM 디코딩, `work/routine_timer_v4/out_bgm/bgm_measure.json`): `bgm_ready` 33.1034초·398,504 B·md5 `55d9ef568564e14f61e614a7ef43ac40`·**-17.0 LUFS**·LRA 1.2·TP **-3.2 dBTP**·mean -20.0/max -3.2 dB·클리핑 0·루프 이음매 0.000·대역(250 Hz 미만 24.3%·250 Hz~4 kHz 70.3%·4 kHz↑ 5.4%)·마디 RMS -20.7~-18.6 dB. `bgm_bedtime` 50.5263초·607,582 B·md5 `426f556d04636ed2a02511225870fd08`·**-17.1 LUFS**·LRA 1.6·TP **-3.1 dBTP**·mean -20.2/max -3.1 dB·클리핑 0·루프 이음매 0.000·대역(250 Hz 미만 16.1%·250 Hz~4 kHz 83.8%·4 kHz↑ 0.06%, 잔잔한 오르골 곡이라 고역을 일부러 거의 두지 않음)·마디 RMS -21.1~-19.6 dB. 스테레오 44.1 kHz·96 kbps MP3.
- **⭐ 별 스티커 보상** — 루틴을 1회 완료할 때마다 별 +1(`finish()` → `grantStar()`, `localStorage['routineTimer.stars']`, 최대 9999). 선택 화면 제목 아래 배지 `모은 별 ⭐ N`(적립 시 팝 애니메이션), 완료 화면 `⭐ 별 스티커 +1! 모은 별 N개` 보상 필(반짝임) + `starBurst` 별·반짝이 10개가 게이지 둘레로 퍼지는 축하 연출(`prefers-reduced-motion`이면 끔). 새로고침·다른 페이지 다녀와도 유지. 테스트 초기화용 키는 `routineTimer.stars` 하나뿐(언어·소리 키와 분리).
- **일러스트(인라인 SVG 자체 창작, 외부 이미지 0)**: `#art-ready`(움직이는 운동화+별) · `#art-bedtime`(베개 위에서 자는 달님+별) · `#art-wrapup`(웃는 알람시계+별). 루틴별 색: ready 코랄피치 `#FFA27A` · bedtime 라벤더 `#9B8CE8` · wrapup 로즈핑크 `#F58BB5`.
- **안전 문구**: 잠자리 4단계 '불 끄고 토닥토닥'은 팁·음성 모두 **어른이 불을 꺼 준다**로 안내(아이가 불을 만지는 지시 없음), 등원은 끈/벨크로 잠금·물병 챙기기 확인만, 마무리예고는 '안녕 인사'로 끝나는 긍정 마무리. 금지어 6종 0건.
- **로컬 종합 검증(390×844 모바일 Playwright, `work/routine_timer_verify/verify_v4_local.py`)**: **135/135 PASS** → `work/routine_timer_verify/v4_report_local.json`.
  - 자산: 문서 93,212 B(커밋 `2ba7ffa`와 동일)·새 BGM 2종 HTTP 200·md5 일치·실측 통과 · 새 음성 78/78 md5 일치·실측 통과 · 기존 BGM 3·효과음 4 md5 무변경 · 기존 음성 60/60 md5 그대로 · `audio/voice` 전체 138종.
  - 선택 화면: 6종 카드 · 2열×3행 · `docH 844`·`docW 390`·카드 겹침 0·요소 모두 화면 안(KO/EN) · 별 배지 0부터 · 금지어 0 · EN 이름/배지(Getting Ready·Bedtime Routine·Play & Screen Wrap-up).
  - 등원(KO→실행 중 EN 전환): 진입 시 KR 음성 13개 로드·muted prime 17건+카드 딩동 · 시작 `bgmReady` 재생(loop·vol 0.65) → 0.48초 뒤 `ready_ko_1` → 덕킹 `duck=1`·BGM 0.22 → 종료 후 0.65 복귀 · **25초 `ready_ko_1_m1`**(덕킹 하강 샘플 0.268→0.220, 30.5초 재재생 0) · 50초 `ready_ko_1_m2`(이전 음성과 겹침 0) · 75초 2단계 「양말 신기」+차임 · 100/125초 m1/m2 · 150초 3단계 「신발 신기」 · 175/200초 m1/m2 · 225초 4단계 「가방 메기」 → **EN 전환**(영어 음성 13개 추가·BGM 끊김 없음) → 250/275초 `ready_en_4_m1/m2` → 297.2초 틱 → 300초 완료(영어 완료 문구·꽃가루 28·팡파르·BGM 정지·`ready_en_done`) · 별 +1(보상 필·`starBurst` 10·저장 `1`) · 선택 복귀 배지 1 · 새로고침 후 1 유지.
  - 잠자리: `bgm_bedtime.mp3` 재생(loop·vol 0.65) · `bedtime_ko_1` → 덕킹 → 복귀 · 30초 `_m1` · 55초 `_m2` · 75초 2단계 「잠옷 갈아입기」 · 150초 3단계 「이불 쏙 눕기」(링크 아직 숨김) · 225초 4단계 「불 끄고 토닥토닥」 · 300초 완료 「꿈나라로 출발! 안녕~」·`bedtime_ko_done`·BGM 정지·별 2개 · **완료 화면에 자장가 링크 표시**(text `🌙 자장가 들으러 가기`, href `https://kids.hancum.com/`)·한 화면 핏(게이지 102–414·링크 654–698·버튼 710–792) · 완료 화면 EN 전환 시 「Go to lullabies」·「Star sticker +1! Total 2 stars」·「Off to dreamland! Goodnight!」 · 링크 클릭 시 `https://kids.hancum.com/`로 이동 확인(가로채기) · 다른 페이지 다녀와도 별 2 유지.
  - 마무리예고 5분: 시간 토글(5분 활성) · 3분→3:00·5분→5:00 · 시작 `bgm_tidy` 재활용 재생·시간 버튼 잠금 · `wrapup_ko_1` → 복귀 · 20초 `_m1` · 45초 `_m2` · 72초 `_m3` · 100초 2단계 「정리 준비」 · 120/145/172초 m1/m2/m3 · 200초 3단계 「약속 지킬 시간!」 · 220/245/272초 m1/m2/m3 · 300초 완료 「약속을 지켰어요! 최고예요!」·`wrapup_ko_done`·별 3개·링크 없음·시간 버튼 다시 활성(5분).
  - 마무리예고 3분: 완료 화면에서 3분 선택 → idle·3:00·보상 숨김 → 시작 → 20초 m1 · 45초 m2 · 60초 2단계 「정리 준비」·`wrapup_ko_2` · 72초에는 m3 미발생(60초 단계, m3 재생 횟수 0 증가) · 80/105초 m1/m2 · 120초 3단계 · 180초 완료·별 4개. 선택 화면 배지 `3분 · 3단계`·별 4개.
  - 마무리예고 EN: 「Play & Screen Wrap-up」·「One last time!」·토글 「5 min/3 min」 · 20초 `wrapup_en_1_m1`·덕킹 · 300초 완료 「You kept your promise! Awesome!」·`wrapup_en_done`·별 5개.
  - 회귀(새 컨텍스트, 별 0부터): 양치(`brush_ko_1`→12초 m1→22초 m2→30초 「아랫니 앞」→120초 완료·별 1) · 정리(20/40초 m1/m2→60초 「인형 제자리」→180초 완료·별 2) · 손 씻기(5.6초 「손등」 `wash_ko_2`→30초 완료·별 3) 모두 기존 그대로.
  - 화면·안전: 모든 화면 `docH 844`·`docW 390`·요소 안쪽 · 강제 다크(`color_scheme=dark`+`forced_colors=active`)에서도 배경 `rgb(255,243,226)`·카드 `rgb(255,255,255)`·글자 `rgb(92,64,51)` 유지 · 360×640 좁은 화면 가로 넘침 0·2열 유지 · 메인/회귀 컨텍스트 콘솔·페이지·실패·HTTP≥400 0 · 외부 도메인 요청 0.
- **라이브 검증(2026-12-28, 390×844 모바일 Playwright, `https://kids.hancum.com/routine-timer/`, `work/routine_timer_verify/verify_v4_live.py`)**: **55/55 PASS** → `work/routine_timer_verify/v4_report_live.json`.
  - HTTP 반영: 라이브 `/routine-timer/` 200(`text/html`, 93,212 B)·md5 `f0e11b19def84f53e3284fb808005d4f` = 로컬 일치 · `audio/bgm_ready.mp3` 398,504 B `55d9ef56…` · `bgm_bedtime.mp3` 607,582 B `426f556d…` · 새 음성 78/78·기존 음성 60/60·기존 BGM 3·효과음 4 md5 모두 로컬과 일치(GitHub Pages `audio/mp3`) · 대문 `index.html` 로컬과 md5 일치·`v3.2.38` 유지·`routine-timer` 언급 0·`version.json` 3.2.38.
  - 라이브 실측: 초기 `<audio>` 9개·자동재생 0 · BGM 5개 디코딩 길이(32.54/38.71/32.00/33.10/50.53초) · 선택 6종 2열×3행 핏 · 등원(시작 `bgmReady`·`ready_ko_1`·덕킹→복귀·25/50초 m1/m2·75/150/225초 2~4단계·300초 완료·별 1) · 잠자리(`bgm_bedtime.mp3`·30/55초 m1/m2·2~4단계·300초 완료·별 2·자장가 링크 표시·**실제 클릭 시 kids.hancum.com 대문 도착** `우리들의 어린이집` 확인) · 마무리예고(5분/3분 토글·3:00 시작·`bgm_tidy`·20/45초 m1/m2·60초 2단계·120초 3단계·180초 완료·별 3·선택 배지 `3분 · 3단계` · EN `wrapup_en_1_m1`·덕킹·한 화면 핏) · 새로고침 후 별 3 유지 · 콘솔/페이지/실패/HTTP 에러 0·외부 도메인 요청 0·금지어 0 · 강제 다크 라이트 색 유지.
  - 라이브 스크린샷: `work/routine_timer_shots/v4_05_live_select_6_ko.png` · `v4_06_live_bedtime_done.png` · `v4_07_live_wrapup_en.png`.
- **증명 스크린샷(로컬)**: `work/routine_timer_shots/v4_01_select_6_ko.png`(6종 2열×3행) · `v4_02_ready_running.png`(등원 25초 중간 응원·덕킹 중) · `v4_03_bedtime_done_lullaby.png`(잠자리 완료·별 보상·자장가 링크) · `v4_04_wrapup_en.png`(마무리예고 EN 실행·시간 토글).
- ⚠️ 자동 검증은 디코딩·재생 상태·덕킹 볼륨·화면 픽셀까지 확인한 것이며 **새 BGM 2곡(특히 잠자리 오르골)과 새 음성 78종의 실제 폰 스피커 청취·아이 반응은 불보라님 폰 실기 확인 필요**.

### ⏱️ 루틴 타이머 카드 순서 정렬 + 제목 이모지 줄바꿈 수정 (2026-12-28, 커밋 `bd0b8f4` · 대문 v3.2.38 미수정)

- **카드 순서**: 선택 화면 2열×3행을 하루 일과 흐름대로 변경 — 1 좌상 `🦷 양치하기`(brush) · 2 우상 `👟 등원·외출 준비`(ready) · 3 좌중 `🧼 손 씻기`(wash) · 4 우중 `⏰ 놀이·영상 마무리 예고`(wrapup) · 5 좌하 `🧸 장난감 정리`(tidy) · 6 우하 `🌙 잠자리 마무리`(bedtime). DOM 순서 = 시각 좌표 일치, 카드 클릭 시 해당 루틴 타이머 진입 그대로.
- **이모지 줄바꿈 수정**: `.rc-name`을 `flex-wrap:nowrap`·`white-space:nowrap`·`min-height:34px`(고정 px)로 바꿔 6장 모두 이모지+제목이 한 줄·같은 높이에 정렬. 가장 긴 제목(`wrapup`)만 `font-size:clamp(10px, calc(4.12vw - 2.5px), 14.2px)` → 390px에서 13.57px(이모지 세로 중심 = 제목 중심, 넘침 0), 나머지 5장은 14.5px 그대로. 의미·제목·이모지·일러스트·음원 147 MP3·타이머 로직·별 스티커 무변경, `noindex,nofollow` 유지.
- **검증**: 로컬 `verify_reorder.py local` **28/28 PASS** · v4 회귀 `verify_v4_local.py` **135/135 PASS** · 라이브(반영 후, 390×844 KO/EN, `verify_reorder.py live`) **31/31 PASS** → `work/routine_timer_verify/reorder_report_live.json` (index md5 `f0a6fc826dff009eaa4d45233624b1d7` 로컬=라이브, 대문 md5 `551ac0cd…`·`v3.2.38` 유지). 390×844·360×640 모두 2열 유지·가로 넘침 0·이모지 줄바꿈 0·에러 0.
- **라이브 스크린샷**: `work/routine_timer_shots/v4_08_live_reorder_ko.png` · `v4_09_live_reorder_en.png`.
