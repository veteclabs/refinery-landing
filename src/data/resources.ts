/**
 * 자료(백서 ⁠· 리포트 ⁠· 영상 ⁠· 키트). 리소스 목록(/blog · /en/blog)이 글과 한 판에 놓는다.
 *
 * ⚠️ 준비중 항목은 두지 않는다. 다섯 중 셋이 준비중이던 때 페이지 전체가 준비중으로
 *    읽혔다(2026-11-23 자료실에서 걷었다). 실제로 열리는 것만 적는다.
 * ⚠️ 리포트 초안(/reports/2026-industrial-data)은 여기 넣지 않는다 — 내용이 확정되기
 *    전까지 눌러 들어가지 못하게 한다. 페이지는 그대로 있고 URL 로는 열린다(noindex).
 */
import type { Lang } from '../utils/blog';

export type ResItem = {
  /** 카드 아래 대제목. 문장으로 쓴다. */
  label: string;
  /** 대제목 아래 한 줄. */
  desc: string;
  /** 종류 — 표지 왼쪽 위에 얹는다(백서 · 리포트 …). */
  kind: string;
  href: string;
  image: string;
  /** 원본 비율을 알려 주는 용도다. 표지는 히어로 캡처라 파일마다 값이 다르다. */
  imageW: number;
  imageH: number;
  /** 표지 위에 얹는 한 줄(명사구). 대제목은 문장이라 여기만 짧게 쓴다. */
  cover: string;
};

export const RESOURCES: Record<Lang, ResItem[]> = {
  ko: [
    {
      label: '흩어진 데이터를 하나의 지식으로',
      desc: '파이프 연결과 온톨로지의 차이, 두 가지 도입 경로',
      kind: '백서',
      href: '/whitepapers/data-integration',
      image: '/resources/data-integration.webp',
      imageW: 1400, imageH: 875,
      cover: '데이터 통합',
    },
    {
      label: '근거를 들어 판단을 돕는 AI',
      desc: '출처 있는 답변과 온프레미스 배포, 도입 준비 순서',
      kind: '백서',
      href: '/whitepapers/ai-agent',
      image: '/resources/ai-agent.webp',
      imageW: 1400, imageH: 875,
      cover: 'AI 에이전트',
    },
  ],
  en: [
    {
      label: 'Scattered data into one body of knowledge',
      desc: 'Pipes versus ontology, and the two paths to adoption',
      kind: 'Whitepaper',
      href: '/en/whitepapers/data-integration',
      image: '/resources/data-integration.webp',
      imageW: 1400, imageH: 875,
      cover: 'Data integration',
    },
    {
      label: 'AI that helps decide, with the evidence shown',
      desc: 'Sourced answers, on-premises deployment, adoption steps',
      kind: 'Whitepaper',
      href: '/en/whitepapers/ai-agent',
      image: '/resources/ai-agent.webp',
      imageW: 1400, imageH: 875,
      cover: 'AI agents',
    },
  ],
};
