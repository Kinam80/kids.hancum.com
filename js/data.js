/* 우리들의 어린이집 — 콘텐츠 데이터 (v2.0.2)
 * 20년 차 현직 어린이집 교사가 직접 만든 무료 안전동화·동요·자장가 놀이터
 * 4대 코너 × 10개 = 40가지 콘텐츠.
 *
 * ▶ 새 콘텐츠 추가하는 법 (목록 카드·개수·이전/다음 이동이 자동으로 늘어납니다)
 *   - 안전동화(stories): 배열 끝에
 *       { id, emoji, situation, title, lesson, thumb, audio, starts:[컷 시작 초], total, cuts:[{img, alt, text}] } 추가
 *   - 안전동요(lists.safetySong), 신나는 동요(lists.funSong), 자장가(lists.lullaby): 배열 끝에
 *       { id, emoji, title, situation, cover, coverAlt, note, audio, times:[줄 시작 초], sections:[{tag, lines}] } 추가
 *       (times는 sections의 모든 가사를 한 줄로 펼친 순서와 1:1 — 실제로 안 불린 줄은 null)
 *   - 그림은 assets/, 음원은 audio/ 폴더에 넣고 위 경로만 맞추면 됩니다.
 *   - 코너 자체를 늘리려면 corners 배열에 항목을 추가하고 대문(view-hub)에 카드를 하나 더 붙입니다.
 *
 * 모든 그림·노래·낭독은 이 사이트를 위해 새로 만든 자체 창작물입니다.
 * 오디오 교체: audio/ 폴더의 파일을 같은 이름으로 바꾸면 화면은 그대로 동작합니다.
 */
window.KIDS_DATA = {
  "version": "2.0.2",
  "teacher": {
    "frames": [
      "assets/teacher_1.webp",
      "assets/teacher_2.webp",
      "assets/teacher_3.webp",
      "assets/teacher_4.webp",
      "assets/teacher_5.webp"
    ],
    "helloAudio": "audio/teacher_hello.mp3",
    "helloText": "안녕 친구들~ 우리들의 어린이집에 온 걸 환영해요! 오늘은 무엇을 하고 놀까요?"
  },
  "corners": [
    {
      "key": "story",
      "emoji": "🛡️",
      "title": "안전동화",
      "theme": "theme-story",
      "hubSub": "10가지 상황 안전동화",
      "listHint": "어떤 안전 이야기를 들어 볼까요?",
      "teacherLine": "선생님 한마디 · 20년간 우리 반 아이들과 함께 읽어 온 안전 이야기를 아이들 눈높이에 꼭 맞게 담았어요.",
      "kind": "story"
    },
    {
      "key": "safetySong",
      "emoji": "🚦",
      "title": "안전동요",
      "theme": "theme-mint",
      "hubSub": "10가지 안전동요",
      "listHint": "오늘은 어떤 안전 노래를 불러 볼까요?",
      "teacherLine": "선생님 한마디 · 손 씻기부터 안전벨트까지, 매일 아침 아이들과 함께 부르던 생활 습관 노래예요.",
      "kind": "safetySong"
    },
    {
      "key": "funSong",
      "emoji": "🎵",
      "title": "신나는 동요",
      "theme": "theme-sunny",
      "hubSub": "10곡 신나는 동요",
      "listHint": "신나게 율동하며 불러요!",
      "teacherLine": "선생님 한마디 · 어깨 들썩 엉덩이 들썩! 우리 반 아이들이 제일 좋아하는 율동 동요만 모았어요.",
      "kind": "funSong"
    },
    {
      "key": "lullaby",
      "emoji": "🌙",
      "title": "자장가 모음",
      "theme": "theme-night",
      "hubSub": "10곡 포근한 자장가",
      "listHint": "포근한 밤, 어떤 노래로 잘까요?",
      "teacherLine": "선생님 한마디 · 낮잠 시간 불러 주던 포근한 자장가로 별나라 꿈여행 떠나요.",
      "kind": "lullaby"
    }
  ],
  "stories": [
    {
      "id": "crosswalk",
      "emoji": "🚶",
      "situation": "신호등·횡단보도",
      "title": "횡단보도는 손을 번쩍!",
      "lesson": "횡단보도에서는 멈추고, 좌우를 살피고, 손을 번쩍 들어요!",
      "thumb": "assets/story_crosswalk_1.webp",
      "audio": "audio/story_crosswalk.mp3",
      "starts": [
        0.4,
        4.0,
        7.93,
        14.49,
        20.22,
        25.56
      ],
      "total": 31.6,
      "cuts": [
        {
          "img": "assets/story_crosswalk_1.webp",
          "alt": "햇살 좋은 골목길을 신나게 걷는 하늘이",
          "text": "하늘이는 오늘도 신나게 어린이집에 가요."
        },
        {
          "img": "assets/story_crosswalk_2.webp",
          "alt": "횡단보도 앞에서 빨간 불을 올려다보는 하늘이",
          "text": "앗! 앞에 <em>횡단보도</em>가 보여요. <em>빨간 불</em>이 반짝반짝!"
        },
        {
          "img": "assets/story_crosswalk_3.webp",
          "alt": "길가에 멈춰 서서 빨간 불을 기다리는 하늘이",
          "text": "하늘이는 <em>멈춰 서서</em> 초록 불을 기다려요. 차들이 씽씽 지나가요."
        },
        {
          "img": "assets/story_crosswalk_4.webp",
          "alt": "초록 불이 켜지자 좌우를 살피는 하늘이",
          "text": "드디어 <em>초록 불!</em> 하늘이는 왼쪽, 오른쪽을 <em>살펴보아요.</em>"
        },
        {
          "img": "assets/story_crosswalk_5.webp",
          "alt": "횡단보도를 건너며 손을 높이 든 하늘이",
          "text": "<em>손을 번쩍!</em> 높이 들어요. 운전기사 아저씨도 잘 보이게요."
        },
        {
          "img": "assets/story_crosswalk_6.webp",
          "alt": "횡단보도를 안전하게 다 건너 웃는 하늘이",
          "text": "안전하게 쏙 건넜어요. 하늘이 <em>정말 잘했어요!</em>"
        }
      ]
    },
    {
      "id": "water",
      "emoji": "🏊",
      "situation": "물놀이 안전",
      "title": "물놀이는 안전하게!",
      "lesson": "물놀이는 어른과 함께, 준비운동·구명조끼 챙기고, 물가에서는 뛰지 않아요!",
      "thumb": "assets/story_water_1.webp",
      "audio": "audio/story_water.mp3",
      "starts": [
        0.4,
        5.31,
        10.68,
        16.03,
        20.5
      ],
      "total": 27.69,
      "cuts": [
        {
          "img": "assets/story_water_1.webp",
          "alt": "수영장에 온 하늘이가 엄마와 함께 구명조끼를 들고 서 있다",
          "text": "여름날 하늘이는 엄마와 함께 <em>물놀이</em>를 하러 왔어요."
        },
        {
          "img": "assets/story_water_2.webp",
          "alt": "풀 앞에서 준비운동을 하고 구명조끼를 입는 하늘이",
          "text": "물에 들어가기 전에 <em>준비운동</em>을 하고, 구명조끼를 꼭 입어요."
        },
        {
          "img": "assets/story_water_3.webp",
          "alt": "얕은 물에서 엄마 손을 잡고 노는 하늘이",
          "text": "얕은 곳에서 <em>어른과 함께</em> 들어가고, 친구를 밀거나 장난치지 않아요."
        },
        {
          "img": "assets/story_water_4.webp",
          "alt": "물가에서 천천히 걷는 하늘이와 미끄러운 바닥 표시",
          "text": "물가 바닥은 <em>미끄러워요.</em> 뛰지 말고 천천히 걸어요."
        },
        {
          "img": "assets/story_water_5.webp",
          "alt": "물놀이 후 수건으로 몸을 닦고 따뜻하게 쉬는 하늘이",
          "text": "물이 들어가거나 힘들면 바로 <em>어른에게</em> 손을 흔들어요. 나와서 따뜻하게 몸을 말려요."
        }
      ]
    },
    {
      "id": "fire",
      "emoji": "🚒",
      "situation": "소방서·불조심 대피",
      "title": "불이 나면 낮게 낮게!",
      "lesson": "불이 나면 젖은 수건으로 입을 막고, 낮게 기어서 계단으로 대피하고 119에 신고해요!",
      "thumb": "assets/story_fire_1.webp",
      "audio": "audio/story_fire.mp3",
      "starts": [
        0.4,
        7.22,
        12.12,
        18.57,
        24.19
      ],
      "total": 32.94,
      "cuts": [
        {
          "img": "assets/story_fire_1.webp",
          "alt": "소방서 앞에서 소방차를 신기하게 바라보는 하늘이와 친구들",
          "text": "하늘이는 친구들과 함께 <em>소방서</em>에 견학을 갔어요. 멋진 소방차가 기다리고 있어요!"
        },
        {
          "img": "assets/story_fire_2.webp",
          "alt": "소방관 아저씨의 불조심 설명을 듣는 하늘이",
          "text": "소방관 아저씨가 불이 났을 때 어떻게 해야 하는지 알려 주셨어요."
        },
        {
          "img": "assets/story_fire_3.webp",
          "alt": "젖은 수건으로 코와 입을 막고 낮게 기어가는 하늘이",
          "text": "연기는 위로 올라가요. <em>젖은 수건</em>으로 코와 입을 막고 <em>낮게 낮게</em> 기어요."
        },
        {
          "img": "assets/story_fire_4.webp",
          "alt": "비상구 초록 불빛을 따라 계단으로 내려가는 하늘이",
          "text": "불이 나면 <em>엘리베이터 말고 계단</em>으로, 초록색 비상구 불빛을 따라가요."
        },
        {
          "img": "assets/story_fire_5.webp",
          "alt": "운동장에 모여 선생님 말을 듣는 하늘이와 친구들",
          "text": "운동장에 모여 선생님 말을 듣고, 어른이 <em>119</em>에 신고해요. 불장난은 절대 안 돼요!"
        }
      ]
    },
    {
      "id": "playground",
      "emoji": "🛝",
      "situation": "놀이터 안전",
      "title": "놀이터는 차례차례 쏙!",
      "lesson": "놀이터에서는 차례를 지키고, 손잡이를 꼭 잡고, 밀치지 않아요!",
      "thumb": "assets/story_playground_1.webp",
      "audio": "audio/story_playground.mp3",
      "starts": [
        0.4,
        4.15,
        10.89,
        16.05,
        21.55
      ],
      "total": 26.61,
      "cuts": [
        {
          "img": "assets/story_playground_1.webp",
          "alt": "신나는 놀이터에 도착한 하늘이",
          "text": "하늘이는 오늘도 신나게 <em>놀이터</em>에 왔어요."
        },
        {
          "img": "assets/story_playground_2.webp",
          "alt": "미끄럼틀 앞에서 차례차례 줄을 서는 하늘이와 친구들",
          "text": "미끄럼틀 앞에는 친구들이 <em>차례차례</em> 줄을 서요. 하늘이도 뒤에 서서 기다려요."
        },
        {
          "img": "assets/story_playground_3.webp",
          "alt": "손잡이를 꼭 잡고 엉덩이부터 앉아 미끄러지는 하늘이",
          "text": "손잡이를 <em>꼭 잡고</em>, 엉덩이부터 쏘옥 앉아 미끄러져요."
        },
        {
          "img": "assets/story_playground_4.webp",
          "alt": "그네에 앉아 두 손으로 줄을 잡고 타는 하늘이",
          "text": "그네는 <em>앉아서</em> 두 손으로 줄을 잡아요. 서서 타면 위험해요!"
        },
        {
          "img": "assets/story_playground_5.webp",
          "alt": "놀이 후 장난감을 정리하고 웃는 하늘이와 친구들",
          "text": "친구를 <em>밀치지 않고</em> 사이좋게 놀았더니 마음이 참 좋아요!"
        }
      ]
    },
    {
      "id": "stranger",
      "emoji": "🙅",
      "situation": "낯선 사람 조심",
      "title": "낯선 사람은 안 돼요!",
      "lesson": "낯선 사람이 주는 것도, 함께 가자는 말도 '안 돼요!' 하고 바로 어른에게 알려요!",
      "thumb": "assets/story_stranger_1.webp",
      "audio": "audio/story_stranger.mp3",
      "starts": [
        0.4,
        5.64,
        12.2,
        17.26,
        24.04
      ],
      "total": 29.39,
      "cuts": [
        {
          "img": "assets/story_stranger_1.webp",
          "alt": "놀이터에서 모르는 어른이 사탕을 건네는 장면",
          "text": "놀이터에서 놀고 있는데, 모르는 어른이 <em>사탕</em>을 주며 말을 걸었어요."
        },
        {
          "img": "assets/story_stranger_2.webp",
          "alt": "두 걸음 뒤로 물러서서 손바닥을 내미는 하늘이",
          "text": "하늘이는 두 걸음 <em>뒤로 물러서서</em> '안 돼요!' 하고 큰 소리로 말했어요."
        },
        {
          "img": "assets/story_stranger_3.webp",
          "alt": "고개를 저으며 선물을 거절하고 선생님 쪽을 바라보는 하늘이",
          "text": "선물이나 '같이 가자'는 말에도 <em>절대 따라가지 않아요.</em>"
        },
        {
          "img": "assets/story_stranger_4.webp",
          "alt": "선생님에게 달려가 손을 잡는 하늘이",
          "text": "무서우면 <em>가까운 어른</em>에게 바로 달려가요. 엄마나 선생님, 경찰관 아저씨!"
        },
        {
          "img": "assets/story_stranger_5.webp",
          "alt": "엄마에게 오늘 일을 이야기하고 꼭 안아 주는 장면",
          "text": "오늘 있었던 일을 <em>부모님께 꼭 말해요.</em> 하늘이 정말 잘했어요!"
        }
      ]
    },
    {
      "id": "seatbelt",
      "emoji": "🚌",
      "situation": "통학버스·안전벨트",
      "title": "안전벨트 딸깍!",
      "lesson": "차를 타면 안전벨트를 딸깍! 내릴 때는 멈춘 뒤 좌우를 살펴요!",
      "thumb": "assets/story_seatbelt_1.webp",
      "audio": "audio/story_seatbelt.mp3",
      "starts": [
        0.4,
        4.03,
        10.62,
        16.82,
        21.66
      ],
      "total": 26.81,
      "cuts": [
        {
          "img": "assets/story_seatbelt_1.webp",
          "alt": "노란 통학버스 앞에 줄을 서는 하늘이와 친구들",
          "text": "하늘이는 노란 <em>통학버스</em>를 타러 왔어요."
        },
        {
          "img": "assets/story_seatbelt_2.webp",
          "alt": "버스 자리에 앉아 안전벨트를 딸깍 잠그는 하늘이",
          "text": "자리에 앉아 <em>안전벨트</em>를 딸깍! 가슴과 무릎에 잘 맞는지 살펴요."
        },
        {
          "img": "assets/story_seatbelt_3.webp",
          "alt": "버스 창가에 단정히 앉아 있는 하늘이와 친구들",
          "text": "버스가 움직이면 <em>자리에 앉아</em> 가만히 있어요. 창문 밖으로 손을 내밀지 않아요."
        },
        {
          "img": "assets/story_seatbelt_4.webp",
          "alt": "버스가 완전히 멈춘 뒤 선생님과 함께 내리는 하늘이",
          "text": "버스가 <em>완전히 멈춘 뒤에</em> 선생님 말씀에 따라 내려요."
        },
        {
          "img": "assets/story_seatbelt_5.webp",
          "alt": "버스 앞뒤를 살피며 어른 손을 잡고 길을 건너는 하늘이",
          "text": "버스 앞뒤를 <em>좌우로 살피고</em> 어른 손을 잡고 길을 건너요."
        }
      ]
    },
    {
      "id": "home",
      "emoji": "🏠",
      "situation": "집안 전기·뜨거운 물 조심",
      "title": "집에서는 조심조심!",
      "lesson": "콘센트와 뜨거운 물건은 만지지 않고, 꼭 어른께 도와 달라고 해요!",
      "thumb": "assets/story_home_1.webp",
      "audio": "audio/story_home.mp3",
      "starts": [
        0.4,
        5.73,
        11.61,
        16.65,
        20.07
      ],
      "total": 23.95,
      "cuts": [
        {
          "img": "assets/story_home_1.webp",
          "alt": "집에서 콘센트와 김이 나는 주전자를 궁금해하는 하늘이",
          "text": "집에서 심심하던 하늘이는 <em>콘센트</em>와 김이 나는 주전자를 보았어요."
        },
        {
          "img": "assets/story_home_2.webp",
          "alt": "콘센트에서 손을 멀리하며 고개를 흔드는 하늘이",
          "text": "젖은 손으로 콘센트를 <em>만지면 안 돼요!</em> 막대기나 핀을 넣지도 않아요."
        },
        {
          "img": "assets/story_home_3.webp",
          "alt": "냄비에서 멀리 떨어져 어른을 부르는 하늘이",
          "text": "김이 모락모락 나는 냄비와 뜨거운 물은 <em>가까이 가지 않아요.</em>"
        },
        {
          "img": "assets/story_home_4.webp",
          "alt": "뜨거운 컵과 다리미를 가리키며 엄마께 부탁하는 하늘이",
          "text": "뜨거운 컵이나 다리미는 <em>어른께 부탁해요.</em>"
        },
        {
          "img": "assets/story_home_5.webp",
          "alt": "안전하게 그림을 그리며 웃는 하늘이",
          "text": "안전하게 놀았더니 <em>다치지 않고</em> 즐거워요!"
        }
      ]
    },
    {
      "id": "lost",
      "emoji": "🧭",
      "situation": "길 잃었을 때(미아 예방)",
      "title": "길을 잃으면 이렇게!",
      "lesson": "길을 잃으면 제자리에서 잠시 멈추고, 직원·경찰 같은 안전한 어른에게 도움을 청해요!",
      "thumb": "assets/story_lost_1.webp",
      "audio": "audio/story_lost.mp3",
      "starts": [
        0.4,
        5.22,
        11.64,
        16.6,
        22.03
      ],
      "total": 29.79,
      "cuts": [
        {
          "img": "assets/story_lost_1.webp",
          "alt": "많은 사람들 사이에서 엄마를 찾지 못한 하늘이",
          "text": "많은 사람들 사이에서 하늘이는 엄마를 <em>못 찾았어요.</em>"
        },
        {
          "img": "assets/story_lost_2.webp",
          "alt": "제자리에 서서 숨을 고르는 하늘이",
          "text": "울거나 아무 데나 <em>뛰어가지 않고</em>, 서 있는 곳에서 숨을 고르며 생각해요."
        },
        {
          "img": "assets/story_lost_3.webp",
          "alt": "가게 안 카운터 직원 아저씨에게 말을 거는 하늘이",
          "text": "하늘이는 <em>가게 직원 아저씨</em>나 경찰관 아저씨에게 갔어요."
        },
        {
          "img": "assets/story_lost_4.webp",
          "alt": "카운터에서 이름과 전화번호를 말하는 하늘이",
          "text": "가게 안 <em>카운터</em>에서 '어머니, 아버지'와 <em>전화번호</em>를 말했어요."
        },
        {
          "img": "assets/story_lost_5.webp",
          "alt": "달려온 엄마와 꼭 안아 주는 하늘이",
          "text": "엄마가 와서 <em>꼭 안아 주셨어요.</em> 이제 사람 많은 곳에서는 꼭 손을 잡기로 했어요!"
        }
      ]
    },
    {
      "id": "rainsnow",
      "emoji": "☔",
      "situation": "비·눈 오는 날 미끄럼 조심",
      "title": "비 오는 날, 눈 오는 날 조심조심!",
      "lesson": "비·눈 오는 날은 물웅덩이와 얼음길을 조심하고, 천천히 걸어요!",
      "thumb": "assets/story_rainsnow_1.webp",
      "audio": "audio/story_rainsnow.mp3",
      "starts": [
        0.4,
        7.44,
        12.59,
        18.42,
        25.05
      ],
      "total": 30.96,
      "cuts": [
        {
          "img": "assets/story_rainsnow_1.webp",
          "alt": "노란 우산과 장화를 챙긴 하늘이가 현관에 서 있다",
          "text": "비가 주룩주룩 내리는 날, 하늘이는 <em>우산</em>과 장화를 챙겼어요."
        },
        {
          "img": "assets/story_rainsnow_2.webp",
          "alt": "우산을 앞이 보이게 들고 물웅덩이를 피해서 걷는 하늘이",
          "text": "우산은 <em>앞이 잘 보이게</em> 들고, 물웅덩이는 피해서 걸어요."
        },
        {
          "img": "assets/story_rainsnow_3.webp",
          "alt": "눈 오는 날 장갑과 따뜻한 옷을 입고 나서는 하늘이",
          "text": "눈이 소복소복 오는 날, 장갑과 미끄럼 방지 신발을 신어요."
        },
        {
          "img": "assets/story_rainsnow_4.webp",
          "alt": "미끄러운 길에서 손잡이를 잡고 작은 걸음으로 걷는 하늘이",
          "text": "길이 <em>미끄러우면</em> 작은 걸음으로 천천히, 계단에서는 손잡이를 꼭 잡아요."
        },
        {
          "img": "assets/story_rainsnow_5.webp",
          "alt": "어린이집에 도착해 젖은 옷을 갈아입고 따뜻하게 웃는 하늘이",
          "text": "어린이집에 도착하면 젖은 옷과 양말을 <em>갈아입고</em> 따뜻하게 지내요."
        }
      ]
    },
    {
      "id": "toyfood",
      "emoji": "🧸",
      "situation": "장난감·음식 삼킴·위생 안전",
      "title": "입에 쏙? 안 돼요!",
      "lesson": "작은 장난감은 입에 넣지 않고, 음식은 잘게 잘라 앉아서 꼭꼭 씹어 먹어요!",
      "thumb": "assets/story_toyfood_1.webp",
      "audio": "audio/story_toyfood.mp3",
      "starts": [
        0.4,
        7.64,
        12.23,
        20.37,
        25.48
      ],
      "total": 30.74,
      "cuts": [
        {
          "img": "assets/story_toyfood_1.webp",
          "alt": "테이블 위에 작은 구슬·블록과 포도가 놓여 있는 장면",
          "text": "장난감 상자에 <em>작은 구슬과 블록</em>, 간식 접시에 동그란 포도가 있어요."
        },
        {
          "img": "assets/story_toyfood_2.webp",
          "alt": "구슬을 입에 넣지 않고 바구니에 넣는 하늘이",
          "text": "반짝이는 구슬은 사탕이 아니에요. <em>입에 넣으면 안 돼요!</em>"
        },
        {
          "img": "assets/story_toyfood_3.webp",
          "alt": "손을 씻고 앉아서 포도를 잘게 잘라 먹는 하늘이",
          "text": "간식 먹기 전 <em>손을 씻고</em>, 앉아서 잘 씹어 먹어요. 작은 음식은 잘게 잘라요."
        },
        {
          "img": "assets/story_toyfood_4.webp",
          "alt": "친구에게 작은 장난감을 입에 넣지 말라고 알려 주는 하늘이",
          "text": "친구가 작은 장난감을 입에 넣으려 하면 <em>바로 선생님께</em> 알려요."
        },
        {
          "img": "assets/story_toyfood_5.webp",
          "alt": "장난감을 정리하고 비누로 손을 씻는 하늘이",
          "text": "놀이가 끝나면 <em>종류별로 쏙쏙</em> 정리하고 비누로 손을 씻어요."
        }
      ]
    }
  ],
  "lists": {
    "safetySong": [
      {
        "id": "handwash",
        "emoji": "🧼",
        "title": "보글보글 손 씻기송",
        "situation": "손 씻기",
        "cover": "assets/card_handwash.webp",
        "coverAlt": "비누 거품으로 손을 씻는 그림",
        "note": "🎵 같이 불러요!",
        "audio": "audio/song_handwash.mp3",
        "times": [
          6.73,
          9.8,
          12.91,
          15.7,
          18.97,
          21.8,
          24.72,
          28.0,
          31.82,
          34.79,
          37.38,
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
              "비누를 쏙, 물을 켜고",
              "손바닥 쓱쓱 비벼요",
              "손등도 쓱쓱, 손가락 사이",
              "손톱 밑까지 보글보글"
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              "보글보글 손 씻기송",
              "거품이 솔솔 피어나요",
              "흐르는 물에 씻어 내면",
              "반짝반짝 깨끗해요"
            ]
          },
          {
            "tag": "Verse",
            "lines": [
              "엄지 척척, 손목 돌려",
              "깨끗이 씻고 물기를 탁",
              "수건으로 싹싹 닦으면",
              "냠냠 맛있는 간식 시간"
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              "보글보글 손 씻기송",
              "거품이 솔솔 피어나요",
              "흐르는 물에 씻어 내면",
              "반짝반짝 깨끗해요"
            ]
          }
        ]
      },
      {
        "id": "toothbrush",
        "emoji": "🪥",
        "title": "치카치카 반짝반짝",
        "situation": "치카치카 양치질",
        "cover": "assets/cover_safety_toothbrush.webp",
        "coverAlt": "거품 가득 칫솔로 이를 닦는 그림",
        "note": "🪥 치카치카 같이 해요!",
        "audio": "audio/safety_toothbrush.mp3",
        "times": [
          6.99,
          9.76,
          12.93,
          15.96,
          18.18,
          22.03,
          24.26,
          27.54,
          30.22,
          33.92,
          36.83,
          39.9,
          42.74,
          46.03,
          48.22,
          51.64
        ],
        "sections": [
          {
            "tag": "Verse",
            "lines": [
              "치약을 쏙 짜서 칫솔에 올리고",
              "위아래로 쓱쓱 닦아요",
              "어금니 구석구석 동그랗게",
              "거품이 보글보글 피어나요"
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              "치카치카 반짝반짝 양치질해요",
              "하얀 이가 웃어요",
              "꼭꼭 씻어 내고 헹구면",
              "냠냠 맛있어요"
            ]
          },
          {
            "tag": "Verse",
            "lines": [
              "앞니도 쓱쓱 어금니도 쓱쓱",
              "혀도 살살 닦아 줘요",
              "양치 후에는 칫솔을 씻고",
              "컵은 제자리에 쏙"
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              "치카치카 반짝반짝 양치질해요",
              "하얀 이가 웃어요",
              "꼭꼭 씻어 내고 헹구면",
              "냠냠 맛있어요"
            ]
          }
        ]
      },
      {
        "id": "seatbelt",
        "emoji": "🔗",
        "title": "딸깍! 안전벨트송",
        "situation": "안전벨트 매기",
        "cover": "assets/cover_safety_seatbelt.webp",
        "coverAlt": "차 안에서 안전벨트를 딸깍 잠그는 아이",
        "note": "🔗 딸깍! 같이 매요",
        "audio": "audio/safety_seatbelt.mp3",
        "times": [
          8.23,
          10.9,
          12.64,
          14.92,
          17.02,
          19.2,
          21.06,
          23.34,
          27.72,
          29.58,
          31.42,
          33.96,
          35.91,
          38.16,
          40.0,
          42.28
        ],
        "sections": [
          {
            "tag": "Verse",
            "lines": [
              "차에 올라 자리에 쏙 앉아요",
              "안전벨트 찾아서 딸깍!",
              "목에 걸치지 않도록",
              "어깨와 무릎에 잘 맞춰요"
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              "딸깍 딸깍 안전벨트",
              "지켜 줘요 내 몸을",
              "차가 움직여도 안심해요",
              "자리에 앉아 가만히"
            ]
          },
          {
            "tag": "Verse",
            "lines": [
              "창문 밖으로 손 내밀지 않고",
              "복도에서 뛰지 않아요",
              "차가 멈추면 좌우 살피고",
              "엄마 손잡고 내려요"
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              "딸깍 딸깍 안전벨트",
              "지켜 줘요 내 몸을",
              "차가 움직여도 안심해요",
              "자리에 앉아 가만히"
            ]
          }
        ]
      },
      {
        "id": "road",
        "emoji": "🚦",
        "title": "차 조심 길 조심",
        "situation": "차 조심 길 조심",
        "cover": "assets/cover_safety_road.webp",
        "coverAlt": "초록 불 횡단보도에서 손을 든 아이와 노란 자동차",
        "note": "🚦 좌우로 살피며 불러요",
        "audio": "audio/safety_road.mp3",
        "times": [
          6.69,
          9.08,
          11.47,
          13.28,
          15.5,
          18.3,
          20.84,
          23.3,
          25.9,
          27.62,
          30.48,
          32.68,
          35.03,
          37.52,
          40.06,
          42.57
        ],
        "sections": [
          {
            "tag": "Verse",
            "lines": [
              "길을 걸을 땐 안쪽으로",
              "차도 가는 곳 피해요",
              "주머니에 손 넣지 않고",
              "앞을 보고 걸어요"
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              "차 조심 길 조심",
              "좌우로 살펴요",
              "멈추고 듣고 건너요",
              "안전하게 건너요"
            ]
          },
          {
            "tag": "Verse",
            "lines": [
              "골목길에서는 뛰지 않고",
              "차가 나올까 살펴요",
              "횡단보도 초록 불에",
              "손을 번쩍 들고 건너요"
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              "차 조심 길 조심",
              "좌우로 살펴요",
              "멈추고 듣고 건너요",
              "안전하게 건너요"
            ]
          }
        ]
      },
      {
        "id": "stairs",
        "emoji": "🪜",
        "title": "한 걸음 천천히",
        "situation": "계단·복도 천천히 걷기",
        "cover": "assets/cover_safety_stairs.webp",
        "coverAlt": "손잡이를 잡고 계단을 천천히 내려가는 아이",
        "note": "🪜 천천히 같이 걸어요",
        "audio": "audio/safety_stairs.mp3",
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
              "계단에서는 한 계단씩",
              "손잡이를 잡고 올라요",
              "두 계단씩 뛰지 않고",
              "한 걸음 천천히"
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              "한 걸음 두 걸음 천천히",
              "복도에서는 걸어요",
              "뛰지 않고 다치지 않게",
              "우측으로 걸어요"
            ]
          },
          {
            "tag": "Verse",
            "lines": [
              "급식실 가는 복도에서",
              "친구와 손잡고 걸어요",
              "미끄러운 곳은 조심조심",
              "다 같이 안전하게"
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              "한 걸음 두 걸음 천천히",
              "복도에서는 걸어요",
              "뛰지 않고 다치지 않게",
              "우측으로 걸어요"
            ]
          }
        ]
      },
      {
        "id": "fire119",
        "emoji": "🔥",
        "title": "불조심 119",
        "situation": "불조심·119",
        "cover": "assets/cover_safety_fire119.webp",
        "coverAlt": "웃는 소방관과 빨간 소방차, 비상구 표시",
        "note": "🔥 불조심! 같이 불러요",
        "audio": "audio/safety_fire119.mp3",
        "times": [
          9.66,
          12.04,
          14.46,
          16.48,
          19.26,
          21.64,
          24.0,
          26.16,
          28.81,
          30.96,
          33.43,
          35.66,
          38.46,
          40.84,
          43.21,
          45.38
        ],
        "sections": [
          {
            "tag": "Verse",
            "lines": [
              "불장난은 절대 안 돼요",
              "성냥 라이터 만지지 않아요",
              "따뜻한 난로 옆에서도",
              "가까이 가지 않아요"
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              "불이 나면 119",
              "삐삐 소리가 울려요",
              "낮게 낮게 계단으로",
              "비상구로 대피해요"
            ]
          },
          {
            "tag": "Verse",
            "lines": [
              "연기가 보이면 수건으로",
              "코와 입을 꼭 막고",
              "엘리베이터 타지 않고",
              "계단으로 내려가요"
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              "불이 나면 119",
              "삐삐 소리가 울려요",
              "낮게 낮게 계단으로",
              "비상구로 대피해요"
            ]
          }
        ]
      },
      {
        "id": "stranger",
        "emoji": "🙅",
        "title": "몰라요, 안 돼요!",
        "situation": "낯선 사람 안 돼요",
        "cover": "assets/cover_safety_stranger.webp",
        "coverAlt": "손바닥을 내밀어 거절하는 아이와 멀리 서 있는 낯선 사람",
        "note": "🙅 큰 소리로 같이 불러요",
        "audio": "audio/safety_stranger.mp3",
        "times": [
          5.3,
          7.61,
          9.38,
          11.95,
          14.28,
          16.44,
          18.28,
          20.64,
          25.34,
          27.46,
          29.7,
          32.02,
          34.47,
          36.65,
          38.5,
          40.8
        ],
        "sections": [
          {
            "tag": "Verse",
            "lines": [
              "모르는 사람이 다가와서",
              "사탕을 주며 웃어도",
              "한 걸음 뒤로 물러서서",
              "큰 소리로 말해요"
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              "몰라요 몰라요",
              "안 돼요 안 돼요",
              "부모님께 꼭 말해요",
              "따라가지 않아요"
            ]
          },
          {
            "tag": "Verse",
            "lines": [
              "강아지 보러 가자 해도",
              "엄마 친구라고 해도",
              "아무리 귀여운 선물도",
              "거절하고 도와요"
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              "몰라요 몰라요",
              "안 돼요 안 돼요",
              "부모님께 꼭 말해요",
              "따라가지 않아요"
            ]
          }
        ]
      },
      {
        "id": "mealtime",
        "emoji": "🍚",
        "title": "골고루 냠냠",
        "situation": "골고루 냠냠 식사 예절",
        "cover": "assets/cover_safety_mealtime.webp",
        "coverAlt": "냠냠 맛있게 골고루 먹는 아이의 식탁",
        "note": "🍚 냠냠 맛있게 불러요",
        "audio": "audio/safety_mealtime.mp3",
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
              "손을 씻고 자리에 앉아",
              "바른 자세로 냠냠",
              "채소도 고기도 골고루",
              "씹어 먹어요"
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              "골고루 냠냠 잘 씹어요",
              "감사하며 먹어요",
              "뛰지 않고 남기지 않고",
              "맛있게 냠냠"
            ]
          },
          {
            "tag": "Verse",
            "lines": [
              "뜨거운 국은 후후 불어",
              "천천히 먹어요",
              "입에 음식 있으면",
              "말하지 않아요"
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              "골고루 냠냠 잘 씹어요",
              "감사하며 먹어요",
              "뛰지 않고 남기지 않고",
              "맛있게 냠냠"
            ]
          }
        ]
      },
      {
        "id": "tidy",
        "emoji": "🧺",
        "title": "정리정돈 쓱싹쓱싹",
        "situation": "정리정돈 쓱싹",
        "cover": "assets/cover_safety_tidy.webp",
        "coverAlt": "블록을 바구니에 정리하는 아이와 가지런한 장난감 선반",
        "note": "🧺 쓱싹쓱싹 같이 정리해요",
        "audio": "audio/safety_tidy.mp3",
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
              "놀이가 끝나면 삐리리",
              "제자리에 쏙쏙 돌아가요",
              "블록은 블록 바구니에",
              "인형은 인형 집에"
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              "쓱싹쓱싹 정리정돈",
              "깨끗한 우리 놀이방",
              "친구랑 같이 나누어서",
              "금세 싹싹 끝나요"
            ]
          },
          {
            "tag": "Verse",
            "lines": [
              "크레파스는 통에 쏙",
              "책은 책꽂이에 차례로",
              "잃어버린 장난감 없게",
              "마지막 한 개까지"
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              "쓱싹쓱싹 정리정돈",
              "깨끗한 우리 놀이방",
              "친구랑 같이 나누어서",
              "금세 싹싹 끝나요"
            ]
          }
        ]
      },
      {
        "id": "rainy",
        "emoji": "☔",
        "title": "미끄럼 조심 조심",
        "situation": "장마철·미끄럼 조심",
        "cover": "assets/cover_safety_rainy.webp",
        "coverAlt": "노란 장화와 우산을 들고 물웅덩이를 조심히 걷는 아이",
        "note": "☔ 조심조심 같이 불러요",
        "audio": "audio/safety_rainy.mp3",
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
              "비가 오는 장마철에는",
              "우산을 꼭 챙겨요",
              "물웅덩이 함부로 밟지 않고",
              "조심조심 걸어요"
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              "미끄럼 조심 조심",
              "바닥이 미끄러워요",
              "뛰지 말고 천천히",
              "안전하게 걸어요"
            ]
          },
          {
            "tag": "Verse",
            "lines": [
              "젖은 신발 계단에서",
              "손잡이를 꼭 잡고",
              "우산은 앞이 보이게",
              "살짝 들어요"
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              "미끄럼 조심 조심",
              "바닥이 미끄러워요",
              "뛰지 말고 천천히",
              "안전하게 걸어요"
            ]
          }
        ]
      }
    ],
    "funSong": [
      {
        "id": "funsong",
        "emoji": "🐰",
        "title": "숲속 동물 친구들 율동송",
        "situation": "숲속 동물 친구들",
        "cover": "assets/card_funsong.webp",
        "coverAlt": "숲속에서 함께 춤추는 동물 친구들",
        "note": "💃 같이 율동해요!",
        "audio": "audio/song_fun.mp3",
        "times": [
          9.75,
          12.13,
          14.54,
          16.94,
          19.26,
          21.44,
          23.74,
          26.08,
          28.91,
          31.33,
          33.73,
          36.0,
          38.48,
          40.62,
          42.96,
          45.44
        ],
        "sections": [
          {
            "tag": "Verse",
            "lines": [
              "토끼는 깡충깡충 뛰어요",
              "곰돌이는 엉금엉금 걸어요",
              "다람쥐는 도토리 모아요",
              "부엉이는 눈을 깜빡깜빡"
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              "신나는 숲속 율동 시간",
              "손을 높이 흔들어요",
              "어깨 씩씩 무릎 굽혔다",
              "다 같이 점프! 짜잔!"
            ]
          },
          {
            "tag": "Verse",
            "lines": [
              "여우는 살금살금 걸어요",
              "사슴이는 폴짝폴짝 뛰어요",
              "고슴도치는 데굴데굴 굴러",
              "숲속 친구들 모두 모여요"
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              "신나는 숲속 율동 시간",
              "손을 높이 흔들어요",
              "어깨 씩씩 무릎 굽혔다",
              "다 같이 점프! 짜잔!"
            ]
          }
        ]
      },
      {
        "id": "dino",
        "emoji": "🦖",
        "title": "아기 공룡 쿵쿵쿵",
        "situation": "아기 공룡 쿵쿵",
        "cover": "assets/cover_fun_dino.webp",
        "coverAlt": "초원에서 함께 춤추는 귀여운 아기 공룡들",
        "note": "🦖 쿵쿵! 같이 율동해요",
        "audio": "audio/fun_dino.mp3",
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
              "아기 공룡 쿵쿵쿵 걸어요",
              "꼬리 살랑살랑 흔들어요",
              "큰 입 벌려 냠냠냠",
              "풀을 맛있게 먹어요"
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              "쿵쿵쿵 아기 공룡",
              "같이 춤을 춰요",
              "손을 높이 흔들고",
              "발을 구르며 폴짝"
            ]
          },
          {
            "tag": "Verse",
            "lines": [
              "날개 펴고 날아요",
              "익룡 친구 반가워",
              "물속에서 첨벙첨벙",
              "공룡 가족 모두 모여"
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              "쿵쿵쿵 아기 공룡",
              "같이 춤을 춰요",
              "손을 높이 흔들고",
              "발을 구르며 폴짝"
            ]
          }
        ]
      },
      {
        "id": "space",
        "emoji": "🚀",
        "title": "반짝반짝 우주 로켓",
        "situation": "반짝반짝 우주 로켓",
        "cover": "assets/cover_fun_space.webp",
        "coverAlt": "별과 행성 사이를 날아가는 우주 로켓과 어린 우주비행사",
        "note": "🚀 반짝반짝! 같이 세어요",
        "audio": "audio/fun_space.mp3",
        "times": [
          5.46,
          7.74,
          10.29,
          12.89,
          15.55,
          18.0,
          20.42,
          22.99,
          25.65,
          27.78,
          29.43,
          33.01,
          35.76,
          38.23,
          40.64,
          43.2
        ],
        "sections": [
          {
            "tag": "Verse",
            "lines": [
              "우주 로켓 카운트다운",
              "다섯 넷 셋 둘 하나 발사!",
              "별들 사이 슝슝 날아",
              "달나라로 출발해요"
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              "반짝반짝 우주 여행",
              "은하수 건너서",
              "행성 친구 손 흔들어",
              "지구로 돌아와요"
            ]
          },
          {
            "tag": "Verse",
            "lines": [
              "토성 고리 빙글빙글",
              "화성은 빨갛게",
              "우주복 입고 깡충깡충",
              "달에서 점프 점프"
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              "반짝반짝 우주 여행",
              "은하수 건너서",
              "행성 친구 손 흔들어",
              "지구로 돌아와요"
            ]
          }
        ]
      },
      {
        "id": "rainbow",
        "emoji": "🌈",
        "title": "알록달록 무지개",
        "situation": "무지개 색깔 놀이",
        "cover": "assets/cover_fun_rainbow.webp",
        "coverAlt": "언덕 위 무지개 아래에서 손을 잡고 노는 아이들",
        "note": "🌈 빨주노초파남보!",
        "audio": "audio/fun_rainbow.mp3",
        "times": [
          5.37,
          7.6,
          10.68,
          13.22,
          16.63,
          19.27,
          22.02,
          24.12,
          26.67,
          29.34,
          31.78,
          34.5,
          37.97,
          40.06,
          43.36,
          45.48
        ],
        "sections": [
          {
            "tag": "Verse",
            "lines": [
              "빨간 딸기 주황 귤",
              "노란 바나나 초록 잎",
              "파란 하늘 남색 바다",
              "보라 포도 알록달록"
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              "무지개 색깔 놀이",
              "손으로 그려 봐요",
              "빨주노초파남보",
              "예쁜 다리 건너요"
            ]
          },
          {
            "tag": "Verse",
            "lines": [
              "크레파스로 칠하고",
              "물감으로 찍어요",
              "무지개가 떴어요",
              "모두 함께 웃어요"
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              "무지개 색깔 놀이",
              "손으로 그려 봐요",
              "빨주노초파남보",
              "예쁜 다리 건너요"
            ]
          }
        ]
      },
      {
        "id": "sea",
        "emoji": "🐠",
        "title": "바다 속 물고기 춤",
        "situation": "바다 속 물고기 춤",
        "cover": "assets/cover_fun_sea.webp",
        "coverAlt": "물고기·문어·거북이·해마가 함께 춤추는 바닷속",
        "note": "🐠 살랑살랑 같이 춤춰요",
        "audio": "audio/fun_sea.mp3",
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
              "바다 속 물고기 헤엄쳐요",
              "좌우로 살랑살랑",
              "거북이는 느릿느릿",
              "문어는 춤을 춰요"
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              "바다 속 물고기 춤",
              "손을 모아 헤엄쳐요",
              "보글보글 방울방울",
              "신나게 춤춰요"
            ]
          },
          {
            "tag": "Verse",
            "lines": [
              "게는 옆으로 삐스슥",
              "해마는 꼬리 말고",
              "돌고래 폴짝 점프",
              "바다 친구 반가워"
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              "바다 속 물고기 춤",
              "손을 모아 헤엄쳐요",
              "보글보글 방울방울",
              "신나게 춤춰요"
            ]
          }
        ]
      },
      {
        "id": "vehicles",
        "emoji": "🚒",
        "title": "부릉부릉 탈것 친구들",
        "situation": "바퀴 달린 탈것",
        "cover": "assets/cover_fun_vehicles.webp",
        "coverAlt": "웃는 소방차·버스·기차가 나란히 달리는 길",
        "note": "🚒 부릉부릉! 같이 달려요",
        "audio": "audio/fun_vehicles.mp3",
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
              "기차는 칙칙폭폭 달려요",
              "소방차는 삐뽀삐뽀",
              "버스는 부릉부릉 사람 싣고",
              "어디든 데려가요"
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              "부릉부릉 탈것 친구들",
              "손으로 운전해요",
              "빨간 불 멈춰 서고",
              "초록 불 출발"
            ]
          },
          {
            "tag": "Verse",
            "lines": [
              "비행기 슈우우 하늘 높이",
              "배는 뱃고동 뿌우우",
              "자전거 따르릉 종을 울려",
              "신나게 달려요"
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              "부릉부릉 탈것 친구들",
              "손으로 운전해요",
              "빨간 불 멈춰 서고",
              "초록 불 출발"
            ]
          }
        ]
      },
      {
        "id": "seasons",
        "emoji": "🌸",
        "title": "사계절 꽃바람",
        "situation": "사계절 꽃바람",
        "cover": "assets/cover_fun_seasons.webp",
        "coverAlt": "봄 벚꽃, 여름 해바라기, 가을 단풍, 겨울 눈이 어우러진 풍경",
        "note": "🌸 사계절 같이 불러요",
        "audio": "audio/fun_seasons.mp3",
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
              "봄에는 벚꽃이 흩날리고",
              "여름에는 해바라기 활짝",
              "가을에는 단풍잎 빨갛게",
              "겨울에는 눈송이 사뿐"
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              "사계절이 돌고 돌아",
              "꽃바람 불어와요",
              "손에 꽃을 들고",
              "빙글빙글 춤춰요"
            ]
          },
          {
            "tag": "Verse",
            "lines": [
              "봄 여름 가을 겨울",
              "계절 친구 반가워",
              "나비 따라 폴짝폴짝",
              "눈사람과 놀아요"
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              "사계절이 돌고 돌아",
              "꽃바람 불어와요",
              "손에 꽃을 들고",
              "빙글빙글 춤춰요"
            ]
          }
        ]
      },
      {
        "id": "numbers",
        "emoji": "🔢",
        "title": "하나 둘 셋! 숫자 율동",
        "situation": "숫자 1~10 율동",
        "cover": "assets/cover_fun_numbers.webp",
        "coverAlt": "1부터 10까지 색색의 숫자 깃발 아래에서 춤추는 아이와 동물들",
        "note": "🔢 하나 둘 셋! 같이 세요",
        "audio": "audio/fun_numbers.mp3",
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
              "하나는 손가락 하나 올리고",
              "둘은 토끼 귀 두 개",
              "셋은 세 번 발 구르기",
              "넷은 네 번 박수"
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              "하나 둘 셋 넷 다섯",
              "손뼉 치며 세어요",
              "여섯 일곱 여덟 아홉",
              "열까지 신나게"
            ]
          },
          {
            "tag": "Verse",
            "lines": [
              "다섯은 다섯 손가락 펴고",
              "여섯은 여섯 번 점프",
              "일곱 여덟 노래하고",
              "아홉 열 크게 안아요"
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              "하나 둘 셋 넷 다섯",
              "손뼉 치며 세어요",
              "여섯 일곱 여덟 아홉",
              "열까지 신나게"
            ]
          }
        ]
      },
      {
        "id": "frog",
        "emoji": "🐸",
        "title": "개굴개굴 폴짝",
        "situation": "개구리 폴짝 비 오는 날",
        "cover": "assets/cover_fun_frog.webp",
        "coverAlt": "연잎 위를 폴짝폴짝 뛰는 귀여운 개구리들",
        "note": "🐸 폴짝폴짝! 같이 뛰어요",
        "audio": "audio/fun_frog.mp3",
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
              "비 오는 날 연못가에",
              "개구리가 개굴개굴",
              "연잎 위로 폴짝폴짝",
              "춤을 추고 놀아요"
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              "개굴개굴 폴짝폴짝",
              "물가에서 신나게",
              "손을 모아 헤엄치고",
              "높이 높이 점프"
            ]
          },
          {
            "tag": "Verse",
            "lines": [
              "빗방울이 톡톡톡",
              "우산 위에 촉촉",
              "개구리도 올챙이도",
              "다 같이 노래해요"
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              "개굴개굴 폴짝폴짝",
              "물가에서 신나게",
              "손을 모아 헤엄치고",
              "높이 높이 점프"
            ]
          }
        ]
      },
      {
        "id": "birthday",
        "emoji": "🎂",
        "title": "생일 축하해!",
        "situation": "생일 축하 팡파르",
        "cover": "assets/cover_fun_birthday.webp",
        "coverAlt": "촛불 케이크와 풍선으로 가득한 생일 파티",
        "note": "🎂 생일 축하해! 같이 불러요",
        "audio": "audio/fun_birthday.mp3",
        "times": [
          5.78,
          7.7,
          11.24,
          13.7,
          16.22,
          19.24,
          21.91,
          23.78,
          27.23,
          29.9,
          32.56,
          34.9,
          37.56,
          40.58,
          43.25,
          45.32
        ],
        "sections": [
          {
            "tag": "Verse",
            "lines": [
              "촛불이 반짝반짝 켜졌어요",
              "생일 축하 노래 불러요",
              "하나 둘 셋 후후 불고",
              "소원을 빌어요"
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              "생일 축하해 축하해",
              "오늘의 주인공",
              "박수 치고 팡파르",
              "다 같이 웃어요"
            ]
          },
          {
            "tag": "Verse",
            "lines": [
              "선물 상자 활짝 열고",
              "케이크 한 입 냠냠",
              "친구들아 고마워",
              "최고의 생일이야"
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              "생일 축하해 축하해",
              "오늘의 주인공",
              "박수 치고 팡파르",
              "다 같이 웃어요"
            ]
          }
        ]
      }
    ],
    "lullaby": [
      {
        "id": "stars",
        "emoji": "🌙",
        "title": "포근한 별빛 자장가",
        "situation": "별빛 자장가",
        "cover": "assets/card_lullaby.webp",
        "coverAlt": "웃는 달님과 별이 있는 포근한 밤하늘",
        "note": "🌙 잘 자요, 꿈나라에서 만나요",
        "audio": "audio/lullaby_stars.mp3",
        "times": [
          7.88,
          12.08,
          15.44,
          19.57,
          23.76,
          27.55,
          31.31,
          35.03,
          38.5,
          42.55,
          45.99,
          50.0
        ],
        "sections": [
          {
            "tag": "Verse",
            "lines": [
              "포근한 밤하늘 별빛이 내려와",
              "구름 위 달님이 살며시 웃어요",
              "바람은 자장가를 불러 주고",
              "꿈나라 배가 살랑살랑 떠나요"
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              "자장자장 내 사랑 잠이 들어요",
              "별님도 달님도 너를 지켜봐요",
              "포근한 별빛 속에 꿈을 꾸렴",
              "내일 아침 또 만나요"
            ]
          },
          {
            "tag": "Verse",
            "lines": [
              "작은 별 하나 둘 반짝반짝",
              "고운 꿈 속으로 데려가요",
              "자장자장 포근한 밤이 와요",
              "내 사랑 잘 자요"
            ]
          }
        ]
      },
      {
        "id": "moon",
        "emoji": "🌛",
        "title": "달님 코코",
        "situation": "달님 코코 재우기",
        "cover": "assets/cover_lullaby_moon.webp",
        "coverAlt": "구름 베개에 누워 잠든 웃는 달님",
        "note": "🌛 달님도 코코 잠들어요",
        "audio": "audio/lullaby_moon.mp3",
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
              "달님은 밤마다 코코 잠들어",
              "구름을 베개로 삼고서",
              "별 친구 노래에 잠이 들어요",
              "새근새근 꿈을 꿔요"
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              "자장자장 달님 코코",
              "편안히 잠이 들어요",
              "내일 밤 또 만나요",
              "잘 자요 달님"
            ]
          },
          {
            "tag": "Verse",
            "lines": [
              "별님이 살며시 담요를 덮고",
              "바람은 자장가 불러요",
              "달님의 꿈에는 웃음꽃 피어",
              "반짝반짝 빛나요"
            ]
          }
        ]
      },
      {
        "id": "cloudblanket",
        "emoji": "☁️",
        "title": "구름 이불 덮어 줄게",
        "situation": "구름 이불",
        "cover": "assets/cover_lullaby_cloudblanket.webp",
        "coverAlt": "솜사탕 구름 이불을 덮고 잠든 별과 아이",
        "note": "☁️ 구름처럼 포근하게",
        "audio": "audio/lullaby_cloudblanket.mp3",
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
              "솜사탕 같은 구름 이불",
              "하늘에서 소곤소곤 내려와",
              "내 어깨를 포근하게 덮어 주고",
              "살랑살랑 잠이 와요"
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              "구름 이불 덮어 줄게",
              "걱정 없이 잘 자렴",
              "달빛이 노래하고",
              "별이 지켜 봐요"
            ]
          },
          {
            "tag": "Verse",
            "lines": [
              "바람이 커튼을 살짝 걷고",
              "꿈나라 문을 열어요",
              "엄마의 자장가 따라가면",
              "어느새 새근새근"
            ]
          }
        ]
      },
      {
        "id": "bear",
        "emoji": "🐻",
        "title": "아기 곰의 겨울잠",
        "situation": "아기 곰의 겨울잠",
        "cover": "assets/cover_lullaby_bear.webp",
        "coverAlt": "눈 덮인 굴에서 꿀 꿈을 꾸며 잠든 아기 곰",
        "note": "🐻 봄이 오면 만나요",
        "audio": "audio/lullaby_bear.mp3",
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
              "하얀 눈이 소복소복 내려와",
              "숲속 굴을 따뜻하게 덮어요",
              "아기 곰은 꿀 냄새 꿈을 꾸며",
              "겨울잠을 자요"
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              "자장자장 아기 곰",
              "봄이 오면 만나요",
              "꿀단지도 꿈속에서",
              "냠냠 먹고 자요"
            ]
          },
          {
            "tag": "Verse",
            "lines": [
              "다람쥐도 잠이 들고",
              "고슴도치도 쿨쿨",
              "눈 덮인 숲이 조용해요",
              "모두 잘 자요"
            ]
          }
        ]
      },
      {
        "id": "forest",
        "emoji": "🌲",
        "title": "숲속 밤바람 자장가",
        "situation": "숲속 밤바람",
        "cover": "assets/cover_lullaby_forest.webp",
        "coverAlt": "반딧불과 달빛이 비치는 조용한 밤 숲",
        "note": "🌲 바람이 자장가를 불러요",
        "audio": "audio/lullaby_forest.mp3",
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
              "숲속을 지나는 밤바람이",
              "나뭇잎에 속삭여요",
              "사르르르 스르르르",
              "자장가를 불러요"
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              "숲속 밤바람 자장가",
              "포근하게 불어와",
              "나뭇잎도 풀벌레도",
              "모두 잠이 들어요"
            ]
          },
          {
            "tag": "Verse",
            "lines": [
              "부엉이 눈을 감고",
              "여우도 웅크려 자요",
              "초록 숲이 숨을 쉬어요",
              "고요한 밤이에요"
            ]
          }
        ]
      },
      {
        "id": "waves",
        "emoji": "🌊",
        "title": "파도 소리 꿈나라",
        "situation": "파도 소리 꿈나라",
        "cover": "assets/cover_lullaby_waves.webp",
        "coverAlt": "달빛 아래 잔잔한 파도와 꿈나라 배",
        "note": "🌊 사알랑 사알랑 파도 소리",
        "audio": "audio/lullaby_waves.mp3",
        "times": [
          9.46,
          13.0,
          18.55,
          23.05,
          27.51,
          31.44,
          36.02,
          41.08,
          45.52,
          null,
          null,
          null
        ],
        "sections": [
          {
            "tag": "Verse",
            "lines": [
              "사알랑 사알랑 파도 소리",
              "모래사장 쓸어 주고",
              "달빛이 반짝이는 바다 위로",
              "꿈나라 배가 떠요"
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              "파도 소리 자장가",
              "살랑살랑 불어와",
              "고래 등에 기대어서",
              "깊은 꿈을 꿔요"
            ]
          },
          {
            "tag": "Verse",
            "lines": [
              "별똥별 하나 둘 떨어지고",
              "조개가 노래해요",
              "내일 아침 해가 뜨면",
              "또 만나요 바다"
            ]
          }
        ]
      },
      {
        "id": "momhug",
        "emoji": "🤱",
        "title": "엄마 품 토닥토닥",
        "situation": "엄마 품 토닥토닥",
        "cover": "assets/cover_lullaby_momhug.webp",
        "coverAlt": "달빛 드는 방에서 엄마 품에 안겨 잠든 아이",
        "note": "🤱 토닥토닥, 내 사랑",
        "audio": "audio/lullaby_momhug.mp3",
        "times": [
          7.98,
          12.22,
          16.86,
          21.02,
          24.84,
          29.42,
          34.18,
          38.95,
          null,
          null,
          null,
          null
        ],
        "sections": [
          {
            "tag": "Verse",
            "lines": [
              "엄마 품에 포근히 안겨",
              "토닥토닥 등을 맞아요",
              "하루 동안 즐거웠던 일",
              "살며시 이야기해요"
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              "엄마 품 토닥토닥",
              "사랑해 우리 아가",
              "눈 감고 새근새근",
              "좋은 꿈 꾸렴"
            ]
          },
          {
            "tag": "Verse",
            "lines": [
              "엄마 노래 자장자장",
              "방 안 가득 따뜻해요",
              "내일 아침 또 안아 줘요",
              "꼭 약속해요"
            ]
          }
        ]
      },
      {
        "id": "firefly",
        "emoji": "✨",
        "title": "반딧불이 작은 불빛",
        "situation": "반딧불이 작은 불빛",
        "cover": "assets/cover_lullaby_firefly.webp",
        "coverAlt": "개울가 풀잎 사이를 반짝이며 날아가는 반딧불이",
        "note": "✨ 반딧불이 꿈길을 비춰요",
        "audio": "audio/lullaby_firefly.mp3",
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
              "개울가에 반딧불이",
              "작은 불빛 반짝반짝",
              "깜빡 깜빡 날아가며",
              "길을 알려 줘요"
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              "반딧불이 작은 불빛",
              "꿈길을 비춰 줘요",
              "살랑살랑 날아가면",
              "꿈나라가 보여요"
            ]
          },
          {
            "tag": "Verse",
            "lines": [
              "풀잎 위에 내려앉아",
              "조그맣게 속삭여요",
              "잘 자렴 내 친구야",
              "별빛처럼 빛나요"
            ]
          }
        ]
      },
      {
        "id": "train",
        "emoji": "🚂",
        "title": "기차 타고 꿈나라",
        "situation": "기차 타고 꿈나라",
        "cover": "assets/cover_lullaby_train.webp",
        "coverAlt": "별빛 선로를 달려 달님 마을로 가는 꿈나라 기차",
        "note": "🚂 칙칙폭폭, 꿈나라로",
        "audio": "audio/lullaby_train.mp3",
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
              "칙칙폭폭 꿈나라 기차",
              "별빛 선로를 달려요",
              "구름 역을 지나서",
              "달님 마을 도착해요"
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              "기차 타고 꿈나라로",
              "흔들흔들 잘도 가요",
              "사탕 나무 지나가고",
              "꿈꾸러기 출발"
            ]
          },
          {
            "tag": "Verse",
            "lines": [
              "창밖에는 반짝이는",
              "꿈들이 줄을 서요",
              "폭신폭신 베개 역에서",
              "내려서 쿨쿨"
            ]
          }
        ]
      },
      {
        "id": "sleeptight",
        "emoji": "🛏️",
        "title": "아침까지 쿨쿨",
        "situation": "아침까지 쿨쿨",
        "cover": "assets/cover_lullaby_sleeptight.webp",
        "coverAlt": "달빛 드는 창가 옆 침대에서 곰 인형과 잠든 아이",
        "note": "🛏️ 아침까지 쿨쿨쿨",
        "audio": "audio/lullaby_sleeptight.mp3",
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
              "오늘 하루 참 즐거웠지",
              "이제는 잠잘 시간",
              "방 안 불을 꺼 주면",
              "달빛이 들어와요"
            ]
          },
          {
            "tag": "Chorus",
            "lines": [
              "아침까지 쿨쿨쿨",
              "좋은 꿈 꿔요",
              "새근새근 숨 쉬는 소리",
              "평화로운 밤이에요"
            ]
          },
          {
            "tag": "Verse",
            "lines": [
              "내일 일어나면 또",
              "신나는 하루가 기다려요",
              "지금은 눈을 감고",
              "꿈나라로 가요"
            ]
          }
        ]
      }
    ]
  }
};
