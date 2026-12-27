const INDEXABLE_PATH_LIST = [
  "/",
  "/about",
  "/contact",
  "/tools",
  "/tools/bazi-calculator",
  "/tools/i-ching-oracle",
  "/tools/zodiac-compatibility",
  "/learn",
  "/learn/beginners-guide",
  "/learn/which-system",
  "/learn/resources",
  "/blog",
  "/blog/day-master-bazi-complete-guide",
  "/blog/chinese-zodiac-compatibility-chart",
  "/blog/i-ching-beginners-reading-guide",
  "/blog/ren-water-day-master",
  "/bazi",
  "/bazi/what-is-bazi",
  "/bazi/five-elements",
  "/bazi/heavenly-stems",
  "/bazi/earthly-branches",
  "/bazi/ten-gods",
  "/bazi/luck-pillars",
  // Added 2026-10-20 once the page became a full 24-term reference.
  "/bazi/glossary",
  "/chinese-zodiac",
  "/chinese-zodiac/rat",
  "/chinese-zodiac/tiger",
  "/chinese-zodiac/dragon",
  // Added 2026-11-17 with hand-written guides: current (2026) and next (2027) zodiac years.
  "/chinese-zodiac/horse",
  "/chinese-zodiac/goat",
  "/chinese-zodiac/2026-forecast",
  // Added 2026-11-17 with hand-written guides so all 12 signs are indexable before Lunar New Year 2027.
  "/chinese-zodiac/ox",
  "/chinese-zodiac/rabbit",
  "/chinese-zodiac/snake",
  "/chinese-zodiac/monkey",
  "/chinese-zodiac/rooster",
  "/chinese-zodiac/dog",
  "/chinese-zodiac/pig",
  // Added 2026-11-17 ahead of the 2027 Lunar New Year search season.
  "/chinese-zodiac/2027-forecast",
  // Added 2026-12-26: hand-written 2027 pages, one per sign.
  "/chinese-zodiac/2027-forecast/rat",
  "/chinese-zodiac/2027-forecast/ox",
  "/chinese-zodiac/2027-forecast/tiger",
  "/chinese-zodiac/2027-forecast/rabbit",
  "/chinese-zodiac/2027-forecast/dragon",
  "/chinese-zodiac/2027-forecast/snake",
  "/chinese-zodiac/2027-forecast/horse",
  "/chinese-zodiac/2027-forecast/goat",
  "/chinese-zodiac/2027-forecast/monkey",
  "/chinese-zodiac/2027-forecast/rooster",
  "/chinese-zodiac/2027-forecast/dog",
  "/chinese-zodiac/2027-forecast/pig",
  "/i-ching",
  "/i-ching/eight-trigrams",
  "/i-ching/how-to-cast",
  "/i-ching/sixty-four-hexagrams",
  "/i-ching/hexagram-1",
  "/i-ching/hexagram-2",
  "/i-ching/hexagram-29",
  "/i-ching/hexagram-30",
  "/i-ching/hexagram-63",
  "/i-ching/hexagram-64",
  "/feng-shui",
  "/ziwei",
] as const;

export const INDEXABLE_PATHS: readonly string[] = INDEXABLE_PATH_LIST;

// Cohort A was submitted on 2026-08-03 after the 2026-07-24 GSC coverage
// snapshot showed 27 sitemap URLs as "Discovered - currently not indexed".
// All seven URLs were confirmed indexed on 2026-08-07.
export const INDEXING_RECOVERY_COHORT_A_PATHS = [
  "/tools/bazi-calculator",
  "/bazi",
  "/bazi/what-is-bazi",
  "/bazi/five-elements",
  "/i-ching",
  "/tools/i-ching-oracle",
  "/chinese-zodiac",
] as const;

// Cohort B was submitted and all six URLs were confirmed indexed on
// 2026-08-07. Keep these paths stable and in the XML sitemap through the
// post-index observation window ending 2026-08-21.
export const INDEXING_RECOVERY_COHORT_B_PATHS = [
  "/tools/zodiac-compatibility",
  "/bazi/heavenly-stems",
  "/bazi/ten-gods",
  "/bazi/luck-pillars",
  "/feng-shui",
  "/ziwei",
] as const;

export const ACTIVE_INDEXING_RECOVERY_PATHS = INDEXING_RECOVERY_COHORT_B_PATHS;

// Backward-compatible operational name: it always points at the active cohort.
export const INDEXING_PRIORITY_PATHS = ACTIVE_INDEXING_RECOVERY_PATHS;

const indexablePathSet = new Set<string>(INDEXABLE_PATH_LIST);

function normalizePath(path: string): string {
  if (!path || path === "/") return "/";
  return path.endsWith("/") ? path.slice(0, -1) : path;
}

export function isIndexablePath(path: string): boolean {
  return indexablePathSet.has(normalizePath(path));
}

export function filterIndexablePages<T extends { href: string }>(pages: readonly T[]): T[] {
  return pages.filter((page) => isIndexablePath(page.href));
}
