import type { IndustryData } from './types';

// 플라스틱 사출. 2026-11-24 신설.
// ⚠️ 그림이 아직 없다 — 히어로 사진 · 해결 표의 SVG 여섯 장이 들어올 자리가 비어 있다.
//    다른 산업(machinery.ts 등)은 전부 갖고 있으므로, 나오는 대로 같은 자리에 채운다.
// ⚠️ 이 목록은 'VETEC이 실제 수행한 현장' 기준이다(nav.ts 주석). 아래 내용은 사출 공정
//    일반의 사실과 Refinery 의 기존 입장으로만 썼다 — 고객 이름 · 수치 · 사례는 비워 두었다.
//    영업에서 레퍼런스가 오면 useCases 의 outcome 과 benefits 를 그 숫자로 바꾼다.
export const plastics: IndustryData = {
  slug: 'plastics',
  name: '플라스틱 ⁠· 사출',
  pageTitle: '플라스틱 사출을 위한 Refinery: 사출 조건 감시 ⁠· 금형 이력 ⁠· 불량 전조 감지',
  description:
    '사출기와 금형, 부대설비에 흩어진 데이터를 온톨로지로 연결하고, AI 에이전트가 샷 단위로 조건 변화를 읽어 불량 전조를 먼저 알립니다. 사출 성형 현장을 위한 Refinery.',
  hero: {
    dark: true,
    showBreadcrumb: false,
    eyebrow: '플라스틱 및 사출',
    title: '샷마다 달라지는 조건을\n한 구조에서 읽습니다',
    lede: '사출기 ⁠· 금형 ⁠· 건조기 ⁠· 칠러에 흩어진 데이터를 온톨로지로 연결하고, AI 에이전트가 사이클 단위로 조건 변화를 읽어 불량이 흐르기 전에 알립니다. 금형 이력과 기계별 전력까지 한 자리에서 다룹니다.',
  },
  challenges: {
    title: '지금 사출 현장이\n겪는 문제입니다',
    subtitle: '같은 설정으로 돌려도 결과가 달라지는 현장에서 반복되는 문제입니다.',
    backgroundImage: '/energy-solutions/energy-challenges-bg-silk-horizontal-noline-v1@2x.webp',
    dark: true,
    labels: [
      '설정은 같은데 결과가 다르다',
      '수지 상태 ⁠· 금형 온도가 사이클마다 흔들린다',
      '같은 조건에서도 치수와 외관이 달라진다',
      '불량을 다 찍고 나서 안다',
      '검사는 공정 뒤에 있다',
      '원인이 된 조건은 이미 지나갔다',
      '금형과 설비가 따로 논다',
      '타수 ⁠· 보수 이력이 다른 장부에 있다',
      '교체 ⁠· 보수 시점을 근거로 잡기 어렵다',
      '전력이 기계 단위로 잡히지 않는다',
      '가열 ⁠· 형체 ⁠· 가소화가 동시에 돈다',
      '대수가 늘수록 피크가 겹친다',
    ],
    items: [
      {
        title: '설정은 같은데 결과가 다르다',
        description:
          '수지 건조 상태와 금형 ⁠· 배럴 온도가 사이클마다 흔들려, 같은 설정에서도 <br>치수와 외관이 달라집니다.',
      },
      {
        title: '불량을 다 찍고 나서야 안다',
        description:
          '치수 ⁠· 외관 검사가 공정 뒤에 있어, 원인이 된 조건은 <br>이미 지나간 뒤에 결과만 확인합니다.',
      },
      {
        title: '금형과 설비가 따로 논다',
        description:
          '금형 타수와 보수 이력이 설비 상태와 다른 장부에 있어 <br>교체 ⁠· 보수 시점을 근거로 잡기 어렵습니다.',
      },
      {
        title: '전력이 기계 단위로 잡히지 않는다',
        description:
          '가열 ⁠· 형체 ⁠· 가소화가 한 기계에서 동시에 돌고 대수가 늘수록 <br>피크가 겹쳐 계약전력을 밀어 올립니다.',
      },
    ],
  },
  useCases: {
    title: '리파이너리가\n이렇게 해결합니다',
    subtitle: '사출 현장에서 <mark>리파이너리가 실제로 하는 일</mark>입니다.',
    layout: 'table',
    items: [
      {
        title: '사출 조건 사이클 단위 감시',
        problem: '설정값만 보이고 실제 거동은 보이지 않는 운전',
        approach: '배럴 ⁠· 금형 온도, 형체력, 가소화 시간, 쿠션량을 샷 단위로 읽어 기준을 벗어난 사이클을 표시합니다.',
        outcome: '조건 이탈을 샷 단위로 되짚을 수 있는 이력',
      },
      {
        title: '불량 전조 감지',
        problem: '검사 공정 뒤에야 드러나는 불량',
        approach: '사이클 타임 ⁠· 보압 ⁠· 쿠션 변화를 품질 결과와 온톨로지로 이어, 평소 패턴에서 벗어나는 흐름을 먼저 알립니다.',
        outcome: '불량이 흐르기 전의 조치',
      },
      {
        title: '금형 타수 ⁠· 보수 이력 관리',
        problem: '장부로 흩어진 금형 이력',
        approach: '금형을 온톨로지의 객체로 두고 타수 ⁠· 보수 ⁠· 불량률을 한 줄에 묶습니다.',
        outcome: '근거를 갖춘 교체 ⁠· 보수 시점 판단',
      },
      {
        title: '기계별 전력 ⁠· 피크 관리',
        problem: '동시에 솟는 기동 부하',
        approach: '사출기별 전력을 실시간으로 보고 기동이 겹치는 구간을 찾아 분산을 제안합니다.',
        outcome: '계약전력 초과 방지와 기본요금 관리',
      },
      {
        title: '부대설비 연계 운전',
        problem: '따로 관리되는 호퍼 건조기와 칠러',
        approach: '사출기와 건조기 ⁠· 칠러를 한 구조로 묶어 조건과 에너지를 함께 봅니다.',
        outcome: '조건 안정과 부대설비 에너지 절감',
      },
      {
        title: '생산 실적 연계 원단위',
        problem: '따로 집계되는 샷 수와 에너지',
        approach: '샷 수 ⁠· 양품 수와 설비별 전력을 이어 제품별 에너지 원단위를 자동 산출합니다.',
        outcome: '제품별 원가 구조 가시화',
      },
    ],
  },
  architecture: {
    title: '솔루션 구조',
    subtitle: '현장 데이터가 의미를 얻고 의사결정으로 이어지는 흐름입니다.',
    steps: [
      { label: '현장', detail: '사출기 ⁠· 금형 센서 ⁠· 호퍼 건조기 ⁠· 칠러 ⁠· 전력 계측', icon: 'flow-site' },
      { label: '연동', detail: 'PLC ⁠· MES ⁠· ERP ⁠· OPC UA ⁠· Euromap 63 ⁠· 77', icon: 'flow-connect' },
      { label: 'Refinery', detail: '온톨로지 ⁠· AI 에이전트 ⁠· 룰⁠/⁠자동화', icon: 'flow-refinery', highlight: true },
      { label: '활용', detail: '사출 조건 대시보드 ⁠· 금형 이력 ⁠· 원단위 리포트', icon: 'flow-use' },
    ],
    note: '기존 MES⁠/⁠PLC가 있으면 걷어내지 않고 그 위에 얹어 양방향 연동하고, 없는 현장은 수집부터 새로 구축합니다.',
  },
  benefits: {
    title: '도입 효과',
    subtitle: '운영 ⁠· 기술 ⁠· 경영 관점 모두에서 얻는 이점입니다.',
    items: [
      {
        title: '샷 단위 조건 가시화',
        icon: 'ph-pulse',
        description: '설정이 아니라 실제 거동을 \n사이클마다 봅니다.',
      },
      {
        title: '불량 전조 조기 감지',
        icon: 'ph-magnifying-glass',
        description: '검사 전에 흐름의 변화를 \n먼저 잡습니다.',
      },
      {
        title: '금형 이력 일원화',
        icon: 'ph-stack',
        description: '타수와 보수를 한 줄로 묶어 \n시점을 근거로 정합니다.',
      },
      {
        title: '기동 피크 분산',
        icon: 'ph-lightning',
        description: '겹치는 기동을 찾아 \n계약전력을 지킵니다.',
      },
      {
        title: '부대설비 연계',
        icon: 'ph-thermometer',
        description: '건조기와 칠러를 사출기와 \n한 구조에서 봅니다.',
      },
      {
        title: '제품별 원단위',
        icon: 'ph-chart-line',
        description: '샷 수와 전력을 이어 \n원가 구조를 드러냅니다.',
      },
    ],
  },
  integrations: {
    title: '연동 시스템',
    subtitle: '사출 현장에서 흔히 쓰는 시스템 ⁠· 프로토콜과 연결됩니다.',
    systems: ['PLC', 'MES', 'ERP', 'OPC UA', 'Euromap 63', 'Euromap 77', 'Modbus TCP⁠/⁠IP', 'RS-485'],
    note: '목록에 없는 시스템도 표준 프로토콜 ⁠· API로 연동 가능합니다. 자세한 내용은 문의해 주세요.',
  },
  cta: {
    backgroundImage: '/use-cases/cta-bg.webp',
    title: '사출 현장에 맞는 답을\n리파이너리 팀이 함께 찾아드립니다.',
    buttonLabel: '데모 신청하기',
  },
};
