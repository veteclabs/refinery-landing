import type { UseCase } from './types';

// 유즈케이스 목록. 순서 = 메뉴/목록 노출 순서.
export const useCases: UseCase[] = [
  {
    slug: 'predictive-maintenance',
    cardDesc: '무선 진동센서로 모터의 고장 전조를<br> 읽어 멈춤과 손실을 줄입니다.',
    cardImage: {
      src: '/use-cases/cards/predictive-maintenance.webp',
      alt: '',
      width: 1280,
      height: 720,
    },
    redesigned: true,
    ctaTitle: '예지보전, 현장에 어떻게 적용될지<br> 리파이너리와 함께 확인해보세요.',
    name: '예지보전',
    // 히어로를 제목 중심으로 정리 — 위치 표시·eyebrow를 빼고 좌측을 헤더 로고 선에 맞춘다.
    showBreadcrumb: false,
    showEyebrow: false,
    heroAlignsWithNav: true,
    heroTaglineAsTitle: true,
    heroTitle: '고장 전조를 무선으로 읽어<br> 멈춤과 손실을 줄입니다',
    tagline: '무선 진동센서로 모터의 고장 전조를 읽어 멈춤과 손실을 줄입니다.',
    heroImageAsBackground: true,
    heroImage: {
      src: '/use-cases/predictive-hero.webp',
      alt: '펌프와 배관이 늘어선 공장 기계실. 예지보전으로 상태를 감시하는 대상 설비다.',
      width: 1672,
      height: 941,
    },
    heroLede:
      '달력에 맞춘 정비는 아직 쓸 수 있는 부품을 버리고, 주기 사이에 생기는 갑작스러운 고장은 놓칩니다. 시간은 설비의 실제 상태를 비추지 못하기 때문입니다. 그렇다고 사람이 돌며 재거나 설비마다 배선하는 것도 부담입니다.',
    problem:
      '달력에 맞춘 정비는 아직 쓸 수 있는 부품을 버리거나 교체 주기 사이에 발생하는 갑작스러운 고장을 놓칩니다. 시간은 설비의 실제 상태를 반영하지 못하는 기준이기 때문입니다. 그렇다고 사람이 직접 현장을 돌며 진동을 측정하거나 설비마다 유선 센서를 배선하는 것도 현실적으로 부담이 큽니다.',
    problemHtml:
      '달력에 맞춘 정비는 아직 쓸 수 있는 부품을 버리거나 교체 주기 사이에 발생하는 갑작스러운 고장을 놓칩니다.<br> 시간은 설비의 실제 상태를 반영하지 못하는 기준이기 때문입니다.<br> 그렇다고 사람이 직접 현장을 돌며 진동을 측정하거나 설비마다 유선 센서를 배선하는 것도 현실적으로 부담이 큽니다.',
    how: [
      { icon: 'ph-broadcast', title: '무선 진동센서 부착', desc: '배선 공사 없이 모터에 센서를 붙이면<br> LoRaWAN 무선으로 3축 진동과<br> 온도를 실시간으로 보냅니다.' },
      { icon: 'ph-gauge', title: 'ISO-20816 기준 판정', desc: '3축 진동을 국제 표준(ISO-20816)<br> 기준으로 판정해 지금 상태가 정상인지<br> 주의인지 한눈에 보여줍니다.' },
      { icon: 'ph-trend-up', title: '추세 기반 조기 감지', desc: '순간값이 아니라 추세에서 이상을 읽어<br> 오탐과 알람 피로를 줄이고 전조를<br> 일찍 잡습니다.' },
      { icon: 'ph-lightbulb', title: '근거 있는 조치 제안', desc: 'AI가 원인 추정과 다음 조치를<br> 근거 데이터 ⁠· 이력과 함께 제시합니다.' },
    ],
    signals: [
      { label: '3축 진동', icon: 'vibration' },
      { label: '온도', icon: 'temperature' },
      { label: '전류', icon: 'current' },
      { label: '가동 이력', icon: 'operating-history' },
    ],
    // 본문에서 형제 유즈케이스로 가는 링크가 없어 막다른 길이던 것을 보완한다.
    // 우선 예지보전에서만 시험하고, 괜찮으면 나머지 6개에도 켠다.
    signalsAsCards: true,
    showRelatedUseCases: true,
    ctaBackgroundImage: '/use-cases/cta-bg.webp',
    template: {
      badge: '무선 진동센서 ⁠· LoRaWAN',
      decoImage: '/use-cases/template-deco-predictive-maintenance.webp',
      decoVideo: '/use-cases/template-deco-predictive-maintenance',
      title: 'WISE-2410 무선 센서로 배선 없이 시작',
      desc: '배선 공사 없이 모터에 부착만 하면 시작됩니다. Advantech WISE-2410 무선 진동센서가 3축 진동과 온도를 재고, WISE-6610 게이트웨이가 LoRaWAN으로 데이터를 모읍니다.<br> 배터리로 오래 돌고 거친 산업 환경에서도 견딥니다.',
      includes: ['배선 불필요 ⁠· 부착식 설치', 'LoRaWAN 무선 ⁠· 최대 5km', '배터리 최장 2년 저전력', '내장 3축 가속도계 + 온도', 'ISO-20816 기준 진동 판정', 'IP66 ⁠· 동작온도 -20~85℃'],
    },
    faq: [
      { q: '예지보전이란 무엇인가요?', a: '예지보전(PdM)은 설비의 진동 ⁠· 온도 ⁠· 전류 데이터를 실시간으로 분석해 고장을 사전에 예측하고, 필요한 시점에만 정비하는 방식입니다. 정해진 주기로 점검하는 예방보전과 달리 실제 상태에 근거해 정비하므로 불필요한 정지와 비용을 줄입니다.' },
      { q: '무선 진동센서로 예지보전을 시작할 수 있나요?', a: '네 가능합니다. 무선 진동센서(예: WISE-2410)는 배선 공사 없이 설비에 부착해 3축 진동과 온도를 수집하고 LoRaWAN으로 게이트웨이에 전송합니다. 기존 배선이 어려운 회전설비에도 빠르게 예지보전을 적용할 수 있습니다.' },
      { q: '모터 예지보전은 어떻게 하나요?', a: '모터는 진동 ⁠· 전류 ⁠· 온도 신호에 고장 징후가 먼저 나타납니다. 진동 스펙트럼으로 베어링 마모 ⁠· 축 정렬 불량 ⁠· 언밸런스를 감지하고, 전류 신호까지 함께 보면 부하 이상과 절연 열화도 조기에 잡아낼 수 있습니다.' },
      { q: '기존 설비에도 예지보전을 적용할 수 있나요?', a: '네 가능합니다. 무선 센서로 새 데이터를 수집하거나 SCADA ⁠· PLC에 이미 있는 신호를 연동해 시작할 수 있습니다. 리파이너리는 흩어진 데이터를 온톨로지로 엮어 설비 이력과 함께 원인을 근거로 설명합니다.' },
    ],
    seo: {
      title: '예지보전 ⁠· 무선 진동 모니터링(WISE-2410) | Refinery',
      description: 'WISE-2410 무선 진동센서(LoRaWAN)로 배선 없이 3축 진동을 측정하고, ISO-20816 기준으로 모터 상태를 판정합니다. 전조를 일찍 잡아 다운타임을 줄이는 예지보전.',
    },
  },
  {
    slug: 'sensor-monitoring',
    redesigned: true,
    showBreadcrumb: false,
    showEyebrow: false,
    heroAlignsWithNav: true,
    heroImageAsBackground: true,
    heroImage: {
      src: '/use-cases/heroes/sensor-monitoring.webp',
      alt: '',
      width: 2560,
      height: 1440,
    },
    ctaBackgroundImage: '/use-cases/cta-bg.webp',
    signalsAsCards: true,
    heroTaglineAsTitle: true,
    heroTitle: '흩어진 센서를 하나로 모아<br> 이상을 함께 읽습니다',
    showRelatedUseCases: true,
    ctaTitle: '센서 모니터링, 현장에 어떻게 적용될지<br> 리파이너리와 함께 확인해보세요.',
    cardDesc: '흩어진 센서를 한 구조로 모아<br> 이상을 놓치지 않고 함께 읽습니다.',
    name: '센서 모니터링',
    cardImage: {
      src: '/use-cases/cards/sensor-monitoring.webp',
      alt: '',
      width: 1280,
      height: 720,
    },
    tagline: '진동 ⁠· 온도 ⁠· 전력 ⁠· 환경까지, 흩어진 센서를 한 구조로 모아 감시합니다.',
    heroLede:
      '설비마다 다른 센서와 프로토콜이 섞여 데이터가 한곳에서 읽히지 않습니다. 필요할 때마다 하나씩 붙이다 보니 규격도 수집 방식도 제각각이 된 탓입니다. 신호가 흩어져 있으면 이상을 종합해 판단하기 어렵습니다.',
    problem:
      '설비마다 다른 센서와 프로토콜이 섞여 있어 데이터가 한곳에서 읽히지 않습니다. 필요할 때마다 하나씩 붙이다 보니 규격도 수집 방식도 제각각이 된 탓입니다. 신호가 흩어져 있으면 이상을 종합해 판단하기 어렵습니다.',
    problemHtml:
      '설비마다 다른 센서와 프로토콜이 섞여 있어 데이터가 한곳에서 읽히지 않습니다. 필요할 때마다 하나씩 붙이다 보니<br> 규격도 수집 방식도 제각각이 된 탓입니다. 신호가 흩어져 있으면 이상을 종합해 판단하기 어렵습니다.',
    how: [
      { icon: 'ph-arrows-in', title: '다중 센서 수집', desc: 'IoT 센서부터 기존 계측기까지 다양한 소스를<br> 표준화해 한곳에 모읍니다.' },
      { icon: 'ph-tree-structure', title: '온톨로지로 연결', desc: '각 신호가 어느 설비의 무엇인지 의미를 부여해<br> 함께 해석합니다.' },
      { icon: 'ph-pulse', title: '실시간 이상 감시', desc: '여러 신호를 한 화면에서 보고 평소와 다른<br> 조합을 잡아냅니다.' },
    ],
    signals: [
      { label: '진동', icon: 'vibration' },
      { label: '온도', icon: 'temperature' },
      { label: '습도', icon: 'humidity' },
      { label: '전력', icon: 'power' },
      { label: '압력', icon: 'pressure' },
      { label: '유량', icon: 'flow' },
    ],
    seo: {
      title: '센서 모니터링(IoT) | Refinery',
      description: 'IoT 센서부터 기존 계측기까지 흩어진 다중 센서를 표준화해 모으고, 온톨로지로 연결해 실시간으로 감시합니다.',
    },
  },
  {
    slug: 'power-management',
    redesigned: true,
    showBreadcrumb: false,
    showEyebrow: false,
    heroAlignsWithNav: true,
    heroImageAsBackground: true,
    heroImage: {
      src: '/use-cases/heroes/power-management.webp',
      alt: '',
      width: 1672,
      height: 941,
    },
    ctaBackgroundImage: '/use-cases/cta-bg.webp',
    signalsAsCards: true,
    heroTaglineAsTitle: true,
    heroTitle: '언제 어디서 얼마나 쓰는지 알고<br> 비용을 줄입니다',
    showRelatedUseCases: true,
    ctaTitle: '전력관리, 현장에 어떻게 적용될지<br> 리파이너리와 함께 확인해보세요.',
    cardDesc: '언제 어디서 얼마나 쓰는지 파악해<br> 전력 비용과 리스크를 줄입니다.',
    name: '전력관리',
    cardImage: {
      src: '/use-cases/cards/power-management.webp',
      alt: '',
      width: 1280,
      height: 720,
    },
    tagline: '언제 어디서 얼마나 쓰는지 데이터로 파악해, 전력 비용과 리스크를 줄입니다.',
    heroLede:
      '전기 요금 고지서에는 총액과 피크 몇 가지만 찍혀 나옵니다. 어느 설비가 어느 시간대에 왜 그만큼 썼는지는 거기 없습니다. 계약전력을 넘겨 피크 요금을 무는 일도 지나고 나서야 압니다.',
    problem:
      '전기 요금 고지서에는 총액과 피크 몇 가지만 찍혀 나옵니다. 그 전력을 어느 설비가 어느 시간대에 왜 그만큼 썼는지는 거기 없습니다. 계량이 따로 놀고 기록도 흩어져 있으니 요금이 올라도 원인을 찾기보다 아껴 쓰라는 지시로 끝납니다. 계약전력을 넘겨 피크 요금을 무는 일도 지나고 나서야 압니다.',
    problemHtml:
      '전기 요금 고지서에는 총액과 피크 몇 가지만 찍혀 나옵니다. 그 전력을 어느 설비가 어느 시간대에<br> 왜 그만큼 썼는지는 거기 없습니다. 계량이 따로 놀고 기록도 흩어져 있으니 요금이 올라도 원인을 찾기보다 아껴 쓰라는<br> 지시로 끝납니다. 계약전력을 넘겨 피크 요금을 무는 일도 지나고 나서야 압니다.',
    how: [
      { icon: 'ph-chart-bar', title: '사용 가시화', desc: '설비와 구역, 시간대를 함께 놓고<br> 봅니다. 어느 설비가 언제 얼마나<br> 쓰는지 한 화면에 모입니다.' },
      { icon: 'ph-chart-line', title: '피크 관리', desc: '여러 설비가 동시에 돌아 피크를<br> 만드는 순간을 찾습니다. 가동 시점을<br> 옮기면 피크 요금이 내려갑니다.' },
      { icon: 'ph-warning-circle', title: '이상 사용 감지', desc: '평소 패턴에서 벗어난 소비를<br> 잡습니다. 꺼져 있어야 할 시간에<br> 도는 설비와 대기 전력이 드러납니다.' },
      { icon: 'ph-gauge', title: '역률 ⁠· 부하 점검', desc: '역률이 떨어지거나 부하가 한쪽으로<br> 쏠리면 요금과 설비 수명에 영향을<br> 줍니다. 그 지점을 짚어 드립니다.' },
    ],
    template: {
      badge: '전력 계량 ⁠· 피크 관리',
      decoImage: '/use-cases/template-deco-power-management.webp',
      decoVideo: '/use-cases/template-deco-power-management',
      title: '전력관리 템플릿으로 시작',
      desc: '전력을 처음 들여다보는 현장이라면 무엇부터 재고 어떻게 봐야 할지 막막합니다. 여러 현장을 거치며 정리해 둔 템플릿에는 설비별 계량을 어떻게 잡고 피크와 역률을<br> 어떤 기준으로 볼지가 담겨 있습니다. 설비 목록과 계약 조건만 맞춰 넣으면 구조를 처음부터 짤 필요 없이 바로 시작할 수 있습니다.',
      includes: ['설비 ⁠· 구역별 전력 계량 구조', '피크 ⁠· 계약전력 관리 기준', '역률 ⁠· 부하율 대시보드', '이상 사용 알람 규칙'],
    },
    signals: [
      { label: '유효/무효 전력', icon: 'current' },
      { label: '역률', icon: 'power-factor' },
      { label: '부하율', icon: 'load-factor' },
      { label: '시간대별 소비', icon: 'operating-history' },
      { label: '피크', icon: 'peak' },
    ],
    faq: [
      { q: '전력관리 솔루션이란 무엇인가요?', a: '전력관리 솔루션은 수전 ⁠· 분전 계통의 전압 ⁠· 전류 ⁠· 전력 ⁠· 역률 데이터를 실시간으로 수집 ⁠· 분석해 전력 사용을 감시하고 최적화하는 시스템입니다. 피크 수요, 이상 부하, 역률 저하를 조기에 파악해 전력 요금과 정전 위험을 줄입니다.' },
      { q: '전력관리와 에너지관리시스템(EMS)은 어떻게 다른가요?', a: '전력관리는 전력 계통의 감시 ⁠· 품질에 초점을 두고, EMS는 전력을 포함한 에너지 전반의 사용 ⁠· 효율 ⁠· 절감을 다룹니다. 리파이너리는 전력 데이터를 EMS ⁠· 설비 데이터와 하나로 엮어 근거 있는 절감 방안을 제안합니다.' },
      { q: 'AI가 전력관리에 어떻게 도움이 되나요?', a: 'AI는 과거 패턴과 실시간 데이터를 비교해 피크를 예측하고, 이상 부하나 역률 저하의 원인을 추론해 조치를 제안합니다. 사람이 모든 지표를 지켜보지 않아도 이상 시점에 근거와 함께 알립니다.' },
    ],
    seo: {
      title: '전력관리 | Refinery',
      description: '설비 ⁠· 구역 ⁠· 시간대별 전력 사용을 가시화하고, 피크를 관리하며, 이상 사용을 조기에 감지해 전력 비용과 리스크를 줄입니다.',
    },
  },
  {
    slug: 'power-quality',
    redesigned: true,
    showBreadcrumb: false,
    showEyebrow: false,
    heroAlignsWithNav: true,
    heroImageAsBackground: true,
    heroImage: {
      src: '/use-cases/heroes/power-quality.webp',
      alt: '',
      width: 2560,
      height: 1440,
    },
    ctaBackgroundImage: '/use-cases/cta-bg.webp',
    signalsAsCards: true,
    heroTaglineAsTitle: true,
    heroTitle: '보이지 않는 전력 이상을<br> 실시간으로 잡아 남깁니다',
    showRelatedUseCases: true,
    ctaTitle: '전력품질, 현장에 어떻게 적용될지<br> 리파이너리와 함께 확인해보세요.',
    cardDesc: '눈에 안 보이는 전력 품질 이상을<br> 실시간으로 잡아 기록합니다.',
    name: '전력품질',
    cardImage: {
      src: '/use-cases/cards/power-quality.webp',
      alt: '',
      width: 1280,
      height: 720,
    },
    tagline: '전압 변동 ⁠· 고조파 ⁠· 순간 정전 같은 품질 이상을 실시간으로 감시합니다.',
    heroLede:
      '설비가 이유 없이 멈추거나 멀쩡하던 라인에서 불량이 납니다. 순간적인 전압 강하나 고조파는 눈에 보이지도 오래 남지도 않아, 상시로 지켜보지 않으면 지나간 뒤에 흔적을 잡을 수 없습니다. 왜 하필 그때였는지는 끝내 모른 채 넘어갑니다.',
    problem:
      '설비가 이유 없이 멈추거나 멀쩡하던 라인에서 불량이 날 때가 있습니다. 원인을 찾다 보면 전력품질이 범인인 경우가 많습니다. 순간적인 전압 강하나 고조파는 눈에 보이지도 오래 남지도 않아서 상시로 지켜보지 않으면 지나간 뒤엔 흔적을 잡기 어렵습니다. 그래서 왜 하필 그때 멈췄는지는 끝내 알지 못한 채 넘어갑니다.',
    problemHtml:
      '설비가 이유 없이 멈추거나 멀쩡하던 라인에서 불량이 날 때가 있습니다. 원인을 찾다 보면 전력품질이 범인인 경우가 많습니다.<br> 순간적인 전압 강하나 고조파는 눈에 보이지도 오래 남지도 않아서 상시로 지켜보지 않으면 지나간 뒤엔 흔적을 잡기 어렵습니다.<br> 그래서 왜 하필 그때 멈췄는지는 끝내 알지 못한 채 넘어갑니다.',
    how: [
      { icon: 'ph-pulse', title: '품질 지표 감시', desc: '전압과 주파수, 고조파, 불평형<br> 같은 지표를 실시간으로 지켜보며<br> 기준을 벗어나는 순간을 잡습니다.' },
      { icon: 'ph-clipboard-text', title: '이벤트 자동 기록', desc: '순간 전압 강하(sag) ⁠· 상승(swell) ⁠·<br> 짧은 정전처럼 스쳐 지나가는 사건을<br> 자동으로 기록해 근거로 남깁니다.' },
      { icon: 'ph-link', title: '원인 연결', desc: '품질 이상이 언제 어느 설비 근처에서<br> 있었는지 가동 ⁠· 고장 이력과 겹쳐<br> 봅니다. 막연한 의심이 근거가 됩니다.' },
      { icon: 'ph-funnel', title: '영향 구분', desc: '어느 이상이 실제로 문제를 일으켰고<br> 어느 것이 문제 없이 그냥 지나갔는지<br> 나눠서 먼저 손봐야 할 순서를 정합니다.' },
    ],
    template: {
      badge: '품질 지표 ⁠· 이벤트 기준',
      decoImage: '/use-cases/template-deco-power-quality.webp',
      decoVideo: '/use-cases/template-deco-power-quality',
      title: '전력품질 감시 템플릿으로 시작',
      desc: '무엇을 어느 기준으로 감시할지는 현장마다 다르지만 큰 틀은 비슷합니다. 여러 현장에서 쓰던 템플릿에는 주요 지표와 판단 기준,<br> 자주 문제가 되는 이벤트 유형이 정리돼 있습니다. 계측 지점과 설비만 연결하면 어디를 어떻게 볼지 고민하는 단계를 건너뛰고 감시부터 시작할 수 있습니다.',
      includes: ['전압 ⁠· 주파수 ⁠· 고조파 감시 항목', 'sag/swell ⁠· 정전 이벤트 기준', '설비 이력 연계 뷰', '품질 이상 알람 규칙'],
    },
    signals: [
      { label: '전압', icon: 'voltage' },
      { label: '주파수', icon: 'frequency' },
      { label: '고조파(THD)', icon: 'harmonics-thd' },
      { label: '불평형', icon: 'imbalance' },
      { label: 'sag/swell', icon: 'sag-swell' },
    ],
    seo: {
      title: '전력품질 감시 | Refinery',
      description: '전압 ⁠· 주파수 ⁠· 고조파 ⁠· 불평형 등 전력품질 지표를 실시간 감시하고, 순간 이벤트를 자동 기록해 설비 고장 ⁠· 불량의 숨은 원인을 짚습니다.',
    },
  },
  {
    slug: 'factory-energy',
    redesigned: true,
    showBreadcrumb: false,
    showEyebrow: false,
    heroAlignsWithNav: true,
    heroImageAsBackground: true,
    heroImage: {
      src: '/use-cases/heroes/factory-energy.webp',
      alt: '',
      width: 2560,
      height: 1440,
    },
    ctaBackgroundImage: '/use-cases/cta-bg.webp',
    signalsAsCards: true,
    heroTaglineAsTitle: true,
    heroTitle: '에너지 흐름을 한곳에 모아<br> 낭비와 배출을 줄입니다',
    showRelatedUseCases: true,
    ctaTitle: '공장 에너지관리, 현장에 어떻게 적용될지<br> 리파이너리와 함께 확인해보세요.',
    cardDesc: '공장 전체의 에너지 흐름을 한곳에 모아<br> 낭비와 배출을 함께 줄입니다.',
    cardImage: {
      src: '/use-cases/cards/factory-energy.webp',
      alt: '',
      width: 1280,
      height: 720,
    },
    name: '공장 에너지관리',
    tagline: '공장 전체의 에너지 흐름을 한곳에서 보고, 낭비와 배출을 함께 줄입니다.',
    heroLede:
      '공장은 전기 ⁠· 가스 ⁠· 스팀 ⁠· 용수를 함께 씁니다. 그런데 소비가 부서별 ⁠· 설비별 ⁠· 시간대별로 흩어져 기록돼, 어디서 얼마나 왜 쓰는지가 한눈에 보이지 않습니다. 전체 흐름이 안 보이니 절감은 감에 기대고, ESG 집계도 매번 수작업입니다.',
    problem:
      '공장은 전기 ⁠· 가스 ⁠· 스팀 ⁠· 용수 등 여러 에너지를 함께 씁니다. 그런데 이 소비가 부서별 ⁠· 설비별 ⁠· 시간대별로 흩어져 기록되어 어디서 얼마나 왜 쓰는지가 한눈에 보이지 않습니다. 전체 흐름이 안 보이니 어디를 줄여야 할지 근거를 잡기 어렵고 절감은 감에 의존합니다. ESG 보고를 위한 집계도 매번 수작업으로 반복됩니다.',
    problemHtml:
      '공장은 전기 ⁠· 가스 ⁠· 스팀 ⁠· 용수 등 여러 에너지를 함께 씁니다. 그런데 이 소비가 부서별 ⁠· 설비별 ⁠· 시간대별로<br> 흩어져 기록되어 어디서 얼마나 왜 쓰는지가 한눈에 보이지 않습니다. 전체 흐름이 안 보이니 어디를 줄여야 할지<br> 근거를 잡기 어렵고 절감은 감에 의존합니다. ESG 보고를 위한 집계도 매번 수작업으로 반복됩니다.',
    how: [
      { icon: 'ph-factory', title: '통합 계량', desc: '전기 ⁠· 가스 ⁠· 스팀 ⁠· 용수와 설비별<br> 소비를 한 구조로 모아 공장 전체의<br> 에너지 흐름을 한 화면에서 봅니다.' },
      { icon: 'ph-chart-donut', title: '원단위 분석', desc: '원단위, 곧 생산량 대비 에너지 사용을<br> 비교해 같은 일에 더 많이 쓰는 구간과<br> 시점을 찾아냅니다.' },
      { icon: 'ph-chart-line', title: '피크 ⁠· 부하 관리', desc: '여러 설비가 몰려 피크를 만드는 시점을<br> 파악해 부하를 분산하고 계약전력과<br> 요금 피크를 낮춥니다.' },
      { icon: 'ph-leaf', title: 'ESG 자동 집계', desc: '소비와 배출을 출처와 함께 자동 집계해<br> 리포트를 수작업 없이 만들고 근거를<br> 추적합니다.' },
    ],
    template: {
      badge: 'EnMS ⁠· ESG 리포트',
      decoImage: '/use-cases/template-deco-factory-energy.webp',
      decoVideo: '/use-cases/template-deco-factory-energy',
      title: '에너지경영시스템 템플릿으로 빠르게 시작',
      desc: '새로 시작하는 현장도 구조를 처음부터 설계할 필요가 없습니다. 30년간 여러 현장에서 다져 온 템플릿에는 계량 구조부터<br> 원단위 KPI, ESG 리포트 양식, 이상 ⁠· 피크 알람 규칙까지 들어 있습니다. 설비와 목표에 맞게 조정만 하면 검증된 구조 위에서 곧바로 운영을 시작할 수 있습니다.',
      includes: ['에너지원 ⁠· 설비 계량 구조', '원단위 KPI ⁠· 대시보드', 'ESG 리포트 양식', '이상 소비 ⁠· 피크 알람 규칙'],
    },
    signals: [
      { label: '전기 ⁠· 가스 ⁠· 스팀 ⁠· 용수', icon: 'utilities' },
      { label: '생산량', icon: 'production' },
      { label: '배출량', icon: 'emission' },
      { label: '원단위', icon: 'intensity' },
      { label: '피크', icon: 'peak' },
    ],
    seo: {
      title: '공장 에너지관리(FEMS) | Refinery',
      description: '공장 전체의 전기 ⁠· 가스 ⁠· 스팀 ⁠· 용수 흐름을 통합 계량하고 원단위로 분석해 낭비를 찾고, ESG 리포트를 자동으로 집계합니다.',
    },
  },
  {
    slug: 'energy-optimization',
    redesigned: true,
    showBreadcrumb: false,
    showEyebrow: false,
    heroAlignsWithNav: true,
    heroImageAsBackground: true,
    heroImage: {
      src: '/use-cases/heroes/energy-optimization.webp',
      alt: '',
      width: 2560,
      height: 1440,
    },
    ctaBackgroundImage: '/use-cases/cta-bg.webp',
    signalsAsCards: true,
    heroTaglineAsTitle: true,
    heroTitle: '낭비와 피크를 찾아<br> 같은 일을 더 적게 씁니다',
    showRelatedUseCases: true,
    ctaTitle: '에너지 최적화, 현장에 어떻게 적용될지<br> 리파이너리와 함께 확인해보세요.',
    cardDesc: '숨은 낭비와 피크를 찾아 같은 일을<br> 더 적은 비용으로 합니다.',
    cardImage: {
      src: '/use-cases/cards/energy-optimization.webp',
      alt: '',
      width: 1280,
      height: 720,
    },
    name: '에너지 최적화',
    tagline: '숨은 낭비와 피크를 데이터로 찾아, 같은 일을 더 적은 비용으로 합니다.',
    heroLede:
      '낭비는 큰 설비보다 눈에 잘 띄지 않는 곳에 흩어져 있습니다. 대기 상태로 계속 도는 설비나 필요 없는 시간대의 가동처럼 하나씩은 작아 보이는 것들입니다. 총량만 봐서는 어디를 손봐야 할지 보이지 않아 절감은 감에 기대게 됩니다.',
    problem:
      '낭비는 큰 설비보다 눈에 잘 띄지 않는 곳에 흩어져 있습니다. 대기 상태로 계속 도는 설비나 필요 없는 시간대의 가동처럼 하나씩은 작아 보이는 것들입니다. 총량만 봐서는 어디를 손봐야 할지 보이지 않아 절감은 감에 기대게 됩니다.',
    problemHtml:
      '낭비는 큰 설비보다 눈에 잘 띄지 않는 곳에 흩어져 있습니다. 대기 상태로 계속 도는 설비나 필요 없는 시간대의 가동처럼<br> 하나씩은 작아 보이는 것들입니다. 총량만 봐서는 어디를 손봐야 할지 보이지 않아 절감은 감에 기대게 됩니다.',
    how: [
      { icon: 'ph-magnifying-glass', title: '낭비 발굴', desc: '소비 패턴을 작업 맥락에 겹쳐 비효율을 찾습니다.<br> 같은 작업인데 유독 많이 쓴 구간이 드러납니다.' },
      { icon: 'ph-trend-down', title: '피크 저감', desc: '피크가 생기는 시점을 파악해 부하를 분산합니다.<br> 계약전력과 요금 피크가 함께 내려갑니다.' },
      { icon: 'ph-arrows-clockwise', title: '지속 관리', desc: '개선 효과를 추적해 다시 새지 않게 관리합니다.<br> 예전으로 돌아가는 구간을 바로 잡아냅니다.' },
    ],
    signals: [
      { label: '시간대별 소비', icon: 'operating-history' },
      { label: '피크', icon: 'peak' },
      { label: '원단위', icon: 'intensity' },
    ],
    seo: {
      title: '에너지 최적화 | Refinery',
      description: '숨은 낭비와 피크를 데이터로 찾아 에너지 비용을 줄입니다. 소비 패턴을 작업 맥락과 겹쳐 비효율을 발굴하는 유즈케이스.',
    },
  },
  {
    slug: 'quality-prediction',
    redesigned: true,
    showBreadcrumb: false,
    showEyebrow: false,
    heroAlignsWithNav: true,
    heroImageAsBackground: true,
    heroImage: {
      src: '/use-cases/heroes/quality-prediction.webp',
      alt: '',
      width: 2560,
      height: 1440,
    },
    ctaBackgroundImage: '/use-cases/cta-bg.webp',
    signalsAsCards: true,
    heroTaglineAsTitle: true,
    heroTitle: '공정 신호를 읽어 불량을<br> 완성되기 전에 잡습니다',
    showRelatedUseCases: true,
    ctaTitle: '품질 예측, 현장에 어떻게 적용될지<br> 리파이너리와 함께 확인해보세요.',
    cardDesc: '공정 데이터가 보내는 신호를 읽어<br> 불량이 완성되기 전에 잡습니다.',
    cardImage: {
      src: '/use-cases/cards/quality-prediction.webp',
      alt: '',
      width: 1280,
      height: 720,
    },
    name: '품질 예측',
    tagline: '공정 데이터가 보내는 신호를 읽어, 불량이 완성되기 전에 잡습니다.',
    heroLede:
      '완성품 검사에서 불량을 찾으면 이미 자재와 시간이 들어간 뒤입니다. 그때는 폐기하든 재작업하든 손실이 남습니다. 완성품만 봐서는 어느 공정의 무엇이 원인이었는지 알기 어려워 같은 불량이 다시 나옵니다.',
    problem:
      '완성품 검사에서 불량을 찾으면 이미 자재와 시간이 들어간 뒤입니다. 그때는 폐기하든 재작업하든 손실이 남습니다. 완성품만 봐서는 어느 공정의 무엇이 원인이었는지 알기 어려워 같은 불량이 다시 나옵니다.',
    problemHtml:
      '완성품 검사에서 불량을 찾으면 이미 자재와 시간이 들어간 뒤입니다. 그때는 폐기하든 재작업하든 손실이 남습니다.<br> 완성품만 봐서는 어느 공정의 무엇이 원인이었는지 알기 어려워 같은 불량이 다시 나옵니다.',
    how: [
      { icon: 'ph-flow-arrow', title: '공정과 품질 연결', desc: '공정 조건과 검사 결과를 하나로 잇습니다.<br> 어떤 조건에서 불량이 늘었는지 보입니다.' },
      { icon: 'ph-waveform', title: '전조 감지', desc: '온도 ⁠· 압력 ⁠· 원료 특성이 평소와 달라지는<br> 지점을 잡아 불량의 조짐을 읽습니다.' },
      { icon: 'ph-bell-ringing', title: '사전 경고', desc: '위험 구간에 들어서면 미리 알립니다.<br> 무엇을 왜 손봐야 하는지 근거와 함께 안내합니다.' },
    ],
    signals: [
      { label: '온도', icon: 'temperature' },
      { label: '압력', icon: 'pressure' },
      { label: '원료 로트', icon: 'material-lot' },
      { label: '공정 조건', icon: 'process-conditions' },
      { label: '검사 결과', icon: 'inspection' },
    ],
    seo: {
      title: '품질 예측 | Refinery',
      description: '공정 데이터가 보내는 신호를 읽어 불량이 완성되기 전에 잡습니다. 공정과 검사 결과를 연결해 원인을 짚는 품질 예측 유즈케이스.',
    },
  },
  {
    // 사출 공정 모니터링. 2026-11-24 신설(영업 요청).
    // ⚠️ 처음에는 산업별 '플라스틱 · 사출' 로 세웠다가 과제별로 옮겼다 —
    //    사출은 업종이 아니라 공정이고, 산업 목록은 '실제 수행한 100+ 현장' 을
    //    내걸고 있어 레퍼런스가 확인되기 전에 대분류를 늘릴 수 없다.
    //    업종으로 세울 값이 생기면 그때 '고무 · 플라스틱' 을 따로 만든다.
    // ⚠️ 그림이 아직 없다 — heroImage ⁠· cardImage 자리가 비어 있다.
    // ⚠️ 연동 프로토콜은 적지 않았다. 사출기 표준(Euromap 63 ⁠· 77)이 있지만
    //    사례집에서 확인되지 않았다 — 2026-08-26 에 근거 없는 프로토콜 여섯을
    //    지운 전례를 따른다(e070c97b).
    slug: 'injection-molding',
    redesigned: true,
    showBreadcrumb: false,
    showEyebrow: false,
    heroAlignsWithNav: true,
    heroTaglineAsTitle: true,
    signalsAsCards: true,
    showRelatedUseCases: true,
    ctaBackgroundImage: '/use-cases/cta-bg.webp',
    name: '사출 공정 모니터링',
    heroTitle: '샷마다 달라지는 조건을<br> 한 구조에서 읽습니다',
    tagline: '사출기 ⁠· 금형 ⁠· 부대설비에 흩어진 값을 한 구조로 이어 사이클 단위로 읽습니다.',
    cardDesc: '사출기와 금형에 흩어진 값을 이어<br> 사이클 단위로 조건을 읽습니다.',
    heroLede:
      '같은 설정으로 돌려도 결과가 같지 않습니다. 수지 건조 상태와 금형 ⁠· 배럴 온도가 사이클마다 흔들리기 때문입니다. 그런데 검사는 공정 뒤에 있어, 원인이 된 조건은 이미 지나간 뒤에 결과만 확인하게 됩니다.',
    problem:
      '같은 설정으로 돌려도 결과가 같지 않습니다. 수지 건조 상태와 금형 ⁠· 배럴 온도가 사이클마다 흔들리기 때문입니다. 그런데 검사는 공정 뒤에 있어, 원인이 된 조건은 이미 지나간 뒤에 결과만 확인하게 됩니다.',
    problemHtml:
      '같은 설정으로 돌려도 결과가 같지 않습니다. 수지 건조 상태와 금형 ⁠· 배럴 온도가<br> 사이클마다 흔들리기 때문입니다. 그런데 검사는 공정 뒤에 있어,<br> 원인이 된 조건은 이미 지나간 뒤에 결과만 확인하게 됩니다.',
    how: [
      { icon: 'ph-pulse', title: '사이클 단위 조건 감시', desc: '배럴 ⁠· 금형 온도, 형체력, 가소화 시간, 쿠션량을<br> 샷 단위로 읽어 기준을 벗어난 사이클을 표시합니다.' },
      { icon: 'ph-waveform', title: '불량 전조 감지', desc: '사이클 타임 ⁠· 보압 ⁠· 쿠션의 변화를 품질 결과와 이어,<br> 평소 패턴에서 벗어나는 흐름을 먼저 알립니다.' },
      { icon: 'ph-stack', title: '금형 이력 일원화', desc: '금형을 하나의 객체로 두고 타수 ⁠· 보수 ⁠· 불량률을<br> 한 줄에 묶어, 교체 시점을 근거로 정합니다.' },
      { icon: 'ph-lightning', title: '기동 피크 분산', desc: '사출기별 전력을 실시간으로 보고 기동이 겹치는<br> 구간을 찾아 분산을 제안합니다.' },
    ],
    signals: [
      { label: '배럴 ⁠· 금형 온도', icon: 'temperature' },
      { label: '사출 ⁠· 보압', icon: 'pressure' },
      { label: '사이클 조건', icon: 'process-conditions' },
      { label: '설비 가동 이력', icon: 'operating-history' },
      { label: '생산 실적', icon: 'production' },
    ],
    ctaTitle: '사출 공정 모니터링, 현장에 어떻게 적용될지<br> 리파이너리와 함께 확인해보세요.',
    seo: {
      title: '사출 공정 모니터링 | Refinery',
      description: '사출기 ⁠· 금형 ⁠· 부대설비에 흩어진 값을 한 구조로 이어 사이클 단위로 읽습니다. 조건 이탈과 불량 전조를 먼저 잡는 사출 공정 모니터링 유즈케이스.',
    },
  },
  {
    // ERP 연동. 2026-11-24 신설(영업 요청).
    // ⚠️ 말할 수 있는 범위는 산업 페이지에 이미 쓴 입장까지다 —
    //    "기존 MES⁠/⁠PLC가 있으면 걷어내지 않고 그 위에 얹어 양방향 연동한다".
    //    자동 전표 생성처럼 그 너머를 적지 말 것(출하되지 않은 기능 금지).
    // ⚠️ 그림이 아직 없다 — heroImage ⁠· cardImage 자리가 비어 있다. 카드가 없으면
    //    '과제 더 살펴보기' 에서 사진 없는 카드로 그려진다(템플릿이 분기한다).
    slug: 'erp-integration',
    redesigned: true,
    showBreadcrumb: false,
    showEyebrow: false,
    heroAlignsWithNav: true,
    heroTaglineAsTitle: true,
    signalsAsCards: true,
    showRelatedUseCases: true,
    ctaBackgroundImage: '/use-cases/cta-bg.webp',
    name: 'ERP 연동',
    heroTitle: '현장의 값과 경영의 숫자를<br> 한 줄로 잇습니다',
    tagline: '설비와 공정에서 나온 값을 ERP의 생산 ⁠· 자재 데이터와 한 구조로 이어, 두 쪽이 같은 근거를 봅니다.',
    cardDesc: '현장의 값과 ERP의 숫자를 한 구조로<br> 이어 같은 근거로 보게 합니다.',
    heroLede:
      '현장은 설비에서 값을 읽고 ERP는 실적을 받습니다. 그 둘을 잇는 일은 대개 사람 손입니다. 엑셀로 옮기고 수기로 맞추는 사이 숫자가 서로 달라지고, 생산 실적과 에너지 ⁠· 품질을 같은 기준으로 놓고 보기 어려워집니다.',
    problem:
      '현장은 설비에서 값을 읽고 ERP는 실적을 받습니다. 그 둘을 잇는 일은 대개 사람 손입니다. 엑셀로 옮기고 수기로 맞추는 사이 숫자가 서로 달라지고, 생산 실적과 에너지 ⁠· 품질을 같은 기준으로 놓고 보기 어려워집니다.',
    problemHtml:
      '현장은 설비에서 값을 읽고 ERP는 실적을 받습니다. 그 둘을 잇는 일은 대개 사람 손입니다.<br> 엑셀로 옮기고 수기로 맞추는 사이 숫자가 서로 달라지고, 생산 실적과 에너지 ⁠· 품질을<br> 같은 기준으로 놓고 보기 어려워집니다.',
    how: [
      { icon: 'ph-stack', title: '걷어내지 않고 위에 얹기', desc: '쓰던 ERP ⁠· MES 를 그대로 둡니다.<br> 그 위에 얹어 양방향으로 주고받습니다.' },
      { icon: 'ph-flow-arrow', title: '같은 것을 같은 이름으로', desc: '설비 번호 ⁠· 제품 코드 ⁠· 작업지시를 온톨로지에서<br> 한 객체로 묶어, 두 쪽 숫자가 같은 것을 가리키게 합니다.' },
      { icon: 'ph-arrows-clockwise', title: '손으로 옮기던 집계 걷기', desc: '생산 실적 ⁠· 가동 이력 ⁠· 에너지 사용을 자동으로 모읍니다.<br> 원단위와 리포트를 사람이 다시 만들지 않습니다.' },
    ],
    signals: [
      { label: '생산 실적', icon: 'production' },
      { label: '설비 가동 이력', icon: 'operating-history' },
      { label: '자재 로트', icon: 'material-lot' },
      { label: '검사 결과', icon: 'inspection' },
      { label: '에너지 원단위', icon: 'intensity' },
    ],
    ctaTitle: 'ERP 연동, 현장에 어떻게 적용될지<br> 리파이너리와 함께 확인해보세요.',
    seo: {
      title: 'ERP 연동 | Refinery',
      description: '설비 ⁠· 공정에서 나온 값을 ERP 의 생산 ⁠· 자재 데이터와 한 구조로 잇습니다. 기존 ERP ⁠· MES 를 걷어내지 않고 그 위에 얹어 양방향 연동하는 유즈케이스.',
    },
  },
];

export const findUseCase = (slug: string) => useCases.find((u) => u.slug === slug);
