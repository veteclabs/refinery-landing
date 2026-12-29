/**
 * 구워 둔 리소스 표지 목록.
 *
 * 목록 카드와 글 · 자료 상세의 표지는 원래 HTML 로 조립한다(면 + 라벨 + 제목).
 * 그러면 오른쪽 클릭에 '이미지 저장' 이 아예 안 뜬다 — 저장할 이미지가 없기
 * 때문이다. 표지를 한 장의 PNG 로 구워 두고 그 그림을 건다.
 *
 * 파일 이름은 refinery-<슬러그>-<언어>.png 다.
 *   refinery-  저장해 둔 사람 바탕화면에서 출처가 보인다
 *   <슬러그>    어떤 글의 표지인지 읽힌다(주소와 같은 말)
 *   -ko / -en  국문 · 영문을 같이 저장해도 덮어쓰지 않는다
 * ⚠️ 날짜나 번호(-v2)는 붙이지 않는다. 고칠 때마다 이름이 바뀌면 이미 저장해
 *    간 파일과 섞이고, 캐시는 배포 쪽이 처리한다.
 * ⚠️ 목록과 상세가 같은 파일을 쓴다 — 저장되는 이름이 어디서나 같다.
 *
 * ⚠️ 문구나 표지 색을 고치면 다시 구워야 한다. 굽는 법:
 *      1. npm run dev
 *      2. /cover-bake 쪽을 띄운다(목록과 같은 바깥 구조로 표지만 세워 둔 쪽)
 *      3. scratchpad/bake.js 로 .bake-one 마다 clip 캡처
 *      4. refinery-<슬러그>-<언어>.png 로 이름을 맞춰 public/resource-covers/ 에
 *      5. 이 파일의 목록을 새로 맞춘다
 * ⚠️ 표지의 면색 · 무늬 · 심볼은 '.blog-list …' 처럼 바깥을 짚는 규칙으로
 *    걸린다. 굽기 쪽이 그 구조를 그대로 세우고 있어야 같은 모양이 나온다.
 */
export const BAKED_COVERS: Record<'ko' | 'en', readonly string[]> = {
  ko: ['ai-agent', 'data-integration', 'energy-optimization', 'industrial-data-best-practices', 'predictive-maintenance', 'quality-prediction', 'refinery-blog-start'],
  en: ['ai-agent', 'data-integration', 'energy-optimization', 'industrial-data-best-practices', 'predictive-maintenance', 'quality-prediction', 'refinery-blog-start'],
};

export const bakedCover = (lang: 'ko' | 'en', slug: string) =>
  BAKED_COVERS[lang]?.includes(slug) ? `/resource-covers/refinery-${slug}-${lang}.png` : null;
