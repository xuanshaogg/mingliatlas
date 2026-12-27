import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import KnowledgePage from "@/components/templates/KnowledgePage";
import { SIGN_FORECASTS_2027 } from "@/content/zodiac/forecast-2027-signs";
import { SOLAR_MONTHS_2027 } from "@/content/zodiac/forecast-2027-signs/shared";
import { relationships } from "@/content/zodiac/branch-facts";
import { allZodiacPages } from "@/content/zodiac/pages";
import { isIndexablePath } from "@/lib/content/indexing";
import { getZodiacYearDates } from "@/lib/zodiac/year-dates";

const pageFor = (slug: string) =>
  allZodiacPages.find((page) => page.path === `/chinese-zodiac/2027-forecast/${slug}`)!;

const markupOf = (path: string) =>
  renderToStaticMarkup(
    createElement(KnowledgePage, allZodiacPages.find((page) => page.path === path)!.data)
  );

function words(markup: string): string[] {
  return markup
    .replace(/<script[\s\S]*?<\/script>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .toLowerCase()
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean);
}

describe("per-sign 2027 forecast pages", () => {
  it("publishes one indexable page per sign, linked from the overview, hub, and animal page", () => {
    expect(SIGN_FORECASTS_2027).toHaveLength(12);
    const overview = markupOf("/chinese-zodiac/2027-forecast");
    const hub = markupOf("/chinese-zodiac");
    for (const { slug } of SIGN_FORECASTS_2027) {
      const href = `href="/chinese-zodiac/2027-forecast/${slug}"`;
      expect(isIndexablePath(`/chinese-zodiac/2027-forecast/${slug}`), slug).toBe(true);
      expect(overview, slug).toContain(href);
      expect(hub, slug).toContain(href);
      expect(markupOf(`/chinese-zodiac/${slug}`), slug).toContain(href);
    }
  });

  it("keeps titles and descriptions unique and within snippet length", () => {
    expect(new Set(SIGN_FORECASTS_2027.map((sign) => sign.title)).size).toBe(12);
    for (const sign of SIGN_FORECASTS_2027) {
      expect(sign.title.length, sign.slug).toBeLessThanOrEqual(60);
      expect(sign.description.length, sign.slug).toBeLessThanOrEqual(165);
    }
  });

  it("lists only real birth years of the sign, newest first", () => {
    const branches = "子丑寅卯辰巳午未申酉戌亥";
    SIGN_FORECASTS_2027.forEach((sign, index) => {
      const years = sign.birthYears.map(([year]) => year);
      expect(years, sign.slug).toEqual([...years].sort((a, b) => b - a));
      for (const year of years) {
        expect(getZodiacYearDates(year).ganZhi.charAt(1), `${sign.slug} ${year}`).toBe(
          branches[index]
        );
      }
    });
  });

  it("uses the solar months of the Ding-Wei year", () => {
    expect(SOLAR_MONTHS_2027.map((month) => month.ganZhi)).toEqual([
      "壬寅", "癸卯", "甲辰", "乙巳", "丙午", "丁未", "戊申", "己酉", "庚戌", "辛亥", "壬子", "癸丑",
    ]);
    expect(SOLAR_MONTHS_2027[0].start).toBe("2027-02-04");
    expect(SOLAR_MONTHS_2027[11]).toMatchObject({ start: "2028-01-06", end: "2028-02-03" });
  });

  it("covers every combination, triad, clash, and harm month in calendar order", () => {
    const order = SOLAR_MONTHS_2027.map((month) => month.animal);
    for (const sign of SIGN_FORECASTS_2027) {
      const months = sign.months.map(([animal]) => animal);
      const rel = relationships(sign.animal);
      expect(months, sign.slug).toEqual(
        expect.arrayContaining([rel.combination, ...rel.triadPartners, rel.clash, rel.harm])
      );
      expect(months, sign.slug).toEqual(
        [...months].sort((a, b) => order.indexOf(a) - order.indexOf(b))
      );
    }
  });

  it("does not reuse body copy between signs", () => {
    const shingles = SIGN_FORECASTS_2027.map((sign) => {
      const list = words(
        renderToStaticMarkup(
          createElement(
            "div",
            null,
            ...sign.sections.map((section, i) => createElement("div", { key: i }, section.content))
          )
        )
      );
      return new Set(list.map((_, i) => list.slice(i, i + 8).join(" ")).slice(0, -7));
    });
    shingles.forEach((a, i) =>
      shingles.slice(i + 1).forEach((b, j) => {
        const shared = [...a].filter((shingle) => b.has(shingle)).length;
        expect(
          shared / Math.min(a.size, b.size),
          `${SIGN_FORECASTS_2027[i].slug}/${SIGN_FORECASTS_2027[i + j + 1].slug}`
        ).toBeLessThan(0.02);
      })
    );
    for (const { slug } of SIGN_FORECASTS_2027) {
      expect(words(markupOf(pageFor(slug).path)).length, slug).toBeGreaterThan(1200);
    }
  });
});
