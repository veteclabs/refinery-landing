import type { UseCase } from './types';

// 영어 유즈케이스 데이터. slug와 순서는 한국어(index.ts)와 1:1로 맞춘다.
// ⚠️ 초안(원어민 검수 전).
export const useCasesEn: UseCase[] = [
  {
    slug: 'predictive-maintenance',
    name: 'Predictive maintenance',
    tagline: 'Early signs of motor failure are read with wireless vibration sensors, cutting stoppages and losses.',
    redesigned: true,
    heroImage: {
      src: '/use-cases/predictive-hero.webp',
      alt: 'A plant machine room lined with pumps and piping — the equipment predictive maintenance watches.',
      width: 1672,
      height: 941,
    },
    heroImageAsBackground: true,
    heroTitle: 'Early signs of motor failure,<br> read wirelessly before the stoppage',
    heroTaglineAsTitle: true,
    heroAlignsWithNav: true,
    showBreadcrumb: false,
    showEyebrow: false,
    signalsAsCards: true,
    showRelatedUseCases: true,
    cardImage: {
      src: '/use-cases/cards/predictive-maintenance.webp',
      alt: '',
      width: 1280,
      height: 720,
    },
    cardDesc: 'Early signs of motor failure are read with wireless vibration sensors, cutting stoppages and losses.',
    ctaBackgroundImage: '/use-cases/cta-bg.webp',
    ctaTitle: 'See how predictive maintenance fits your site,<br> together with <span translate="no">Refinery</span>.',
    heroLede:
      'Calendar-based maintenance discards parts that still have life left and misses the failures in between — time is a poor proxy for condition. Hand readings and wiring every machine carry their own cost.',
    problemHtml: 'Calendar-based maintenance either discards parts that still have life left, or misses sudden failures between service intervals. Time is a poor proxy for the actual condition of a machine.<br> But walking the floor to take readings by hand, or wiring a sensor to every machine, is its own cost.',
    problem:
      'Calendar-based maintenance either discards parts that still have life left, or misses the sudden failure that happens between service intervals. Time simply has nothing to do with the actual condition of the equipment. Yet sending someone around the plant to take readings by hand, or wiring a sensor to every machine, carries a real cost of its own.',
    how: [
      { icon: 'ph-broadcast', title: 'Wireless vibration sensor mounting', desc: 'The sensor mounts on the motor, with no conduit and no wiring work. It sends 3-axis vibration and temperature over LoRaWAN in real time.' },
      { icon: 'ph-gauge', title: 'Assessment against ISO 20816', desc: '3-axis vibration is evaluated against the international standard (ISO 20816), so you can see at a glance whether a machine is normal or needs attention.' },
      { icon: 'ph-trend-up', title: 'Trend-based early detection', desc: 'Anomalies are read from the trend rather than a single reading, which cuts false alarms and alarm fatigue while catching early signs sooner.' },
      { icon: 'ph-lightbulb', title: 'Evidence-backed action proposals', desc: 'AI proposes a likely cause and the next action, together with the data and history behind it.' },
    ],
    signals: [
      { label: '3-axis vibration', icon: 'vibration' },
      { label: 'Temperature', icon: 'temperature' },
      { label: 'Current', icon: 'current' },
      { label: 'Runtime history', icon: 'operating-history' },
    ],
    template: {
      badge: 'Wireless vibration ⁠· LoRaWAN',
      decoImage: '/use-cases/template-deco-predictive-maintenance.webp',
      decoVideo: '/use-cases/template-deco-predictive-maintenance',
      title: 'Start without wiring, using the WISE-2410 wireless sensor',
      desc: 'Mounting is all it takes. The Advantech WISE-2410 wireless vibration sensor measures 3-axis vibration and temperature, and the WISE-6610 gateway collects it over LoRaWAN. With no wiring work, installation stays simple, the battery lasts a long time, and the hardware holds up in harsh industrial conditions.',
      includes: ['No wiring ⁠· mount-on install', 'LoRaWAN wireless ⁠· up to 5 km', 'Low power ⁠· up to 2-year battery life', 'Built-in 3-axis accelerometer + temperature', 'ISO 20816 vibration assessment', 'IP66 ⁠· operating range −20 to 85°C'],
    },
    faq: [
      {
        q: 'What is predictive maintenance?',
        a:
          'Predictive maintenance (PdM) analyzes vibration, temperature and current data in real time to predict failure before it happens, so servicing happens only when it is needed. Unlike preventive maintenance on a fixed calendar, it acts on actual condition, which cuts needless stoppages and cost.',
      },
      {
        q: 'Can I start predictive maintenance with a wireless vibration sensor?',
        a:
          'Yes. A wireless vibration sensor such as the WISE-2410 mounts on the machine with no wiring work, collects 3-axis vibration and temperature, and sends it to a gateway over LoRaWAN. That makes it quick to cover rotating equipment where running cable is difficult.',
      },
      {
        q: 'How do you do predictive maintenance on a motor?',
        a:
          'Motors show the first signs of failure in vibration, current and temperature. A vibration spectrum reveals bearing wear, shaft misalignment and unbalance, and reading the current alongside it catches load anomalies and insulation degradation early.',
      },
      {
        q: 'Can predictive maintenance be applied to existing equipment?',
        a:
          'Yes. You can collect new data with wireless sensors, or start from signals already present in SCADA or PLC. <span translate="no">Refinery</span> weaves the scattered data into an ontology and explains the cause with the equipment history behind it.',
      },
    ],
    seo: {
      title: 'Predictive maintenance ⁠· wireless vibration monitoring (WISE-2410) | Refinery',
      description: '3-axis vibration is measured without wiring using WISE-2410 wireless sensors (LoRaWAN), and motor condition is assessed against ISO 20816. Early signs are caught sooner, and downtime is reduced.',
    },
  },
  {
    slug: 'sensor-monitoring',
    name: 'Sensor monitoring',
    tagline: 'Vibration, temperature, power, environment — bring scattered sensors into one structure and watch them together.',
    redesigned: true,
    heroImage: {
      src: '/use-cases/heroes/sensor-monitoring.webp',
      alt: '',
      width: 2560,
      height: 1440,
    },
    heroImageAsBackground: true,
    heroTitle: 'Scattered sensors in one structure,<br> anomalies read together',
    heroTaglineAsTitle: true,
    heroAlignsWithNav: true,
    showBreadcrumb: false,
    showEyebrow: false,
    signalsAsCards: true,
    showRelatedUseCases: true,
    cardImage: {
      src: '/use-cases/cards/sensor-monitoring.webp',
      alt: '',
      width: 1280,
      height: 720,
    },
    cardDesc: 'Scattered sensors are brought into one structure and anomalies are read together.',
    ctaBackgroundImage: '/use-cases/cta-bg.webp',
    ctaTitle: 'See how sensor monitoring fits your site,<br> together with <span translate="no">Refinery</span>.',
    heroLede:
      'Every machine brings its own sensors and protocols, each added when it was needed, so the formats and collection methods all differ. Scattered signals are hard to judge as a whole.',
    problemHtml: 'Every machine brings its own sensors and protocols, so the data cannot be read in one place.<br> Each was added when it was needed, which left the formats and collection methods all different.<br> Scattered signals make it hard to judge an anomaly as a whole.',
    problem:
      'Every machine comes with its own sensors and protocols, so the data is never readable from one place. When signals stay scattered, it is hard to put them together and judge what is actually happening.',
    how: [
      { icon: 'ph-arrows-in', title: 'Multi-sensor collection', desc: 'From IoT sensors to existing instrumentation, diverse sources are standardized and gathered in one place.' },
      { icon: 'ph-tree-structure', title: 'Connection through the ontology', desc: 'Each signal is given meaning — which asset it belongs to and what it measures — so it can be interpreted alongside the others.' },
      { icon: 'ph-pulse', title: 'Real-time anomaly monitoring', desc: 'Multiple signals are seen on one screen, and combinations that differ from the norm are caught.' },
    ],
    signals: [
      { label: 'Vibration', icon: 'vibration' },
      { label: 'Temperature', icon: 'temperature' },
      { label: 'Humidity', icon: 'humidity' },
      { label: 'Power', icon: 'power' },
      { label: 'Pressure', icon: 'pressure' },
      { label: 'Flow', icon: 'flow' },
    ],
    seo: {
      title: 'Sensor monitoring (IoT) | Refinery',
      description: 'Scattered sensors — from IoT devices to existing instrumentation — are standardized, gathered and connected through an ontology for real-time monitoring.',
    },
  },
  {
    slug: 'power-management',
    name: 'Power management',
    tagline: 'See when, where and how much you use — and bring down both power cost and risk.',
    redesigned: true,
    heroImage: {
      src: '/use-cases/heroes/power-management.webp',
      alt: '',
      width: 1672,
      height: 941,
    },
    heroImageAsBackground: true,
    heroTitle: 'Where and when the power goes,<br> with cost and risk cut',
    heroTaglineAsTitle: true,
    heroAlignsWithNav: true,
    showBreadcrumb: false,
    showEyebrow: false,
    signalsAsCards: true,
    showRelatedUseCases: true,
    cardImage: {
      src: '/use-cases/cards/power-management.webp',
      alt: '',
      width: 1280,
      height: 720,
    },
    cardDesc: 'When, where and how much you use is identified, cutting power cost and risk.',
    ctaBackgroundImage: '/use-cases/cta-bg.webp',
    ctaTitle: 'See how power management fits your site,<br> together with <span translate="no">Refinery</span>.',
    heroLede:
      'An electricity bill shows a total and a few peaks — not which machine drew that power, at what hour, or why. And you learn you exceeded your contract demand only after the charge lands.',
    problemHtml: 'An electricity bill shows a total and a few peaks. It does not show which machine drew that power, at what hour,<br> or why. Metering sits apart from the records, so when the bill rises the answer is usually an order<br> to use less rather than a cause. And you only find out you exceeded your contract demand, and owe the demand charge, after the fact.',
    problem:
      'An electricity bill shows a total and a few peak figures. What it does not show is which equipment used that power, at what hour, and why. Metering is fragmented across machines and records are scattered, so when the bill goes up the response is usually an instruction to use less rather than a search for the cause. Exceeding contract demand and paying demand charges is often discovered only afterwards, from the bill.',
    how: [
      { icon: 'ph-chart-bar', title: 'Usage made visible', desc: 'Equipment, area and time of day are viewed side by side. Once you can see which machine draws how much and when, consumption that felt vague starts to take shape.' },
      { icon: 'ph-chart-line', title: 'Peak management', desc: 'The moments when several machines run at once and create a peak are found. Staggering start times or splitting the load brings down both contract demand and demand charges.' },
      { icon: 'ph-warning-circle', title: 'Abnormal-use detection', desc: 'Consumption that departs from the usual pattern is caught. Equipment running when it should be off, or standby draw that crept up unnoticed, comes to light.' },
      { icon: 'ph-gauge', title: 'Power factor and load checks', desc: 'A falling power factor or load concentrated on one side affects both cost and equipment life. Those points are flagged, along with how much room there is to improve.' },
    ],
    template: {
      decoImage: '/use-cases/template-deco-power-management.webp',
      decoVideo: '/use-cases/template-deco-power-management',
      title: 'Start from a power management template',
      desc: 'If this is the first time you are looking at power closely, it is hard to know what to measure and how to read it. The power management template, built up across many sites, already sets out how to structure metering per asset and what thresholds to apply to peaks and power factor. Fill in your own equipment list and contract terms, and you can start looking without designing the structure from scratch.',
      includes: ['Power metering structure by asset and area', 'Peak and contract-demand management criteria', 'Power factor and load factor dashboard', 'Abnormal-use alert rules'],
    },
    signals: [
      { label: 'Active/reactive power', icon: 'current' },
      { label: 'Power factor', icon: 'power-factor' },
      { label: 'Load factor', icon: 'load-factor' },
      { label: 'Consumption by time of day', icon: 'operating-history' },
      { label: 'Peak', icon: 'peak' },
    ],
    faq: [
      {
        q: 'What is a power management solution?',
        a:
          'A power management solution collects and analyzes voltage, current, power and power-factor data from the incoming and distribution circuits in real time to monitor and optimize electricity use. Spotting peak demand, abnormal load and falling power factor early reduces both the bill and the risk of an outage.',
      },
      {
        q: 'How does power management differ from an energy management system (EMS)?',
        a:
          'Power management focuses on monitoring and quality in the electrical system, while an EMS covers use, efficiency and savings across energy as a whole. <span translate="no">Refinery</span> joins power data with EMS and equipment data so the savings it proposes come with evidence.',
      },
      {
        q: 'How does AI help with power management?',
        a:
          'AI compares live data against past patterns to forecast peaks, and infers the cause behind an abnormal load or a falling power factor to propose an action. Without anyone watching every metric, it flags the moment with the reasoning attached.',
      },
    ],
    seo: {
      title: 'Power management | Refinery',
      description: 'Power use is made visible by asset, area and time of day, peaks are managed, and abnormal consumption is detected early to reduce electricity cost and risk.',
    },
  },
  {
    slug: 'power-quality',
    name: 'Power quality',
    tagline: 'Watch voltage variation, harmonics and momentary interruptions as they happen.',
    redesigned: true,
    heroImage: {
      src: '/use-cases/heroes/power-quality.webp',
      alt: '',
      width: 2560,
      height: 1440,
    },
    heroImageAsBackground: true,
    heroTitle: 'Power quality faults you cannot see,<br> caught and recorded in real time',
    heroTaglineAsTitle: true,
    heroAlignsWithNav: true,
    showBreadcrumb: false,
    showEyebrow: false,
    signalsAsCards: true,
    showRelatedUseCases: true,
    cardImage: {
      src: '/use-cases/cards/power-quality.webp',
      alt: '',
      width: 1280,
      height: 720,
    },
    cardDesc: 'Power quality anomalies you cannot see are caught in real time, and put on the record.',
    ctaBackgroundImage: '/use-cases/cta-bg.webp',
    ctaTitle: 'See how power quality monitoring fits your site,<br> together with <span translate="no">Refinery</span>.',
    heroLede:
      'Equipment stops for no apparent reason, or a healthy line starts producing defects. A momentary voltage dip or a harmonic is neither visible nor long-lived, so the evidence is gone by the time you look.',
    problemHtml: 'Equipment stops for no apparent reason, or a healthy line starts producing defects. Trace it and power quality is<br> often the culprit. A momentary voltage dip or a harmonic is neither visible nor long-lived,<br> so without continuous monitoring the evidence is gone. So nobody ever learns why it stopped just then,<br> and the matter passes.',
    problem:
      'Sometimes equipment stops for no apparent reason, or defects rise on a line that was running fine. Search long enough and power quality often turns out to be the culprit. A momentary voltage dip or harmonic distortion is neither visible nor long-lived, so unless it is monitored continuously there is little trace left afterwards. That is why "why did it stop right then" so often stays unanswered.',
    how: [
      { icon: 'ph-pulse', title: 'Quality metric monitoring', desc: 'Voltage, frequency, harmonics and unbalance are watched in real time, so the moment a threshold is crossed is not missed.' },
      { icon: 'ph-clipboard-text', title: 'Automatic event recording', desc: 'Fleeting events such as sags, swells and brief interruptions are recorded automatically, leaving evidence you can go back to.' },
      { icon: 'ph-link', title: 'Connection to causes', desc: 'When and near which machine a quality event occurred is laid over your operating and failure history. Checking whether the timing lines up with a stoppage or a defect turns a vague suspicion into evidence.' },
      { icon: 'ph-funnel', title: 'Impact separation', desc: 'Distinguish the events that actually caused problems from the ones that passed harmlessly, so you know what to fix first.' },
    ],
    template: {
      decoImage: '/use-cases/template-deco-power-quality.webp',
      decoVideo: '/use-cases/template-deco-power-quality',
      title: 'Start from a power quality monitoring template',
      desc: 'What to monitor and against which thresholds differs a little from site to site, but the outline is much the same. The power quality template used across several sites already sets out the key metrics, the judgment criteria, and the event types that commonly cause trouble. Connect your measurement points and assets, and you can skip the design stage and start monitoring.',
      includes: ['Voltage, frequency and harmonic monitoring items', 'Sag/swell and interruption thresholds', 'Asset-history linked view', 'Quality event alert rules'],
    },
    signals: [
      { label: 'Voltage', icon: 'voltage' },
      { label: 'Frequency', icon: 'frequency' },
      { label: 'Harmonics (THD)', icon: 'harmonics-thd' },
      { label: 'Unbalance', icon: 'imbalance' },
      { label: 'Sag/swell', icon: 'sag-swell' },
    ],
    seo: {
      title: 'Power quality monitoring | Refinery',
      description: 'Voltage, frequency, harmonics and unbalance are monitored in real time, and momentary events are recorded automatically to uncover the hidden cause of failures and defects.',
    },
  },
  {
    slug: 'factory-energy',
    name: 'Factory energy management',
    tagline: 'See the whole plant’s energy flow in one place, and cut both waste and emissions.',
    redesigned: true,
    heroImage: {
      src: '/use-cases/heroes/factory-energy.webp',
      alt: '',
      width: 2560,
      height: 1440,
    },
    heroImageAsBackground: true,
    heroTitle: 'A plant’s whole energy flow in one view,<br> waste and emissions cut',
    heroTaglineAsTitle: true,
    heroAlignsWithNav: true,
    showBreadcrumb: false,
    showEyebrow: false,
    signalsAsCards: true,
    showRelatedUseCases: true,
    cardImage: {
      src: '/use-cases/cards/factory-energy.webp',
      alt: '',
      width: 1280,
      height: 720,
    },
    cardDesc: 'The whole plant’s energy flow is brought into one view, cutting waste and emissions together.',
    ctaBackgroundImage: '/use-cases/cta-bg.webp',
    ctaTitle: 'See how factory energy management fits your site,<br> together with <span translate="no">Refinery</span>.',
    heroLede:
      'A plant runs on electricity, gas, steam and water at once, recorded per department, per machine and per hour. Scattered that way, where it goes and why is never visible at a glance.',
    problemHtml: 'A plant runs on electricity, gas, steam and water at once. That consumption is recorded per department,<br> per machine and per hour, scattered enough that where it goes, how much, and why are never visible at a glance.<br> Without the whole flow you cannot say where to cut, and savings stay a guess.<br> Aggregating figures for ESG reporting turns into manual work, every time.',
    problem:
      'A plant runs on several forms of energy at once — electricity, gas, steam, water. That consumption is recorded separately by department, by asset and by time of day, so where it goes, how much, and why are never visible at a glance. Without the whole picture it is hard to justify where to cut, and savings come down to instinct. Aggregating figures for ESG reporting turns into manual work, every time.',
    how: [
      { icon: 'ph-factory', title: 'Unified metering', desc: 'Electricity, gas, steam and water alongside per-asset consumption are brought into one structure, so the plant’s energy flow sits on a single screen.' },
      { icon: 'ph-chart-donut', title: 'Energy intensity analysis', desc: 'Energy intensity, meaning energy used against output, is compared to find the periods and areas that spend more for the same work.' },
      { icon: 'ph-chart-line', title: 'Peak and load management', desc: 'The moments when machines cluster and create a peak are identified, the load is spread, and contract demand and demand charges come down.' },
      { icon: 'ph-leaf', title: 'Automatic ESG aggregation', desc: 'Consumption and emissions are aggregated with their sources, so reports are produced without manual work and the figures stay traceable.' },
    ],
    template: {
      decoImage: '/use-cases/template-deco-factory-energy.webp',
      decoVideo: '/use-cases/template-deco-factory-energy',
      title: 'Start quickly from an energy management system template',
      desc: 'A new site does not have to design the structure from scratch. The energy management system (EnMS) template, refined across sites over 30 years, already includes the metering structure, intensity KPIs, ESG report formats, and anomaly and peak alert rules. Adjust it to your own assets and targets and you can begin operating on a proven structure right away.',
      includes: ['Metering structure by energy source and asset', 'Energy intensity KPIs ⁠· dashboard', 'ESG report formats', 'Abnormal consumption and peak alert rules'],
    },
    signals: [
      { label: 'Electricity ⁠· gas ⁠· steam ⁠· water', icon: 'utilities' },
      { label: 'Output', icon: 'production' },
      { label: 'Emissions', icon: 'emission' },
      { label: 'Energy intensity', icon: 'intensity' },
      { label: 'Peak', icon: 'peak' },
    ],
    seo: {
      title: 'Factory energy management (FEMS) | Refinery',
      description: 'Electricity, gas, steam and water across the plant are metered together and analyzed by energy intensity to find waste, and ESG reports are aggregated automatically.',
    },
  },
  {
    slug: 'energy-optimization',
    name: 'Energy optimization',
    tagline: 'Hidden waste and power peaks are found in the data, and the same work is done for less.',
    redesigned: true,
    heroImage: {
      src: '/use-cases/heroes/energy-optimization.webp',
      alt: '',
      width: 2560,
      height: 1440,
    },
    heroImageAsBackground: true,
    heroTitle: 'Hidden waste and peaks found,<br> the same work done for less',
    heroTaglineAsTitle: true,
    heroAlignsWithNav: true,
    showBreadcrumb: false,
    showEyebrow: false,
    signalsAsCards: true,
    showRelatedUseCases: true,
    cardImage: {
      src: '/use-cases/cards/energy-optimization.webp',
      alt: '',
      width: 1280,
      height: 720,
    },
    cardDesc: 'Hidden waste and power peaks are found, and the same work is done for less.',
    ctaBackgroundImage: '/use-cases/cta-bg.webp',
    ctaTitle: 'See how energy optimization fits your site,<br> together with <span translate="no">Refinery</span>.',
    heroLede:
      'Waste hides in the places that draw less attention than the large machines — a unit left idling, a run scheduled at an hour nobody needed. Totals alone do not show where to act.',
    problemHtml: 'Waste is scattered in the places that draw less attention than the large machines. A unit left idling, a run scheduled at an hour nobody needed:<br> each looks small on its own. Totals alone do not show where to act, so saving falls back on instinct.',
    problem:
      'Waste tends to sit scattered in places that draw less attention than the large machines. Looking only at totals will not show you where to start.',
    how: [
      { icon: 'ph-magnifying-glass', title: 'Waste discovery', desc: 'Consumption is overlaid on the work context.<br> The stretches that used far more for the same job stand out.' },
      { icon: 'ph-trend-down', title: 'Peak reduction', desc: 'The moments when peaks form are found, and the load is spread.<br> Contract demand and charges come down together.' },
      { icon: 'ph-arrows-clockwise', title: 'Ongoing management', desc: 'The effect of improvement is tracked.<br> Any stretch sliding back to the old pattern stands out.' },
    ],
    signals: [
      { label: 'Consumption by time of day', icon: 'operating-history' },
      { label: 'Peak', icon: 'peak' },
      { label: 'Energy intensity', icon: 'intensity' },
    ],
    seo: {
      title: 'Energy optimization | Refinery',
      description: 'Hidden waste and power peaks are found in the data to reduce energy cost — consumption patterns are overlaid on work context to uncover inefficiency.',
    },
  },
  {
    slug: 'quality-prediction',
    name: 'Quality prediction',
    tagline: 'Read the early signs of a defect in process data, and catch it before the part is finished.',
    redesigned: true,
    heroImage: {
      src: '/use-cases/heroes/quality-prediction.webp',
      alt: '',
      width: 2560,
      height: 1440,
    },
    heroImageAsBackground: true,
    heroTitle: 'Signals in the process data,<br> caught before the defect is built in',
    heroTaglineAsTitle: true,
    heroAlignsWithNav: true,
    showBreadcrumb: false,
    showEyebrow: false,
    signalsAsCards: true,
    showRelatedUseCases: true,
    cardImage: {
      src: '/use-cases/cards/quality-prediction.webp',
      alt: '',
      width: 1280,
      height: 720,
    },
    cardDesc: 'Signals from the process data are read, and defects are caught before the part is finished.',
    ctaBackgroundImage: '/use-cases/cta-bg.webp',
    ctaTitle: 'See how quality prediction fits your site,<br> together with <span translate="no">Refinery</span>.',
    heroLede:
      'By the time final inspection finds a defect, the material and the hours are already spent. And the finished part rarely tells you which step went wrong, so the same defect returns.',
    problemHtml: 'By the time final inspection finds a defect, the material and the hours are already spent. Whether you scrap it or rework it,<br> the loss stays. And the finished part rarely tells you which step went wrong, so the same defect returns.',
    problem:
      'By the time a defect is found at final inspection, the material and the time have already gone into it. And looking at the finished part alone rarely tells you why.',
    how: [
      { icon: 'ph-flow-arrow', title: 'Process-to-quality linking', desc: 'Process conditions and inspection results are connected, showing which conditions correlate with defects.' },
      { icon: 'ph-waveform', title: 'Early-sign detection', desc: 'Early signs of a defect are read in small shifts of temperature, pressure and material properties.' },
      { icon: 'ph-bell-ringing', title: 'Advance warning', desc: 'When a run enters a risky range, the alert comes with the evidence and a recommended action.' },
    ],
    signals: [
      { label: 'Temperature', icon: 'temperature' },
      { label: 'Pressure', icon: 'pressure' },
      { label: 'Material lot', icon: 'material-lot' },
      { label: 'Process conditions', icon: 'process-conditions' },
      { label: 'Inspection results', icon: 'inspection' },
    ],
    seo: {
      title: 'Quality prediction | Refinery',
      description: 'Early signs of a defect are read in process data and caught before the part is finished, connecting process conditions with inspection results.',
    },
  },
  {
    // Injection molding monitoring. Added 2026-11-24. Draft (not reviewed by a native speaker).
    // ⚠️ Moved here from an industry page — molding is a process, not a sector.
    // ⚠️ No protocols listed: Euromap 63/77 exist for molding machines but are not
    //    confirmed in the case book (see e070c97b).
    slug: 'injection-molding',
    redesigned: true,
    showBreadcrumb: false,
    showEyebrow: false,
    heroAlignsWithNav: true,
    heroTaglineAsTitle: true,
    signalsAsCards: true,
    showRelatedUseCases: true,
    ctaBackgroundImage: '/use-cases/cta-bg.webp',
    name: 'Injection molding monitoring',
    heroTitle: 'Read the conditions that change<br> shot by shot, in one structure',
    tagline: 'Values scattered across molding machines, molds and auxiliaries are tied into one structure and read cycle by cycle.',
    cardDesc: 'Machine and mold readings tied together<br> and read cycle by cycle.',
    heroLede:
      'The same settings do not give the same part. Resin drying, mold and barrel temperature drift from cycle to cycle. Inspection sits behind the process, so by the time the result is confirmed the condition that caused it has already passed.',
    problem:
      'The same settings do not give the same part. Resin drying, mold and barrel temperature drift from cycle to cycle. Inspection sits behind the process, so by the time the result is confirmed the condition that caused it has already passed.',
    problemHtml:
      'The same settings do not give the same part. Resin drying, mold and barrel temperature<br> drift from cycle to cycle. Inspection sits behind the process, so by the time<br> the result is confirmed the condition that caused it has already passed.',
    how: [
      { icon: 'ph-pulse', title: 'Conditions read per cycle', desc: 'Barrel and mold temperature, clamping force, plasticizing<br> time and cushion are read per shot, and cycles outside the band are flagged.' },
      { icon: 'ph-waveform', title: 'Early defect signals', desc: 'Cycle time, holding pressure and cushion drift are tied to<br> quality results, so departures from the usual pattern surface first.' },
      { icon: 'ph-stack', title: 'Mold history in one place', desc: 'Each mold becomes one object carrying shot count, repairs<br> and defect rate, so replacement timing has evidence.' },
      { icon: 'ph-lightning', title: 'Start-up peaks spread', desc: 'Power per machine is read live and overlapping start-ups<br> are identified so they can be spread out.' },
    ],
    signals: [
      { label: 'Barrel & mold temperature', icon: 'temperature' },
      { label: 'Injection & holding pressure', icon: 'pressure' },
      { label: 'Cycle conditions', icon: 'process-conditions' },
      { label: 'Equipment run history', icon: 'operating-history' },
      { label: 'Production output', icon: 'production' },
    ],
    ctaTitle: 'See how injection molding monitoring would<br> work on your floor, with the Refinery team.',
    seo: {
      title: 'Injection molding monitoring | Refinery',
      description: 'Tie machine, mold and auxiliary readings into one structure and read them cycle by cycle. Catch condition drift and early defect signals on the molding floor.',
    },
  },
  {
    // ERP integration. Added 2026-11-24. Draft (not reviewed by a native speaker).
    // ⚠️ Stay within what the industry pages already state: a layer sits on top of
    //    existing MES/PLC and integrates bidirectionally rather than replacing it.
    slug: 'erp-integration',
    redesigned: true,
    showBreadcrumb: false,
    showEyebrow: false,
    heroAlignsWithNav: true,
    heroTaglineAsTitle: true,
    signalsAsCards: true,
    showRelatedUseCases: true,
    ctaBackgroundImage: '/use-cases/cta-bg.webp',
    name: 'ERP integration',
    heroTitle: 'Put field readings and business<br> numbers on the same line',
    tagline: 'Readings from equipment and process are tied into one structure with production and material data in ERP, so both sides work from the same evidence.',
    cardDesc: 'Field readings and ERP numbers in one<br> structure, read from the same evidence.',
    heroLede:
      'The floor reads values off equipment; ERP receives the results. Joining the two is usually done by hand. Numbers drift apart while they are copied into spreadsheets and reconciled manually, and output, energy and quality never sit on the same basis.',
    problem:
      'The floor reads values off equipment; ERP receives the results. Joining the two is usually done by hand. Numbers drift apart while they are copied into spreadsheets and reconciled manually, and output, energy and quality never sit on the same basis.',
    problemHtml:
      'The floor reads values off equipment; ERP receives the results. Joining the two is usually done by hand.<br> Numbers drift apart while they are copied into spreadsheets and reconciled manually,<br> and output, energy and quality never sit on the same basis.',
    how: [
      { icon: 'ph-stack', title: 'A layer on top, not a replacement', desc: 'Your ERP and MES stay where they are.<br> A layer sits on top and exchanges data both ways.' },
      { icon: 'ph-flow-arrow', title: 'One name for one thing', desc: 'Equipment IDs, product codes and work orders become<br> one object in the ontology, so both sides mean the same thing.' },
      { icon: 'ph-arrows-clockwise', title: 'No more hand-carried totals', desc: 'Output, run history and energy use are gathered automatically,<br> so intensity figures and reports are not rebuilt by hand.' },
    ],
    signals: [
      { label: 'Production output', icon: 'production' },
      { label: 'Equipment run history', icon: 'operating-history' },
      { label: 'Material lots', icon: 'material-lot' },
      { label: 'Inspection results', icon: 'inspection' },
      { label: 'Energy intensity', icon: 'intensity' },
    ],
    ctaTitle: 'See how ERP integration would work<br> on your floor, with the Refinery team.',
    seo: {
      title: 'ERP integration | Refinery',
      description: 'Tie equipment and process readings into one structure with production and material data in ERP. A layer on top of your existing ERP and MES, integrating both ways.',
    },
  },
];

export const findUseCaseEn = (slug: string) => useCasesEn.find((u) => u.slug === slug);
