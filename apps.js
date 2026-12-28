// 이슈타 미니홈피의 앱 목록입니다. 카드를 더하려면 이 파일에 한 묶음만 더하면 됩니다.
// open: 카드가 보이기 시작하는 시각(한국 시간). 그 전에는 화면에 나오지 않지만, 이 파일을 열면 글은 보입니다.
// win, mac: 받을 파일 이름. 새 버전이 나오면 화면이 깃허브에서 최신 파일을 찾아 바꿔 겁니다. 못 찾으면 여기 적힌 버전을 받습니다.
window.APPS = [
  {
    id: 'gopause', name: '고퍼즈', open: '2026-12-29T00:53:00+09:00', short: 'CGGx2MazKp4',
    repo: 'gopause', tag: 'v1.23.0', win: 'GoPause-WIN-v1.23.0.zip', mac: 'GoPause-MAC-v1.23.0.dmg',
    img: 'img/app-gopause.webp', h: 860, screen: 'img/screen-gopause.webp', screenAlt: '고퍼즈 공연 화면. 순서대로 놓인 곡 목록과 GO, PAUSE, STOP 버튼',
    what: '공연 때 GO 버튼 하나로 음악을 순서대로 트는 앱입니다.',
    need: '윈도우 10·11, 맥(베타)',
    warn: '맥용은 베타입니다. 실제 맥과 스피커로는 아직 시험하지 못했습니다.',
    notes: [
      '곡, 페이드, 메모를 순서대로 놓고 GO로 하나씩 넘깁니다.',
      '회원가입, 광고, 결제가 없습니다.',
      '공연 전에 그 컴퓨터와 스피커로 꼭 리허설을 해 주시기 바랍니다.'
    ]
  },
  {
    id: 'honey', name: '허니 컬러링', open: '2026-12-29T07:00:00+09:00', short: 'Qj8epHL5-GY',
    repo: 'honey-coloring', tag: 'v2.7', win: 'HoneyColoring-WIN-v2.7.zip', mac: 'HoneyColoring-MAC-v2.7-beta.dmg',
    img: 'img/app-honey.webp', h: 920, screen: 'img/screen-honey.webp', screenAlt: '허니 컬러링 화면. 색칠 도안 카드와 종이 미리보기, 프린트하기 버튼',
    what: '아이가 그림을 고르면 A4에 꽉 차게 뽑아 주는 색칠 도안 앱입니다.',
    need: '윈도우 10·11, 맥(베타), 프린터',
    warn: '맥용은 베타입니다. 실제 프린터와 구글 검색은 아직 시험하지 못했습니다.',
    notes: [
      '"공룡"처럼 낱말을 넣으면 구글에서 색칠 도안을 더 찾아 줍니다.',
      '찾은 그림의 권리는 만든 사람에게 있습니다. 집에서 개인용으로만 써 주시기 바랍니다.',
      '회원가입, 광고, 결제가 없습니다.'
    ]
  },
  {
    id: 'mixer', name: '이슈타 믹서', open: '2026-12-29T13:00:00+09:00', short: 'aPEI7xAdj9I',
    repo: 'smc-x18-bridge', tag: 'v2.0.0', win: 'ISSUUTA-MIXER-WIN-v2.0.0.zip', mac: 'ISSUUTA-MIXER-MAC-v2.0.0.zip',
    img: 'img/app-mixer.webp', h: 1060, screen: 'img/screen-mixer.webp', screenAlt: '이슈타 믹서 화면. 왼쪽은 연결 설정, 오른쪽은 채널 페이더',
    what: '베링거 XR18을 3만 원대 컨트롤러의 진짜 페이더로 조작하는 앱입니다.',
    need: '윈도우 10·11, 맥(베타), 베링거 XR18이나 X18, M-VAVE SMC-Mixer',
    warn: '2.0.0 버전은 실제 장비로 다시 확인하기 전입니다. 맥용은 베타입니다.',
    notes: [
      '페이더로 볼륨, 노브로 게인을 조절하고 버튼으로 뮤트합니다.',
      '캔바와 파워포인트 슬라이드도 넘길 수 있습니다.',
      '공연 전에 스피커를 줄이고 리허설에서 먼저 확인해 주시기 바랍니다.'
    ]
  },
  {
    id: 'x32', name: 'X32·MR18 테스트', open: '2026-12-29T19:00:00+09:00', short: 'ZnHD8pPxoo8',
    repo: 'smc-x18-bridge', tag: 'v2.0.0', win: 'ISSUUTA-MIXER-WIN-v2.0.0.zip', mac: 'ISSUUTA-MIXER-MAC-v2.0.0.zip',
    img: 'img/app-x32.webp', h: 1010,
    what: '이슈타 믹서가 베링거 X32와 마이다스 MR18에서도 되는지 확인해 주실 분을 찾습니다.',
    need: '윈도우 10·11이나 맥, X32나 MR18, M-VAVE SMC-Mixer',
    warn: '저에게는 두 장비가 없어 가짜 믹서로만 시험한 베타입니다. 되는지 저도 모릅니다.',
    notes: [
      '공연이나 예배가 없는 날, 지금 믹서 설정을 저장하고 스피커를 줄입니다.',
      '앱에서 연동 시작을 누르고 "연결됨"이 뜨는지 봅니다.',
      '페이더와 뮤트를 하나씩 움직여 같은 채널이 움직이는지 봅니다.',
      '됐는지, 안 됐는지만 쇼츠 댓글로 알려 주시면 됩니다.'
    ]
  }
];
