import type { PillarContent } from './industrial-ai';

// 생산관리시스템(MES) — /production-management ⁠· /en/production-management
// 2026-11-24 신설(영업 요청). 에너지관리시스템(energy-management.ts)과 같은 꼴의 기둥 페이지다.
// ⚠️ 입장은 산업 페이지에 이미 쓴 것을 그대로 쓴다 — "기존 MES⁠/⁠PLC가 있으면 걷어내지 않고
//    그 위에 얹어 양방향 연동한다". 리파이너리가 MES 라고 말하거나 대체한다고 쓰지 말 것.
// ⚠️ 히어로는 AI 에이전트 데모를 빌려 쓴다. MES 전용 그래픽이 나오면
//    demoSrc 를 비우고 heroGraphic 으로 바꾼다(에너지관리시스템이 그 꼴이다).
export const productionManagement: Record<'ko' | 'en', PillarContent> = {
  ko: {
    title: '생산관리시스템(MES)이란? 생산 실적 ⁠· 설비 가동 ⁠· 품질 데이터 관리 | Refinery',
    description:
      '생산관리시스템(MES) ⁠· 제조실행시스템 ⁠· 생산 실적 관리 ⁠· 설비 가동 관리가 무엇인지 정리했습니다. Refinery는 기존 MES를 걷어내지 않고 그 위에 얹어 양방향 연동하며, 흩어진 생산 ⁠· 설비 ⁠· 품질 데이터를 온톨로지로 엮습니다.',
    canonical: '/production-management',
    /* ⚠️ <br> 뒤에 공백을 둔다. industry.css 가 900px 이하에서 .ind-page 의 br 를
       통째로 숨겨, 공백이 없으면 그 자리에서 낱말이 붙는다. */
    heroTitle: '생산 ⁠· 설비 ⁠· 품질 데이터를<br> 하나의 구조로 잇는 생산관리',
    heroLede: '기존 생산관리시스템을 걷어내지 않습니다. 그 위에 얹혀 양방향으로 주고받으며, 흩어져 있던 생산 실적과 설비 ⁠· 품질 데이터를 같은 근거로 보게 합니다.',
    ctaPrimary: '문의하기',
    contactHref: '/contact',
    ctaGhost: '제품 소개',
    ghostHref: '/why-refinery',
    demoSrc: '/agent-replay-demo',
    demoTitle: 'Refinery AI 에이전트 데모',
    openTitle: '묻는 것으로 시작하는\nAI 에이전트',
    faqHead: '자주 묻는 질문',
    usesHead: '현장에서 바로 쓰는 대표 활용',
    usesLede: '',
    more: '자세히보기',
    ctaTitle: '리파이너리가 현장에 맞는지 보시려면<br> 현장의 이야기를 들려주세요.',
    faq: [
      {
        q: '생산관리시스템(MES)이란 무엇인가요?',
        a: '생산관리시스템(MES ⁠· 제조실행시스템)은 생산 지시부터 실적 ⁠· 설비 가동 ⁠· 품질까지 \n공장에서 실제로 일어나는 일을 기록하고 관리하는 시스템입니다. 계획을 다루는 ERP와 현장 설비 사이에서 둘을 잇는 자리에 있습니다.',
      },
      {
        q: 'MES와 ERP는 무엇이 다른가요?',
        a: 'ERP는 수주 ⁠· 자재 ⁠· 원가처럼 경영 단위의 계획과 실적을 다루고, MES는 작업지시 ⁠· 가동 ⁠· 불량처럼 \n현장 단위에서 실제로 일어난 일을 다룹니다. 둘은 대체 관계가 아니라 계획과 실행으로 짝을 이룹니다.',
      },
      {
        q: 'MES와 SCADA는 어떻게 다른가요?',
        a: 'SCADA는 설비와 센서의 값을 실시간으로 감시 ⁠· 제어하는 자리에 있고, MES는 그 위에서 \n작업지시 ⁠· 실적 ⁠· 품질처럼 생산의 단위로 묶어 기록합니다. 보는 대상과 시간 단위가 다릅니다.',
      },
      {
        q: '생산관리시스템을 도입하면 무엇이 달라지나요?',
        a: '생산 실적과 설비 가동 ⁠· 불량이 한곳에 쌓여, 어디서 얼마나 멈췄고 어떤 조건에서 불량이 늘었는지를 \n같은 기준으로 비교할 수 있습니다. 집계를 사람이 엑셀로 옮기던 일이 줄어듭니다.',
      },
      {
        q: '기존 MES가 있는데도 Refinery가 필요한가요?',
        a: 'Refinery는 MES를 대체하지 않습니다. 쓰던 MES ⁠· PLC를 걷어내지 않고 그 위에 얹어 양방향으로 \n주고받습니다. MES가 가진 생산 기록에 설비 ⁠· 에너지 ⁠· 문서를 온톨로지로 엮어, 같은 사건을 여러 각도에서 \n설명할 수 있게 하는 것이 더해지는 몫입니다.',
      },
      {
        q: '생산관리시스템이 없는 현장은 어떻게 시작하나요?',
        a: '수집부터 새로 구축합니다. 설비에서 값을 읽어 오는 일부터 시작해 생산 ⁠· 설비 ⁠· 품질을 한 구조에 \n쌓고, 필요한 만큼의 기록과 화면을 먼저 세웁니다. 처음부터 전사 시스템을 세우지 않아도 됩니다.',
      },
      {
        q: '스마트팩토리와 생산관리시스템은 어떤 관계인가요?',
        a: '스마트팩토리는 공장의 데이터를 이어 스스로 감지 ⁠· 예측 ⁠· 최적화하게 만드는 방향이고, \n생산관리시스템은 그 바탕이 되는 기록을 쌓는 층입니다. 기록이 없으면 예측할 근거도 없습니다.',
      },
    ],
    uses: [
      { label: 'ERP 연동', desc: '현장의 값과 ERP의 숫자를 \n한 구조로 잇는 연동', href: '/use-cases/erp-integration' },
      { label: '품질 예측', desc: '공정 데이터로 불량을 \n사전에 잡는 제조 AI', href: '/use-cases/quality-prediction' },
      { label: '예지보전', desc: '무선 진동센서로 설비 고장을 \n미리 예측하는 예지보전', href: '/use-cases/predictive-maintenance' },
    ],
  },
  en: {
    title: 'What Is a Manufacturing Execution System (MES)? Production, Equipment and Quality Data | Refinery',
    description:
      'A plain explanation of manufacturing execution systems (MES), production reporting, equipment run tracking and quality records. Refinery sits on top of your existing MES and integrates both ways, tying production, equipment and quality data into one ontology.',
    canonical: '/en/production-management',
    heroTitle: 'Production, equipment and quality<br> data tied into one structure',
    heroLede: 'Your existing MES stays where it is. Refinery sits on top of it and exchanges data both ways, so production results, equipment status and quality records are read from the same evidence.',
    ctaPrimary: 'Contact',
    contactHref: '/en/contact',
    ctaGhost: 'Product overview',
    ghostHref: '/en/why-refinery',
    demoSrc: '/agent-replay-demo-en',
    demoTitle: 'Refinery AI agent demo',
    openTitle: 'An AI agent that starts\nwith a question',
    faqHead: 'Frequently asked questions',
    usesHead: 'Where it is used on the floor',
    usesLede: '',
    more: 'Learn more',
    ctaTitle: 'To see whether Refinery fits your floor,<br> tell us about it.',
    faq: [
      {
        q: 'What is a manufacturing execution system (MES)?',
        a: 'An MES records and manages what actually happens on the floor — work orders, output, \nequipment run time and quality. It sits between ERP, which handles planning, and the equipment itself.',
      },
      {
        q: 'How is MES different from ERP?',
        a: 'ERP handles plans and results at the business level: orders, materials, cost. MES handles what \nhappened on the floor: work orders, run time, defects. They are a pair, not alternatives.',
      },
      {
        q: 'How is MES different from SCADA?',
        a: 'SCADA monitors and controls equipment and sensor values in real time. MES sits above it and \nrecords the same activity in production units — work orders, output, quality. The scope and time unit differ.',
      },
      {
        q: 'What changes once an MES is in place?',
        a: 'Output, run time and defects accumulate in one place, so you can compare where the line stopped \nand under which conditions defects rose, on the same basis. Far less is carried by hand into spreadsheets.',
      },
      {
        q: 'We already have an MES. Why Refinery?',
        a: 'Refinery does not replace your MES. It sits on top of your MES and PLCs and exchanges data both ways. \nWhat it adds is an ontology that ties equipment, energy and documents to those production records, so the \nsame event can be explained from several angles.',
      },
      {
        q: 'What if there is no MES at all?',
        a: 'Collection is built from scratch. It starts with reading values off the equipment, then stacks production, \nequipment and quality into one structure, with only the records and screens you need at first.',
      },
      {
        q: 'How does MES relate to the smart factory?',
        a: 'A smart factory is the direction — connected data that senses, predicts and optimises. An MES is the \nlayer that accumulates the records it rests on. Without records there is nothing to predict from.',
      },
    ],
    uses: [
      { label: 'ERP integration', desc: 'Field readings and ERP numbers\ntied into one structure', href: '/en/use-cases/erp-integration' },
      { label: 'Quality prediction', desc: 'Manufacturing AI that catches\ndefects before they finish', href: '/en/use-cases/quality-prediction' },
      { label: 'Predictive maintenance', desc: 'Wireless vibration sensing that\npredicts equipment failure', href: '/en/use-cases/predictive-maintenance' },
    ],
  },
};
