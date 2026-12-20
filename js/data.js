/* 우리들의 어린이집 — 콘텐츠 데이터
 * 모든 그림·노래·낭독은 이 사이트를 위해 새로 만든 자체 창작물입니다.
 * 오디오 교체: audio/ 폴더의 파일을 같은 이름으로 바꾸면 화면은 그대로 동작합니다.
 */
window.KIDS_DATA = {
  version: '1.0.0',

  teacher: {
    frames: [
      'assets/teacher_1.webp',
      'assets/teacher_2.webp',
      'assets/teacher_3.webp',
      'assets/teacher_4.webp',
      'assets/teacher_5.webp'
    ],
    helloAudio: 'audio/teacher_hello.mp3',
    helloText: '안녕 친구들~ 우리들의 어린이집에 온 걸 환영해요! 오늘은 무엇을 하고 놀까요?'
  },

  story: {
    id: 'safety',
    emoji: '🛡️',
    title: '안전동화',
    subtitle: '횡단보도는 손을 번쩍!',
    audio: 'audio/story_crosswalk.mp3',
    // 낭독 음성 컷별 시작 시각(초). audio/story_crosswalk.mp3와 1:1로 맞춰져 있습니다.
    starts: [0.4, 4.0, 7.93, 14.49, 20.22, 25.56],
    total: 31.6,
    lesson: '횡단보도에서는 멈추고, 좌우를 살피고, 손을 번쩍 들어요!',
    cuts: [
      {
        img: 'assets/story_crosswalk_1.webp',
        alt: '햇살 좋은 골목길을 신나게 걷는 하늘이',
        text: '하늘이는 오늘도 신나게 어린이집에 가요.'
      },
      {
        img: 'assets/story_crosswalk_2.webp',
        alt: '횡단보도 앞에서 빨간 불을 올려다보는 하늘이',
        text: '앗! 앞에 <em>횡단보도</em>가 보여요. <em>빨간 불</em>이 반짝반짝!'
      },
      {
        img: 'assets/story_crosswalk_3.webp',
        alt: '길가에 멈춰 서서 빨간 불을 기다리는 하늘이',
        text: '하늘이는 <em>멈춰 서서</em> 초록 불을 기다려요. 차들이 씽씽 지나가요.'
      },
      {
        img: 'assets/story_crosswalk_4.webp',
        alt: '초록 불이 켜지자 좌우를 살피는 하늘이',
        text: '드디어 <em>초록 불!</em> 하늘이는 왼쪽, 오른쪽을 <em>살펴보아요.</em>'
      },
      {
        img: 'assets/story_crosswalk_5.webp',
        alt: '횡단보도를 건너며 손을 높이 든 하늘이',
        text: '<em>손을 번쩍!</em> 높이 들어요. 운전기사 아저씨도 잘 보이게요.'
      },
      {
        img: 'assets/story_crosswalk_6.webp',
        alt: '횡단보도를 안전하게 다 건너 웃는 하늘이',
        text: '안전하게 쏙 건넜어요. 하늘이 <em>정말 잘했어요!</em>'
      }
    ]
  },

  songs: {
    handwash: {
      emoji: '🚦',
      title: '안전동요',
      subtitle: '보글보글 손 씻기송',
      audio: 'audio/song_handwash.mp3',
      cover: 'assets/card_handwash.webp',
      coverAlt: '비누 거품으로 손을 씻는 그림',
      note: '🎵 같이 불러요!',
      sections: [
        {
          tag: 'Verse',
          lines: [
            '비누를 쏙, 물을 켜고',
            '손바닥 쓱쓱 비벼요',
            '손등도 쓱쓱, 손가락 사이',
            '손톱 밑까지 보글보글'
          ]
        },
        {
          tag: 'Chorus',
          lines: [
            '보글보글 손 씻기송',
            '거품이 솔솔 피어나요',
            '흐르는 물에 씻어 내면',
            '반짝반짝 깨끗해요'
          ]
        },
        {
          tag: 'Verse',
          lines: [
            '엄지 척척, 손목 돌려',
            '깨끗이 씻고 물기를 탁',
            '수건으로 싹싹 닦으면',
            '냠냠 맛있는 간식 시간'
          ]
        },
        {
          tag: 'Chorus',
          lines: [
            '보글보글 손 씻기송',
            '거품이 솔솔 피어나요',
            '흐르는 물에 씻어 내면',
            '반짝반짝 깨끗해요'
          ]
        }
      ]
    },

    funsong: {
      emoji: '🎵',
      title: '신나는 동요',
      subtitle: '숲속 동물 친구들 율동송',
      audio: 'audio/song_fun.mp3',
      cover: 'assets/card_funsong.webp',
      coverAlt: '숲속에서 함께 춤추는 동물 친구들',
      note: '💃 같이 율동해요!',
      sections: [
        {
          tag: 'Verse',
          lines: [
            '토끼는 깡충깡충 뛰어요',
            '곰돌이는 엉금엉금 걸어요',
            '다람쥐는 도토리 모아요',
            '부엉이는 눈을 깜빡깜빡'
          ]
        },
        {
          tag: 'Chorus',
          lines: [
            '신나는 숲속 율동 시간',
            '손을 높이 흔들어요',
            '어깨 씩씩 무릎 굽혔다',
            '다 같이 점프! 짜잔!'
          ]
        },
        {
          tag: 'Verse',
          lines: [
            '여우는 살금살금 걸어요',
            '사슴이는 폴짝폴짝 뛰어요',
            '고슴도치는 데굴데굴 굴러',
            '숲속 친구들 모두 모여요'
          ]
        },
        {
          tag: 'Chorus',
          lines: [
            '신나는 숲속 율동 시간',
            '손을 높이 흔들어요',
            '어깨 씩씩 무릎 굽혔다',
            '다 같이 점프! 짜잔!'
          ]
        }
      ]
    },

    lullaby: {
      emoji: '🌙',
      title: '자장가 모음',
      subtitle: '포근한 별빛 자장가',
      audio: 'audio/lullaby_stars.mp3',
      cover: 'assets/card_lullaby.webp',
      coverAlt: '웃는 달님과 별이 있는 포근한 밤하늘',
      note: '🌙 잘 자요, 꿈나라에서 만나요',
      sections: [
        {
          tag: 'Verse',
          lines: [
            '포근한 밤하늘 별빛이 내려와',
            '구름 위 달님이 살며시 웃어요',
            '바람은 자장가를 불러 주고',
            '꿈나라 배가 살랑살랑 떠나요'
          ]
        },
        {
          tag: 'Chorus',
          lines: [
            '자장자장 내 사랑 잠이 들어요',
            '별님도 달님도 너를 지켜봐요',
            '포근한 별빛 속에 꿈을 꾸렴',
            '내일 아침 또 만나요'
          ]
        },
        {
          tag: 'Verse',
          lines: [
            '작은 별 하나 둘 반짝반짝',
            '고운 꿈 속으로 데려가요',
            '자장자장 포근한 밤이 와요',
            '내 사랑 잘 자요'
          ]
        }
      ]
    }
  }
};
