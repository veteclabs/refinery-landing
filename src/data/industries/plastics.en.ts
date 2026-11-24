import type { IndustryData } from './types';

// 영어 플라스틱 사출 데이터. slug는 한국어(plastics.ts)와 동일하게 맞춘다.
// ⚠️ 초안(원어민 검수 전).
// ⚠️ 그림은 한국어판과 같은 자리가 비어 있다.
export const plasticsEn: IndustryData = {
  slug: 'plastics',
  name: 'Plastics & Molding',
  pageTitle: 'Refinery for plastics & injection molding: shot-level conditions, mold history, early defect signals',
  description:
    'Connect molding machines, molds and auxiliaries into one ontology, and let an AI agent read condition drift shot by shot so defects surface before they run. Refinery for injection molding plants.',
  hero: {
    dark: true,
    showBreadcrumb: false,
    eyebrow: 'Plastics & injection molding',
    title: 'Read the conditions that change\nshot by shot, in one structure',
    lede: 'Data scattered across molding machines, molds, dryers and chillers is connected into one ontology, and an AI agent reads condition drift cycle by cycle so defects are caught before they run. Mold history and per-machine power sit in the same place.',
  },
  challenges: {
    title: 'What injection molding\nplants run into',
    subtitle: 'Problems that repeat where the same settings do not give the same part.',
    backgroundImage: '/energy-solutions/energy-challenges-bg-silk-horizontal-noline-v1@2x.webp',
    dark: true,
    labels: [
      'Same settings, different parts',
      'Resin and mold temperature drift per cycle',
      'Dimensions and finish move with them',
      'Defects show up after the run',
      'Inspection sits behind the process',
      'The condition that caused it has passed',
      'Molds and machines are tracked apart',
      'Shot counts and repairs live in other books',
      'Replacement timing is hard to justify',
      'Power is not visible per machine',
      'Heating, clamping and plasticizing run at once',
      'Peaks overlap as machine count grows',
    ],
    items: [
      {
        title: 'Same settings, different parts',
        description:
          'Resin drying, mold and barrel temperature drift from cycle to cycle, so <br>dimensions and finish change under identical settings.',
      },
      {
        title: 'Defects surface only after the run',
        description:
          'Dimensional and visual inspection sits behind the process, so the condition <br>that caused the defect has already passed.',
      },
      {
        title: 'Molds and machines are tracked apart',
        description:
          'Shot counts and repair history live in a different book from machine condition, <br>so replacement and maintenance timing is hard to justify.',
      },
      {
        title: 'Power is not visible per machine',
        description:
          'Heating, clamping and plasticizing run together in one machine, and as the <br>count grows the peaks overlap and push up contracted demand.',
      },
    ],
  },
  useCases: {
    title: 'How Refinery\nsolves it',
    subtitle: 'What <mark>Refinery actually does</mark> on an injection molding floor.',
    layout: 'table',
    items: [
      {
        title: 'Shot-level condition monitoring',
        problem: 'Only setpoints visible, never actual behaviour',
        approach: 'Barrel and mold temperature, clamping force, plasticizing time and cushion are read per shot, and cycles outside the band are flagged.',
        outcome: 'A history you can trace back shot by shot',
      },
      {
        title: 'Early defect signals',
        problem: 'Defects that appear only after inspection',
        approach: 'Cycle time, holding pressure and cushion drift are tied to quality results in the ontology, so departures from the usual pattern surface first.',
        outcome: 'Action before a defect runs',
      },
      {
        title: 'Mold shot count and repair history',
        problem: 'Mold history scattered across books',
        approach: 'Each mold becomes an object in the ontology, with shot count, repairs and defect rate on one line.',
        outcome: 'Replacement and maintenance timing with evidence',
      },
      {
        title: 'Per-machine power and peak control',
        problem: 'Start-up loads that rise together',
        approach: 'Power per molding machine is read live, and overlapping start-ups are identified so they can be spread out.',
        outcome: 'Contracted demand held, base charges managed',
      },
      {
        title: 'Auxiliaries in the same structure',
        problem: 'Hopper dryers and chillers managed separately',
        approach: 'Molding machines, dryers and chillers are tied into one structure so conditions and energy are read together.',
        outcome: 'Steadier conditions and lower auxiliary energy',
      },
      {
        title: 'Energy intensity tied to output',
        problem: 'Shot counts and energy counted separately',
        approach: 'Shot count and good-part count are tied to per-machine power to derive energy intensity per product automatically.',
        outcome: 'Cost structure visible per product',
      },
    ],
  },
  architecture: {
    title: 'Solution architecture',
    subtitle: 'How field data gains meaning and turns into decisions.',
    steps: [
      { label: 'Field', detail: 'Molding machines ⁠· mold sensors ⁠· hopper dryers ⁠· chillers ⁠· power meters', icon: 'flow-site' },
      { label: 'Connect', detail: 'PLC ⁠· MES ⁠· ERP ⁠· OPC UA ⁠· Euromap 63 ⁠· 77', icon: 'flow-connect' },
      { label: 'Refinery', detail: 'Ontology ⁠· AI agent ⁠· rules⁠/⁠automation', icon: 'flow-refinery', highlight: true },
      { label: 'Use', detail: 'Condition dashboard ⁠· mold history ⁠· intensity reports', icon: 'flow-use' },
    ],
    note: 'Where MES or PLC already exists, a layer sits on top of it and integrates bidirectionally rather than replacing it. Where none exists, collection is built from scratch.',
  },
  benefits: {
    title: 'What you gain',
    subtitle: 'Benefits across operations, engineering and management.',
    items: [
      { title: 'Conditions visible per shot', icon: 'ph-pulse', description: 'Actual behaviour, not setpoints, \nread every cycle.' },
      { title: 'Defect signals early', icon: 'ph-magnifying-glass', description: 'Drift is caught before \ninspection confirms it.' },
      { title: 'Mold history in one place', icon: 'ph-stack', description: 'Shot counts and repairs on one \nline, so timing has evidence.' },
      { title: 'Start-up peaks spread', icon: 'ph-lightning', description: 'Overlapping start-ups found \nand contracted demand held.' },
      { title: 'Auxiliaries connected', icon: 'ph-thermometer', description: 'Dryers and chillers read \nalongside the machines.' },
      { title: 'Intensity per product', icon: 'ph-chart-line', description: 'Shot count tied to power \nto expose cost structure.' },
    ],
  },
  integrations: {
    title: 'Systems we connect',
    subtitle: 'The systems and protocols injection molding plants commonly run.',
    systems: ['PLC', 'MES', 'ERP', 'OPC UA', 'Euromap 63', 'Euromap 77', 'Modbus TCP⁠/⁠IP', 'RS-485'],
    note: 'Systems not listed here can still be connected over standard protocols or APIs. Ask us for details.',
  },
  cta: {
    backgroundImage: '/use-cases/cta-bg.webp',
    title: 'Let the Refinery team find the answer\nthat fits your molding floor.',
    buttonLabel: 'Request a demo',
  },
};
