# 🏫 우리들의 어린이집 (kids.hancum.com)

**20년 차 현직 어린이집 교사가 직접 만든 무료 안전동화·동요·자장가 놀이터**입니다.
아이들이 문을 똑똑 두드리면 선생님이 플립북으로 반겨 주고, 네 가지 놀이 코너와 **놀이방**에서
상황별 동화와 노래를 한글·영어로 골라 보는 **초경량 정적 웹 놀이터**입니다.
정적 HTML/CSS/JS만 사용하며, 선생님 인사는 8초짜리 가벼운 수채화 인사 영상(`assets/teacher_hello.mp4`, 무음·720×960·약 0.7MB)으로 동작합니다.

## 화면 흐름 (v3.1.0)
1. **대문** — 파스텔 어린이집 나무문 + `🚪 똑똑, 문 열기` 버튼 (문이 좌우로 열림)
2. **선생님 인사** — 부드러운 수채화 인사 영상(손 흔들기·미소) + `audio/teacher_hello.mp3` 나레이션 + 말풍선 페이드인 후 자동으로 허브로 이동
3. **허브** — 4대 놀이 코너 카드(각 `10개`/`10곡`) + 하단 **`🎪 놀이방`** 카드
4. **상황별 목록** — 코너 카드를 누르면 10개 항목을 고르는 카드 목록
5. **안전동화 (플립북)** — 컷 그림 + 자막 + 컷별 낭독 동기화 + 안전 약속 + `◀ 이전 동화 / 1/10 / 다음 동화 ▶` + 도구(재생 모드·슬립·키즈 락)
6. **안전동요 · 신나는 동요 · 자장가 (공용 플레이어)** — 표지(또는 가사에 맞춘 **율동 영상**) + 가사 하이라이트/줄 탭 점프 + 재생 바 + 이전/다음 곡 + 도구
7. **놀이방** — 내부 4가지 코너
   - 🔊 **사운드 보드**: 동물·탈것·과일·색깔 4개 카테고리 × 6단어. 카드를 누르면 현재 언어에 맞는 발음(Web Speech API `speechSynthesis`) + Web Audio 효과음 + 시각 피드백/토스트
   - ⭕ **안전 OX 퀴즈**: 기존 안전동화·안전동요 기반 12문제. O/X 선택 즉시 정답·해설 표시, 정답 시 칭찬 스티커 +1
   - ⭐ **칭찬 스티커판**: 동화·동요 완청, OX 퀴즈 정답 시 도장 적립(localStorage 영구 저장). 도장 그리드 + 받은 내역 + 초기화(2단계 확인)
   - 👏 **리듬·박수 놀이**: 짝짝짝 박수·북·탬버린 패드, 7음 실로폰 건반, 손유희 챈트 2종(`머리 어깨 무릎 발`, `곰 세 마리`) 자동 재생/박자 탭 + 바운스 피드백 (Web Audio 합성)

## v3.1.0 변경 — 가사에 맞춘 율동 동요
- **가사 시간표(`times`) 1:1 직결 율동**: 별도 타이머를 쓰지 않고, 60fps `requestAnimationFrame`으로 가사 하이라이트를 갱신하는 `highlightLyrics`가 활성 가사 줄(`activeLineIdx`)을 바꾸는 바로 그 순간(같은 JS 실행·같은 프레임)에 율동 클립과 율동 포인트를 함께 바꿉니다. 그래서 가사 하이라이트와 율동 전환 오차가 **0.00초**입니다.
- **율동 클립 라이브러리 8동작** (`assets/dance_<동작>.mp4`, 무음·4초 루프·720×406·H.264 `yuv420p` `+faststart`, 각 260~374KB / 합계 약 2.4MB):
  `wash` 손 씻기 쓱싹 · `brush` 치카치카 양치 · `wave` 손 흔들기 안녕 · `clap` 짝짝짝 박수 · `stomp` 쿵쿵 발구르기 · `jump` 폴짝 점프 · `sway` 좌우로 흔들흔들 · `look` 좌우 살피기
  (수채화 어린이 캐릭터 **하늘이**가 같은 놀이방 배경에서 부드럽게 율동. 동작별 첫 프레임 포스터 `assets/dance_<동작>.webp`)
- **1차 적용 5곡** (표지 카드 안 `💃 율동 보기` / `🖼️ 그림 보기` 버튼으로 전환, 율동 데이터가 있는 곡은 자동으로 율동 ON·기본 설정):
  1. 🚦 보글보글 손 씻기송 (`handwash`) — wash·clap·wave
  2. 🚦 치카치카 반짝반짝 (`toothbrush`) — brush·wash·clap·wave
  3. 🚦 차 조심 길 조심 (`road`, "횡단보도 초록 불에 손을 번쩍" 구간) — look·sway·wave
  4. 🎵 아기 공룡 쿵쿵쿵 (`dino`) — stomp·sway·clap·wave·jump
  5. 🎵 숲속 동물 친구들 율동송 (`funsong`) — jump·sway·clap·wave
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

### 오디오 트랙 매핑 (`audio: { ko, en }`)
- 모든 콘텐츠의 `audio`는 `{ ko: 'audio/xxx.mp3', en: 'audio/xxx.mp3' }` 스키마입니다. 현재는 영어 전용 음원이 없어 `en`이 `ko`와 같은 경로를 가리키며, 영어 모드에서 한국어 원곡을 재생하면서 화면에 작은 안내 **`원곡 오디오 · 영어 자막`** 배지를 표시합니다.
- **영어 음원 추가 방법**: `audio/en/` 폴더에 영어 MP3를 넣고 `js/data.js`에서 해당 항목의 `audio.en` 값만 그 경로(예: `audio/en/story_crosswalk.mp3`)로 바꾸면 영어 모드에서 즉시 영어 음원으로 재생되고 안내 배지가 사라집니다. (경로가 달라진 English 음원이 로드에 실패하면 컨트롤러가 자동으로 `ko` 원곡으로 폴백합니다.)
- 파일 구조: `js/player.js`(전역 오디오 컨트롤러), `js/app.js`(화면·i18n·놀이방), `js/data.js`(콘텐츠·i18n·놀이방 데이터), `css/style.css`

## 4대 코너 × 10개 = 40가지 콘텐츠

### 🛡️ 안전동화 (10편 · 각 5~6컷)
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
| 9 | 비·눈 오는 날 미끄럼 조심 | 비 오는 날, 눈 오는 날 조심조심! |
| 10 | 장난감·음식 삼킴·위생 안전 | 입에 쏙? 안 돼요! |

### 🚦 안전동요 (10곡)
1 보글보글 손 씻기송 · 2 치카치카 반짝반짝 · 3 딸깍! 안전벨트송 · 4 차 조심 길 조심 · 5 한 걸음 천천히 · 6 불조심 119 · 7 몰라요, 안 돼요! · 8 골고루 냠냠 · 9 정리정돈 쓱싹쓱싹 · 10 미끄럼 조심 조심

### 🎵 신나는 동요 (10곡)
1 숲속 동물 친구들 율동송 · 2 아기 공룡 쿵쿵쿵 · 3 반짝반짝 우주 로켓 · 4 알록달록 무지개 · 5 바다 속 물고기 춤 · 6 부릉부릉 탈것 친구들 · 7 사계절 꽃바람 · 8 하나 둘 셋! 숫자 율동 · 9 개굴개굴 폴짝 · 10 생일 축하해!

### 🌙 자장가 모음 (10곡)
1 포근한 별빛 자장가 · 2 달님 코코 · 3 구름 이불 덮어 줄게 · 4 아기 곰의 겨울잠 · 5 숲속 밤바람 자장가 · 6 파도 소리 꿈나라 · 7 엄마 품 토닥토닥 · 8 반딧불이 작은 불빛 · 9 기차 타고 꿈나라 · 10 아침까지 쿨쿨

## 파일 구조
```
index.html            화면 전체 (대문·인사·허브·목록·동화·플레이어·놀이방 + 미니 플레이어·슬립 패널·키즈 락)
css/style.css         디자인·반응형(데스크톱 1280×800 / 모바일 390×844 최적화)
js/data.js            콘텐츠 데이터 v3 ({ko,en} 텍스트, audio:{ko,en}, i18n, playroom)
js/player.js          단일 전역 오디오 컨트롤러 (KidsPlayer)
js/app.js             화면 전환·목록·플립북·언어 전환·가사 싱크·미니 플레이어·슬립·키즈 락·놀이방 4종
assets/               그림·영상 (door.png, teacher_*.webp, teacher_hello.mp4, dance_<동작>.mp4·webp(8동작),
                      card_*.webp, card_playroom.svg, story_{id}_{컷}.webp, cover_{safety|fun|lullaby}_{id}.webp)
audio/                음성·동요·자장가 41종 (영어 음원은 audio/en/에 추가 가능)
CNAME                 kids.hancum.com
version.json          버전 정보 (3.1.0)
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
    audio: { ko: 'audio/story_새id.mp3', en: 'audio/story_새id.mp3' },
    starts: [0.4, 5.1, 10.2, 15.3, 20.4], total: 26.5,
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
    audio: { ko: 'audio/safety_새id.mp3', en: 'audio/safety_새id.mp3' },
    times: [6.2, 9.8, 13.4, 16.9],   // sections의 줄 순서와 1:1, 안 불린 줄은 null
    sections: [{ tag: 'Verse', lines: [{ ko: '가사 1', en: 'Line 1' }, { ko: '가사 2', en: 'Line 2' }] }, { tag: 'Chorus', lines: [{ ko: '후렴 1', en: 'Chorus 1' }, { ko: '후렴 2', en: 'Chorus 2' }] }]
  }
  ```
- **영어 음원 교체** — `audio/en/` 폴더에 영어 MP3를 넣고 해당 항목 `audio.en` 경로를 바꾸면 영어 모드에서 즉시 교체됩니다.
- **율동 동요 추가** — `D.danceClips`의 기존 8동작(`wash`·`brush`·`wave`·`clap`·`stomp`·`jump`·`sway`·`look`)을 재사용해 곡 데이터에 `dance.cues`만 붙이면 됩니다. `cues` 배열은 `sections`의 가사 줄을 한 줄로 펼친 순서와 **1:1(줄 수와 같은 길이)** 이어야 하며, 길이가 다르면 앱이 안전하게 율동을 끕니다. `times`가 `null`인(안 불린) 줄은 활성 줄이 되지 않아 바로 앞 줄의 율동이 유지됩니다.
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
- 동화 낭독을 새로 녹음할 때는 `js/data.js`의 해당 동화 `starts`(초)를 새 오디오의 컷 시작 시각에 맞춰 조정하세요.
- 가사 줄별 시작 시각은 같은 노래의 `times`에 있습니다. 오디오를 바꾸면 `times`를 새 오디오의 실제 보컬 시작 시각에 맞춰 다시 적어 주세요.
- 영어 음원은 `audio/en/`에 넣고 `audio.en`만 바꾸면 됩니다(영어 자막·가사는 이미 준비되어 있음).

## 저작권 및 콘텐츠 보호 (v2.0.2 유지)
그림·동요·자장가·낭독·가사·코드 모두 이 프로젝트를 위해 100% 새로 창작한 자체 콘텐츠입니다.
© 우리들의 어린이집 (kids.hancum.com) | 현직 교사 노하우 기반 자체 창작 콘텐츠입니다. 무단 복제, 전재, AI 학습, 상업적 재배포를 금지합니다.

- 텍스트 선택·드래그·복사 방지(CSS `user-select:none`, `copy`/`cut`/`selectstart`/`dragstart`/`contextmenu` 차단)
- 모든 일러스트 `draggable="false"` + `pointer-events:none` + `-webkit-touch-callout:none`
- 동화 컷·동요 표지·목록 썸네일에 은은한 워터마크 `우리들의 어린이집 · kids.hancum.com`
- 모든 화면 하단에 저작권·무단 사용 금지 문구 고정 표기
- `<audio>`에는 `controlsList="nodownload noplaybackrate"` 적용
- 방문·유입 기록: `https://api.hancum.com/static/hancum-track.js`
