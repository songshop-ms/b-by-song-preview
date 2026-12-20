// b by song (비바이송) — 직관형 시술·가격 안내 데이터
// 실제 운영 시 가격·문구·카카오 채널 링크·포트폴리오 사진 경로만 교체하면 됩니다.

window.BBYSONG_GUIDE = {
  kakaoBaseUrl: 'https://pf.kakao.com/', // 실제 비바이송 카카오 채널 채팅 링크로 교체

  artists: [
    {
      id: 'jiyeon',
      role: '대표원장',
      name: '송지연',
      handle: '@b_by_song',
      instaUrl: 'https://www.instagram.com/b_by_song/',
      avatar: 'images/profile-jiyeon.jpg',
      summary: '비바이송 대표원장 · 얼굴 골격 맞춤 시그니처 눈썹 디자인',
      // 대표원장 탭에서 두피문신/입술 클릭 시 각 담당자 탭으로 자동 이동
      crossLinks: [
        {
          id: 'scalp',
          title: '두피문신 (SMP)',
          desc: '헤어라인 · 가르마 · 정수리 밀도 보강',
          targetArtistId: 'minseong',
          targetArtistLabel: '부원장 송민성',
          targetSectionId: 'sec-scalp'
        },
        {
          id: 'lip',
          title: '입술 문신 (LIP)',
          desc: '자연스러운 혈색 · 칙칙한 입술 톤 보정',
          targetArtistId: 'hayoon',
          targetArtistLabel: '실장 정하윤',
          targetSectionId: 'sec-lip'
        }
      ],
      prices: {
        embo: { amount: 35, unit: '만원', was: null, retouch: '1회 포함', keep: '1~2년', time: '1시간 30분' },
        combo: { amount: 38, unit: '만원', was: null, retouch: '1회 포함', keep: '1~2년', time: '1시간 50분' },
        ombre: { amount: 35, unit: '만원', was: null, retouch: '1회 포함', keep: '1~2년', time: '1시간 40분' },
        hairstroke: { amount: 42, unit: '만원', was: null, retouch: '1회 포함', keep: '2~3년', time: '2시간', featured: true }
      }
    },
    {
      id: 'minseong',
      role: '부원장',
      name: '송민성',
      handle: '@__songshop',
      instaUrl: 'https://www.instagram.com/__songshop/',
      avatar: 'images/profile-minseong.jpg',
      summary: '비바이송 부원장 · 눈썹문신 & 두피문신(SMP) 전담',
      specialSection: 'scalp',
      prices: {
        embo: { amount: 28, unit: '만원', was: null, retouch: '1회 포함', keep: '1~2년', time: '1시간 30분' },
        combo: { amount: 31, unit: '만원', was: null, retouch: '1회 포함', keep: '1~2년', time: '1시간 50분' },
        ombre: { amount: 28, unit: '만원', was: null, retouch: '1회 포함', keep: '1~2년', time: '1시간 40분' },
        hairstroke: { amount: 35, unit: '만원', was: null, retouch: '1회 포함', keep: '2~3년', time: '2시간', featured: true }
      },
      scalp: {
        title: '두피문신 (SMP)',
        subtitle: '부원장 송민성 전담',
        items: [
          {
            name: '헤어라인',
            amount: 40,
            unit: '만원',
            specs: ['리터치 <b>2회 기본</b>', '<b>6개월 내 추가 AS 무료</b>', '유지 <b>5년 이상</b>']
          },
          {
            name: '가르마 · 정수리',
            amountText: '사진 상담 후 안내',
            desc: '범위와 모발 밀도에 따라 필요한 회차와 작업량이 달라집니다. 정면·정수리 사진을 보내주시면 예상 견적을 먼저 안내해 드립니다.'
          }
        ],
        note: '두피는 한 번에 과하게 넣으면 번질 수 있어 <b>3~4회차에 걸쳐 자연스럽게 밀도를 채우는 과정</b>으로 진행합니다.'
      }
    },
    {
      id: 'hayoon',
      role: '실장',
      name: '정하윤',
      handle: '@hayu__art',
      instaUrl: 'https://www.instagram.com/hayu__art/',
      avatar: 'images/profile-hayoon.jpg',
      summary: '비바이송 실장 · 자연눈썹 & 입술 문신(립타투) 전담',
      specialSection: 'lip',
      prices: {
        embo: { amount: 23, unit: '만원', was: null, retouch: '1회 포함', keep: '1~2년', time: '1시간 30분' },
        combo: { amount: 26, unit: '만원', was: null, retouch: '1회 포함', keep: '1~2년', time: '1시간 50분' },
        ombre: { amount: 23, unit: '만원', was: null, retouch: '1회 포함', keep: '1~2년', time: '1시간 40분' },
        hairstroke: { amount: 30, unit: '만원', was: null, retouch: '1회 포함', keep: '2~3년', time: '2시간', featured: true }
      },
      lip: {
        title: '입술 문신 (LIP)',
        subtitle: '실장 정하윤 전담',
        items: [
          {
            name: '입술 문신 (풀립 · 생기 보정)',
            amount: 30,
            unit: '만원',
            desc: '칙칙하거나 경계가 흐린 입술 톤을 중화하고, 민낯에서도 혈색이 살아있는 자연스러운 컬러로 보정합니다.',
            specs: ['리터치 <b>1회 포함</b>', '유지 <b>1~2년</b>', '소요 <b>약 2시간</b>']
          }
        ],
        note: '입술 본연의 톤과 원하시는 발색(코랄·로즈·MLBB 등)을 상담 후 1:1 조색하여 진행합니다.'
      }
    }
  ],

  techniques: [
    {
      id: 'embo',
      tag: 'EMBO · 엠보',
      name: '엠보',
      short: '본래 내 눈썹처럼 한 올 한 올 심은 듯한 자연결',
      desc: '기존 눈썹 모발의 흐름을 따라 미세한 결을 채워 민낯에서도 자연스럽게 어우러집니다.',
      skin: '건성 · 중성 · 기존 모량이 어느 정도 있는 분',
      image: 'images/tech-embo.jpg'
    },
    {
      id: 'combo',
      tag: 'COMBO · 콤보',
      name: '콤보',
      short: '앞머리 자연결 + 꼬리 은은한 음영의 균형',
      desc: '앞머리는 가볍게 결을 살리고, 모량이 비는 중앙~꼬리에는 부드러운 음영을 더해 또렷한 인상을 만듭니다.',
      skin: '복합성 · 꼬리 모량이 부족한 분 · 은은한 메이크업감 선호',
      image: 'images/tech-combo.jpg'
    },
    {
      id: 'ombre',
      tag: 'OMBRE · 옴브레',
      name: '옴브레',
      short: '파우더로 톡톡 바른 듯한 부드러운 그라데이션',
      desc: '앞머리는 연하고 뒤로 갈수록 자연스럽게 깊어지는 미세 도트 음영 기법입니다. 지성 피부에도 유지력이 좋습니다.',
      skin: '지성 · 모공이 있는 피부 · 기존 잔흔 커버 · 화장한 느낌 선호',
      image: 'images/tech-ombre.jpg'
    },
    {
      id: 'hairstroke',
      tag: 'HAIRSTROKE · 헤어스트록',
      name: '헤어스트록',
      short: '머신으로 구현하는 극세사 입체 결 & 높은 유지력',
      desc: '전용 머신으로 피부 손상을 최소화하며 초미세 결을 겹겹이 쌓는 하이엔드 기법입니다. 지성·얇은 피부 모두 깔끔하게 정착됩니다.',
      skin: '모든 피부 타입 · 지성인데 자연결을 원하는 분 · 프리미엄 선호',
      image: 'images/tech-hairstroke.jpg'
    }
  ]
};
