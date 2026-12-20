import { describe, expect, it } from "vitest";
import sitemap from "@/app/sitemap";
import { allBaziPages } from "@/content/bazi/pages";
import { allBlogPosts } from "@/content/blog/posts";
import { allFengShuiPages } from "@/content/feng-shui/pages";
import { allIChingPages } from "@/content/i-ching/pages";
import { allLearnPages } from "@/content/learn/pages";
import { allZodiacPages } from "@/content/zodiac/pages";
import { allZiweiPages } from "@/content/ziwei/pages";
import {
  ACTIVE_INDEXING_RECOVERY_PATHS,
  INDEXABLE_PATHS,
  INDEXING_PRIORITY_PATHS,
  INDEXING_RECOVERY_COHORT_A_PATHS,
  INDEXING_RECOVERY_COHORT_B_PATHS,
  isIndexablePath,
} from "@/lib/content/indexing";
import { resolveCitationUrls } from "@/lib/content/citations";
import { publishedSitePages } from "@/lib/content/sitePages";
import { SITE } from "@/lib/constants";
import { buildKnowledgePageMetadata } from "@/lib/seo/metadata";
import nextConfig from "../../next.config";

const contentPages = [
  ...allBaziPages,
  ...allBlogPosts,
  ...allFengShuiPages,
  ...allIChingPages,
  ...allLearnPages,
  ...allZodiacPages,
  ...allZiweiPages,
];

function wordCount(value: string): number {
  return value.trim().split(/\s+/).filter(Boolean).length;
}

describe("indexing policy", () => {
  it("keeps the indexable registry unique and backed by published routes", () => {
    const publishedPaths = new Set(publishedSitePages.map((page) => page.href));
    expect(INDEXABLE_PATHS).toHaveLength(51);
    expect(new Set(INDEXABLE_PATHS).size).toBe(INDEXABLE_PATHS.length);
    for (const path of INDEXABLE_PATHS) expect(publishedPaths.has(path), path).toBe(true);
  });

  it("limits the XML sitemap to the quality-approved registry", () => {
    const sitemapPaths = sitemap().map((entry) => new URL(entry.url).pathname);
    expect(new Set(sitemapPaths)).toEqual(new Set(INDEXABLE_PATHS));
    expect(sitemapPaths.length).toBeLessThan(publishedSitePages.length / 2);
  });

  it("keeps the first indexing-recovery cohort approved and in the sitemap", () => {
    const sitemapPaths = new Set(sitemap().map((entry) => new URL(entry.url).pathname));

    expect(INDEXING_RECOVERY_COHORT_A_PATHS).toHaveLength(7);
    for (const path of INDEXING_RECOVERY_COHORT_A_PATHS) {
      expect(isIndexablePath(path), path).toBe(true);
      expect(sitemapPaths.has(path), path).toBe(true);
    }
  });

  it("keeps the active second recovery cohort approved and in the sitemap", () => {
    const sitemapPaths = new Set(sitemap().map((entry) => new URL(entry.url).pathname));

    expect(INDEXING_RECOVERY_COHORT_B_PATHS).toHaveLength(6);
    expect(ACTIVE_INDEXING_RECOVERY_PATHS).toBe(INDEXING_RECOVERY_COHORT_B_PATHS);
    expect(INDEXING_PRIORITY_PATHS).toBe(ACTIVE_INDEXING_RECOVERY_PATHS);
    for (const path of ACTIVE_INDEXING_RECOVERY_PATHS) {
      expect(isIndexablePath(path), path).toBe(true);
      expect(sitemapPaths.has(path), path).toBe(true);
    }
  });

  it("keeps recovery cohorts distinct and excludes already-indexed audit controls", () => {
    const cohortA = new Set<string>(INDEXING_RECOVERY_COHORT_A_PATHS);
    const allRecoveryPaths = [
      ...INDEXING_RECOVERY_COHORT_A_PATHS,
      ...INDEXING_RECOVERY_COHORT_B_PATHS,
    ];

    expect(new Set(allRecoveryPaths).size).toBe(allRecoveryPaths.length);
    expect(INDEXING_RECOVERY_COHORT_B_PATHS.every((path) => !cohortA.has(path))).toBe(true);
    expect(allRecoveryPaths).not.toContain("/bazi/earthly-branches");
  });

  it("keeps high-opportunity pages indexable and utility pages out", () => {
    for (const path of [
      "/chinese-zodiac/dragon",
      "/blog/day-master-bazi-complete-guide",
      "/blog/chinese-zodiac-compatibility-chart",
      "/tools/bazi-calculator",
      "/learn",
      "/learn/beginners-guide",
      "/learn/which-system",
      "/learn/resources",
    ]) {
      expect(isIndexablePath(path), path).toBe(true);
    }

    for (const path of [
      "/search",
      "/subscribe",
      "/sitemap",
      "/blog/what-is-bazi",
      "/blog/how-to-read-a-bazi-chart",
      "/chinese-zodiac/compatibility",
      "/learn/chinese-vs-western-astrology",
      "/learn/common-misconceptions",
      "/privacy",
      "/terms",
      "/ziwei/four-transformations",
      "/ziwei/major-stars/jumen",
    ]) {
      expect(isIndexablePath(path), path).toBe(false);
    }
  });

  it("keeps high-impression search snippets aligned with observed queries", () => {
    const dragon = allZodiacPages.find((page) => page.path === "/chinese-zodiac/dragon");
    const dayMaster = allBlogPosts.find(
      (page) => page.path === "/blog/day-master-bazi-complete-guide"
    );
    const compatibility = allBlogPosts.find(
      (page) => page.path === "/blog/chinese-zodiac-compatibility-chart"
    );

    expect(dragon?.title).toBe("Year of the Dragon Years List (1940–2036) & Exact Dates");
    expect(dragon?.description).toMatch(/^Every Dragon year from 1940 to 2036 with exact Lunar New Year/);
    expect(dragon?.data.directAnswer).toMatch(
      /^Dragon years are 1940, 1952, 1964, 1976, 1988, 2000, 2012, and 2024;/
    );
    expect(dragon?.data.schema.dateModified).toBe("2026-12-20");

    const horse = allZodiacPages.find((page) => page.path === "/chinese-zodiac/horse");
    expect(horse?.title).toBe(
      "Year of the Horse Years List (1942–2038): Fire Horse Dates & 2027 Ages"
    );
    expect(horse?.description).toContain("2026–2027 ages");
    expect(horse?.data.schema.dateModified).toBe("2026-12-20");

    const forecast2027 = allZodiacPages.find(
      (page) => page.path === "/chinese-zodiac/2027-forecast"
    );
    expect(forecast2027?.title).toBe(
      "2027 Chinese Zodiac Forecast: Year of the Fire Goat (All 12 Signs)"
    );
    expect(forecast2027?.data.schema.dateModified).toBe("2026-12-20");
    expect(forecast2027?.data.cta.placement).toBe("after-first-section");

    const monkey = allZodiacPages.find((page) => page.path === "/chinese-zodiac/monkey");
    expect(monkey?.title).toBe("Year of the Monkey Years List (1932–2028): Exact Dates & Ages");
    expect(monkey?.description).toMatch(/^Every Year of the Monkey from 1932 to 2028/);

    const rooster = allZodiacPages.find((page) => page.path === "/chinese-zodiac/rooster");
    expect(rooster?.title).toBe("Year of the Rooster Years List (1933–2029): Exact Dates & Ages");
    expect(rooster?.description).toMatch(/^Every Year of the Rooster from 1933 to 2029/);

    const ziwei = allZiweiPages.find((page) => page.path === "/ziwei");
    expect(ziwei?.title).toBe("Ziwei Doushu: Purple Star Astrology Guide");

    expect(dayMaster?.title).toBe("Bazi Day Master Is the Day Stem: Meaning & Sources");
    expect(dayMaster?.data.directAnswer).toMatch(
      /^Yes\. In Bazi, the Day Master is the heavenly stem/
    );
    expect(dayMaster?.data.schema.dateModified).toBe("2026-08-07");

    expect(compatibility?.title).toBe("Chinese Zodiac Compatibility Chart: Best Matches, Triads & Clashes");
    expect(compatibility?.data.schema.dateModified).toBe("2026-08-07");
  });

  it("marks non-approved knowledge pages noindex while preserving follow", () => {
    const metadata = buildKnowledgePageMetadata({
      title: "Thin draft",
      description: "Draft page retained for readers.",
      path: "/ziwei/major-stars/jumen",
      data: { schema: { url: `${SITE.url}/ziwei/major-stars/jumen` } },
    });

    expect(metadata.robots).toMatchObject({
      index: false,
      follow: true,
      googleBot: { index: false, follow: true },
    });
  });

  it("maps named zodiac bibliography to relevant source records", () => {
    const citations = resolveCitationUrls<{ label: string; url?: string }>([
      { label: "Martin Palmer, T'ung Shu: The Ancient Chinese Almanac (1986)" },
      { label: "Wolfram Eberhard, A Dictionary of Chinese Symbols (1986)" },
    ]);

    expect(
      citations.every((citation) => citation.url?.startsWith("https://books.google.com/"))
    ).toBe(true);
  });

  it("permanently consolidates the duplicate What Is Bazi article", async () => {
    const redirects = await nextConfig.redirects?.();
    expect(redirects).toEqual(
      expect.arrayContaining([
        {
          source: "/blog/what-is-bazi",
          destination: `${SITE.url}/bazi/what-is-bazi`,
          permanent: true,
        },
        {
          source: "/chinese-zodiac/compatibility",
          destination: `${SITE.url}/blog/chinese-zodiac-compatibility-chart`,
          permanent: true,
        },
      ])
    );
  });

  it("enforces core answer and evidence signals for approved content", () => {
    const approvedContent = contentPages.filter((page) => isIndexablePath(page.path));
    expect(approvedContent.length).toBeGreaterThan(25);

    for (const page of approvedContent) {
      expect(wordCount(page.data.directAnswer), page.path).toBeGreaterThanOrEqual(30);
      expect(wordCount(page.data.directAnswer), page.path).toBeLessThanOrEqual(95);
      expect(page.data.sections.length, page.path).toBeGreaterThanOrEqual(3);
      expect(page.data.faqs.length, page.path).toBeGreaterThanOrEqual(3);
      expect(page.data.citations.length, page.path).toBeGreaterThanOrEqual(2);
      expect(
        resolveCitationUrls(page.data.citations).some((citation) => Boolean(citation.url)),
        page.path
      ).toBe(true);
    }
  });
});
