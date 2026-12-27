import { Fragment } from "react";
import Link from "next/link";
import type { KnowledgePageProps } from "@/components/templates/KnowledgePage";
import type { FAQ } from "@/components/shared/FAQSection";
import ZodiacYearDatesTable from "@/components/shared/ZodiacYearDatesTable";
import { branchFacts, hiddenStemsText, relationTo, relationships } from "./branch-facts";
import {
  AgeTable,
  horseGoatDateModifiedBySlug,
  horseGoatDescriptionOverrides,
  horseGoatDirectAnswerOverrides,
  horseGoatFaqs,
  horseGoatSections,
  horseGoatTitleOverrides,
} from "./horse-goat-guides";
import { forecast2027DirectAnswer, forecast2027Faqs, forecast2027Sections } from "./forecast-2027";
import { SIGN_FORECASTS_2027, signSections, type SignForecast } from "./forecast-2027-signs";
import {
  sevenAnimalDateModified,
  sevenAnimalDescriptionOverrides,
  sevenAnimalDirectAnswerOverrides,
  sevenAnimalFaqs,
  sevenAnimalSections,
  sevenAnimalTitleOverrides,
  SEVEN_ANIMAL_SLUGS,
} from "./seven-animal-guides";
import { SITE } from "@/lib/constants";
import {
  describeZodiacYearSpan,
  formatLongDate,
  getZodiacYearDates,
} from "@/lib/zodiac/year-dates";

const linkClass = "text-brand-primary underline decoration-brand-primary/30 dark:text-gold-300";

interface ZodiacAnimal {
  slug: string;
  name: string;
  rank: string;
  branch: string;
  element: string;
  polarity: string;
  traits: string;
  years: string;
  compatible: string;
  challenging: string;
  datePublished?: string;
  dateModified?: string;
}

export interface ZodiacContentPage {
  slug: string;
  path: string;
  title: string;
  description: string;
  data: KnowledgePageProps;
}

const animals: ZodiacAnimal[] = [
  {
    slug: "rat",
    datePublished: "2025-11-08",
    dateModified: "2026-01-20",
    name: "Rat",
    rank: "1st",
    branch: "Zi",
    element: "Water",
    polarity: "Yang",
    traits: "quick-minded, adaptable, and resourceful",
    years: "1948, 1960, 1972, 1984, 1996, 2008, 2020",
    compatible: "Ox, Dragon, Monkey",
    challenging: "Horse, Goat",
  },
  {
    slug: "ox",
    datePublished: "2025-11-12",
    dateModified: "2026-01-22",
    name: "Ox",
    rank: "2nd",
    branch: "Chou",
    element: "Earth",
    polarity: "Yin",
    traits: "steady, patient, and dependable",
    years: "1949, 1961, 1973, 1985, 1997, 2009, 2021",
    compatible: "Rat, Snake, Rooster",
    challenging: "Goat, Horse",
  },
  {
    slug: "tiger",
    datePublished: "2025-11-16",
    dateModified: "2026-01-24",
    name: "Tiger",
    rank: "3rd",
    branch: "Yin",
    element: "Wood",
    polarity: "Yang",
    traits: "bold, protective, and independent",
    years: "1950, 1962, 1974, 1986, 1998, 2010, 2022",
    compatible: "Horse, Dog, Pig",
    challenging: "Monkey, Snake",
  },
  {
    slug: "rabbit",
    datePublished: "2025-11-20",
    dateModified: "2026-01-26",
    name: "Rabbit",
    rank: "4th",
    branch: "Mao",
    element: "Wood",
    polarity: "Yin",
    traits: "graceful, diplomatic, and observant",
    years: "1951, 1963, 1975, 1987, 1999, 2011, 2023",
    compatible: "Goat, Pig, Dog",
    challenging: "Rooster, Dragon",
  },
  {
    slug: "dragon",
    datePublished: "2025-11-24",
    dateModified: "2026-07-12",
    name: "Dragon",
    rank: "5th",
    branch: "Chen",
    element: "Earth",
    polarity: "Yang",
    traits: "charismatic, ambitious, and visionary",
    years: "1940, 1952, 1964, 1976, 1988, 2000, 2012, 2024, 2036",
    compatible: "Rat, Monkey, Rooster",
    challenging: "Dog, Rabbit",
  },
  {
    slug: "snake",
    datePublished: "2025-11-28",
    dateModified: "2026-01-30",
    name: "Snake",
    rank: "6th",
    branch: "Si",
    element: "Fire",
    polarity: "Yin",
    traits: "strategic, intuitive, and refined",
    years: "1953, 1965, 1977, 1989, 2001, 2013, 2025",
    compatible: "Ox, Rooster, Monkey",
    challenging: "Pig, Tiger",
  },
  {
    slug: "horse",
    datePublished: "2025-12-02",
    dateModified: "2026-07-12",
    name: "Horse",
    rank: "7th",
    branch: "Wu",
    element: "Fire",
    polarity: "Yang",
    traits: "energetic, expressive, and freedom-loving",
    years: "1954, 1966, 1978, 1990, 2002, 2014, 2026",
    compatible: "Tiger, Dog, Goat",
    challenging: "Rat, Ox",
  },
  {
    slug: "goat",
    datePublished: "2025-12-06",
    dateModified: "2026-02-03",
    name: "Goat",
    rank: "8th",
    branch: "Wei",
    element: "Earth",
    polarity: "Yin",
    traits: "creative, gentle, and community-minded",
    years: "1955, 1967, 1979, 1991, 2003, 2015, 2027",
    compatible: "Rabbit, Horse, Pig",
    challenging: "Ox, Rat",
  },
  {
    slug: "monkey",
    datePublished: "2025-12-10",
    dateModified: "2026-02-05",
    name: "Monkey",
    rank: "9th",
    branch: "Shen",
    element: "Metal",
    polarity: "Yang",
    traits: "inventive, witty, and versatile",
    years: "1956, 1968, 1980, 1992, 2004, 2016, 2028",
    compatible: "Rat, Dragon, Snake",
    challenging: "Tiger, Pig",
  },
  {
    slug: "rooster",
    datePublished: "2025-12-14",
    dateModified: "2026-02-07",
    name: "Rooster",
    rank: "10th",
    branch: "You",
    element: "Metal",
    polarity: "Yin",
    traits: "precise, honest, and disciplined",
    years: "1957, 1969, 1981, 1993, 2005, 2017, 2029",
    compatible: "Ox, Snake, Dragon",
    challenging: "Rabbit, Dog",
  },
  {
    slug: "dog",
    datePublished: "2025-12-18",
    dateModified: "2026-02-09",
    name: "Dog",
    rank: "11th",
    branch: "Xu",
    element: "Earth",
    polarity: "Yang",
    traits: "loyal, fair-minded, and protective",
    years: "1958, 1970, 1982, 1994, 2006, 2018, 2030",
    compatible: "Tiger, Rabbit, Horse",
    challenging: "Dragon, Rooster",
  },
  {
    slug: "pig",
    datePublished: "2025-12-22",
    dateModified: "2026-02-11",
    name: "Pig",
    rank: "12th",
    branch: "Hai",
    element: "Water",
    polarity: "Yin",
    traits: "generous, sincere, and comfort-seeking",
    years: "1959, 1971, 1983, 1995, 2007, 2019, 2031",
    compatible: "Rabbit, Goat, Tiger",
    challenging: "Snake, Monkey",
  },
];

function animalLink(animal: ZodiacAnimal) {
  return {
    title: `Year of the ${animal.name}`,
    href: `/chinese-zodiac/${animal.slug}`,
    description: `Explore ${animal.name} personality, compatibility, years, and 2026 themes.`,
  };
}

const zodiacLinks = animals.map(animalLink);

const indexingRecoveryLinks = [
  {
    title: "2027 Chinese Zodiac Forecast",
    href: "/chinese-zodiac/2027-forecast",
    description: "Fire Goat year dates and notes for all 12 animal signs.",
  },
  {
    title: "2026 Chinese Zodiac Forecast",
    href: "/chinese-zodiac/2026-forecast",
    description: "Read the Fire Horse year context for all 12 animal signs.",
  },
  {
    title: "Chinese Zodiac Overview",
    href: "/chinese-zodiac",
    description: "Return to the 12-animal cycle, elements, and year boundaries.",
  },
];

// Sibling links spread internal link equity across all 12 animal pages
// (prev + next in the 12-year cycle) instead of pointing only at the first
// three signs. Improves crawl depth and ranking for high-impression pages
// such as /chinese-zodiac/dragon.
function siblingAnimalLinks(animal: ZodiacAnimal) {
  const index = animals.findIndex((a) => a.slug === animal.slug);
  const prev = animals[(index - 1 + animals.length) % animals.length];
  const next = animals[(index + 1) % animals.length];
  return [animalLink(prev), animalLink(next)];
}

const ZODIAC_REFERENCE_YEAR_SPAN = describeZodiacYearSpan("Horse", getZodiacYearDates(2026));
const DRAGON_RECENT_SPAN = describeZodiacYearSpan("Dragon", getZodiacYearDates(2024));

// Content reference year for "most recent" / "next" wording on zodiac pages.
const ZODIAC_REFERENCE_YEAR = 2026;

function animalYearNumbers(animal: ZodiacAnimal): number[] {
  return animal.years.split(",").map((year) => Number(year.trim()));
}

function mostRecentAnimalYear(animal: ZodiacAnimal): number {
  return Math.max(...animalYearNumbers(animal).filter((year) => year <= ZODIAC_REFERENCE_YEAR));
}

// Resolved at render time (after yearPages is initialised further down).
function yearPageHref(animal: ZodiacAnimal, year: number): string | undefined {
  const slug = `${animal.slug}/${year}`;
  return yearPages.some((page) => page.slug === slug) ? `/chinese-zodiac/${slug}` : undefined;
}

function animalYearDatesTable(animal: ZodiacAnimal, years = animalYearNumbers(animal)) {
  return (
    <ZodiacYearDatesTable
      animalName={animal.name}
      years={years}
      hrefFor={(year) => yearPageHref(animal, year)}
    />
  );
}

function animalYearDatesSummary(animal: ZodiacAnimal): string {
  const recent = getZodiacYearDates(mostRecentAnimalYear(animal));
  const next = getZodiacYearDates(recent.year + 12);
  return `${describeZodiacYearSpan(animal.name, recent)} The next Year of the ${animal.name} begins on ${formatLongDate(next.lunarNewYear)}.`;
}

function animalYearDatesSection(animal: ZodiacAnimal): KnowledgePageProps["sections"][number] {
  return {
    heading: `Year of the ${animal.name} dates: when each year starts and ends`,
    content: (
      <>
        <p>
          <strong>{animalYearDatesSummary(animal)}</strong> A Chinese zodiac year does not start on
          January 1. The popular zodiac year begins at Lunar New Year (late January to
          mid-February), while many Bazi schools change the year pillar at the Li Chun solar term
          (around February 4). Use the table to check a January or February birthday against both
          boundaries.
        </p>
        {animalYearDatesTable(animal)}
      </>
    ),
  };
}

function animalYearDatesFaq(animal: ZodiacAnimal): FAQ {
  const recent = getZodiacYearDates(mostRecentAnimalYear(animal));
  return {
    question: `When does the Year of the ${animal.name} start and end?`,
    answer: `${describeZodiacYearSpan(animal.name, recent)} Each ${animal.name} year starts at Lunar New Year, so January and early-February birthdays can belong to the previous sign.`,
  };
}

function pageUrl(path: string): string {
  return `${SITE.url}${path}`;
}

function breadcrumbs(current: string, href: string) {
  return [
    { label: "Home", href: "/" },
    { label: "Chinese Zodiac", href: "/chinese-zodiac" },
    { label: current, href },
  ];
}

function cta(
  title = "Find your Chinese zodiac sign",
  options: Partial<Pick<KnowledgePageProps["cta"], "description" | "href" | "label" | "tracking" | "placement">> = {}
) {
  return {
    title,
    description:
      options.description ??
      "Use the zodiac pages with a full Bazi chart to understand both yearly symbolism and deeper Four Pillars structure.",
    href: options.href ?? "/tools/zodiac-compatibility",
    label: options.label ?? "Check compatibility",
    tracking: options.tracking,
    placement: options.placement,
  };
}

const RAT_YEARS = [2020, 2008, 1996, 1984, 1972, 1960, 1948];
const TIGER_YEARS = [2022, 2010, 1998, 1986, 1974, 1962, 1950];

const animalFaqs: Partial<Record<string, FAQ[]>> = {
  ...horseGoatFaqs,
  ...sevenAnimalFaqs,
  dragon: [
    {
      question: "How old are people born in a Dragon year in 2026 and 2027?",
      answer: "People born in the Gregorian years 2024, 2012, 2000, 1988, 1976, 1964, 1952, and 1940 turn 2, 14, 26, 38, 50, 62, 74, and 86 on their 2026 birthday, and turn 3, 15, 27, 39, 51, 63, 75, and 87 on their 2027 birthday. Before their birthday they are one year younger. These are birthday-based ages, not traditional nominal age (sui). A Dragon lunar year extends into the following Gregorian year, so use the actual birth year for age and the exact Lunar New Year dates for the animal sign.",
    },
    {
      question: "Is 2026 the Year of the Dragon?",
      answer: "No. The Fire Horse year begins on February 17, 2026; dates before that are still in the preceding Snake lunar year. The most recent Dragon year began on February 10, 2024, and the next begins on January 28, 2036. Bazi uses the Li Chun solar-term boundary instead of Lunar New Year.",
    },
    {
      question: "What are the personality traits of the Dragon zodiac?",
      answer:
        "The Dragon (Chen, 辰) is the 5th sign and the only mythological animal in the cycle. Traditional readings describe Dragons as charismatic, ambitious, visionary, and naturally drawn to leadership. Their Yang Earth polarity gives them stability paired with outward expression — a confident presence, but with a grounded sense of timing.",
    },
    {
      question: "Which signs are most compatible with the Dragon?",
      answer:
        "Dragon (Chen) forms the strongest harmony with Rat (Zi) and Monkey (Shen) through the Shen-Zi-Chen Water trine, and a six-combination with Rooster (You). Relationships with Dog (Xu) tend to be challenging due to the Chen-Xu clash, and Rabbit (Mao) creates a six-harm pattern that asks for more conscious communication.",
    },
    {
      question: "What years are Year of the Dragon?",
      answer:
        "Dragon years include 1940, 1952, 1964, 1976, 1988, 2000, 2012, and 2024, with the next in 2036. Each combines the Chen branch with a different Heavenly Stem, producing variations such as Wood Dragon (2024), Water Dragon (2012), and Earth Dragon (1988). Check the Lunar New Year boundary for January or early-February births.",
    },
    {
      question: "When was the last Year of the Dragon?",
      answer: `The last Year of the Dragon was the 2024 Wood Dragon year (Jia-Chen, 甲辰). It ran from ${formatLongDate(getZodiacYearDates(2024).lunarNewYear)} to ${formatLongDate(getZodiacYearDates(2024).lastDay)}; the Snake year began the next day. The Dragon year before that was the 2012 Water Dragon year (${formatLongDate(getZodiacYearDates(2012).lunarNewYear)} to ${formatLongDate(getZodiacYearDates(2012).lastDay)}).`,
    },
    {
      question: "When is the next Year of the Dragon?",
      answer: `The next Year of the Dragon is 2036, a Fire Dragon (Bing-Chen, 丙辰) year that begins at Lunar New Year on ${formatLongDate(getZodiacYearDates(2036).lunarNewYear)} and runs to ${formatLongDate(getZodiacYearDates(2036).lastDay)}. The Dragon returns every 12 years, so after 2024 (Wood Dragon) the cycle continues with 2036, 2048 (Earth Dragon), and 2060 (Metal Dragon).`,
    },
    {
      question: "If I was born in early February 1988, am I a Rabbit or a Dragon?",
      answer: `It depends on the date and the method. The 1988 Dragon year began at Lunar New Year on ${formatLongDate(getZodiacYearDates(1988).lunarNewYear)}, so births before that date are Rabbit in the popular zodiac. Many Bazi schools use Li Chun instead, which fell on ${formatLongDate(getZodiacYearDates(1988).liChun)} at ${getZodiacYearDates(1988).liChunTime} China Standard Time; under that convention, births after that moment have a Wu-Chen (Dragon) year pillar. A birth between those two moments is a Rabbit by the popular zodiac but has a Dragon year pillar in a Li Chun-based Bazi chart, including the mingliatlas Bazi calculator.`,
    },
    {
      question: "What does the Year of the Dragon mean?",
      answer:
        "The Year of the Dragon symbolizes power, ambition, transformation, and good fortune. The Dragon is the only mythical creature in the Chinese zodiac and is historically linked to imperial authority. Its Earthly Branch, Chen (辰), is Yang Earth in the late-spring transition, which is why Dragon years are associated with bold ventures, visibility, and rapid change.",
    },
    {
      question: "Is the Dragon considered the most powerful zodiac sign?",
      answer:
        "In cultural symbolism, yes — Dragons are associated with imperial power and considered auspicious in Chinese tradition. In Bazi, however, no animal is intrinsically stronger than another. The Chen branch carries hidden stems Wu (Earth), Yi (Wood), and Gui (Water), so its actual chart strength depends on seasonal context, the Day Master, and the surrounding pillars.",
    },
    {
      question: "Is 2024 a good year to be born a Dragon?",
      answer:
        "2024 was the Year of the Wood Dragon (Jia Chen). The Jia Wood stem on a Chen Earth branch creates a controlling cycle (Wood parts Earth), which traditionally suggests an active and ambitious year energy, but a child's chart strength depends on the month, day, and hour pillars — the year alone is not enough to predict outcomes.",
    },
    {
      question: "What career paths suit Dragon zodiac people?",
      answer:
        "Dragons traditionally thrive in roles that combine vision and leadership: entrepreneurship, executive positions, creative direction, and high-stakes decision-making. The Chen branch's Earth element supports stable, structural work, while the hidden Yi Wood adds creative growth and hidden Gui Water adds strategic depth. Pair this with the full Bazi chart for accurate career guidance.",
    },
    {
      question: "Is the Dragon a lucky zodiac sign?",
      answer:
        "Yes — the Dragon is traditionally considered the luckiest and most auspicious of the 12 Chinese zodiac signs. It is the only mythical creature in the cycle and has been linked to emperors, rain, and prosperity for over two thousand years. In many Chinese communities, birth rates rise in Dragon years because parents consider it fortunate. In Bazi, however, luck is read from the full chart and timing cycle, not the year animal alone.",
    },
    {
      question: "What is a Water Dragon, and which years are Water Dragon years?",
      answer:
        "A Water Dragon combines the Chen branch with a Water Heavenly Stem (Ren, 壬). Recent Water Dragon years are 1952 and 2012, recurring every 60 years. The Water element softens the Dragon's Yang Earth base, adding adaptability, strategic thinking, and emotional depth, so Water Dragons are often described as more diplomatic and reflective than other Dragon types.",
    },
    {
      question: "What is the lucky color and number for the Dragon?",
      answer:
        "Dragons are traditionally associated with lucky colors gold, silver, and grayish white, and lucky numbers 1, 6, and 7. Because the Dragon's branch (Chen) is Yang Earth, colors and elements that support Earth — earth tones and metal accents — are often considered favorable. These are cultural conventions; a personalized reading uses the favorable elements from your full Bazi chart.",
    },
  ],
  rat: [
    {
      question: "What are the personality traits of the Rat zodiac?",
      answer:
        "The Rat (Zi, 子) is the 1st sign in the cycle. Traditional readings describe Rats as quick-minded, adaptable, resourceful, and naturally observant. Their Yang Water polarity gives them flowing intelligence and the ability to navigate complex social and professional environments with ease.",
    },
    {
      question: "Which signs are most compatible with the Rat?",
      answer:
        "Rat (Zi) forms the strongest harmony with Dragon (Chen) and Monkey (Shen) through the Shen-Zi-Chen Water trine, and a six-combination with Ox (Chou). Relationships with Horse (Wu) tend to be challenging due to the Zi-Wu clash, and Goat (Wei) creates a six-harm pattern.",
    },
    {
      question: "What years are Year of the Rat?",
      answer:
        "Recent Rat years are 1948, 1960, 1972, 1984, 1996, 2008, and 2020. Each Rat year combines the Zi branch with a different Heavenly Stem, producing variations like Metal Rat (2020), Water Rat (1972), and Earth Rat (1948).",
    },
    {
      question: "Why is the Rat first in the Chinese zodiac?",
      answer:
        "The popular legend says the Rat won the Jade Emperor's race by riding on the Ox's back and jumping ahead at the finish line. The structural reason is that Zi is the first Earthly Branch, governing midnight (11pm-1am) — the start of the daily cycle and the deepest Yin point from which Yang energy begins to grow.",
    },
    {
      question: "Is the Rat considered lucky in Chinese culture?",
      answer:
        "Yes. Rats are associated with prosperity, abundance, and shrewd intelligence. Because Zi is the first branch and represents the moment when new Yang energy starts to emerge, the Rat carries connotations of fresh beginnings and seizing opportunity early.",
    },
    {
      question: "What career paths suit Rat zodiac people?",
      answer:
        "Rats traditionally thrive in roles requiring quick adaptation, communication, and strategic thinking: research, finance, journalism, sales, and information-driven fields. The Zi branch's Yang Water energy supports flow and adaptability, but as always, a full Bazi chart provides more accurate career guidance than the year animal alone.",
    },
    {
      question: "How old are people born in a Rat year in 2027?",
      answer:
        "People born in 2020, 2008, 1996, 1984, 1972, 1960, and 1948 turn 7, 19, 31, 43, 55, 67, and 79 on their 2027 birthday. Before their birthday they are one year younger. This is birthday-based age, not traditional nominal age (sui).",
    },
  ],
  tiger: [
    {
      question: "What are the personality traits of the Tiger zodiac?",
      answer:
        "The Tiger (Yin, 寅) is the 3rd sign in the cycle. Traditional readings describe Tigers as bold, protective, independent, and natural leaders. Their Yang Wood polarity gives them upward, expansive energy and a willingness to take initiative when others hesitate.",
    },
    {
      question: "Which signs are most compatible with the Tiger?",
      answer:
        "Tiger (Yin) forms the strongest harmony with Horse (Wu) and Dog (Xu) through the Yin-Wu-Xu Fire trine, and a six-combination with Pig (Hai). Relationships with Monkey (Shen) tend to be challenging due to the Yin-Shen clash, and Snake (Si) creates a punishment pattern that asks for more conscious boundary-setting.",
    },
    {
      question: "What years are Year of the Tiger?",
      answer:
        "Recent Tiger years are 1950, 1962, 1974, 1986, 1998, 2010, and 2022. Each Tiger year combines the Yin branch with a different Heavenly Stem, producing variations like Water Tiger (2022), Wood Tiger (1974), and Fire Tiger (1986).",
    },
    {
      question: "Why is the Tiger associated with courage in Chinese culture?",
      answer:
        "Yin Wood symbolizes the strong, upward growth of spring — the season Tiger governs. The branch represents February in the solar Bazi calendar, when life force returns to the world after winter. This seasonal symbolism, combined with the tiger's status as a predator at the top of the food chain, made the sign synonymous with bravery and protective strength.",
    },
    {
      question: "Is the Tiger a good zodiac sign for leadership?",
      answer:
        "Yes — Tigers are traditionally associated with leadership, especially in roles that require courage, vision, and willingness to act before consensus is reached. The Yin branch hides Jia Wood, Bing Fire, and Wu Earth, giving the Tiger a combination of growth force, expressive energy, and stable grounding when the chart structure supports it.",
    },
    {
      question: "What career paths suit Tiger zodiac people?",
      answer:
        "Tigers traditionally thrive in roles requiring initiative and visible action: entrepreneurship, military or law enforcement, advocacy, sports, and any field where independent decision-making is rewarded. The Yang Wood energy supports growth-oriented and pioneering work — but as always, the full Bazi chart provides clearer career direction than the year animal alone.",
    },
    {
      question: "How old are people born in a Tiger year in 2027?",
      answer:
        "People born in 2022, 2010, 1998, 1986, 1974, 1962, and 1950 turn 5, 17, 29, 41, 53, 65, and 77 on their 2027 birthday. Before their birthday they are one year younger. This is birthday-based age, not traditional nominal age (sui).",
    },
  ],
};

function faqs(animal?: ZodiacAnimal): FAQ[] {
  if (animal && animalFaqs[animal.slug]) {
    return animalFaqs[animal.slug] as FAQ[];
  }
  if (!animal) {
    return [
      {
        question: "How many Chinese zodiac animals are there?",
        answer:
          "There are 12 Chinese zodiac animals. They repeat in a 12-year cycle and also connect to the 12 Earthly Branches used in Bazi.",
      },
      {
        question: "Is the Chinese zodiac the same as Bazi?",
        answer:
          "No. The zodiac uses the birth year animal as a cultural symbol. Bazi uses year, month, day, and hour pillars for a fuller chart.",
      },
      {
        question: "When does a Chinese zodiac year begin?",
        answer:
          "Popular zodiac years often follow Lunar New Year, while Bazi year pillars usually follow solar term timing around Li Chun.",
      },
      {
        question: "Can zodiac compatibility determine a relationship result?",
        answer:
          "No. Compatibility is a symbolic guide for reflection. Communication, values, and personal choices remain more important.",
      },
      {
        question: "How is the Chinese zodiac connected to the Five Elements?",
        answer:
          "Each zodiac animal pairs with one of the Five Elements (Wu Xing, 五行) in a 60-year cycle, producing combinations such as Fire Horse or Wood Rabbit. The element layer shades the animal's baseline traits and is also why a full Bazi chart, which tracks elements across all four pillars, gives more detail than the birth-year animal alone.",
      },
    ];
  }

  return [
    {
      question: `What is the ${animal.name} zodiac personality?`,
      answer: `People born in the Year of the ${animal.name} are traditionally described as ${animal.traits}. A full reading still needs the month, day, and hour pillars.`,
    },
    {
      question: `Which zodiac signs are most compatible with ${animal.name}?`,
      answer: `In the 12-branch cycle, ${animal.name} forms a six combination with ${relationships(animal.name).combination} and a ${relationships(animal.name).triad.element} triad with ${relationships(animal.name).triadPartners.join(" and ")}. Its clash partner is ${relationships(animal.name).clash}. These are symbolic branch patterns, not a verdict on a relationship.`,
    },
    {
      question: `Is 2026 a good year for ${animal.name}?`,
      answer: `2026 is a Bing-Wu (丙午) Fire Horse year. For the ${animal.name}, the Horse branch is ${relationTo(animal.name, "Horse")}. That is one symbolic layer; how the year reads for a person depends on the full Bazi chart.`,
    },
    {
      question: `What years are Year of the ${animal.name}?`,
      answer: `Recent ${animal.name} years include ${animal.years}. Check the Lunar New Year boundary if your birthday falls in January or early February.`,
    },
  ];
}

function buildPage(input: Omit<ZodiacContentPage, "data"> & KnowledgePageProps): ZodiacContentPage {
  const { slug, path, title, description, ...data } = input;

  // Stock "Editorial note" pull-quotes removed on 2026-10-20 (see bazi/pages.tsx).
  const sections = data.sections;

  return {
    slug,
    path,
    title,
    description,
    data: {
      ...data,
      title,
      sections,
      schema: {
        ...data.schema,
        headline: title,
        description,
        url: pageUrl(path),
        datePublished: data.schema.datePublished ?? "2026-01-08",
        dateModified: data.schema.dateModified ?? "2026-02-01",
      },
    },
  };
}

const overview = buildPage({
  slug: "",
  path: "/chinese-zodiac",
  title: "Chinese Zodiac: 12 Animal Signs, Years & Meanings",
  description:
    "The Chinese zodiac is a 12-year animal cycle connected to the Earthly Branches, Five Elements, compatibility, and cultural symbolism.",
  entityName: "Chinese Zodiac",
  entityType: "DefinedTerm",
  subtitle:
    "A practical guide to animal signs, elements, compatibility, and how zodiac fits into Bazi.",
  directAnswer:
    `The Chinese zodiac is a 12-year cycle of animal signs: Rat, Ox, Tiger, Rabbit, Dragon, Snake, Horse, Goat, Monkey, Rooster, Dog, and Pig. Each zodiac year starts at Lunar New Year, not January 1; 2026 is the Year of the Fire Horse, which began on ${formatLongDate(getZodiacYearDates(2026).lunarNewYear)}. Each animal connects to an Earthly Branch, yin-yang quality, and Five Element context, but a complete Bazi chart requires month, day, and hour too.`,
  breadcrumbs: breadcrumbs("Overview", "/chinese-zodiac"),
  schema: {
    headline: "",
    description: "",
    url: "",
    datePublished: "2025-11-05",
    dateModified: "2026-10-20",
  },
  stats: [
    { value: "12", label: "Animals", description: "One for each Earthly Branch." },
    {
      value: "5",
      label: "Elements",
      description: "Year animals rotate through elemental versions.",
    },
    {
      value: "60",
      label: "Full cycle",
      description: "Animals and elements repeat every 60 years.",
    },
  ],
  citations: [
    {
      label: "《尔雅·释天》(Erya, Han Dynasty)",
      source:
        "Early Chinese lexicon recording the 12 Earthly Branches and their animal correspondences.",
      url: "https://zh.wikisource.org/wiki/%E7%88%BE%E9%9B%85/%E9%87%8B%E5%A4%A9",
    },
    {
      label: "Martin Palmer, T'ung Shu: The Ancient Chinese Almanac (1986)",
      source:
        "Documents the zodiac animal cycle as preserved in traditional Chinese almanac practice.",
    },
    {
      label: "Wolfram Eberhard, A Dictionary of Chinese Symbols (1986)",
      source:
        "Reference for animal symbolism and cultural meanings in the Chinese zodiac tradition.",
    },
    {
      label: "Hong Kong Observatory: Gregorian-Lunar Calendar Conversion",
      source:
        "Official conversion tables used to verify Lunar New Year dates and Gregorian-lunar boundaries.",
      url: "https://www.hko.gov.hk/en/gts/time/conversion.htm",
    },
  ],
  sections: [
    {
      heading: "How the 12-year zodiac cycle works",
      content: (
        <>
          <p>
            The cycle follows Rat, Ox, Tiger, Rabbit, Dragon, Snake, Horse, Goat, Monkey, Rooster,
            Dog, and Pig. According to <cite>Chinese calendar tradition</cite>, these animals are
            cultural symbols layered onto the 12 Earthly Branches.
          </p>
          <p>
            Zodiac pages are useful entry points, but they are not the whole chart.{" "}
            <Link
              href="/bazi"
              className="text-brand-primary decoration-brand-primary/30 dark:text-gold-300 underline"
            >
              Bazi
            </Link>{" "}
            adds month, day, and hour pillars for a more complete structure.
          </p>
          <p>
            Each animal sign also rotates through the Five Elements inside the 60-year sexagenary
            cycle. That means a Wood Dragon year, Fire Dragon year, Earth Dragon year, Metal Dragon
            year, and Water Dragon year share the Dragon branch but express different seasonal and
            elemental tones.
          </p>
          <p>
            The cycle is easiest to use when you separate three layers. The animal gives the
            cultural image, the Earthly Branch gives the calendar structure, and the element-stem
            pairing gives the 60-year variation. A reader who only knows the animal sees the
            doorway; a reader who knows the branch and element can make a more careful
            interpretation.
          </p>
          <p>
            This is why Mingli Atlas treats zodiac pages as an entry point into Bazi rather than a
            replacement for it. The year animal can describe broad social symbolism, but the month
            branch, day stem, hour branch, and timing cycles explain why two people born in the same
            animal year can live very different patterns.
          </p>
        </>
      ),
    },
    {
      heading: "Zodiac compatibility patterns",
      content: (
        <>
          <p>
            Compatibility uses six harmonious pairs, four triangular groups, and six clash pairs. In{" "}
            <cite>Earthly Branch tradition</cite>, these patterns describe ease, shared rhythm, and
            tension, but they should be read as reflection tools rather than fixed judgments.
          </p>
          <p>
            Harmony does not automatically create a healthy relationship, and a clash does not
            automatically break one. The useful question is what the pattern asks two people to
            practice: pacing, communication, shared goals, independence, or clearer boundaries.
          </p>
          <p>
            For example, a harmony pair may feel cooperative because the two branches naturally
            support each other's rhythm. A triangular group may share a longer-term direction. A
            clash pair may reveal different speeds or priorities. None of these patterns replace
            lived relationship skills; they simply give the conversation a symbolic map.
          </p>
          <p>
            A strong compatibility answer should therefore name both the traditional pattern and the
            practical behavior it suggests. "Rat and Horse clash" is thin by itself. "Rat and Horse
            can experience a pacing clash, so the relationship benefits from clearer agreements
            around independence and timing" is a more useful interpretation.
          </p>
          <p>
            Use the{" "}
            <Link
              href="/tools/zodiac-compatibility"
              className="text-brand-primary decoration-brand-primary/30 dark:text-gold-300 underline"
            >
              zodiac compatibility calculator
            </Link>{" "}
            for a direct two-sign comparison, then check the{" "}
            <Link
              href="/blog/chinese-zodiac-compatibility-chart"
              className="text-brand-primary decoration-brand-primary/30 dark:text-gold-300 underline"
            >
              complete compatibility chart
            </Link>{" "}
            for the harmony, triad, and clash structure behind the result.
          </p>
        </>
      ),
      stats: [
        { value: "6", label: "Harmony pairs", description: "Commonly called Liu He." },
        { value: "4", label: "Triangular groups", description: "Three-animal affinity groups." },
      ],
    },
    {
      heading: "The 12 animals and their Earthly Branches",
      content: (
        <>
          <p>Open an animal guide to compare its year list and branch associations. For a January or February birthday, check the Lunar New Year boundary before selecting a year sign.</p>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {animals.map((animal) => (
              <li key={animal.slug}>
                <Link href={`/chinese-zodiac/${animal.slug}`} className="atlas-surface block h-full p-4 transition-colors hover:border-brand-200">
                  <span className="text-ink-950 dark:text-paper block font-semibold">{animal.name}</span>
                  <span className="text-ink-600 dark:text-ink-300 mt-1 block text-xs leading-5">{animal.branch} · {animal.polarity} {animal.element}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p>
            The animal sequence is a memorable label for the 12 Earthly Branches. The branch carries
            the calendar position, season, direction, yin-yang polarity, and elemental context used
            in Bazi. The animal adds cultural imagery, but the branch is the technical unit that
            interacts through combinations, clashes, harms, punishments, and seasonal strength.
          </p>
          <ul>
            <li>
              <strong>Rat, Zi:</strong> Yang Water, north, and the center of winter.
            </li>
            <li>
              <strong>Ox, Chou:</strong> Yin Earth, north-northeast, and late winter.
            </li>
            <li>
              <strong>Tiger, Yin:</strong> Yang Wood, east-northeast, and early spring.
            </li>
            <li>
              <strong>Rabbit, Mao:</strong> Yin Wood, east, and the center of spring.
            </li>
            <li>
              <strong>Dragon, Chen:</strong> Yang Earth, east-southeast, and late spring.
            </li>
            <li>
              <strong>Snake, Si:</strong> Yin Fire, south-southeast, and early summer.
            </li>
            <li>
              <strong>Horse, Wu:</strong> Yang Fire, south, and the center of summer.
            </li>
            <li>
              <strong>Goat, Wei:</strong> Yin Earth, south-southwest, and late summer.
            </li>
            <li>
              <strong>Monkey, Shen:</strong> Yang Metal, west-southwest, and early autumn.
            </li>
            <li>
              <strong>Rooster, You:</strong> Yin Metal, west, and the center of autumn.
            </li>
            <li>
              <strong>Dog, Xu:</strong> Yang Earth, west-northwest, and late autumn.
            </li>
            <li>
              <strong>Pig, Hai:</strong> Yin Water, north-northwest, and early winter.
            </li>
          </ul>
          <p>
            These correspondences explain why compatibility is more than matching personality
            traits. Rat and Horse form a clash because Zi and Wu occupy opposite seasonal and
            directional positions. Rabbit and Rooster do the same through Mao and You. The pattern
            describes a structural contrast; the full chart determines whether that contrast is
            disruptive, motivating, or balanced by other branches.
          </p>
        </>
      ),
    },
    {
      heading: "Chinese zodiac years by animal",
      content: (
        <>
          <p>
            <strong>
              Each animal returns every 12 years, starting at Lunar New Year rather than January 1.
            </strong>{" "}
            The table lists recent years for all 12 signs and the exact span of each sign&apos;s
            most recent zodiac year. {ZODIAC_REFERENCE_YEAR_SPAN}
          </p>
          <div className="mt-4 overflow-x-auto" role="region" aria-label="Scrollable table" tabIndex={0}>
            <table className="w-full border-collapse text-sm">
              <caption className="text-ink-600 dark:text-ink-300 mb-3 text-left text-xs leading-5">
                Chinese zodiac animals, Earthly Branches, and years. Dates are civil dates in China
                Standard Time (UTC+8).
              </caption>
              <thead>
                <tr className="border-ink-200 border-b dark:border-white/10">
                  <th scope="col" className="py-2 pr-4 text-left font-semibold">
                    Animal
                  </th>
                  <th scope="col" className="py-2 pr-4 text-left font-semibold">
                    Branch
                  </th>
                  <th scope="col" className="py-2 pr-4 text-left font-semibold">
                    Years
                  </th>
                  <th scope="col" className="py-2 text-left font-semibold">
                    Most recent year (Lunar New Year span)
                  </th>
                </tr>
              </thead>
              <tbody>
                {animals.map((animal) => {
                  const recent = getZodiacYearDates(mostRecentAnimalYear(animal));
                  return (
                    <tr
                      key={animal.slug}
                      className="border-ink-100 border-b last:border-b-0 dark:border-white/5"
                    >
                      <th scope="row" className="py-2 pr-4 text-left font-normal">
                        <Link href={`/chinese-zodiac/${animal.slug}`} className={linkClass}>
                          {animal.name}
                        </Link>
                      </th>
                      <td className="py-2 pr-4">{animal.branch}</td>
                      <td className="py-2 pr-4">{animal.years}</td>
                      <td className="py-2">
                        {recent.year} {recent.element} {animal.name}:{" "}
                        <time dateTime={recent.lunarNewYear}>
                          {formatLongDate(recent.lunarNewYear)}
                        </time>{" "}
                        – <time dateTime={recent.lastDay}>{formatLongDate(recent.lastDay)}</time>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p>
            The next year begins on {formatLongDate(getZodiacYearDates(2027).lunarNewYear)}. The{" "}
            <Link href="/chinese-zodiac/2027-forecast" className={linkClass}>
              2027 Fire Goat forecast
            </Link>{" "}
            covers dates and Tai Sui signs, with a page for each animal:{" "}
            {animals.map((animal, index) => (
              <Fragment key={animal.slug}>
                {index ? ", " : null}
                <Link href={`/chinese-zodiac/2027-forecast/${animal.slug}`} className={linkClass}>
                  {animal.name}
                </Link>
              </Fragment>
            ))}
            .
          </p>
        </>
      ),
    },
    {
      heading: "Animal signs, elements, and the 60-year cycle",
      content: (
        <>
          <p>
            Every zodiac year combines one of 10 Heavenly Stems with one of 12 Earthly Branches. The
            pair advances together and returns after 60 combinations. Because each animal appears
            every 12 years, it cycles through Wood, Fire, Earth, Metal, and Water versions; the same
            stem-branch year returns once every 60 years.
          </p>
          <p>
            The year element comes from the Heavenly Stem, not from the branch&apos;s own element. A
            Dragon year always uses the Chen Earth branch, but 2024 was Jia Chen, commonly called
            Wood Dragon, because Jia is a Wood stem. A person can therefore have a Wood Dragon year
            pillar while the Dragon branch still contains its own Earth-centered hidden-stem
            structure.
          </p>
          <p>
            Use the year sign for a broad cultural and calendar answer. For a personal reading,
            generate all four pillars with the{" "}
            <Link
              href="/tools/bazi-calculator"
              className="text-brand-primary decoration-brand-primary/30 dark:text-gold-300 underline"
            >
              Bazi calculator
            </Link>{" "}
            and identify the Day Master, month branch, hidden stems, and current luck cycle. That
            larger structure explains why people born in the same zodiac year do not share one fixed
            personality or forecast.
          </p>
          <p>
            When quoting a zodiac year, include both parts of the pair where possible: 2026 is Bing
            Wu, not only “Horse,” and 2024 is Jia Chen, not only “Dragon.” The stem-branch name
            preserves the element, polarity, and 60-year position that an animal-only label removes.
          </p>
        </>
      ),
    },
    {
      heading: "2026 is the Year of the Horse",
      content: (
        <>
          <p>
            2026 is Bing Wu, the Fire Horse year. For popular zodiac use, the year begins at Lunar
            New Year on February 17, 2026. Four Pillars schools commonly change the year pillar at
            Li Chun, around February 4, so dates in the first half of February require the method
            and time zone to be stated.
          </p>
          <p>
            Horse symbolism emphasizes movement, visibility, independence, and Fire expression.
            Those themes are useful for annual planning, but a personal forecast should compare the
            year branch with the person's Day Master, month branch, and current luck pillar before
            making stronger claims.
          </p>
          <p>
            The Fire Horse theme can be read across career, relationships, learning, travel, and
            public life. It often asks for bolder movement, but it also asks for pacing because Fire
            can burn too fast when the structure underneath is weak.
          </p>
          <p>
            Readers should also distinguish cultural New Year discussion from Bazi calculation.
            Public zodiac content often follows Lunar New Year, while Four Pillars practitioners
            often use Li Chun for the year pillar. Naming the boundary keeps the forecast honest.
          </p>
        </>
      ),
    },
    {
      heading: "Birth dates near Lunar New Year",
      content: (
        <>
          <p>
            If your birthday falls in January or early February, confirm the exact year boundary
            before choosing an animal sign. Popular calendars often use Lunar New Year, while Four
            Pillars work may use solar-term timing.
          </p>
          <p>
            This boundary issue is one reason quick zodiac lookup pages should link to Bazi
            foundations. A person born around late January can appear under one animal in a popular
            chart and another animal in a solar-term Bazi chart, so the method should be named
            before interpretation begins.
          </p>
          <p>
            The safest beginner approach is to check the exact date of Lunar New Year for cultural
            zodiac use and the approximate Li Chun boundary for Bazi year-pillar use. If the
            birthday is not near the boundary, the issue is usually simple; if it is near the
            boundary, do not guess.
          </p>
          <p>
            A lookup should therefore return both the animal and the boundary rule it used. Stating
            the method is the only reliable way to explain why two reputable calendars can assign a
            different year pillar to the same early-February birth.
          </p>
        </>
      ),
    },
    {
      heading: "How to use this hub responsibly",
      content: (
        <>
          <p>
            Start with your year animal if you need an accessible cultural entry point. Then move to
            compatibility, 2026 themes, and the Bazi overview when you need a fuller reading. The
            year sign is best treated as the outer layer of a much larger calendar system.
          </p>
          <p>
            Avoid turning the animal into a complete identity label. The zodiac can help describe
            rhythm, symbolism, and relationship patterns, but personal timing and life decisions
            need more context than the year branch alone can provide.
          </p>
          <p>
            A practical path is: find the animal, read the element and branch context, check
            compatibility only as a reflection aid, then move to Bazi if the question is personal or
            time-sensitive. That keeps the zodiac accessible without making it carry more precision
            than it has.
          </p>
          <p>
            Use the animal pages for vocabulary, the compatibility page for relationship patterns,
            the 2026 forecast for annual themes, and the Bazi overview when you need the complete
            chart structure. Each page has a distinct job inside the content cluster.
          </p>
        </>
      ),
    },
  ],
  faqs: faqs(),
  relatedLinks: [
    ...zodiacLinks,
    {
      title: "Bazi Overview",
      href: "/bazi",
      description: "See how zodiac year signs fit into a complete Four Pillars chart.",
    },
  ],
  nextSteps: [
    {
      title: "Year of the Dragon years list",
      href: "/chinese-zodiac/dragon",
      description: "See the Dragon years from 1940 to 2036, the five elements, and the year-boundary check.",
    },
    {
      title: "2026 Chinese Zodiac Forecast",
      href: "/chinese-zodiac/2026-forecast",
      description: "Understand the Fire Horse year before applying an annual theme to a personal chart.",
    },
    {
      title: "Chinese Zodiac Compatibility",
      href: "/blog/chinese-zodiac-compatibility-chart",
      description: "Compare harmony pairs, triangular groups, and clash patterns across all 12 signs.",
    },
  ],
  nextStepsTracking: { source: "zodiac_hub_next_steps" },
  cta: cta("Go beyond a zodiac year sign", {
    description:
      "Your year animal is only one layer. Generate a free Four Pillars chart to see the year, month, day, and hour together.",
    href: "/tools/bazi-calculator",
    label: "Calculate your Four Pillars",
    tracking: { source: "zodiac_hub_primary_cta" },
  }),
});

const animalSections: Partial<Record<string, KnowledgePageProps["sections"]>> = {
  ...horseGoatSections,
  ...sevenAnimalSections,
  rat: [
    {
      heading: "Years of the Rat and the Zi branch",
      content: (
        <>
          <p>
            Recent Years of the Rat include 1948, 1960, 1972, 1984, 1996, 2008, and 2020. The cycle
            repeats every 12 years. If you were born in January or early February, check the Lunar
            New Year boundary for that year — the zodiac year does not always begin on January 1st,
            and a few days can shift your sign entirely.
          </p>
          <p>
            <a href="#rat-age-table" className={linkClass}>
              Check Rat birth years, element types, and ages in 2027
            </a>{" "}
            in the table further down.
          </p>
          <p>
            In the Earthly Branch system, the Rat corresponds to Zi (子), the first branch. Zi
            governs the 11pm–1am window and the north direction. It is the peak of Water energy in
            the 12-branch cycle — the winter solstice point, when yin is at its maximum and yang
            begins its return. This is why Rat energy in Bazi is associated with depth,
            intelligence, and the capacity to hold a great deal beneath a calm surface.
          </p>
          <p>
            The Rat year also comes in five elemental versions cycling through a 60-year pattern:
            Wood Rat (1984, 2044), Fire Rat (1996, 2056), Earth Rat (2008, 2068), Metal Rat (1960,
            2020), and Water Rat (1972, 2032). A Metal Rat year carries a different quality from a
            Wood Rat year even though the animal symbol is the same. The elemental version modifies
            the base sign's expression and the kinds of pressure or support the year brings.
          </p>
        </>
      ),
    },
    {
      heading: "Rat personality: what the Zi branch actually describes",
      content: (
        <>
          <p>
            Rat symbolism emphasizes being quick-minded, adaptable, and resourceful. In classical
            Chinese almanac tradition, these traits connect to the Zi branch's Water element and
            Yang polarity. Yang Water at its peak is intelligent, perceptive, and capable of finding
            paths through obstacles — but it also needs containment to avoid becoming scattered or
            anxious.
          </p>
          <p>
            The Rat's resourcefulness comes from the Zi branch's position at the beginning of the
            cycle. First-branch energy tends toward initiative, pattern recognition, and the ability
            to assess a situation quickly. The same quality that makes Rat people effective
            problem-solvers can become over-analysis or restlessness when the chart lacks Earth to
            provide grounding.
          </p>
          <p>
            In Bazi, the Zi branch holds only one hidden stem: Gui Water (癸). This makes Zi one of
            the purer branches — its energy is concentrated rather than mixed. A Gui Water hidden
            stem in the hour or day branch can activate quietly and powerfully, especially when a
            Ren Water stem appears elsewhere in the chart to form a combination.
          </p>
          <p>
            Yang polarity in the Rat means the sign tends toward outward expression, initiative, and
            visibility. Yang signs generally move first and ask questions later. This contrasts with
            Yin signs, which tend to observe before acting. Neither is better — both are necessary
            in a balanced chart, and the full reading depends on the Day Master and the month
            pillar, not the year animal alone.
          </p>
        </>
      ),
      stats: [
        {
          value: "5",
          label: "Element versions",
          description: "Wood, Fire, Earth, Metal, and Water Rat years modify the base sign.",
        },
      ],
    },
    {
      heading: "Career, compatibility, and 2026–2027 themes for Rat",
      content: (
        <>
          <p>
            Career and wealth themes for Rat favor environments that reward intelligence,
            adaptability, and the ability to work across multiple domains simultaneously. Water
            element associations point toward research, communication, strategy, finance, and fields
            that require reading patterns others miss. The Rat's resourcefulness is most productive
            when paired with a clear direction — Water without banks tends to spread rather than
            flow.
          </p>
          <p>
            Compatibility is traditionally strongest with Ox (Zi-Chou combination), Dragon
            (Water-Earth harmony), and Monkey (Shen-Zi-Chen Water frame). These pairings describe
            ease of rhythm and shared elemental logic. Horse is the direct clash sign (Zi-Wu), which
            describes opposing energy rather than incompatibility — Rat-Horse relationships can be
            dynamic and productive when both parties understand the tension. Goat is the harm sign,
            describing a subtler form of friction that can be harder to identify.
          </p>
          <p>
            For 2026 (Year of the Fire Horse), the Wu branch brings Yang Fire energy. For Rat (Zi,
            Yang Water), the Horse year activates the Zi-Wu clash. This does not mean 2026 is
            uniformly difficult for Rat — it means the year brings movement, disruption of existing
            patterns, and the need to respond rather than initiate.
          </p>
          <p>
            For 2027 (Year of the Fire Goat, Ding-Wei), starting{" "}
            {formatLongDate(getZodiacYearDates(2027).lunarNewYear)}, Rat meets the Zi-Wei six-harm
            pair (害太岁), traditionally read as quieter friction around expectations and trust
            rather than open conflict. See the{" "}
            <Link href="/chinese-zodiac/2027-forecast" className={linkClass}>
              2027 Chinese zodiac forecast
            </Link>{" "}
            for Tai Sui context and all 12 signs. For work, money, love, and month-by-month notes, read the{" "}
            <Link href="/chinese-zodiac/2027-forecast/rat" className={linkClass}>
              Rat 2027 forecast
            </Link>
            .
          </p>
          <h3 id="rat-age-table" className="scroll-mt-28">
            Rat year age chart: ages reached in 2027
          </h3>
          <p>
            Subtract the birth year from 2027 to find the age reached on the 2027 birthday; before
            the birthday, subtract one more. This is birthday-based age, not traditional nominal
            age (sui).
          </p>
          <AgeTable id="rat-ages" animal="Rat" years={RAT_YEARS} ageYear={2027} />
        </>
      ),
    },
  ],
  tiger: [
    {
      heading: "Years of the Tiger and the Yin branch",
      content: (
        <>
          <p>
            Recent Years of the Tiger include 1950, 1962, 1974, 1986, 1998, 2010, and 2022. The
            cycle repeats every 12 years. If you were born in January or early February, check the
            Lunar New Year boundary — the zodiac year boundary and the Bazi year boundary (Li Chun,
            around February 4th) do not always coincide.
          </p>
          <p>
            <a href="#tiger-age-table" className={linkClass}>
              Check Tiger birth years, element types, and ages in 2027
            </a>{" "}
            in the table further down.
          </p>
          <p>
            In the Earthly Branch system, the Tiger corresponds to Yin (寅), the third branch. Yin
            governs the 3–5am window and the northeast direction. It is the first month of spring in
            the Chinese calendar — the moment when Yang energy breaks through after winter. This is
            why Tiger energy in Bazi is associated with boldness, initiative, and the drive to move
            before conditions are fully settled.
          </p>
          <p>
            The Tiger year comes in five elemental versions: Wood Tiger (1974, 2034), Fire Tiger
            (1986, 2046), Earth Tiger (1998, 2058), Metal Tiger (1950, 2010), and Water Tiger (1962,
            2022). A Water Tiger year carries a different quality from a Fire Tiger year. The
            elemental version modifies the base sign's expression and the kinds of pressure or
            support the year brings to each animal sign.
          </p>
        </>
      ),
    },
    {
      heading: "Tiger personality: what the Yin branch actually describes",
      content: (
        <>
          <p>
            Tiger symbolism emphasizes being bold, protective, and independent. In classical Chinese
            almanac tradition, these traits connect to the Yin branch's Wood element and Yang
            polarity. Yang Wood at the start of spring is expansive, direct, and growth-oriented —
            it moves toward the light without waiting for permission. The same quality that makes
            Tiger people natural leaders can become impulsiveness or difficulty accepting constraint
            when the chart lacks Metal to provide structure.
          </p>
          <p>
            The Yin branch holds three hidden stems: Jia Wood (甲) as the main stem, Bing Fire (丙)
            as the middle stem, and Wu Earth (戊) as the residual stem. This makes Yin one of the
            more complex branches — it contains Wood's drive, Fire's warmth and visibility, and
            Earth's stabilizing quality. A Tiger person's chart can express very differently
            depending on which hidden stem is activated by the luck cycle or annual branch.
          </p>
          <p>
            Yang polarity in the Tiger means the sign tends toward outward expression, initiative,
            and direct action. Tiger people often move first and recalibrate later. This is
            effective in environments that reward decisiveness, but it can create friction in
            situations that require patience and careful observation. The full reading depends on
            the Day Master and the month pillar — a Tiger year animal with a Yin Water Day Master
            reads very differently from one with a Yang Fire Day Master.
          </p>
          <p>
            The Tiger's protective quality comes from the Yin branch's position as the first spring
            branch. Spring energy in Bazi is associated with new growth, territorial instinct, and
            the drive to establish a domain. This is why Tiger people often feel a strong sense of
            responsibility for those in their circle — the protective impulse is structural, not
            just temperamental.
          </p>
        </>
      ),
      stats: [
        {
          value: "5",
          label: "Element versions",
          description: "Wood, Fire, Earth, Metal, and Water Tiger years modify the base sign.",
        },
      ],
    },
    {
      heading: "Career, compatibility, and 2026–2027 themes for Tiger",
      content: (
        <>
          <p>
            Career and wealth themes for Tiger favor environments that reward initiative,
            leadership, and the ability to act under uncertainty. Wood element associations point
            toward growth-oriented fields: education, healthcare, creative work, entrepreneurship,
            and roles that require building something from the ground up. Tiger energy is most
            productive when it has a clear territory to develop — Wood without direction tends to
            expand in all directions at once.
          </p>
          <p>
            Compatibility is traditionally strongest with Horse (Yin-Wu-Xu Fire frame), Dog
            (Yin-Wu-Xu Fire frame), and Pig (Yin-Hai combination). These pairings describe shared
            elemental rhythm and natural alliance. Monkey is the direct clash sign (Yin-Shen),
            describing opposing energy — Tiger-Monkey relationships can be highly productive when
            the tension is channeled into complementary roles. Snake is the harm sign, describing a
            subtler friction that can be harder to identify than a direct clash.
          </p>
          <p>
            For 2026 (Year of the Fire Horse), the Wu branch brings Yang Fire energy. For Tiger
            (Yin, Yang Wood), the Horse year activates the Yin-Wu-Xu Fire frame — a partial harmony
            that can amplify Fire energy in the chart. This tends to bring visibility, momentum, and
            the opportunity to act on plans that have been building.
          </p>
          <p>
            For 2027 (Year of the Fire Goat, Ding-Wei), starting{" "}
            {formatLongDate(getZodiacYearDates(2027).lunarNewYear)}, Tiger has no direct clash or
            combination with the Wei branch. After the faster pace of 2026&rsquo;s Fire triad, 2027
            is traditionally read as a calmer consolidation year; see the{" "}
            <Link href="/chinese-zodiac/2027-forecast" className={linkClass}>
              2027 Chinese zodiac forecast
            </Link>{" "}
            for all 12 signs. For work, money, love, and month-by-month notes, read the{" "}
            <Link href="/chinese-zodiac/2027-forecast/tiger" className={linkClass}>
              Tiger 2027 forecast
            </Link>
            .
          </p>
          <h3 id="tiger-age-table" className="scroll-mt-28">
            Tiger year age chart: ages reached in 2027
          </h3>
          <p>
            Subtract the birth year from 2027 to find the age reached on the 2027 birthday; before
            the birthday, subtract one more. This is birthday-based age, not traditional nominal
            age (sui).
          </p>
          <AgeTable id="tiger-ages" animal="Tiger" years={TIGER_YEARS} ageYear={2027} />
        </>
      ),
    },
  ],
  dragon: [
    {
      heading: "Years of the Dragon and the Chen branch",
      content: (
        <>
          <p>
            Recent Years of the Dragon include 1940, 1952, 1964, 1976, 1988, 2000, 2012, and 2024,
            with the next in 2036. The cycle repeats every 12 years. If you were born in January or
            early February, check the Lunar New Year boundary for that year — the zodiac year
            boundary and the Bazi solar-term boundary do not always coincide, and a few days can
            shift your sign.
          </p>
          <p><a href="#dragon-age-table" className={linkClass}>Check Dragon birth years and ages in 2026 and 2027</a> using the birthday-based lookup below.</p>
          <p>
            In the{" "}
            <Link href="/bazi/earthly-branches" className={linkClass}>
              Earthly Branch
            </Link>{" "}
            system, the Dragon corresponds to Chen (辰), the fifth branch. Chen governs the 7–9am
            window and the east-southeast direction. It is the third month of spring — the
            transitional point between spring and summer, when Wood energy begins to give way to
            Fire. This transitional quality is why Dragon energy in Bazi is associated with
            transformation, ambition, and the capacity to hold multiple energies simultaneously.
          </p>
          <p>
            The Dragon year comes in five elemental versions defined by the{" "}
            <Link href="/bazi/five-elements" className={linkClass}>
              Five Elements
            </Link>{" "}
            (Wu Xing): Wood Dragon (1964, 2024), Fire Dragon (1976, 2036), Earth Dragon (1988,
            2048), Metal Dragon (2000, 2060), and Water Dragon (1952, 2012). A Wood Dragon year
            carries a different quality from a Metal Dragon year. The elemental version modifies the
            base sign's expression and the kinds of pressure or support the year brings to each
            animal sign.
          </p>
        </>
      ),
    },
    {
      heading: "Dragon personality: what the Chen branch actually describes",
      content: (
        <>
          <p>
            Dragon symbolism emphasizes being charismatic, ambitious, and visionary. In classical
            Chinese almanac tradition, these traits connect to the Chen branch's Earth element and
            Yang polarity. Yang Earth in the transitional spring-summer period is fertile,
            expansive, and capable of holding great weight — but it also contains the energy of the
            season it is leaving (Wood) and the season it is entering (Fire). This complexity is why
            Dragon people often feel pulled in multiple directions simultaneously.
          </p>
          <p>
            The Chen branch holds three{" "}
            <Link href="/bazi/heavenly-stems" className={linkClass}>
              hidden stems
            </Link>
            : Wu Earth (戊) as the main stem, Yi Wood (乙) as the middle stem, and Gui Water (癸) as
            the residual stem. This makes Chen one of the most complex branches in the system — it
            contains Earth's stability, Wood's growth drive, and Water's depth and intelligence. A
            Dragon person's chart can express very differently depending on which hidden stem is
            activated by the luck cycle or annual branch.
          </p>
          <p>
            The Dragon is the only mythological animal in the 12-sign cycle, which reflects its
            unique position in Chinese cultural symbolism. In classical Chinese culture, the Dragon
            represents imperial authority, transformation, and the capacity to move between realms —
            earth, water, and sky. In Bazi, this translates to a sign that is comfortable with
            complexity and change, but can struggle with the ordinary demands of sustained,
            unglamorous effort.
          </p>
          <p>
            Yang polarity in the Dragon means the sign tends toward outward expression, ambition,
            and the drive to make an impact. Dragon people often think in large terms and can find
            small-scale work frustrating. The full reading depends on the Day Master and the month
            pillar — a Dragon year animal with a Jia Wood Day Master reads very differently from one
            with a Ji Earth Day Master.
          </p>
        </>
      ),
      stats: [
        {
          value: "5",
          label: "Element versions",
          description: "Wood, Fire, Earth, Metal, and Water Dragon years modify the base sign.",
        },
      ],
    },
    {
      heading: "Career, compatibility, and 2026–2027 themes for Dragon",
      content: (
        <>
          <p>
            Career and wealth themes for Dragon favor environments that reward vision, leadership,
            and the ability to work across multiple domains. Earth element associations point toward
            stable fields: real estate, finance, management, and roles that require holding a
            complex system together. Dragon energy is most productive when it has a large enough
            stage — Yang Earth without a clear purpose tends to accumulate without direction.
          </p>
          <p>
            Compatibility is traditionally strongest with Rat (Shen-Zi-Chen Water frame), Monkey
            (Shen-Zi-Chen Water frame), and Rooster (Chen-You combination). These pairings describe
            shared elemental rhythm and natural alliance. Dog is the direct clash sign (Chen-Xu),
            describing opposing Earth energy — Dragon-Dog relationships can be productive when the
            tension is channeled into complementary roles, but they require more conscious effort.
            Rabbit is the harm sign, describing a subtler friction.
          </p>
          <p>
            For 2026 (Year of the Fire Horse), the Wu branch brings Yang Fire energy. For Dragon
            (Chen, Yang Earth), Fire generates Earth in the generating cycle — the Horse year tends
            to bring resources, support, and the conditions for Dragon's ambitions to find traction.
            This is generally a favorable dynamic, though the full effect depends on the Day Master
            and the complete chart.
          </p>
          <p>
            For 2027 (Year of the Fire Goat, Ding-Wei), starting{" "}
            {formatLongDate(getZodiacYearDates(2027).lunarNewYear)}, there is no direct clash or
            combination between Chen and Wei; both are Earth branches, with Ding Yin Fire on the
            stem feeding Earth. Whether that added Earth helps or weighs on a Dragon depends on the
            Day Master and rest of the chart. See the{" "}
            <Link href="/chinese-zodiac/2027-forecast" className={linkClass}>
              2027 Chinese zodiac forecast
            </Link>{" "}
            for all 12 signs. For work, money, love, and month-by-month notes, read the{" "}
            <Link href="/chinese-zodiac/2027-forecast/dragon" className={linkClass}>
              Dragon 2027 forecast
            </Link>
            .
          </p>
        </>
      ),
    },
    {
      heading: "Year of the Dragon years list (1940–2036)",
      content: (
        <>
          <p>
            <strong>
              Year of the Dragon years list: 1940, 1952, 1964, 1976, 1988, 2000, 2012, and 2024,
              with the next Dragon year in 2036.
            </strong>{" "}
            The Dragon year repeats every 12 years, but each occurrence has a unique elemental
            pairing. The Heavenly Stem that rides above the Chen branch changes every cycle,
            producing five distinct Dragon types across a 60-year sexagenary cycle. The table lists
            each Dragon year with its element, stem-branch pair, exact Lunar New Year span, and the
            Li Chun date that many Bazi schools use as the year-pillar boundary.
          </p>
          <p>
            <strong>{DRAGON_RECENT_SPAN}</strong> The next Year of the Dragon begins on{" "}
            {formatLongDate(getZodiacYearDates(2036).lunarNewYear)}.
          </p>
          {animalYearDatesTable(animals.find((animal) => animal.slug === "dragon")!)}
          <h3 id="dragon-age-table" className="scroll-mt-28">Dragon year age chart: ages reached in 2026 and 2027</h3>
          <p>
            Subtract the Gregorian birth year from 2026 or 2027 to find the age reached on that
            year&rsquo;s birthday. Before that birthday, subtract one more. This is birthday-based
            age, not traditional nominal age (sui).
          </p>
          <div className="overflow-x-auto" role="region" aria-label="Dragon birth years and ages in 2026 and 2027" tabIndex={0}>
            <table className="w-full border-collapse text-sm">
              <caption className="text-left">Gregorian birth year and age on the 2026 and 2027 birthdays</caption>
              <thead>
                <tr>
                  <th scope="col" className="py-2 text-left">Birth year</th>
                  <th scope="col" className="py-2 text-left">Turns in 2026</th>
                  <th scope="col" className="py-2 text-left">Turns in 2027</th>
                </tr>
              </thead>
              <tbody>
                {[2024, 2012, 2000, 1988, 1976, 1964, 1952, 1940].map((year) => (
                  <tr key={year} className="border-ink-200 border-b dark:border-white/10">
                    <th scope="row" className="py-2 text-left font-normal">{year}</th>
                    <td className="py-2">{2026 - year}</td>
                    <td className="py-2">{2027 - year}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            The animal sign and age require separate checks. Someone born on January 10, 2025
            is still in the 2024 Dragon lunar year and turns 1 in 2026 or 2 in 2027. Someone born
            on January 10, 2024 turns 2 in 2026 or 3 in 2027, yet belongs to the preceding Rabbit
            lunar year. Use the exact date spans above before assigning a sign.
          </p>
          <p className="mt-4">
            The element modifier changes how the Dragon year expresses its energy. A Water Dragon
            year (1952, 2012) emphasizes strategy and depth; a Fire Dragon year (1976, 2036)
            emphasizes visibility and action. For year-specific guidance, start with the linked
            Dragon year pages in the table.
          </p>
        </>
      ),
    },
    {
      heading: "Dragon personality by Five Element type",
      content: (
        <>
          <p>
            <strong>
              Each Dragon elemental type brings a different flavor to the core Chen branch
              personality.
            </strong>{" "}
            While all Dragons share the Chen branch&rsquo;s ambition, charisma, and transformative
            energy, the Heavenly Stem of the birth year adds a distinct layer:
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-6">
            <li>
              <strong>Wood Dragon (Jia Chen, 甲辰):</strong> The most visionary and growth-oriented
              Dragon. Wood adds planning, expansion, and a long-term perspective. Wood Dragons tend
              to build systems and institutions rather than simply leading them. Notable period:
              1964, 2024.
            </li>
            <li>
              <strong>Fire Dragon (Bing Chen, 丙辰):</strong> The most charismatic and publicly
              visible Dragon. Fire adds expression, warmth, and a need for recognition. Fire Dragons
              thrive in performance, media, and high-visibility leadership. Notable period: 1976,
              2036.
            </li>
            <li>
              <strong>Earth Dragon (Wu Chen, 戊辰):</strong> The most stable and authoritative
              Dragon. Yang Earth on Yang Earth creates double grounding — steady, practical, and
              resistant to being moved. Earth Dragons excel in management, finance, and long-term
              planning. Notable period: 1988.
            </li>
            <li>
              <strong>Metal Dragon (Geng Chen, 庚辰):</strong> The most determined and precise
              Dragon. Metal adds structure, decisiveness, and a drive for quality. Metal Dragons are
              natural executives, engineers, and system-builders. Notable period: 2000.
            </li>
            <li>
              <strong>Water Dragon (Ren Chen, 壬辰):</strong> The most strategic and adaptable
              Dragon. Water adds depth, intelligence, and the ability to navigate complex
              situations. Water Dragons excel in research, strategy, and behind-the-scenes
              influence. Notable period: 1952, 2012.
            </li>
          </ul>
          <p className="mt-4">
            Your specific Dragon year type can be found using the{" "}
            <Link href="/tools/bazi-calculator" className={linkClass}>
              Bazi calculator
            </Link>
            , which shows the full stem-branch pair of your year pillar. The elemental modifier of
            your birth year interacts with your Day Master, month pillar, and the rest of the chart
            to create your complete profile.
          </p>
        </>
      ),
    },
    {
      heading: "Best next steps after a Dragon zodiac reading",
      content: (
        <>
          <p>
            If you came here for Dragon years, use this page as the year-animal layer, then choose
            the next step based on the question. A personal reading needs a full Bazi chart; a
            relationship question needs compatibility context; a yearly planning question needs the
            2026 forecast.
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <Link
              href="/tools/bazi-calculator"
              className="group border-ink-200 hover:border-brand-primary hover:shadow-ink-950/5 rounded-lg border bg-white p-4 transition hover:shadow-lg dark:border-white/10 dark:bg-white/5"
            >
              <span className="text-ink-950 dark:text-paper block text-sm font-semibold">
                Calculate the full chart
              </span>
              <span className="text-ink-600 dark:text-ink-300 mt-2 block text-sm leading-6">
                Check Day Master, month branch, hidden stems, and element balance.
              </span>
            </Link>
            <Link
              href="/tools/zodiac-compatibility"
              className="group border-ink-200 hover:border-brand-primary hover:shadow-ink-950/5 rounded-lg border bg-white p-4 transition hover:shadow-lg dark:border-white/10 dark:bg-white/5"
            >
              <span className="text-ink-950 dark:text-paper block text-sm font-semibold">
                Compare Dragon compatibility
              </span>
              <span className="text-ink-600 dark:text-ink-300 mt-2 block text-sm leading-6">
                Review Rat, Monkey, Rooster, Dog, and Rabbit patterns.
              </span>
            </Link>
            <Link
              href="/chinese-zodiac/2027-forecast/dragon"
              className="group border-ink-200 hover:border-brand-primary hover:shadow-ink-950/5 rounded-lg border bg-white p-4 transition hover:shadow-lg dark:border-white/10 dark:bg-white/5"
            >
              <span className="text-ink-950 dark:text-paper block text-sm font-semibold">
                Read the Dragon 2027 forecast
              </span>
              <span className="text-ink-600 dark:text-ink-300 mt-2 block text-sm leading-6">
                Career, love, birth-year notes, and key months in the Fire Goat year.
              </span>
            </Link>
          </div>
        </>
      ),
    },
  ],
};

// Per-animal SEO overrides for high-impression signs. Lets us tune the
// title (CTR) and directAnswer (the snippet AI Overviews / featured results
// quote) for signs that earn the most search impressions, without bloating
// the generic builder. Dragon alone earns ~50% of all site impressions.
const animalTitleOverrides: Partial<Record<string, string>> = {
  // 2026-12-01 (14-day review): PR #8 ("Next Is 2036") cut Dragon CTR from
  // 0.37% (43c/11,592i) to 0.15% (18c/11,868i) despite position improving
  // 7.8 -> 7.5 (zero-click self-cannibalization). Restore the winning list title.
  dragon: "Year of the Dragon Years List (1940–2036) & Exact Dates",
  ...horseGoatTitleOverrides,
  ...sevenAnimalTitleOverrides,
};

const animalDescriptionOverrides: Partial<Record<string, string>> = {
  ...horseGoatDescriptionOverrides,
  ...sevenAnimalDescriptionOverrides,
  rat:
    "Every Rat year with exact Lunar New Year and Li Chun dates, Jan/Feb birth cutoffs, five elements, 2027 ages, compatibility, and the 2027 Fire Goat outlook.",
  tiger:
    "Every Tiger year with exact Lunar New Year and Li Chun dates, Jan/Feb birth cutoffs, five elements, 2027 ages, compatibility, and the 2027 Fire Goat outlook.",
  dragon:
    "Every Dragon year from 1940 to 2036 with exact Lunar New Year start and end dates, Li Chun boundaries, 2026–2027 ages, five elements, traits, and compatibility.",
};

const animalDirectAnswerOverrides: Partial<Record<string, string>> = {
  ...horseGoatDirectAnswerOverrides,
  ...sevenAnimalDirectAnswerOverrides,
  dragon:
    `Dragon years are 1940, 1952, 1964, 1976, 1988, 2000, 2012, and 2024; the next Year of the Dragon is 2036. The most recent Dragon year ran from ${formatLongDate(getZodiacYearDates(2024).lunarNewYear)} to ${formatLongDate(getZodiacYearDates(2024).lastDay)}, and the next begins on ${formatLongDate(getZodiacYearDates(2036).lunarNewYear)}. Dragon is the fifth Chinese zodiac sign and corresponds to the Chen (辰) Earthly Branch; each occurrence adds one of the Five Elements.`,
};

// Rat, Tiger and Dragon: celebrity name lists removed on 2026-10-21;
// 2027 age tables and Fire Goat notes added 2026-12-20.
const animalDateModifiedOverrides: Partial<Record<string, string>> = {
  rat: "2026-12-20",
  tiger: "2026-12-20",
  dragon: "2026-12-20",
  horse: horseGoatDateModifiedBySlug.horse,
  goat: horseGoatDateModifiedBySlug.goat,
  ...Object.fromEntries(SEVEN_ANIMAL_SLUGS.map((slug) => [slug, sevenAnimalDateModified])),
};

// Sections for the animal pages that do not have hand-written guides. They
// state calendar facts from branch-facts.ts instead of generic personality copy.
function genericAnimalSections(animal: ZodiacAnimal): KnowledgePageProps["sections"] {
  const branch = branchFacts(animal.name);
  const rel = relationships(animal.name);
  const recent = mostRecentAnimalYear(animal);
  return [
    {
      heading: `Years of the ${animal.name}`,
      content: (
        <>
          <p>
            <strong>
              Recent Years of the {animal.name}: {animal.years}. The sign returns every 12 years;
              the next one after {recent} is {recent + 12}.
            </strong>{" "}
            Each occurrence pairs the {branch.pinyin} ({branch.chinese}) branch with a different
            Heavenly Stem, so the same animal appears as Wood, Fire, Earth, Metal, and Water
            versions across a 60-year cycle.
          </p>
          <p>
            A zodiac year starts at Lunar New Year, not on January 1. Lunar New Year falls between January 21 and February 20,
            so anyone born in that window should check the exact start date in the table below before
            assuming the sign.
          </p>
        </>
      ),
    },
    {
      heading: `The ${branch.pinyin} branch behind the ${animal.name}`,
      content: (
        <>
          <p>
            In the Chinese calendar the {animal.name} is a label for {branch.pinyin} ({branch.chinese}),
            the {animal.rank} of the twelve Earthly Branches. {branch.pinyin} is {animal.polarity}{" "}
            {animal.element}. It marks the two-hour period of {branch.hours}, the{" "}
            {branch.direction} direction, and {branch.season}.
          </p>
          <p>
            In a Bazi chart {branch.pinyin} is also the branch of the {ordinal(branch.month)} solar
            month, which begins at the {branch.jie} solar term. Its hidden stems are{" "}
            {hiddenStemsText(animal.name)}. Those hidden stems are why the same animal can read
            differently from one chart to another: they interact with the Day Master in ways the
            animal symbol does not show.
          </p>
        </>
      ),
    },
    {
      heading: `${animal.name} compatibility: combinations, triad, and clash`,
      content: (
        <>
          <p>
            The traditional relationships are fixed by branch position rather than by personality:
          </p>
          <ul className="list-disc space-y-2 pl-6">
            <li>
              <strong>Six combination (Liu He):</strong> {animal.name} and {rel.combination}.
            </li>
            <li>
              <strong>Triad (San He):</strong> {rel.triad.members.join(", ")}, which together form a{" "}
              {rel.triad.element} frame.
            </li>
            <li>
              <strong>Clash (Chong):</strong> {animal.name} and {rel.clash}, the branch six places
              away.
            </li>
            <li>
              <strong>Six harm (Liu Hai):</strong> {animal.name} and {rel.harm}.
            </li>
          </ul>
          <p>
            These pairings describe how the branches interact in a calendar or chart. They are not
            a verdict on any relationship, and a full Bazi comparison looks at all four pillars of
            both people. The{" "}
            <Link href="/blog/chinese-zodiac-compatibility-chart" className={linkClass}>
              compatibility chart
            </Link>{" "}
            lists the same patterns for every sign.
          </p>
        </>
      ),
    },
    {
      heading: `Traditional ${animal.name} traits, and 2026`,
      content: (
        <>
          <p>
            Popular zodiac writing describes {animal.name} people as {animal.traits}. Treat that as
            cultural symbolism attached to the {branch.pinyin} branch, not as a personality test:
            the year animal is one of eight characters in a birth chart, and the Day Master (the
            stem of the day pillar) carries more weight in a Bazi reading.
          </p>
          <p>
            2026 is a Bing-Wu (丙午) Fire Horse year. For the {animal.name}, Wu is{" "}
            {relationTo(animal.name, "Horse")}. The{" "}
            <Link href="/chinese-zodiac/2026-forecast" className={linkClass}>
              2026 forecast
            </Link>{" "}
            explains how that relationship is usually read, and why it should be checked against
            the full chart.
          </p>
        </>
      ),
    },
  ];
}

function ordinal(n: number): string {
  const suffix = n % 10 === 1 && n !== 11 ? "st" : n % 10 === 2 && n !== 12 ? "nd" : n % 10 === 3 && n !== 13 ? "rd" : "th";
  return `${n}${suffix}`;
}

// The Dragon page already carries its own years-and-dates table; every other
// animal gets the generated dates section directly after its years overview.
function withYearDatesSection(
  animal: ZodiacAnimal,
  sections: KnowledgePageProps["sections"]
): KnowledgePageProps["sections"] {
  if (animal.slug === "dragon") return sections;
  return [sections[0], animalYearDatesSection(animal), ...sections.slice(1)];
}

const animalPages = animals.map((animal) =>
  buildPage({
    slug: animal.slug,
    path: `/chinese-zodiac/${animal.slug}`,
    title:
      animalTitleOverrides[animal.slug] ??
      `Year of the ${animal.name}: Years List, Traits & Compatibility`,
    description:
      animalDescriptionOverrides[animal.slug] ??
      `Year of the ${animal.name}: full years list (${animal.years}), personality traits, compatibility matches and clashes, plus the 2026 forecast.`,
    entityName: `Year of the ${animal.name}`,
    entityType: "DefinedTerm",
    subtitle: `${animal.name} personality, compatibility, years, career themes, and 2026 guidance.`,
    directAnswer:
      animalDirectAnswerOverrides[animal.slug] ??
      `People born in the Year of the ${animal.name} are known for being ${animal.traits}. According to Chinese zodiac tradition, ${animal.name} ranks ${animal.rank} in the 12-year cycle and belongs to the ${animal.element} branch context, governed by ${animal.polarity} energy in the Earthly Branch system.`,
    breadcrumbs: breadcrumbs(animal.name, `/chinese-zodiac/${animal.slug}`),
    schema: {
      headline: "",
      description: "",
      url: "",
      datePublished: animal.datePublished,
      dateModified: animalDateModifiedOverrides[animal.slug] ?? "2026-10-20",
    },
    stats: [
      {
        value: animal.rank,
        label: "Cycle rank",
        description: `${animal.name} position in the 12-year sequence.`,
      },
      {
        value: animal.element,
        label: "Branch element",
        description: `${animal.branch} branch elemental association.`,
      },
      { value: "12", label: "Year cycle", description: "The animal returns every 12 years." },
    ],
    citations: [
      {
        label: "《尔雅·释天》(Erya, Han Dynasty)",
        source: `${animal.name} corresponds to the ${animal.branch} branch in the 12-branch cycle.`,
        url: "https://zh.wikisource.org/wiki/%E7%88%BE%E9%9B%85/%E9%87%8B%E5%A4%A9",
      },
      {
        label: "Martin Palmer, T'ung Shu: The Ancient Chinese Almanac (1986)",
        source:
          "Animal years and compatibility groups are preserved in traditional Chinese almanac practice.",
        url: "https://books.google.com/books?q=Martin+Palmer+Tung+Shu+Ancient+Chinese+Almanac",
      },
    ],
    sections: withYearDatesSection(animal, animalSections[animal.slug] ?? genericAnimalSections(animal)),
    faqs: animal.slug === "dragon" ? faqs(animal) : [...faqs(animal), animalYearDatesFaq(animal)],
    relatedLinks: [
      {
        title: `${animal.name} 2027 Forecast`,
        href: `/chinese-zodiac/2027-forecast/${animal.slug}`,
        description: `Fire Goat year notes for the ${animal.name}: work, money, love, birth years, and key months.`,
      },
      ...siblingAnimalLinks(animal),
      ...indexingRecoveryLinks,
      {
        title: "Chinese Zodiac Compatibility",
        href: "/blog/chinese-zodiac-compatibility-chart",
        description: "Compare harmony pairs, triangular groups, and clash pairs.",
      },
      {
        title: "Chinese Zodiac Compatibility Chart",
        href: "/blog/chinese-zodiac-compatibility-chart",
        description: `Look up how the ${animal.name} pairs with all 12 signs across triads, harmony pairs, and clashes.`,
      },
      {
        title: "2026 Chinese Zodiac Forecast",
        href: "/chinese-zodiac/2026-forecast",
        description: "Read the year overview for all 12 animals.",
      },
      {
        title: "Earthly Branches",
        href: "/bazi/earthly-branches",
        description: `The ${animal.branch} branch behind the ${animal.name} sign — hidden stems, season, and direction.`,
      },
      {
        title: "What Is Bazi? (Four Pillars of Destiny)",
        href: "/bazi/what-is-bazi",
        description:
          "Learn how Bazi (Four Pillars of Destiny) expands a single zodiac year sign into eight characters.",
      },
      {
        title: "Bazi Overview",
        href: "/bazi",
        description: "Go beyond the year animal with a Four Pillars chart.",
      },
    ],
    nextSteps:
      animal.slug === "dragon"
        ? [
            {
              title: "Earthly Branches: Chen (Dragon) in Bazi",
              href: "/bazi/earthly-branches",
              description: "Read the Chen branch, hidden stems, season, and combinations behind the Dragon sign.",
            },
            {
              title: "Chinese Zodiac Overview",
              href: "/chinese-zodiac",
              description: "Place the Dragon inside the 12-animal cycle, its elements, and the year-boundary rules.",
            },
            {
              title: "2027 Chinese Zodiac Forecast",
              href: "/chinese-zodiac/2027-forecast",
              description: "See how the Fire Goat year is commonly read before applying it to a full personal chart.",
            },
          ]
        : undefined,
    nextStepsTracking:
      animal.slug === "dragon" ? { source: "dragon_next_steps" } : undefined,
    cta:
      animal.slug === "dragon"
        ? cta("Go beyond the Dragon year animal", {
            description:
              "The Dragon year animal is only one layer. Use the free Bazi calculator to check the year, month, day, and hour pillars before making the reading personal.",
            href: "/tools/bazi-calculator",
            label: "Calculate full Bazi chart",
            tracking: { source: "dragon_primary_cta" },
            placement: "after-first-section",
          })
        : cta(`Compare ${animal.name} compatibility`),
  })
);

const compatibility = buildPage({
  slug: "compatibility",
  path: "/chinese-zodiac/compatibility",
  title: "Chinese Zodiac Compatibility: Best Matches and Clash Pairs",
  description:
    "Chinese zodiac compatibility explains harmony pairs, triangular groups, and clash relationships across the 12 animal signs.",
  entityName: "Chinese Zodiac Compatibility",
  entityType: "DefinedTerm",
  subtitle: "A practical map of harmony, support, and tension across the 12 animal signs.",
  directAnswer:
    "Chinese zodiac compatibility compares the 12 animal signs through harmony pairs, triangular groups, and clash pairs. The system highlights easy rhythm, shared values, and likely friction, but it should be used as a conversation tool rather than a fixed judgment about any relationship.",
  breadcrumbs: breadcrumbs("Compatibility", "/chinese-zodiac/compatibility"),
  schema: {
    headline: "",
    description: "",
    url: "",
    datePublished: "2026-01-05",
    dateModified: "2026-07-12",
  },
  stats: [
    {
      value: "6",
      label: "Harmony pairs",
      description: "Rat-Ox, Tiger-Pig, Rabbit-Dog, Dragon-Rooster, Snake-Monkey, Horse-Goat.",
    },
    { value: "4", label: "Triangular groups", description: "Affinity groups of three animals." },
    { value: "6", label: "Clash pairs", description: "Opposite branch relationships." },
  ],
  citations: [
    {
      label: "《尔雅·释天》(Erya, Han Dynasty)",
      source: "Compatibility derives from relationships among the 12 Earthly Branches.",
      url: "https://zh.wikisource.org/wiki/%E7%88%BE%E9%9B%85/%E9%87%8B%E5%A4%A9",
    },
    {
      label: "Martin Palmer, T'ung Shu: The Ancient Chinese Almanac (1986)",
      source:
        "Harmony and clash signs are used in relationship and date-selection contexts in traditional almanac practice.",
      url: "https://books.google.com/books?q=Martin+Palmer+Tung+Shu+Ancient+Chinese+Almanac",
    },
  ],
  sections: [
    {
      heading: "Harmony pairs and triangular groups",
      content: (
        <>
          <p>
            Six harmony pairs describe direct support. Four triangular groups describe shared rhythm
            across three signs. These patterns can explain why some relationships feel easy from the
            beginning.
          </p>
          <p>
            The six harmony pairs are Rat-Ox, Tiger-Pig, Rabbit-Dog, Dragon-Rooster, Snake-Monkey,
            and Horse-Goat. The four triangular groups are Rat-Dragon-Monkey, Ox-Snake-Rooster,
            Tiger-Horse-Dog, and Rabbit-Goat-Pig. They work as a quick map of branch affinity, not
            as proof that two people will automatically agree.
          </p>
          <p>
            Harmony pairs often describe daily cooperation: one sign supplies what the other can
            use. Triangular groups are broader and can describe shared direction, long-term values,
            or a familiar rhythm across friendship, family, and collaboration.
          </p>
          <p>
            In content terms, this is the difference between a lookup result and an interpretation.
            A lookup can list Rat-Ox as a harmony pair. An interpretation explains what kind of
            support the pair may need to practice in ordinary life.
          </p>
        </>
      ),
    },
    {
      heading: "Clashes and challenges",
      content: (
        <>
          <p>
            Clash pairs show opposing branch positions. They can point to different pacing, values,
            or priorities. A clash does not make a relationship impossible; it simply asks for
            clearer agreements.
          </p>
          <p>
            The six clash pairs are Rat-Horse, Ox-Goat, Tiger-Monkey, Rabbit-Rooster, Dragon-Dog,
            and Snake-Pig. A clash can be energizing when both people understand the contrast and
            exhausting when the contrast is ignored.
          </p>
          <p>
            Clash language should be handled carefully. It can describe different speeds, decision
            styles, emotional rhythms, or needs for independence, but it should not be used to
            frighten people away from a relationship or collaboration.
          </p>
          <p>
            A practical reading turns a clash into a conversation topic. Rat-Horse can discuss
            pacing, Ox-Goat can discuss security and flexibility, Tiger-Monkey can discuss
            independence and cleverness, and Dragon-Dog can discuss idealism and realism.
          </p>
        </>
      ),
    },
    {
      heading: "Use zodiac compatibility with Bazi",
      content: (
        <>
          <p>
            A full compatibility reading should compare complete Bazi charts. The year animal is
            useful, but the day pillar, spouse palace, elements, and luck cycles provide more
            practical detail.
          </p>
          <p>
            A practical workflow is to start with the year-animal pattern, then compare Day Masters,
            element balance, spouse-palace indicators, and current timing cycles. That sequence
            keeps the accessible zodiac layer while preventing it from becoming a one-sign verdict.
          </p>
          <p>
            Bazi adds detail because relationship patterns can appear in the day pillar, hidden
            stems, Ten Gods, and luck cycles. Two people with a difficult year-animal match may
            still have supportive chart structure elsewhere, while a harmonious animal pair may
            still need work in timing, communication, or shared values.
          </p>
          <p>
            The year animal is therefore best used as the first chapter, not the conclusion. It can
            open a useful conversation, then the full Four Pillars chart can test whether the
            pattern is central or only peripheral.
          </p>
        </>
      ),
    },
    {
      heading: "How to interpret a result",
      content: (
        <>
          <p>
            Read a supportive result as an invitation to notice shared rhythm. Read a challenging
            result as an invitation to name the specific difference: speed, emotional style,
            communication preference, independence, security needs, or decision timing.
          </p>
          <p>
            The healthiest compatibility use is conversational. It should help two people ask better
            questions about how they relate, not rank one pairing as permanently lucky or unlucky.
          </p>
          <p>
            A simple result can be read in three steps: identify the branch relationship, name the
            likely rhythm, and choose one practical behavior. For harmony, that behavior may be
            appreciation and shared planning. For clash, it may be pacing agreements and room for
            difference.
          </p>
          <p>
            Keep the branch rule beside the interpretation so the conclusion remains traceable. “Rat
            and Horse clash” names the rule; “agree on pace and independence” translates that rule
            into a behavior the two people can actually discuss.
          </p>
        </>
      ),
    },
    {
      heading: "Where to go next",
      content: (
        <>
          <p>
            Use the{" "}
            <Link
              href="/tools/zodiac-compatibility"
              className="text-brand-primary decoration-brand-primary/30 dark:text-gold-300 underline"
            >
              zodiac compatibility tool
            </Link>{" "}
            for a quick comparison, then read the{" "}
            <Link
              href="/blog/chinese-zodiac-compatibility-chart"
              className="text-brand-primary decoration-brand-primary/30 dark:text-gold-300 underline"
            >
              compatibility chart
            </Link>{" "}
            for all 12 signs.
          </p>
          <p>
            If the question involves relationship timing or long-term decisions, continue into{" "}
            <Link
              href="/bazi/ten-gods"
              className="text-brand-primary decoration-brand-primary/30 dark:text-gold-300 underline"
            >
              Bazi Ten Gods
            </Link>{" "}
            so the year branch is checked against the full Four Pillars chart.
          </p>
          <p>
            For a lighter reading, stay with the Chinese Zodiac pages. For a serious relationship or
            timing question, use the zodiac result as a starting note and then compare full Bazi
            charts.
          </p>
        </>
      ),
    },
  ],
  faqs: faqs(),
  relatedLinks: zodiacLinks,
  cta: cta(),
});

const forecast2026 = buildPage({
  slug: "2026-forecast",
  path: "/chinese-zodiac/2026-forecast",
  title: "2026 Chinese Zodiac Forecast: Year of the Fire Horse",
  description:
    "The 2026 Chinese zodiac forecast summarizes Fire Horse year themes for all 12 animal signs with responsible self-reflection guidance.",
  entityName: "2026 Chinese Zodiac Forecast",
  entityType: "DefinedTerm",
  subtitle: "A Fire Horse year overview for all 12 signs, updated for 2026 planning.",
  directAnswer:
    "2026 is the Bing Wu Fire Horse year. The cultural zodiac year begins at Lunar New Year on February 17, while many Bazi schools change the year pillar at Li Chun around February 4. Horse and Fire themes emphasize movement, visibility, and independence, but a personal forecast still requires the full birth chart.",
  breadcrumbs: breadcrumbs("2026 Forecast", "/chinese-zodiac/2026-forecast"),
  schema: {
    headline: "",
    description: "",
    url: "",
    datePublished: "2026-01-15",
    dateModified: "2026-07-13",
  },
  stats: [
    { value: "2026", label: "Forecast year", description: "A Horse-year planning cycle." },
    {
      value: "12",
      label: "Animal signs",
      description: "Each sign needs a separate year overview.",
    },
    {
      value: "5",
      label: "Life areas",
      description: "Career, money, love, health, and personal growth.",
    },
  ],
  citations: [
    {
      label: "《尔雅·释天》(Erya, Han Dynasty)",
      source: "Yearly animal forecasts derive from the 12-branch cycle.",
      url: "https://zh.wikisource.org/wiki/%E7%88%BE%E9%9B%85/%E9%87%8B%E5%A4%A9",
    },
    {
      label: "Joey Yap, Bazi: The Destiny Code (2007)",
      source: "Annual energy is best read against a complete natal chart for better context.",
      url: "https://books.google.com/books?q=Joey+Yap+Bazi+The+Destiny+Code",
    },
    {
      label: "Hong Kong Observatory: Gregorian-Lunar Calendar Conversion",
      source: "Official 2026 calendar conversion table confirming Lunar New Year on February 17.",
      url: "https://www.hko.gov.hk/en/gts/time/calendar/pdf/files/2026e.pdf",
    },
  ],
  sections: [
    {
      heading: "What the Fire Horse year emphasizes",
      content: (
        <>
          <p>
            Horse symbolism favors momentum, courage, travel, expression, and independence. Fire
            adds visibility and speed. In practical terms, 2026 supports action, but it also asks
            for pacing and clear priorities.
          </p>
          <p>
            A Fire Horse year can feel energizing because both the animal and the element point
            toward movement. The risk is overextension: too many public commitments, too much speed,
            or decisions made for excitement rather than long-term fit.
          </p>
          <p>
            Fire in Five Element language relates to visibility, warmth, expression, and intensity.
            Horse relates to motion, independence, and social momentum. Together they create a year
            image that favors action, but they also make rest, focus, and decision hygiene more
            important.
          </p>
          <p>
            The best use is to identify where more movement is helpful and where it would create
            noise. A person stuck in delay may need the Horse push. A person already overextended
            may need the opposite: clearer limits and slower commitments.
          </p>
        </>
      ),
    },
    {
      heading: "How each sign can use the year",
      content: (
        <>
          <p>
            Rat and Horse signs may need more pacing because they sit opposite each other in the
            branch cycle. Tiger and Dog can find the Horse rhythm easier through affinity. Every
            sign should still compare the year with personal Bazi elements.
          </p>
          <p>
            Ox, Rabbit, Dragon, Snake, Goat, Monkey, Rooster, and Pig each need a more specific
            comparison between the Horse branch and the person's full chart. The year animal gives
            the headline; the Bazi chart explains whether Fire supports, drains, controls, or
            complicates the natal structure.
          </p>
          <p>
            A Rat reader may notice opposition and movement. A Tiger or Dog reader may notice
            momentum through the Fire frame. A Goat reader may notice cooperative support. A Horse
            reader may experience a year that amplifies familiar themes, which can be powerful when
            focused and scattered when unmanaged.
          </p>
          <p>
            For every sign, the question should be practical: what should become more visible, what
            needs better pacing, what relationship pattern needs clarity, and what project deserves
            momentum before the year accelerates too quickly.
          </p>
        </>
      ),
    },
    {
      heading: "Career, money, love, and health themes",
      content: (
        <>
          <p>
            Career themes favor visibility, movement, and clearer personal direction. Money themes
            favor active planning rather than impulsive spending. Love themes favor honest pacing
            because Fire Horse energy can move quickly before trust has caught up.
          </p>
          <p>
            Health and energy themes should be treated carefully. In a symbolic forecast, Fire can
            describe heat, speed, intensity, and overstimulation. It is a prompt to watch pace and
            recovery, not a medical prediction.
          </p>
          <p>
            Career planning can use the year to choose visible projects and clearer direction. Money
            planning should focus on disciplined movement, because Fire Horse symbolism can
            encourage faster spending or bigger risks. Relationship planning should leave room for
            independence without turning independence into avoidance.
          </p>
          <p>
            Personal growth work may involve confidence and public expression. The year favors
            action, but the strongest action is usually selective: fewer priorities, better timing,
            and enough recovery to keep momentum from becoming burnout.
          </p>
        </>
      ),
      stats: [
        {
          value: "4",
          label: "Life areas",
          description: "Career, money, relationships, and wellbeing should be read separately.",
        },
      ],
    },
    {
      heading: "How to personalize the forecast",
      content: (
        <>
          <p>
            Start with your year animal, then check your Day Master and month branch in a complete
            Bazi chart. If the arriving Horse branch supports your chart, the year may feel easier
            to use. If it clashes or creates excess, the same energy may require pacing and clearer
            boundaries.
          </p>
          <p>
            For people born near late January or early February, confirm the year boundary before
            reading the sign. Popular zodiac calendars and Four Pillars calculations may use
            different boundary rules.
          </p>
          <p>
            Then ask how Fire relates to the chart. If Fire supports the Day Master, the year may
            bring useful visibility, confidence, or output. If Fire is excessive, the same year may
            require cooling routines, less impulsive scheduling, and stronger boundaries around
            attention.
          </p>
          <p>
            Personalization is not about making a stronger prediction. It is about narrowing the
            question so the forecast becomes actionable rather than generic.
          </p>
        </>
      ),
    },
    {
      heading: "2026 date boundaries and a quarterly planning rhythm",
      content: (
        <>
          <p>
            The cultural Year of the Horse begins at Lunar New Year on February 17, 2026. Many Bazi
            schools use Li Chun, around February 4, as the year-pillar boundary. Someone born
            between those dates may therefore be described as a Snake in a Lunar New Year zodiac
            calendar and a Horse in a solar-term Four Pillars calculation. State the boundary before
            assigning the sign.
          </p>
          <p>
            Use January and early February to close unfinished commitments and choose a small number
            of priorities. From Lunar New Year through spring, the Horse theme favors starting
            visible work, but each commitment should have a time limit and a clear owner. Movement
            is useful when it advances a selected direction, not when it multiplies obligations.
          </p>
          <p>
            During summer, review pace, spending, and recovery because seasonal Fire can reinforce
            the Fire Horse image. This is symbolic planning guidance rather than a health
            prediction. The practical questions are whether the schedule is sustainable, whether
            high-visibility work is producing results, and which commitments can be reduced before
            they compete for attention.
          </p>
          <p>
            In autumn, consolidate what the earlier momentum created. Document repeatable processes,
            strengthen financial boundaries, and decide which relationships or projects deserve a
            longer cycle. In winter, compare the year&apos;s actual outcomes with the original plan
            instead of treating a general forecast as proof after the fact.
          </p>
          <p>
            For each quarter, record one desired movement, one pacing limit, and one observable
            review date. Then compare those choices with the full Bazi chart if personal timing
            matters. This keeps the annual animal theme broad and useful without claiming that
            everyone born under one sign will experience the same events.
          </p>
          <p>
            Horse-year relationships also need context. Rat forms the direct Zi-Wu clash, Goat forms
            a six-harmony pair with Horse, and Tiger-Horse-Dog form a Fire triad. These are branch
            relationships, not rankings of who will have a good year. Check which branches already
            exist in the natal chart and whether the arriving Horse completes, supports, or
            pressures a larger pattern before drawing a personal conclusion.
          </p>
          <p>
            If no birth time is available, keep the reading at year-sign level and say so. Missing
            hour data limits palace and timing detail; inventing precision does not improve the
            forecast.
          </p>
          <p>
            Recheck the plan when work, relationship, or health circumstances materially change
            during the year.
          </p>
        </>
      ),
    },
    {
      heading: "Where to go next",
      content: (
        <>
          <p>
            Read the{" "}
            <Link
              href="/blog/chinese-zodiac-2026-forecast"
              className="text-brand-primary decoration-brand-primary/30 dark:text-gold-300 underline"
            >
              Chinese Zodiac 2026 forecast
            </Link>{" "}
            for a shorter editorial view, or use the{" "}
            <Link
              href="/tools/bazi-calculator"
              className="text-brand-primary decoration-brand-primary/30 dark:text-gold-300 underline"
            >
              Bazi calculator
            </Link>{" "}
            to place the annual theme inside a full chart. Looking ahead, the{" "}
            <Link href="/chinese-zodiac/2027-forecast" className={linkClass}>
              2027 Fire Goat forecast
            </Link>{" "}
            covers the year that starts on February 6, 2027.
          </p>
          <p>
            For relationship questions during the year, pair this page with the{" "}
            <Link
              href="/blog/chinese-zodiac-compatibility-chart"
              className="text-brand-primary decoration-brand-primary/30 dark:text-gold-300 underline"
            >
              compatibility guide
            </Link>{" "}
            instead of reading the forecast as a single prediction.
          </p>
        </>
      ),
    },
  ],
  faqs: faqs(),
  relatedLinks: zodiacLinks,
  cta: cta("Explore zodiac compatibility before 2026"),
});

const forecast2027 = buildPage({
  slug: "2027-forecast",
  path: "/chinese-zodiac/2027-forecast",
  title: "2027 Chinese Zodiac Forecast: Year of the Fire Goat (All 12 Signs)",
  description:
    "2027 Chinese zodiac forecast for the Year of the Fire Goat (Ding-Wei): exact Lunar New Year and Li Chun dates, Tai Sui clash signs, and 2027 outlook for all 12 signs.",
  entityName: "2027 Chinese Zodiac Forecast",
  entityType: "DefinedTerm",
  subtitle: "Fire Goat year dates, Tai Sui signs, and a branch-based note for every sign.",
  directAnswer: forecast2027DirectAnswer,
  breadcrumbs: breadcrumbs("2027 Forecast", "/chinese-zodiac/2027-forecast"),
  schema: {
    headline: "",
    description: "",
    url: "",
    datePublished: "2026-11-17",
    dateModified: "2026-12-26",
  },
  stats: [
    { value: "2027", label: "Forecast year", description: "Ding-Wei, the Fire Goat year." },
    { value: "12", label: "Animal signs", description: "Each sign has its own branch note." },
    { value: "4", label: "Tai Sui signs", description: "Goat, Ox, Dog, and Rat." },
  ],
  citations: [
    {
      label: "《尔雅·释天》(Erya, Han Dynasty)",
      source: "Records the 12 Earthly Branches behind the annual animal cycle.",
      url: "https://zh.wikisource.org/wiki/%E7%88%BE%E9%9B%85/%E9%87%8B%E5%A4%A9",
    },
    {
      label: "《三命通会》(San Ming Tong Hui, Ming Dynasty)",
      source: "Classical source for branch combinations, clashes, harms, and punishments used in annual readings.",
    },
    {
      label: "Hong Kong Observatory: Gregorian-Lunar Calendar Conversion",
      source: "Official conversion tables used to verify the 2027 Lunar New Year date.",
      url: "https://www.hko.gov.hk/en/gts/time/conversion.htm",
    },
  ],
  sections: forecast2027Sections,
  faqs: forecast2027Faqs,
  relatedLinks: zodiacLinks,
  nextSteps: [
    {
      title: "Year of the Goat (2027 Fire Goat)",
      href: "/chinese-zodiac/goat",
      description: "Check Goat years, element types, 2027 ages, and compatibility with all 12 signs.",
    },
    {
      title: "Free Bazi Calculator",
      href: "/tools/bazi-calculator",
      description: "Check how the 2027 Ding-Wei pillar interacts with your Day Master and luck pillar.",
    },
    {
      title: "Zodiac Compatibility Calculator",
      href: "/tools/zodiac-compatibility",
      description: "Compare any two animal signs across harmony pairs, triads, and clashes.",
    },
  ],
  nextStepsTracking: { source: "forecast_2027_next_steps" },
  cta: cta("See how the 2027 Fire Goat affects your full Bazi chart", {
    description:
      "Your year sign is only one of four pillars. Check your Day Master, month branch, and luck pillar in the free Bazi calculator to personalize the 2027 Ding-Wei forecast.",
    href: "/tools/bazi-calculator",
    label: "Check your 2027 Bazi chart",
    tracking: { source: "forecast_2027_primary_cta" },
    placement: "after-first-section",
  }),
});

// ── Per-sign 2027 forecast pages ─────────────────────────────────────────

// The outlooks that name each sign's 2027 annual stars (in Chinese).
const HK01_OUTLOOKS = [
  { slugs: ["pig", "rat", "ox", "tiger"], url: "https://global.hk01.com/%E5%BC%80%E7%BD%90/60390008/%E5%B1%9E%E7%8C%AA-%E9%BC%A0-%E7%89%9B-%E8%99%8E2027%E7%BE%8A%E5%B9%B4%E8%BF%90%E7%A8%8B%E8%BF%90%E5%8A%BF-%E5%B1%9E%E7%8C%AA%E5%A4%9A%E5%AE%98%E9%9D%9E-%E5%B1%9E%E7%89%9B%E6%9C%89%E5%A4%A7%E7%A0%B4%E8%B4%A2" },
  { slugs: ["rabbit", "dragon", "snake", "horse"], url: "https://global.hk01.com/%E5%BC%80%E7%BD%90/60390010/%E5%B1%9E%E5%85%94-%E9%BE%99-%E8%9B%87-%E9%A9%AC2027%E7%BE%8A%E5%B9%B4%E8%BF%90%E7%A8%8B%E8%BF%90%E5%8A%BF-%E5%B1%9E%E9%A9%AC%E6%98%93%E5%88%86%E6%89%8B-%E5%B1%9E%E5%85%94%E6%98%93%E8%A7%81%E8%A1%80" },
  { slugs: ["goat", "monkey", "rooster", "dog"], url: "https://global.hk01.com/%E5%BC%80%E7%BD%90/60390007/%E5%B1%9E%E7%BE%8A-%E7%8C%B4-%E9%B8%A1-%E7%8B%972027%E7%BE%8A%E5%B9%B4%E8%BF%90%E7%A8%8B%E8%BF%90%E5%8A%BF-%E5%B1%9E%E7%BE%8A%E7%8A%AF%E5%A4%AA%E5%B2%81-%E5%B1%9E%E7%8C%B4%E6%98%93%E6%9C%89%E5%A9%9A%E5%A4%96%E6%83%85" },
];

function signForecastLink(sign: SignForecast) {
  return {
    title: `${sign.animal} 2027 Forecast`,
    href: `/chinese-zodiac/2027-forecast/${sign.slug}`,
    description: sign.subtitle,
  };
}

const signForecastPages = SIGN_FORECASTS_2027.map((sign, index) => {
  const path = `/chinese-zodiac/2027-forecast/${sign.slug}`;
  const count = SIGN_FORECASTS_2027.length;
  return buildPage({
    slug: `2027-forecast/${sign.slug}`,
    path,
    title: sign.title,
    description: sign.description,
    entityName: `${sign.animal} 2027 Forecast`,
    entityType: "Article",
    subtitle: sign.subtitle,
    directAnswer: sign.directAnswer,
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Chinese Zodiac", href: "/chinese-zodiac" },
      { label: "2027 Forecast", href: "/chinese-zodiac/2027-forecast" },
      { label: sign.animal, href: path },
    ],
    schema: {
      headline: "",
      description: "",
      url: "",
      datePublished: "2026-12-26",
      dateModified: "2026-12-26",
    },
    stats: sign.stats,
    citations: [
      {
        label: "《三命通会》(San Ming Tong Hui, Ming Dynasty)",
        source: "Classical source for the branch combinations, triads, clashes, harms, and punishments used here.",
      },
      {
        label: "HK01 (香港01): 2027 Goat year outlooks",
        source: `Chinese-language almanac outlook listing the annual stars of the ${sign.animal} in 2027.`,
        url: HK01_OUTLOOKS.find((outlook) => outlook.slugs.includes(sign.slug))!.url,
      },
      {
        label: "Hong Kong Observatory: Gregorian-Lunar Calendar Conversion",
        source: "Official conversion tables for checking Lunar New Year dates.",
        url: "https://www.hko.gov.hk/en/gts/time/conversion.htm",
      },
    ],
    sections: signSections(sign),
    faqs: sign.faqs,
    relatedLinks: [
      {
        title: `Year of the ${sign.animal}`,
        href: `/chinese-zodiac/${sign.slug}`,
        description: `All ${sign.animal} years with exact dates, element types, traits, and compatibility.`,
      },
      {
        title: "2027 Forecast: All 12 Signs",
        href: "/chinese-zodiac/2027-forecast",
        description: "Fire Goat year dates, the Tai Sui list, and a note for every sign.",
      },
      signForecastLink(SIGN_FORECASTS_2027[(index + count - 1) % count]),
      signForecastLink(SIGN_FORECASTS_2027[(index + 1) % count]),
      {
        title: "Zodiac Compatibility Calculator",
        href: "/tools/zodiac-compatibility",
        description: `Compare the ${sign.animal} with any other sign.`,
      },
    ],
    cta: cta(`Go beyond the ${sign.animal} year sign`, {
      description:
        "Your year animal is one of four pillars. Enter your birth date and time to see how Ding-Wei meets your own Day Master and branches.",
      href: "/tools/bazi-calculator",
      label: "Check your free Bazi chart",
      tracking: { source: "forecast_2027_sign_primary_cta" },
      placement: "after-first-section",
    }),
  });
});

// ── Year-specific zodiac pages ──────────────────────────────────────────
// Each page targets a specific animal-year combination (e.g. Dragon/1976)
// to capture long-tail searches like "year of the dragon 1976 meaning"

function withArticle(word: string): string {
  return /^[AEIOU]/i.test(word) ? `an ${word}` : `a ${word}`;
}

function buildYearPage(
  animal: ZodiacAnimal,
  year: string,
  stemBranch: string,
  elementLabel: string,
  elementDesc: string
) {
  const slug = `${animal.slug}/${year}`;
  const path = `/chinese-zodiac/${slug}`;
  const yearSign = `${year} Year of the ${animal.name}`;
  const elementAnimal = `${elementLabel} ${animal.name}`;
  const element = elementLabel.toLowerCase();
  const stem = stemBranch.split("-")[0];
  // "Geng-Chen (庚辰)" -> "Geng-Chen, 庚辰" so it can sit inside parentheses.
  const stemBranchLabel = stemBranch.replace(" (", ", ").replace(")", "");
  const dates = getZodiacYearDates(Number(year));
  const previousSign = animals[(animals.indexOf(animal) + animals.length - 1) % animals.length];
  const span = describeZodiacYearSpan(animal.name, dates);
  return buildPage({
    slug,
    path,
    title: `${year} Year of the ${animal.name} (${elementLabel}): Dates & Li Chun`,
    description: `${year} is the ${elementAnimal} year (${stemBranchLabel}), running from ${formatLongDate(dates.lunarNewYear)} to ${formatLongDate(dates.lastDay)}. See the Lunar New Year and Li Chun boundaries and how the year pillar fits a Bazi chart.`,
    entityName: yearSign,
    entityType: "DefinedTerm",
    subtitle: `${yearSign}: the ${stemBranch} year in the 60-year stem-branch cycle.`,
    directAnswer: `${year} is ${withArticle(elementAnimal)} year (${stemBranchLabel}) in the Chinese zodiac, running from ${formatLongDate(dates.lunarNewYear)} to ${formatLongDate(dates.lastDay)}. ${elementDesc} People born in this year combine the ${animal.name}’s traditional traits (${animal.traits}) with the ${element} element’s style.`,
    breadcrumbs: breadcrumbs(yearSign, path),
    schema: {
      headline: "",
      description: "",
      url: "",
      datePublished: "2026-05-01",
      dateModified: "2026-10-20",
    },
    stats: [
      {
        value: elementLabel,
        label: "Year element",
        description: `The ${element} modifier of this ${animal.name} year.`,
      },
      {
        value: stemBranch,
        label: "Stem-branch pair",
        description: "The Heavenly Stem and Earthly Branch for this year.",
      },
      {
        value: formatLongDate(dates.lunarNewYear),
        label: "Lunar New Year",
        description: `First day of the ${yearSign} (China Standard Time).`,
      },
    ],
    citations: [
      {
        label: "Hong Kong Observatory: Gregorian-Lunar Calendar Conversion",
        source: `Conversion tables for checking the ${year} Lunar New Year date and solar terms.`,
        url: "https://www.hko.gov.hk/en/gts/time/conversion.htm",
      },
      {
        label: "Earthly Branch tradition",
        source: `${animal.name} corresponds to the ${animal.branch} branch, which governs specific two-hour time periods and seasonal qualities.`,
        url: "https://zh.wikisource.org/wiki/%E7%88%BE%E9%9B%85/%E9%87%8B%E5%A4%A9",
      },
    ],
    sections: [
      {
        heading: `What ${year} means as ${withArticle(elementAnimal)} year`,
        content: (
          <>
            <p>
              <strong>
                {year} is {withArticle(elementAnimal)} year ({stemBranchLabel}) in the Chinese zodiac
                calendar.
              </strong>{" "}
              The name comes from the year&rsquo;s stem-branch pair: the Heavenly Stem {stem}{" "}
              supplies the {element} element, and the {animal.branch} Earthly Branch supplies the{" "}
              {animal.name}. The same pair returns once every 60 years.
            </p>
            <p>
              {elementDesc} For people born in this year, the {element} modifier shapes how the{" "}
              {animal.name}&rsquo;s traditional traits ({animal.traits}) express themselves.
            </p>
            <p>
              In a Bazi chart, {stemBranch} would be only the year pillar, one of four. The day
              pillar&rsquo;s stem (the Day Master) is the reference point of the reading, so two
              people born in {year} can have very different charts.
            </p>
            <p>
              Read the{" "}
              <Link href={`/chinese-zodiac/${animal.slug}`} className={linkClass}>
                {animal.name} zodiac page
              </Link>{" "}
              for the base {animal.name} personality, or use the{" "}
              <Link href="/tools/bazi-calculator" className={linkClass}>
                Bazi calculator
              </Link>{" "}
              to see how this year pillar interacts with your full chart.
            </p>
          </>
        ),
      },
      {
        heading: `${year} Year of the ${animal.name} start and end dates`,
        content: (
          <>
            <p>
              <strong>{span}</strong>
            </p>
            <p>
              If your birthday falls before {formatLongDate(dates.lunarNewYear)}, the popular
              zodiac places you in the previous sign, the {previousSign.name}. Many Bazi schools
              use Li Chun ({formatLongDate(dates.liChun)}, {dates.liChunTime} China Standard Time)
              as the year-pillar boundary instead, so a birth between Li Chun and Lunar New Year
              can have {withArticle(animal.name)} year pillar in a Li Chun-based chart but is
              usually listed as {withArticle(previousSign.name)} in popular zodiac charts. Check
              which boundary a calculator uses before comparing results. The Lunar New Year date can fall one day earlier in the Americas because of
              time zones.
            </p>
            <p>
              The {animal.name} repeats every 12 years in the zodiac cycle. Each occurrence carries a
              different Heavenly Stem that modifies the year energy. Recent {animal.name} years
              include {animal.years}. The full sexagenary cycle produces five {animal.name} types —
              Wood, Fire, Earth, Metal, and Water.
            </p>
          </>
        ),
      },
      {
        heading: `Element compatibility and chart context for ${elementAnimal}`,
        content: (
          <>
            <p>
              In Five Element theory, the {element} element{" "}
              {elementLabel === "Wood"
                ? "generates Fire, controls Earth, and is controlled by Metal"
                : elementLabel === "Fire"
                  ? "generates Earth, controls Metal, and is controlled by Water"
                  : elementLabel === "Earth"
                    ? "generates Metal, controls Water, and is controlled by Wood"
                    : elementLabel === "Metal"
                      ? "generates Water, controls Wood, and is controlled by Fire"
                      : "generates Wood, controls Fire, and is controlled by Earth"}
              . In a Bazi reading, whether more {element} helps or strains a chart depends on the
              balance of the other seven characters, which the year label alone does not show.
            </p>
            <p>
              By branch, {animal.name} combines with {relationships(animal.name).combination},
              shares a {relationships(animal.name).triad.element} triad with{" "}
              {relationships(animal.name).triadPartners.join(" and ")}, and clashes with{" "}
              {relationships(animal.name).clash}. Those patterns are the same in every{" "}
              {animal.name} year; the {element} stem does not change them.
            </p>
            <p>
              For a complete compatibility check, use the{" "}
              <Link href="/tools/zodiac-compatibility" className={linkClass}>
                zodiac compatibility tool
              </Link>{" "}
              or generate a full{" "}
              <Link href="/tools/bazi-calculator" className={linkClass}>
                Bazi chart
              </Link>
              .
            </p>
          </>
        ),
      },
    ],
    faqs: [
      {
        question: `When does the ${year} Year of the ${animal.name} start and end?`,
        answer: span,
      },
      {
        question: `What element is ${year} in the Chinese zodiac?`,
        answer: `${year} is ${withArticle(elementAnimal)} year (${stemBranchLabel}). The Heavenly Stem ${stem} carries ${element} energy, making this one of the five ${animal.name} types in the 60-year sexagenary cycle.`,
      },
      {
        question: `What animal is ${year} in the Chinese zodiac?`,
        answer: `${year} is the Year of the ${animal.name} for births from ${formatLongDate(dates.lunarNewYear)} onward. The ${animal.name} is the ${animal.rank} sign in the 12-year zodiac cycle, associated with the ${animal.branch} Earthly Branch. Births earlier in ${year} belong to the ${previousSign.name} year.`,
      },
    ],
    relatedLinks: [
      {
        title: `${animal.name} Zodiac Guide`,
        href: `/chinese-zodiac/${animal.slug}`,
        description: `Full ${animal.name} personality, compatibility, and 2026 forecast.`,
      },
      {
        title: "Chinese Zodiac Compatibility",
        href: "/blog/chinese-zodiac-compatibility-chart",
        description: "Compare harmony pairs, triangular groups, and clash pairs.",
      },
      {
        title: "Bazi Calculator",
        href: "/tools/bazi-calculator",
        description: "See how this year fits into a complete Four Pillars chart.",
      },
    ],
    cta: cta(`Read the full ${animal.name} guide`),
  });
}

const dragonYears = [
  {
    year: "1940",
    stemBranch: "Geng-Chen (庚辰)",
    elementLabel: "Metal",
    elementDesc:
      "Metal adds precision, determination, structure, and a drive for quality. A Metal Dragon year tends to be disciplined, exacting, and systems-oriented.",
  },
  {
    year: "1952",
    stemBranch: "Ren-Chen (壬辰)",
    elementLabel: "Water",
    elementDesc:
      "Water adds depth, strategy, adaptability, and intelligence. A Water Dragon year tends to be reflective, strategic, and philosophically inclined.",
  },
  {
    year: "1964",
    stemBranch: "Jia-Chen (甲辰)",
    elementLabel: "Wood",
    elementDesc:
      "Wood adds vision, growth, planning, and expansion. A Wood Dragon year tends to be forward-looking, idealistic, and institution-building.",
  },
  {
    year: "1976",
    stemBranch: "Bing-Chen (丙辰)",
    elementLabel: "Fire",
    elementDesc:
      "Fire adds charisma, visibility, expressive warmth, and a drive for recognition. A Fire Dragon year tends to be action-oriented, publicly visible, and emotionally intense.",
  },
  {
    year: "1988",
    stemBranch: "Wu-Chen (戊辰)",
    elementLabel: "Earth",
    elementDesc:
      "Earth adds stability, authority, practicality, and groundedness. An Earth Dragon year tends to be steady, structural, and focused on long-term foundations.",
  },
  {
    year: "2000",
    stemBranch: "Geng-Chen (庚辰)",
    elementLabel: "Metal",
    elementDesc:
      "Metal adds precision, determination, structure, and a drive for quality. A Metal Dragon year tends to be disciplined, exacting, and systems-oriented.",
  },
  {
    year: "2012",
    stemBranch: "Ren-Chen (壬辰)",
    elementLabel: "Water",
    elementDesc:
      "Water adds depth, strategy, adaptability, and intelligence. A Water Dragon year tends to be reflective, strategic, and philosophically inclined.",
  },
  {
    year: "2024",
    stemBranch: "Jia-Chen (甲辰)",
    elementLabel: "Wood",
    elementDesc:
      "Wood adds vision, growth, planning, and expansion. A Wood Dragon year tends to be forward-looking, idealistic, and institution-building.",
  },
  {
    year: "2036",
    stemBranch: "Bing-Chen (丙辰)",
    elementLabel: "Fire",
    elementDesc:
      "Fire adds charisma, visibility, expressive warmth, and a drive for recognition. A Fire Dragon year tends to be action-oriented, publicly visible, and emotionally intense.",
  },
];

const ratYears = [
  {
    year: "1996",
    stemBranch: "Bing-Zi (丙子)",
    elementLabel: "Fire",
    elementDesc:
      "Fire adds charisma, visibility, and expressive energy. A Fire Rat year tends to be socially vibrant, opportunity-rich, and emotionally intense.",
  },
  {
    year: "2008",
    stemBranch: "Wu-Zi (戊子)",
    elementLabel: "Earth",
    elementDesc:
      "Earth adds stability, practicality, and grounded intelligence. An Earth Rat year tends to be methodical, strategic, and resource-conscious.",
  },
  {
    year: "2020",
    stemBranch: "Geng-Zi (庚子)",
    elementLabel: "Metal",
    elementDesc:
      "Metal adds precision, resilience, and structural thinking. A Metal Rat year tends to be sharp, determined, and efficiency-focused.",
  },
  {
    year: "2032",
    stemBranch: "Ren-Zi (壬子)",
    elementLabel: "Water",
    elementDesc:
      "Water adds depth, strategy, and adaptability. A Water Rat year tends to be perceptive, reflective, and strategically fluid.",
  },
];

const tigerYears = [
  {
    year: "1974",
    stemBranch: "Jia-Yin (甲寅)",
    elementLabel: "Wood",
    elementDesc:
      "Wood adds vision, expansion, and growth-oriented drive. A Wood Tiger year tends to be idealistic, pioneering, and institution-building.",
  },
  {
    year: "1998",
    stemBranch: "Wu-Yin (戊寅)",
    elementLabel: "Earth",
    elementDesc:
      "Earth adds stability, authority, and grounding. An Earth Tiger year tends to be steady, determined, and focused on long-term impact.",
  },
  {
    year: "2010",
    stemBranch: "Geng-Yin (庚寅)",
    elementLabel: "Metal",
    elementDesc:
      "Metal adds decisiveness, structure, and a cutting edge. A Metal Tiger year tends to be bold, strategic, and authority-challenging.",
  },
  {
    year: "2022",
    stemBranch: "Ren-Yin (壬寅)",
    elementLabel: "Water",
    elementDesc:
      "Water adds adaptability, depth, and strategic flow. A Water Tiger year tends to be perceptive, diplomatic, and psychologically nuanced.",
  },
];

const oxYears = [
  {
    year: "2021",
    stemBranch: "Xin-Chou (辛丑)",
    elementLabel: "Metal",
    elementDesc:
      "Metal adds precision, discipline, and structural integrity. A Metal Ox year tends to be methodical, quality-focused, and quietly productive.",
  },
];

const rabbitYears = [
  {
    year: "2023",
    stemBranch: "Gui-Mao (癸卯)",
    elementLabel: "Water",
    elementDesc:
      "Water adds depth, diplomacy, and strategic sensitivity. A Water Rabbit year tends to be perceptive, harmonious, and psychologically nuanced.",
  },
];

const snakeYears = [
  {
    year: "2025",
    stemBranch: "Yi-Si (乙巳)",
    elementLabel: "Wood",
    elementDesc:
      "Wood adds vision, growth, and adaptive planning. A Wood Snake year tends to be strategic, forward-looking, and quietly influential.",
  },
];

const horseYears = [
  {
    year: "2026",
    stemBranch: "Bing-Wu (丙午)",
    elementLabel: "Fire",
    elementDesc:
      "Fire adds intensity, visibility, and expansive energy. A Fire Horse year — the current year — tends to be action-oriented, publicly visible, and momentum-driven.",
  },
];

const goatYears = [
  {
    year: "2027",
    stemBranch: "Ding-Wei (丁未)",
    elementLabel: "Fire",
    elementDesc:
      "Fire adds warmth, visibility, and creative expression. A Fire Goat year tends to be artistically vibrant, community-focused, and emotionally rich.",
  },
];

const monkeyYears = [
  {
    year: "2016",
    stemBranch: "Bing-Shen (丙申)",
    elementLabel: "Fire",
    elementDesc:
      "Fire adds charisma, visibility, and inventive energy. A Fire Monkey year tends to be clever, opportunity-rich, and dynamically expressive.",
  },
  {
    year: "2028",
    stemBranch: "Wu-Shen (戊申)",
    elementLabel: "Earth",
    elementDesc:
      "Earth adds stability, practicality, and grounded strategy. An Earth Monkey year tends to be inventive, resourceful, and focused on turning clever ideas into durable systems.",
  },
];

const roosterYears = [
  {
    year: "2017",
    stemBranch: "Ding-You (丁酉)",
    elementLabel: "Fire",
    elementDesc:
      "Fire adds warmth, visibility, and confident expression. A Fire Rooster year tends to be precise, articulate, and publicly engaged.",
  },
];

const dogYears = [
  {
    year: "2018",
    stemBranch: "Wu-Xu (戊戌)",
    elementLabel: "Earth",
    elementDesc:
      "Earth adds stability, authority, and grounded integrity. An Earth Dog year tends to be loyal, justice-oriented, and community-building.",
  },
];

const pigYears = [
  {
    year: "2019",
    stemBranch: "Ji-Hai (己亥)",
    elementLabel: "Earth",
    elementDesc:
      "Earth adds stability, nurturing, and practical generosity. An Earth Pig year tends to be community-focused, comfortable, and materially grounded.",
  },
];

const dragonAnimal = animals.find((a) => a.slug === "dragon")!;
const ratAnimal = animals.find((a) => a.slug === "rat")!;
const tigerAnimal = animals.find((a) => a.slug === "tiger")!;
const oxAnimal = animals.find((a) => a.slug === "ox")!;
const rabbitAnimal = animals.find((a) => a.slug === "rabbit")!;
const snakeAnimal = animals.find((a) => a.slug === "snake")!;
const horseAnimal = animals.find((a) => a.slug === "horse")!;
const goatAnimal = animals.find((a) => a.slug === "goat")!;
const monkeyAnimal = animals.find((a) => a.slug === "monkey")!;
const roosterAnimal = animals.find((a) => a.slug === "rooster")!;
const dogAnimal = animals.find((a) => a.slug === "dog")!;
const pigAnimal = animals.find((a) => a.slug === "pig")!;

const yearPages: ZodiacContentPage[] = [
  ...dragonYears.map((y) =>
    buildYearPage(dragonAnimal, y.year, y.stemBranch, y.elementLabel, y.elementDesc)
  ),
  ...ratYears.map((y) =>
    buildYearPage(ratAnimal, y.year, y.stemBranch, y.elementLabel, y.elementDesc)
  ),
  ...tigerYears.map((y) =>
    buildYearPage(tigerAnimal, y.year, y.stemBranch, y.elementLabel, y.elementDesc)
  ),
  ...oxYears.map((y) =>
    buildYearPage(oxAnimal, y.year, y.stemBranch, y.elementLabel, y.elementDesc)
  ),
  ...rabbitYears.map((y) =>
    buildYearPage(rabbitAnimal, y.year, y.stemBranch, y.elementLabel, y.elementDesc)
  ),
  ...snakeYears.map((y) =>
    buildYearPage(snakeAnimal, y.year, y.stemBranch, y.elementLabel, y.elementDesc)
  ),
  ...horseYears.map((y) =>
    buildYearPage(horseAnimal, y.year, y.stemBranch, y.elementLabel, y.elementDesc)
  ),
  ...goatYears.map((y) =>
    buildYearPage(goatAnimal, y.year, y.stemBranch, y.elementLabel, y.elementDesc)
  ),
  ...monkeyYears.map((y) =>
    buildYearPage(monkeyAnimal, y.year, y.stemBranch, y.elementLabel, y.elementDesc)
  ),
  ...roosterYears.map((y) =>
    buildYearPage(roosterAnimal, y.year, y.stemBranch, y.elementLabel, y.elementDesc)
  ),
  ...dogYears.map((y) =>
    buildYearPage(dogAnimal, y.year, y.stemBranch, y.elementLabel, y.elementDesc)
  ),
  ...pigYears.map((y) =>
    buildYearPage(pigAnimal, y.year, y.stemBranch, y.elementLabel, y.elementDesc)
  ),
];

export const allZodiacPages = [overview, ...animalPages, compatibility, forecast2026, forecast2027, ...signForecastPages, ...yearPages];

export function getZodiacPage(slug: string): ZodiacContentPage | undefined {
  return allZodiacPages.find((page) => page.slug === slug);
}

export function getZodiacStaticParams(): Array<{ slug?: string[] }> {
  return allZodiacPages.map((page) => ({
    slug: page.slug ? page.slug.split("/") : undefined,
  }));
}
