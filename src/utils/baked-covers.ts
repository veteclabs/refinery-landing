/**
 * 구워 둔 리소스 표지 목록.
 *
 * 목록 카드의 표지는 원래 HTML 로 조립한다(면 + 라벨 + 제목). 그러면 오른쪽
 * 클릭에 '이미지 저장' 이 아예 안 뜬다 — 저장할 이미지가 없기 때문이다.
 * 통으로 저장되게 하려고 표지를 한 장의 PNG 로 구워 두고, 여기 있는 글은
 * 조립 대신 그 그림을 건다.
 *
 * ⚠️ 문구나 표지 색을 고치면 다시 구워야 한다. 굽는 법:
 *      1. npm run dev
 *      2. /cover-bake 쪽을 띄운다(목록과 같은 바깥 구조로 표지만 세워 둔 쪽)
 *      3. scratchpad/bake.js 로 .bake-one 마다 clip 캡처 → public/resource-covers/
 *      4. 이 파일의 목록을 새로 맞춘다
 * ⚠️ 표지의 면색 · 무늬 · 심볼은 '.blog-list …' 처럼 바깥을 짚는 규칙으로
 *    걸린다. 굽기 쪽이 그 구조를 그대로 세우고 있어야 같은 모양이 나온다.
 */
export const BAKED_COVERS: Record<'ko' | 'en', readonly string[]> = {
  ko: ['ai-agent', 'data-integration', 'energy-optimization', 'industrial-data-best-practices', 'predictive-maintenance', 'quality-prediction', 'refinery-blog-start'],
  en: ['ai-agent', 'data-integration', 'energy-optimization', 'industrial-data-best-practices', 'predictive-maintenance', 'quality-prediction', 'refinery-blog-start'],
};

export const bakedCover = (lang: 'ko' | 'en', slug: string) =>
  BAKED_COVERS[lang]?.includes(slug) ? `/resource-covers/${lang}/${slug}.png` : null;
