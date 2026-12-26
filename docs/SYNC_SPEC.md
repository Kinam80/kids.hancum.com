# 싱크 규격서 (SYNC_SPEC) — 골든 싱크 4계층 · v1.0

> 적용 버전: **v3.2.33** · 규격 원본: [`templates/sync-template.json`](../templates/sync-template.json) · 자동 검사: `python3 scripts/check_sync.py`

## 한 줄 원칙

**목소리(`audio.currentTime`)가 유일한 마스터 시계다.** 글자 전환 · 글자 흐르는 색깔 · 율동/입모양은 모두 같은 `times[i]`와 같은 `audio.currentTime`에서만 파생된다. 따로 노는 타이머(`setTimeout`·별도 `requestAnimationFrame` 진행 계산)나 손으로 맞춘 오프셋은 두지 않는다.

## 한 타임라인 위의 4계층

한 줄(cue) = 마스터 타임라인의 한 구간. 네 계층이 **같은 줄, 같은 시각**을 동시에 바라본다.

| 계층 | 이름 | 무엇이 구동하나 | 데이터/코드 위치 | 전환 시각 |
|---|---|---|---|---|
| ① | **목소리** (Audio master clock) | `<audio>.currentTime` | `js/player.js` `#globalAudio` · 인사 `#audioHello` | 시작·끝의 기준. 영상은 무음, 소리는 음원 하나만 |
| ② | **글자** (Line switch timing) | `times[i]` / `timesEn[i]` | `js/data.js` `lists.*.times` · `app.js` `lyricIndexAt()` | `t >= times[i] - 0.05`에서 `is-current` 전환 |
| ③ | **글자 흐르는 색깔** (Karaoke sweep) | `audio.currentTime` → 단어별 글자 진행률(있으면) → 줄 끝 진행률 | `app.js` `updateLyricSweep()`·`sweepPctByWords()` · `style.css` `.line-main { --ly-p }` | 기본: `times[i]`→`times[i+1]` · 정밀(선택): `wordTimes[i]` 단어별 → `lineEnds[i]`에서 100% · **%는 글자 폭 기준**(`.line-main` inline-block, v3.2.33) |
| ④ | **율동 / 입모양** (Visual) | 노래: `times[i]`와 **같은 프레임** 클립 전환 · 인사: 24fps **RMS 음성 엔벨로프** | `app.js` `SyncClock`·`syncDanceCue()` · `scripts/build_teacher_lipsync.py` | 노래 `times[i]` · 인사 음성 피크/무음 |

### SyncClock 공통 잠금 장치 (`js/app.js`)

- **ready 게이트**: 영상 `readyState >= 2`(또는 1.2초 타임아웃) 뒤 **오디오·영상을 같은 틱에** 시작한다. (음원이 먼저 달아나지 않게)
- **exact 모드(립싱크)**: 재생 시작 **450ms 창** 안에서는 20ms 넘게 벌어지면 스냅(시작 정렬), 이후 재생 중 `|video.currentTime - audio.currentTime| > 0.06초(60ms)`이면 `video.currentTime = audio.currentTime`으로 즉시 스냅(스냅 후 250ms 쿨다운, 180ms 정착 구간은 드리프트 통계에서 제외). 오디오 `pause`/`ended`/`waiting`이면 영상도 즉시 정지.
- **follow 모드(율동 루프 클립)**: 클립 자체 4초 루프 타임라인은 유지하고, 클립이 준비되는 즉시 재생·오디오 재생/정지·클립 전환만 오디오에 잠근다.

### 노래 한 줄의 모양 (예: `handwash` 0번 줄)

```
시간(초)     6.73 ────────────── 9.80 ────────────── 12.91
① 목소리     audio/song_handwash.mp3  (50.26s)  ← audio.currentTime
② 글자       [비누를 쏙, 물을 켜고]  →  [손바닥 쓱쓱 비벼요] ...
③ 색 스윕    |█████ (6.73→9.80 진행률만큼 왼→오) █████|
④ 율동       hw_soap 클립 (6.73 전환) → hw_palms (9.80 전환) · 같은 프레임
```

- `times`/`timesEn`: 줄 수와 정확히 1:1, 유한값은 **엄격히 증가**, 마지막 시각 ≤ 실제 MP3 길이.
- 레거시 `null` 줄(현재 4곡 10개: `handwash` KO 2 · `seasons` KO 4 · `cloudblanket` KO 1 · `waves` KO 3)은 전환하지 않는다. **고치지 말고 그대로 보고**한다(`check_sync.py`가 WARN으로 집계).
- 마지막 줄의 ③ 스윕 끝 = 곡 길이(`duration`).
- ③ 스윕은 줄이 바뀌지 않아도 매 프레임 갱신한다. `background-clip:text` 미지원 브라우저는 기존 줄 강조만 표시.

### ③ 스윕 정밀 싱크 — 선택형 `lineEnds` · `wordTimes` (v3.2.33, 하위 호환)

- **기본(기존 28곡)**: `times[i]` → 다음 줄 `times[i+1]`(마지막 줄은 곡 끝) 등속. 데이터를 바꿀 필요 없음.
- **정밀(현재 `birthday`·`rainbow` KO/EN)**: 곡 객체에 아래 세 배열을 선택적으로 더하면 `updateLyricSweep()`이 앞의 둘을 먼저 본다.
  - `lineEnds[]` / `lineEndsEn[]`: 줄별 **실제 가창이 끝나는 초**. 스윕이 다음 줄 시작이 아니라 이 값(에서 -0.05s)에 **100%**에 닿고, 다음 줄이 시작될 때까지 100%로 머문다(조용한 틈에서 색이 더 가지 않는다).
  - `wordTimes[]` / `wordTimesEn[]`: 줄별 `[[c0, c1, t0, t1], ...]` 목록 — 표시 글자(그 언어 가사 문자열)의 **글자 인덱스 c0~(c1-1)** 과 그 단어가 들리는 **시작 t0·끝 t1(초)**. 활성 줄은 단어 안에서는 c0→c1을 t0→t1에 맞춰 칠하고, 단어 사이(공백·숨쉬기)는 이전 단어 끝 글자에서 **멈춘다**. 줄의 첫 단어 `t0` = `times[i]`, 마지막 단어 `t1` = `lineEnds[i]`.
  - 실측법: 보컬 스템(MDX `Kim_Vocal_2` 16kHz)의 10ms 에너지 엔벨로프(문구 경계 -32 dB, 줄 시작·끝 -36 dB 교차) + Whisper 단어 시각을 글자 단위로 정렬해 내부 경계를 에너지 딥(≥1.5 dB)으로 스냅. `check_sync.py [2]`가 길이·단조·경계 일치를 자동 검산한다.
  - **스윕 % 기준은 줄 전체 블록이 아니라 글자 폭**: `.line-main{display:inline-block}` + 48자 긴 영어 줄은 `is-long`으로 `.9em`(한 줄에 맞춤). 이전 `display:block`에서는 `--ly-p`가 블록 폭 기준이라 짧은 줄은 28~44% 시점에 이미 100%가 되어 색이 노래보다 2~3.5배 먼저 갔다(불보라님 지적의 원인).

### 인사 립싱크 파이프라인 (④ 입모양)

```
audio/teacher_hello.mp3 (KO 5.83s) ─┐
audio/en/teacher_hello.mp3 (EN 4.53s)┼─ 24fps RMS 엔벨로프 ─ 게이트(0.06~0.80·p95) ─ 빠른 공격/릴리즈(0.55/프레임)
assets/teacher_base_8s.mp4 (8s) ────┴─ ECC 아핀 얼굴 추적 ─ 입 패치 3단계(다문·중간·크게 벌림) 블렌드
      → assets/teacher_hello_ko.mp4 (140프레임 5.833s, 무음 H.264 CRF26 faststart)
      → assets/teacher_hello_en.mp4 (109프레임 4.542s, 무음 …) · assets/teacher_hello.mp4 = KO 복사본
      → assets/teacher_lipsync_check.png (파형·입 벌림 곡선·실제 프레임)
```

- 실행: `python3 scripts/build_teacher_lipsync.py` (기존 로컬 프레임 + OpenCV + FFmpeg + PIL 만 사용, 새 생성 도구 없음)
- 입 벌림 level: 0 = 다문 미소(기준 프레임 48) · 0.55 = 벌린 미소(프레임 12) · 1.0 = 크게 벌림(프레임 96).
- 영상 길이는 음원 길이와 같은 프레임 수(±1/24초). **오디오 스트림 없음**.
- 재생 중 `SyncClock(exact)`가 60ms 스냅으로 밀리지 않게 잡는다.

## 끼워 넣는 3단계 (템플릿 사용법)

### 새 인사 음성/영상
1. 음원을 `audio/`(영어는 `audio/en/`)에 넣고 `js/data.js`의 `teacher.helloAudio[lang]`·`helloText[lang]`을 적는다.
2. `python3 scripts/build_teacher_lipsync.py` 실행 → `teacher_hello_<lang>.mp4`와 `teacher_lipsync_check.png` 자동 생성, `teacher.helloVideo[lang]` 경로 등록.
3. `python3 scripts/check_sync.py` → `RESULT: PASS` 확인 후 버전 올려 `main`·`gh-pages` 푸시.

### 새 노래 (+ 율동)
1. `js/data.js` `lists.<corner>`에 곡 객체: `audio{ko,en}` · `sections[].lines[{ko,en}]` · `times[]`(KO) · `timesEn[]`(EN) — 줄 수와 1:1.
2. 율동은 4초 무음 클립 `assets/dance_<action>.mp4` + `.webp`를 `danceClips`에 등록하고 `dance.cues`를 가사 줄과 1:1로 적는다(`cue.action` = 클립 키).
3. 음원을 `audio/`(영어 `audio/en/`)에 넣고 `python3 scripts/check_sync.py` → `RESULT: PASS`(줄 수·단조 증가·길이 초과·파일 누락·율동 1:1 자동 검사).

### 새 동화
1. `audio{ko,en}` · `cuts[{img,text}]` · `starts`/`startsEn`(증가) · `total`/`totalEn`을 `data.js`에 적는다.
2. 컷 이미지를 `assets/`에 넣고 컷 수 == `starts` 개수 확인.
3. `python3 scripts/check_sync.py` → `RESULT: PASS`.

## 배포 전 체크리스트

- [ ] `python3 scripts/check_sync.py` → `RESULT: PASS` (치명 오류 0)
- [ ] `assets/teacher_lipsync_check.png`에서 조용한 구간=다문 입, 피크=벌린 입 확인
- [ ] 라이브 390×844 모바일에서 KR·EN 인사 각각 `|video.currentTime - audio.currentTime|` 최대 ≤ 0.08초, 인사 종료 후 허브 자동 이동, 콘솔·페이지 에러 0
- [ ] 노래 1곡 이상에서 줄 전환·③ 색 스윕·④ 율동 클립 전환이 같은 프레임인지 확인
