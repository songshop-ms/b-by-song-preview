// b by song (비바이송) — 직관형 시술·가격 안내 데이터
// 가격·문구·카카오 채널 링크(kakaoUrl)·사진 경로만 바꾸면 됩니다.

window.BBYSONG_GUIDE = {
  "kakaoUrl": "",
  "instaUrl": "https://www.instagram.com/b_by_song/",
  "artists": [
    {
      "id": "jiyeon",
      "role": "대표원장",
      "name": "송지연",
      "handle": "@b_by_song",
      "instaUrl": "https://www.instagram.com/b_by_song/",
      "avatar": "images/avatar-jiyeon.jpg",
      "summary": "비바이송 대표원장 · 얼굴 골격 맞춤 시그니처 눈썹 디자인",
      "crossLinks": [
        {
          "id": "scalp",
          "title": "두피문신 (SMP)",
          "desc": "헤어라인 · 가르마 · 정수리 밀도 보강",
          "targetArtistId": "minseong",
          "targetArtistLabel": "부원장 송민성",
          "targetSectionId": "sec-scalp"
        },
        {
          "id": "lip",
          "title": "입술 문신 (LIP)",
          "desc": "립라인 · 풀컬러립 · 틴트립",
          "targetArtistId": "hayoon",
          "targetArtistLabel": "실장 정하윤",
          "targetSectionId": "sec-lip"
        }
      ],
      "prices": {
        "hairstroke": {
          "amount": 52
        },
        "embo": {
          "amount": 23
        },
        "combo": {
          "amount": 26
        },
        "ombre": {
          "amount": 28
        },
        "eyeliner": {
          "amount": 19
        }
      },
      "media": {
        "hairstroke": {
          "video": "images/hairstroke.mp4",
          "poster": "images/hairstroke.jpg"
        },
        "embo": {
          "video": "images/embo.mp4",
          "poster": "images/embo.jpg"
        },
        "ombre": {
          "image": "images/ombre.jpg"
        },
        "combo": {
          "image": "images/combo.jpg"
        },
        "eyeliner": {
          "image": "images/eyeliner.jpg"
        }
      }
    },
    {
      "id": "minseong",
      "role": "부원장",
      "name": "송민성",
      "handle": "@__songshop",
      "instaUrl": "https://www.instagram.com/__songshop/",
      "avatar": "images/avatar-minseong.jpg",
      "summary": "비바이송 부원장 · 눈썹문신 & 두피문신(SMP) 전담",
      "specialSection": "scalp",
      "prices": {
        "hairstroke": {
          "amount": 45
        },
        "embo": {
          "amount": 18
        },
        "combo": {
          "amount": 20
        }
      },
      "extras": [
        {
          "name": "속눈썹펌",
          "amount": 4
        },
        {
          "name": "눈썹 잔흔제거 1회",
          "amount": 8
        },
        {
          "name": "눈썹 잔흔제거 2회",
          "amount": 15
        }
      ],
      "scalp": {
        "title": "두피문신 (SMP)",
        "subtitle": "부원장 송민성 전담",
        "items": [
          {
            "name": "헤어라인",
            "amount": 40,
            "unit": "만원",
            "specs": [
              "일주일 간격 · <b>최대 총 3회 포함</b>"
            ]
          },
          {
            "name": "가르마 · 정수리",
            "amountText": "견적 문의",
            "desc": "범위와 모발 밀도에 따라 필요한 회차와 작업량이 달라집니다. 정면·정수리 사진을 보내주시면 예상 견적을 먼저 안내해 드립니다."
          }
        ],
        "note": "두피 시술은 <b>일주일 간격으로 최대 총 3회</b>까지 포함된 가격입니다."
      }
    },
    {
      "id": "hayoon",
      "role": "실장",
      "name": "정하윤",
      "handle": "@hayu__art",
      "instaUrl": "https://www.instagram.com/hayu__art/",
      "avatar": "images/avatar-hayoon.jpg",
      "summary": "비바이송 실장 · 자연눈썹 & 입술 문신(립타투) 전담",
      "specialSection": "lip",
      "prices": {
        "embo": {
          "amount": 18
        },
        "combo": {
          "amount": 20
        },
        "ombre": {
          "amount": 23
        },
        "eyeliner": {
          "amount": 15
        }
      },
      "extras": [
        {
          "name": "속눈썹펌",
          "amount": 4
        },
        {
          "name": "눈썹 잔흔제거 1회",
          "amount": 8
        },
        {
          "name": "눈썹 잔흔제거 2회",
          "amount": 15
        }
      ],
      "lip": {
        "title": "입술 문신 (LIP)",
        "subtitle": "실장 정하윤 전담",
        "items": [
          {
            "name": "립라인",
            "amount": 28
          },
          {
            "name": "풀컬러립",
            "amount": 38
          },
          {
            "name": "틴트립",
            "amount": 35
          }
        ],
        "note": "입술 본연의 톤과 원하시는 발색(코랄·로즈·MLBB 등)을 상담 후 1:1 조색하여 진행합니다."
      }
    }
  ],
  "techniques": [
    {
      "id": "hairstroke",
      "tag": "HAIRSTROKE · 헤어스트록",
      "name": "헤어스트록",
      "short": "머신으로 구현하는 극세사 입체 결 & 높은 유지력",
      "desc": "전용 머신으로 피부 손상을 최소화하며 초미세 결을 겹겹이 쌓는 하이엔드 기법입니다. 지성·얇은 피부 모두 깔끔하게 정착됩니다.",
      "skin": "모든 피부 타입 · 지성인데 자연결을 원하는 분 · 프리미엄 선호"
    },
    {
      "id": "embo",
      "tag": "EMBO · 엠보",
      "name": "엠보",
      "short": "본래 내 눈썹처럼 한 올 한 올 심은 듯한 자연결",
      "desc": "기존 눈썹 모발의 흐름을 따라 미세한 결을 채워 민낯에서도 자연스럽게 어우러집니다.",
      "skin": "건성 · 중성 · 기존 모량이 어느 정도 있는 분"
    },
    {
      "id": "combo",
      "tag": "COMBO · 콤보",
      "name": "콤보",
      "short": "앞머리 자연결 + 꼬리 은은한 음영의 균형",
      "desc": "앞머리는 가볍게 결을 살리고, 모량이 비는 중앙~꼬리에는 부드러운 음영을 더해 또렷한 인상을 만듭니다.",
      "skin": "복합성 · 꼬리 모량이 부족한 분 · 은은한 메이크업감 선호"
    },
    {
      "id": "ombre",
      "tag": "OMBRE · 옴브레",
      "name": "옴브레",
      "short": "파우더로 톡톡 바른 듯한 부드러운 그라데이션",
      "desc": "앞머리는 연하고 뒤로 갈수록 자연스럽게 깊어지는 미세 도트 음영 기법입니다. 지성 피부에도 유지력이 좋습니다.",
      "skin": "지성 · 모공이 있는 피부 · 기존 잔흔 커버 · 화장한 느낌 선호"
    },
    {
      "id": "eyeliner",
      "tag": "EYELINER · 아이라인",
      "name": "아이라인",
      "short": "",
      "desc": "",
      "skin": ""
    }
  ]
};

