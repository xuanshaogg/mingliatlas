import type { ReactNode } from "react";
import Link from "next/link";
import type { KnowledgePageProps } from "@/components/templates/KnowledgePage";
import type { FAQ } from "@/components/shared/FAQSection";
import { Solar } from "lunar-typescript";
import { formatLongDate, formatShortDate, getZodiacYearDates } from "@/lib/zodiac/year-dates";
import { BRANCH_ORDER, relationships } from "../branch-facts";

// Shared pieces for the twelve per-sign 2027 pages. Only dates, pillars, ages
// and branch relations are generated here; every note is written per sign.

export const linkClass =
  "text-brand-primary underline decoration-brand-primary/30 dark:text-gold-300";

const y2027 = getZodiacYearDates(2027);
export const LNY = formatLongDate(y2027.lunarNewYear);
export const LAST_DAY = formatLongDate(y2027.lastDay);
export const LI_CHUN = formatLongDate(y2027.liChun);
export const NEXT_LNY = formatLongDate(getZodiacYearDates(2028).lunarNewYear);

export interface SignForecast {
  slug: string;
  animal: string;
  title: string;
  description: string;
  subtitle: string;
  directAnswer: string;
  stats: KnowledgePageProps["stats"];
  /** Sign-specific sections, shown before the birth-year and month tables. */
  sections: Array<{ heading: string; content: ReactNode }>;
  birthYearsIntro: ReactNode;
  /** Newest first: [birth year, note]. */
  birthYears: Array<[number, string]>;
  monthsIntro: ReactNode;
  /** [animal of the solar month, note], in calendar order. */
  months: Array<[string, string]>;
  faqs: FAQ[];
}

export function A({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link href={to} className={linkClass}>
      {children}
    </Link>
  );
}

/** Link to another animal's guide. */
export function Sign({ slug, children }: { slug: string; children: ReactNode }) {
  return <A to={`/chinese-zodiac/${slug}`}>{children}</A>;
}

// Solar months of the Ding-Wei year: each starts at a Jie term (China Standard Time).
const JIE = ["立春", "惊蛰", "清明", "立夏", "芒种", "小暑", "立秋", "白露", "寒露", "立冬", "大雪", "小寒"];

interface SolarMonth {
  animal: string;
  ganZhi: string;
  pinyin: string;
  start: string;
  end: string;
}

function buildSolarMonths(): SolarMonth[] {
  // A day inside each solar month; the preceding Jie is that month's start.
  const starts: Array<{ ymd: string; ganZhi: string }> = [];
  let cursor = Solar.fromYmd(2027, 2, 1);
  while (starts.length < 13) {
    const jie = cursor.getLunar().getNextJie();
    const solar = jie.getSolar();
    const inside = solar.next(2);
    starts.push({ ymd: solar.toYmd(), ganZhi: inside.getLunar().getMonthInGanZhiExact() });
    if (starts.length <= 12 && jie.getName() !== JIE[starts.length - 1]) {
      throw new Error(`Unexpected solar term ${jie.getName()}`);
    }
    cursor = inside;
  }
  return starts.slice(0, 12).map(({ ymd, ganZhi }, index) => {
    const branch = BRANCH_ORDER.find((candidate) => candidate.chinese === ganZhi.charAt(1))!;
    const [y, m, day] = starts[index + 1].ymd.split("-").map(Number);
    return {
      animal: branch.animal,
      ganZhi,
      pinyin: branch.pinyin,
      start: ymd,
      end: Solar.fromYmd(y, m, day).next(-1).toYmd(),
    };
  });
}

export const SOLAR_MONTHS_2027 = buildSolarMonths();

const PUNISHMENT_GROUPS = [
  ["Rat", "Rabbit"],
  ["Tiger", "Snake", "Monkey"],
  ["Ox", "Dog", "Goat"],
];
const SELF_PUNISHING = ["Dragon", "Horse", "Rooster", "Pig"];
const SEASONS: Array<[string, string[]]> = [
  ["Wood", ["Tiger", "Rabbit", "Dragon"]],
  ["Fire", ["Snake", "Horse", "Goat"]],
  ["Metal", ["Monkey", "Rooster", "Dog"]],
  ["Water", ["Pig", "Rat", "Ox"]],
];

/** Every traditional relation between a sign and a month branch, as a short label. */
export function monthRelation(animal: string, month: string): string {
  if (animal === month) {
    return SELF_PUNISHING.includes(animal) ? "Own branch, self-punishment" : "Own branch";
  }
  const rel = relationships(animal);
  const labels: string[] = [];
  if (rel.combination === month) labels.push("Six combination");
  if (rel.triadPartners.includes(month)) labels.push(`${rel.triad.element} triad`);
  if (rel.clash === month) labels.push("Clash");
  if (rel.harm === month) labels.push("Six harm");
  if (PUNISHMENT_GROUPS.some((group) => group.includes(animal) && group.includes(month))) {
    labels.push("Punishment");
  }
  const season = SEASONS.find(([, group]) => group.includes(animal) && group.includes(month));
  if (!labels.length && season) labels.push(`${season[0]} seasonal group`);
  if (!labels.length) throw new Error(`${animal} has no listed relation to ${month}`);
  return labels.join(" + ").replace(/\+ (\w)/g, (_, c: string) => `+ ${c.toLowerCase()}`);
}

function BirthYearTable({ sign }: { sign: SignForecast }) {
  return (
    <div
      className="overflow-x-auto"
      role="region"
      aria-label={`${sign.animal} 2027 notes by birth year`}
      tabIndex={0}
    >
      <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
        <caption className="text-left">
          {sign.animal} birth years, age reached on the 2027 birthday, and how each year pillar meets
          Ding-Wei
        </caption>
        <thead>
          <tr className="border-ink-300 border-b dark:border-white/20">
            <th scope="col" className="py-3 pr-4">Zodiac year</th>
            <th scope="col" className="py-3 pr-4">Type</th>
            <th scope="col" className="py-3 pr-4">Turns</th>
            <th scope="col" className="py-3">2027 note</th>
          </tr>
        </thead>
        <tbody className="divide-ink-200 divide-y dark:divide-white/10">
          {sign.birthYears.map(([year, note]) => {
            const dates = getZodiacYearDates(year);
            return (
              <tr key={year}>
                <th scope="row" className="py-3 pr-4 align-top font-normal">
                  <strong>{year}</strong>
                  <span className="text-ink-600 dark:text-ink-300 block text-xs">
                    from {formatShortDate(dates.lunarNewYear)}
                  </span>
                </th>
                <td className="py-3 pr-4 align-top">
                  {dates.element} {sign.animal}
                  <span className="text-ink-600 dark:text-ink-300 block text-xs">
                    {dates.pinyin} {dates.ganZhi}
                  </span>
                </td>
                <td className="py-3 pr-4 align-top">{2027 - year}</td>
                <td className="py-3 align-top">{note}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function MonthTable({ sign }: { sign: SignForecast }) {
  return (
    <div
      className="overflow-x-auto"
      role="region"
      aria-label={`${sign.animal} key months in 2027`}
      tabIndex={0}
    >
      <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
        <caption className="text-left">
          Solar months that meet the {sign.animal} branch directly (dates in China Standard Time)
        </caption>
        <thead>
          <tr className="border-ink-300 border-b dark:border-white/20">
            <th scope="col" className="py-3 pr-4">Dates</th>
            <th scope="col" className="py-3 pr-4">Month</th>
            <th scope="col" className="py-3 pr-4">Relation to {sign.animal}</th>
            <th scope="col" className="py-3">How to use it</th>
          </tr>
        </thead>
        <tbody className="divide-ink-200 divide-y dark:divide-white/10">
          {sign.months.map(([animal, note]) => {
            const month = SOLAR_MONTHS_2027.find((candidate) => candidate.animal === animal)!;
            return (
              <tr key={animal}>
                <th scope="row" className="py-3 pr-4 align-top font-normal">
                  {formatShortDate(month.start)} – {formatShortDate(month.end)}
                </th>
                <td className="py-3 pr-4 align-top">
                  {animal}
                  <span className="text-ink-600 dark:text-ink-300 block text-xs">
                    {month.ganZhi}
                  </span>
                </td>
                <td className="py-3 pr-4 align-top">{monthRelation(sign.animal, animal)}</td>
                <td className="py-3 align-top">{note}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export function signSections(sign: SignForecast): KnowledgePageProps["sections"] {
  return [
    ...sign.sections,
    {
      heading: `${sign.animal} 2027 forecast by birth year`,
      content: (
        <>
          {sign.birthYearsIntro}
          <BirthYearTable sign={sign} />
        </>
      ),
    },
    {
      heading: `Key months for the ${sign.animal} in 2027`,
      content: (
        <>
          {sign.monthsIntro}
          <MonthTable sign={sign} />
        </>
      ),
    },
  ];
}
