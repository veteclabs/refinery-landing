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
  /** 표지 밑색(hex). 사진 대신 단색 면을 깐다 — 자료마다 다른 색을 준다.
      밝은 회색 계열이다 — 인사이트 표지(어두운 먹색)와 명암으로 갈린다.
      데이터 통합 #EFF2F5 는 팔레트의 --bg-card 그대로이고, AI 에이전트 #E0E5EA 는
      그보다 한 단 내린 값이다. 자료가 늘면 같은 폭으로 한 단씩 더 내린다.
      ⚠️ 밝은 면이라 글자는 잉크색이 된다(cover-tone.ts 가 고른다). 라벨 박스 ·
         백서 히어로의 원판 빛도 data-tone 으로 밝은 면 쪽 값이 쓰인다.
      ⚠️ 백서 상세 표지(content/whitepapers/*.md 의 coverColor)와 같은 값을 쓴다 —
         카드에서 눌러 들어갔을 때 색이 끊기지 않아야 한다.
      글자색(흰색 / 잉크색)은 cover-tone.ts 가 대비를 재서 고른다. */
  coverColor: string;
  /** 표지를 채우는 그래픽. 백서 상세 표지와 같은 파일을 쓴다. */
  coverGraphic?: string;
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
      coverColor: '#EFF2F5',
    coverGraphic: '/img_cover-wp-data-integration.svg',
      cover: '데이터 통합',
    },
    {
      label: '근거를 들어 판단을 돕는 AI',
      desc: '출처 있는 답변과 온프레미스 배포, 도입 준비 순서',
      kind: '백서',
      href: '/whitepapers/ai-agent',
      coverColor: '#E0E5EA',
    coverGraphic: '/img_cover-wp-ai-agent.svg',
      cover: 'AI 에이전트',
    },
  ],
  en: [
    {
      label: 'Scattered data into one body of knowledge',
      desc: 'Pipes versus ontology, and the two paths to adoption',
      kind: 'Whitepaper',
      href: '/en/whitepapers/data-integration',
      coverColor: '#EFF2F5',
    coverGraphic: '/img_cover-wp-data-integration.svg',
      cover: 'Data integration',
    },
    {
      label: 'AI that helps decide, with the evidence shown',
      desc: 'Sourced answers, on-premises deployment, adoption steps',
      kind: 'Whitepaper',
      href: '/en/whitepapers/ai-agent',
      coverColor: '#E0E5EA',
    coverGraphic: '/img_cover-wp-ai-agent.svg',
      cover: 'AI agents',
    },
  ],
};
