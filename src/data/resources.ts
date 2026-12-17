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
  /** 종류 — 표지에 얹는 라벨. 목록 탭 이름과 같은 말을 쓴다(지금은 '자료'). */
  kind: string;
  /** 발행일(YYYY-MM-DD). 카드 아래 날짜 줄에 쓴다 — 글 카드와 같은 자리다.
      ⚠️ 상세의 pubDate(content/whitepapers/*.md)와 같은 값을 쓴다. */
  date: string;
  href: string;
  /** 표지 밑색(hex). 사진 대신 단색 면을 깐다 — 자료마다 다른 색을 준다.
      밝은 회색 계열이다 — 인사이트 표지(어두운 먹색)와 명암으로 갈린다.
      데이터 통합 #EFF2F5 는 팔레트의 --bg-card 그대로이고, AI 에이전트 #EFF2F5 는
      그보다 한 단 내린 값이다. 자료가 늘면 같은 폭으로 한 단씩 더 내린다.
      ⚠️ 밝은 면이라 글자는 잉크색이 된다(cover-tone.ts 가 고른다). 라벨 박스 ·
         백서 히어로의 원판 빛도 data-tone 으로 밝은 면 쪽 값이 쓰인다.
      ⚠️ 백서 상세 표지(content/whitepapers/*.md 의 coverColor)와 같은 값을 쓴다 —
         카드에서 눌러 들어갔을 때 색이 끊기지 않아야 한다.
      글자색(흰색 / 잉크색)은 cover-tone.ts 가 대비를 재서 고른다.
      ⚠️ 자료끼리는 같은 톤이다. 전에는 두 장을 한 단 떼어 놓았는데(EFF2F5 / E0E5EA)
         표지 그래픽이 같은 팔레트라 톤까지 다르면 한 벌로 안 읽혔다. */
  coverColor: string;
  /** 표지 오른쪽 그래픽. 백서 상세 표지와 같은 파일을 쓴다. */
  coverGraphic?: string;
  /** 그래픽의 폭 · 왼쪽 자리(cqw). 그림마다 여백이 달라 한 값으로 묶이지 않는다 —
      내용의 가로 가운데가 오른쪽 칸(구분선 42 ~ 테두리 95.8)의 가운데 68.9cqw 에
      서도록 낱개로 잡는다. */
  coverGraphicW?: number;
  coverGraphicX?: number;
  /** 그림 안 내용의 세로 가운데(0~1). 그림마다 달라 세로 정렬에 쓴다. */
  coverGraphicCy?: number;
  /** 표지 안 대제목. 카드 아래 대제목(label)과 같은 말이고 <br>로 줄만 나눈다 —
      인사이트 표지가 글 제목을 그대로 싣는 것과 같다. */
  cover: string;
  /** 종류 라벨 옆에 서는 주제. 국문 표지에도 영문으로 적는다 —
      그래픽 쪽에 놓이는 꼬리표라 한글보다 짧고 결이 맞는다.
      'AI Agent' 는 브랜드 라벨 표기 그대로다(「AI 에이전트」의 영문 라벨). */
  coverTopic?: string;
};

export const RESOURCES: Record<Lang, ResItem[]> = {
  ko: [
    {
      label: '흩어진 현장 데이터를 하나의 지식으로 엮는 두 가지 길',
      desc: '파이프 연결과 온톨로지의 차이, 두 가지 도입 경로',
      kind: '자료',
      date: '2026-07-31',
      href: '/whitepapers/data-integration',
      coverColor: '#EFF2F5',
    coverGraphic: '/img_cover-wp-data-integration.svg',
    coverGraphicCy: 0.536,
    coverGraphicW: 74.1,
    coverGraphicX: 17.8,
      cover: '흩어진 데이터를<br>하나의 지식으로',
      coverTopic: 'Data Integration',
    },
    {
      label: '근거를 들어 판단을 돕는 산업 AI 에이전트는 무엇이 다른가',
      desc: '출처 있는 답변과 온프레미스 배포, 도입 준비 순서',
      kind: '자료',
      date: '2026-07-31',
      href: '/whitepapers/ai-agent',
      coverColor: '#EFF2F5',
    coverGraphic: '/img_cover-wp-ai-agent.svg',
    coverGraphicCy: 0.6,
    coverGraphicW: 62.8,
    coverGraphicX: 29.7,
      cover: '근거를 들어 판단을<br>돕는 산업 AI',
      coverTopic: 'AI Agent',
    },
  ],
  en: [
    {
      label: 'Two ways to weave scattered field data into one body of knowledge',
      desc: 'Pipes versus ontology, and the two paths to adoption',
      kind: 'Paper',
      date: '2026-07-31',
      href: '/en/whitepapers/data-integration',
      coverColor: '#EFF2F5',
    coverGraphic: '/img_cover-wp-data-integration.svg',
    coverGraphicCy: 0.536,
    coverGraphicW: 74.1,
    coverGraphicX: 17.8,
      cover: 'Scattered data into<br>one body of knowledge',
      coverTopic: 'Data Integration',
    },
    {
      label: 'What sets an industrial AI agent apart from a chatbot',
      desc: 'Sourced answers, on-premises deployment, adoption steps',
      kind: 'Paper',
      date: '2026-07-31',
      href: '/en/whitepapers/ai-agent',
      coverColor: '#EFF2F5',
    coverGraphic: '/img_cover-wp-ai-agent.svg',
    coverGraphicCy: 0.6,
    coverGraphicW: 62.8,
    coverGraphicX: 29.7,
      cover: 'AI that helps you decide,<br>with the evidence shown',
      coverTopic: 'AI Agent',
    },
  ],
};
