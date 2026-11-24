// 헤더·푸터 IA를 로케일별로 정의한다. Nav.astro·Footer.astro가 현재 로케일로 골라 렌더한다.
//
// ko와 en은 같은 축·같은 구조를 쓴다(솔루션·리소스·회사 / Solutions·Resources·Company).
// 영어 페이지가 아직 없는 항목만 Soon 배지로 두고, 페이지가 생기면 href를 채운다.
// 영어 페이지가 없는 항목만 Soon 배지다.

// icon — Phosphor 아이콘 이름(ph-<icon>). desc — 항목 아래 한 줄 설명.
// 둘 다 카드로 펴는 묶음(리소스·회사)에서만 쓴다.
// desc는 이름을 되풀이하지 않고 '거기 가면 무엇이 있는지'를 적는다.
export type NavLink = { label: string; href?: string; badge?: string; icon?: string; desc?: string };
export type NavGroup = { title?: string; items: NavLink[] };
export type NavMenu = { label: string; href: string; groups?: NavGroup[] };
export type FooterCol = { title: string; items: NavLink[] };
/** 푸터 한 칸. 배열이면 한 칸 안에 묶음을 위아래로 쌓는다(제품 + 리소스). */
export type FooterColumn = FooterCol | FooterCol[];

type Lang = 'ko' | 'en';

/** 헤더 메가메뉴 */
export const navMenu: Record<Lang, NavMenu[]> = {
  ko: [
    {
      // 제품이 무엇인지 말하는 자리. 하위 패널 없이 바로 /why-refinery 로 간다.
      // 솔루션(산업별 · 과제별)은 그 제품을 '어디에' 쓰는지로 쪼갠 축이라 아래에 둔다.
      // 라벨을 '플랫폼'에서 '제품'으로 바꿨다 — 아래 '회사 소개'와 짝이 되어
      // 제품(리파이너리)과 회사(베텍)가 서로 다른 것임을 라벨 둘이 설명한다.
      // 라벨은 푸터 항목 · 페이지 이름과 같은 '제품 소개' 다. 아래 '회사 소개'
      // 와 짝이 되어 제품(리파이너리)과 회사(베텍)가 다름을 라벨 둘이 말한다.
      label: '제품 소개',
      href: '/why-refinery',
    },
    {
      label: '솔루션',
      href: '/#industries',
      groups: [
        {
          // VETEC이 실제 수행한 100+ 현장의 산업 대분류. 실제 페이지가 있는 곳만 링크, 나머지는 '예정' 배지.
          title: '산업별',
          items: [
            { label: '에너지 ⁠· 유틸리티', href: '/industries/energy' },
            { label: '자동차 ⁠· 모빌리티', href: '/industries/automotive' },
            { label: '전자 ⁠· 정밀', href: '/industries/electronics' },
            { label: '철강 ⁠· 소재', href: '/industries/steel' },
            { label: '화학 ⁠· 소재', href: '/industries/chemicals' },
            { label: '기계 ⁠· 플랜트', href: '/industries/machinery' },
            { label: '식품 ⁠· 음료', href: '/industries/food' },
          ],
        },
        {
          // '산업별'과 짝을 이루는 축 이름. 목적지는 /use-cases 그대로.
          title: '과제별',
          items: [
            { label: '예지보전', href: '/use-cases/predictive-maintenance' },
            { label: '센서 모니터링', href: '/use-cases/sensor-monitoring' },
            { label: '전력관리', href: '/use-cases/power-management' },
            { label: '전력품질', href: '/use-cases/power-quality' },
            { label: '공장 에너지관리', href: '/use-cases/factory-energy' },
            { label: '에너지 최적화', href: '/use-cases/energy-optimization' },
            { label: '품질 예측', href: '/use-cases/quality-prediction' },
            { label: '사출 공정 모니터링', href: '/use-cases/injection-molding' },
            { label: 'ERP 연동', href: '/use-cases/erp-integration' },
          ],
        },
      ],
    },
    {
      label: '리소스',
      href: '/blog',
      groups: [
        {
          title: '리소스',
          items: [
            { label: '산업 AI', href: '/industrial-ai', icon: 'sparkle', desc: '업종을 가리지 않는 AI 활용법' },
            // 푸터에는 있는데 헤더에만 빠져 있었다. 페이지는 한국어로 있다.
            { label: '에너지관리시스템', href: '/energy-management', icon: 'gauge', desc: '전기 ⁠· 가스 ⁠· 스팀 ⁠· 용수 통합 관리' },
            // 2026-11-24 신설. 기존 MES 를 걷어내지 않고 그 위에 얹는 자리다.
            { label: '생산관리시스템', href: '/production-management', icon: 'gauge', desc: '생산 실적 ⁠· 설비 가동 ⁠· 품질 기록' },
            // 2026-11-23 블로그와 자료실을 /blog 한 장으로 합쳤다. 자료는 그 안의 종류 탭이다.
            { label: '리소스', href: '/blog', icon: 'folder-open', desc: '백서 ⁠· 현장 적용 사례 ⁠· 기술 노트' },
          ],
        },
      ],
    },
    {
      // 패널을 열어도 갈 수 있는 곳이 회사 소개 하나뿐이었다(나머지 셋은 '예정').
      // 한 장을 위해 패널을 여는 값을 못 해 단독 링크로 둔다.
      // 연혁 · 팀 · 채용 · 뉴스룸 페이지가 생기면 패널을 되살린다.
      // 문의는 헤더 우측 상시 버튼이 담당하고, 약관류는 푸터에 둔다.
      label: '회사 소개',
      href: '/company',
    },
  ],

  // 한국어와 같은 3축 구조(솔루션·리소스·회사). 영어 페이지가 없는 항목만 Soon 배지다.
  en: [
    {
      label: 'Product overview',
      href: '/en/why-refinery',
    },
    {
      label: 'Solutions',
      href: '/en#industries',
      groups: [
        {
          title: 'By industry',
          items: [
            { label: 'Energy & Utilities', href: '/en/industries/energy' },
            { label: 'Automotive & Mobility', href: '/en/industries/automotive' },
            { label: 'Electronics & Precision', href: '/en/industries/electronics' },
            { label: 'Steel & Materials', href: '/en/industries/steel' },
            { label: 'Chemicals & Materials', href: '/en/industries/chemicals' },
            { label: 'Machinery & Plant', href: '/en/industries/machinery' },
            { label: 'Food & Beverage', href: '/en/industries/food' },
          ],
        },
        {
          title: 'By challenge',
          items: [
            { label: 'Predictive maintenance', href: '/en/use-cases/predictive-maintenance' },
            { label: 'Sensor monitoring', href: '/en/use-cases/sensor-monitoring' },
            { label: 'Power management', href: '/en/use-cases/power-management' },
            { label: 'Power quality', href: '/en/use-cases/power-quality' },
            { label: 'Factory energy management', href: '/en/use-cases/factory-energy' },
            { label: 'Energy optimization', href: '/en/use-cases/energy-optimization' },
            { label: 'Quality prediction', href: '/en/use-cases/quality-prediction' },
            { label: 'Injection molding', href: '/en/use-cases/injection-molding' },
            { label: 'ERP integration', href: '/en/use-cases/erp-integration' },
          ],
        },
      ],
    },
    {
      label: 'Resources',
      href: '/en/blog',
      groups: [
        {
          title: 'Resources',
          items: [
            // 한국어와 같은 목록·순서다.
            { label: 'Industrial AI', href: '/en/industrial-ai', icon: 'sparkle', desc: 'AI that fits any industry' },
            { label: 'Energy management', href: '/en/energy-management', icon: 'gauge', desc: 'All utilities in one view' },
            { label: 'Production management', href: '/en/production-management', icon: 'gauge', desc: 'Output, run time and quality records' },
            { label: 'Resources', href: '/en/blog', icon: 'folder-open', desc: 'Whitepapers, case studies and field notes' },
          ],
        },
      ],
    },
    {
      label: 'About',
      href: '/en/company',
    },
  ],
};

/** 푸터 열 */
/** 약관 — 푸터 '약관' 칸과 메가메뉴 패널 하단 띠가 같은 목록을 쓴다.
 *  href 없는 '쿠키 설정'은 버튼으로 렌더돼 동의 배너를 다시 연다. */
export const legalLinks: Record<Lang, NavLink[]> = {
  ko: [
    { label: '개인정보처리방침', href: '/privacy' },
    { label: '이용약관', href: '/terms' },
    { label: '소프트웨어 사용권 계약', href: '/eula' },
    { label: '쿠키 정책', href: '/cookie-policy' },
    { label: '쿠키 설정' },
  ],
  // 약관은 법적 효력이 있어 전문 번역을 마친 문서부터 하나씩 영어판으로 연결한다.
  // 영어판이 아직 없는 문서는 한국어 원문으로 간다(없는 /en/* 경로는 404).
  // 영어판을 켤 때는 CookieConsent.astro의 영어 링크와 두 페이지의 hreflang(alternates)도 함께 바꾼다.
  en: [
    { label: 'Privacy Policy', href: '/en/privacy' },
    { label: 'Terms of Service', href: '/en/terms' },
    { label: 'Software License (EULA)', href: '/en/eula' },
    { label: 'Cookie Policy', href: '/en/cookie-policy' },
    { label: 'Cookie Settings' },
  ],
};

/* 칸 차례는 헤더와 다르다 — 헤더는 읽는 순서(제품 → 솔루션 → 리소스 → 회사)로
   세우고, 푸터는 다 둘러본 뒤 찾는 색인이라 링크가 많은 칸부터 둔다.
   ⚠️ 차례는 달라도 이름과 묶음은 헤더와 같아야 한다 — 같은 곳인지 알아보는
      근거가 그 둘이다. 헤더의 네 축(제품 · 솔루션 · 리소스 · 회사)이 모두
      푸터에 있어야 하고, 산업별 · 과제별은 헤더에서 한 묶음이라 붙여 둔다.
   ⚠️ '제품' 은 항목이 하나뿐이라 제 칸을 세우면 그 칸만 한 줄로 비어 보인다.
      리소스 위에 얹어 한 칸을 같이 쓴다(배열로 적으면 Footer 가 쌓아 준다). */
export const footerCols: Record<Lang, FooterColumn[]> = {
  ko: [
    {
      // 헤더 메가메뉴의 '산업별'과 같은 목록·순서다.
      title: '산업별',
      items: [
        { label: '에너지 ⁠· 유틸리티', href: '/industries/energy' },
        { label: '자동차 ⁠· 모빌리티', href: '/industries/automotive' },
        { label: '전자 ⁠· 정밀', href: '/industries/electronics' },
        { label: '철강 ⁠· 소재', href: '/industries/steel' },
        { label: '화학 ⁠· 소재', href: '/industries/chemicals' },
        { label: '기계 ⁠· 플랜트', href: '/industries/machinery' },
        { label: '식품 ⁠· 음료', href: '/industries/food' },
      ],
    },
    {
      // 헤더 메가메뉴의 '과제별'과 같은 목록·순서다.
      title: '과제별',
      items: [
        { label: '예지보전', href: '/use-cases/predictive-maintenance' },
        { label: '센서 모니터링', href: '/use-cases/sensor-monitoring' },
        { label: '전력관리', href: '/use-cases/power-management' },
        { label: '전력품질', href: '/use-cases/power-quality' },
        { label: '공장 에너지관리', href: '/use-cases/factory-energy' },
        { label: '에너지 최적화', href: '/use-cases/energy-optimization' },
        { label: '품질 예측', href: '/use-cases/quality-prediction' },
        { label: '사출 공정 모니터링', href: '/use-cases/injection-molding' },
        { label: 'ERP 연동', href: '/use-cases/erp-integration' },
      ],
    },
    [
      { title: '제품', items: [{ label: '제품 소개', href: '/why-refinery' }] },
      {
      title: '리소스',
      items: [
        { label: '산업 AI', href: '/industrial-ai' },
        { label: '에너지관리시스템', href: '/energy-management' },
        { label: '생산관리시스템', href: '/production-management' },
        { label: '리소스', href: '/blog' },
      ],
      },
    ],
    {
      title: '회사',
      items: [
        { label: '회사 소개', href: '/company' },
        { label: '문의하기', href: '/contact' },
      ],
    },
    {
      title: '약관',
      items: legalLinks.ko,
    },
  ],
  en: [
    {
      title: 'By industry',
      items: [
        { label: 'Energy & Utilities', href: '/en/industries/energy' },
        { label: 'Automotive & Mobility', href: '/en/industries/automotive' },
        { label: 'Electronics & Precision', href: '/en/industries/electronics' },
        { label: 'Steel & Materials', href: '/en/industries/steel' },
        { label: 'Chemicals & Materials', href: '/en/industries/chemicals' },
        { label: 'Machinery & Plant', href: '/en/industries/machinery' },
        { label: 'Food & Beverage', href: '/en/industries/food' },
      ],
    },
    {
      title: 'By challenge',
      items: [
        { label: 'Predictive maintenance', href: '/en/use-cases/predictive-maintenance' },
        { label: 'Sensor monitoring', href: '/en/use-cases/sensor-monitoring' },
        { label: 'Power management', href: '/en/use-cases/power-management' },
        { label: 'Power quality', href: '/en/use-cases/power-quality' },
        { label: 'Factory energy management', href: '/en/use-cases/factory-energy' },
        { label: 'Energy optimization', href: '/en/use-cases/energy-optimization' },
        { label: 'Quality prediction', href: '/en/use-cases/quality-prediction' },
        { label: 'Injection molding', href: '/en/use-cases/injection-molding' },
        { label: 'ERP integration', href: '/en/use-cases/erp-integration' },
      ],
    },
    [
      { title: 'Product', items: [{ label: 'Product overview', href: '/en/why-refinery' }] },
      {
      title: 'Resources',
      items: [
        // 한국어 푸터와 같은 목록·순서다.
        { label: 'Industrial AI', href: '/en/industrial-ai' },
        { label: 'Energy management', href: '/en/energy-management' },
        { label: 'Production management', href: '/en/production-management' },
        { label: 'Resources', href: '/en/blog' },
      ],
      },
    ],
    {
      title: 'Company',
      items: [
        { label: 'About', href: '/en/company' },
        { label: 'Contact', href: '/en/contact' },
      ],
    },
    {
      // 링크는 legalLinks.en — 영어판이 있는 문서만 /en/*로 간다.
      title: 'Legal',
      items: legalLinks.en,
    },
  ],
};

/** 헤더 우측 상시 CTA·접근성 라벨 */
export const navUi: Record<Lang, { cta: string; ctaHref: string; home: string; openMenu: string; tagline: string }> = {
  ko: { cta: '데모 신청하기', ctaHref: '/contact', home: 'Refinery 홈', openMenu: '메뉴 열기', tagline: 'Refining complexity<br>into pure insight' },
  en: { cta: 'Request a demo', ctaHref: '/en/contact', home: 'Refinery home', openMenu: 'Open menu', tagline: 'Refining complexity<br>into pure insight' },
};
