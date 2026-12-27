import { LAST_DAY, LNY, NEXT_LNY, Sign, type SignForecast } from "./shared";

export const rat: SignForecast = {
  slug: "rat",
  animal: "Rat",
  title: "Rat 2027 Forecast: Six-Harm Year, Key Months & Ages",
  description:
    "Rat 2027 forecast for the Fire Goat year: what the Zi-Wei six harm means for work, money, and love, notes for each birth year 1948–2020, and the months to watch.",
  subtitle: "After the 2026 clash, the pressure drops, but small misunderstandings need attention.",
  directAnswer: `For the Rat, 2027 is a six-harm (害太岁) year: the Goat branch Wei undermines the Rat branch Zi quietly instead of opposing it. It is a lighter year than 2026, when the Horse clashed with the Rat directly. The usual advice is to put agreements in writing, watch small leaks of money, and settle resentments early. The year runs from ${LNY} to ${LAST_DAY}.`,
  stats: [
    { value: "害", label: "Six harm with Wei", description: "One of the four Tai Sui signs of 2027." },
    { value: "小耗", label: "Almanac star: Minor Loss", description: "Small, repeated costs rather than one big one." },
    { value: "2028", label: "Next supportive year", description: "Monkey and Rat share the Water triad." },
  ],
  sections: [
    {
      heading: "What the Goat year changes for the Rat",
      content: (
        <>
          <p>
            <strong>
              2026 was the Rat&rsquo;s clash year; 2027 is its harm year, and the two feel different.
            </strong>{" "}
            A clash is loud. Zi and Wu sit opposite each other, so a Horse year tends to be read as
            visible change: moves, exits, decisions forced by events. A harm is quiet. Wei
            interferes with the Rat because it combines with Wu, the Rat&rsquo;s opponent, and
            clashes with Chou, the Rat&rsquo;s closest partner. In people terms, that is the friend
            of a rival, or someone who gets between you and an ally.
          </p>
          <p>
            The elements add a second layer. Rat is Water and Goat is Earth, and Earth controls
            Water. A dam is the standard image: the current is held back, which can mean delay, and
            can also mean that energy which scattered in 2026 finally collects. Rats who spent the
            Horse year reacting may find the slower pace useful.
          </p>
          <p>
            Hong Kong almanac writers also give the Rat two helpful details this year: the Monthly
            Virtue star (月德), a softening influence, and the peach-blossom position (咸池), which
            is the Rat&rsquo;s own branch in every Pig, Rabbit, and Goat year.
          </p>
        </>
      ),
    },
    {
      heading: "Rat career and money in 2027: close the small leaks",
      content: (
        <>
          <p>
            The Minor Loss star (小耗) suits the harm pattern well. Neither describes a collapse;
            both describe drips. Subscriptions nobody cancelled, a favour that turned into unpaid
            work, a scope that grew without a new price. A line-by-line look at outgoing money in
            February and again in July is a more practical response than any charm.
          </p>
          <p>
            At work, the weak point is assumption. Confirm verbal agreements the same day, name who
            owns each task, and be careful with third parties who relay messages between you and a
            manager or client. Rats are quick to spot openings, and 2027 rewards using that skill to
            prepare for 2028, when the Monkey year joins the Rat&rsquo;s own Water triad. Training,
            savings, and a cleaner portfolio all travel well into that year.
          </p>
        </>
      ),
    },
    {
      heading: "Rat love and family in 2027",
      content: (
        <>
          <p>
            Peach blossom brings attention, and harm brings mixed signals, so single Rats are likely
            to read more interest than clarity in the traditional picture. Ask the direct question
            sooner than feels natural. Couples do better by raising minor complaints while they are
            still minor; the harm pair is associated with things left unsaid.
          </p>
          <p>
            Working or living closely with a <Sign slug="goat">Goat</Sign>{" "}is not a problem in
            itself, but it is the pairing where expectations most need saying out loud this year.
            The <Sign slug="ox">Ox</Sign>{" "}remains the Rat&rsquo;s six-combination partner, though
            Oxen face their own clash in 2027 and may have less to give than usual.
          </p>
        </>
      ),
    },
  ],
  birthYearsIntro: (
    <p>
      The branch relation is the same for every Rat; the stem is what differs. The sharpest contrast
      is between 1972, whose stem combines with the year, and 1996, whose stem competes with it.
    </p>
  ),
  birthYears: [
    [2020, "Metal Rat children turn seven. Fire refines Metal, so the year image is structure: school routines, first real responsibilities, and patient explanation of rules."],
    [2008, "Earth Rats turn 19. Ding Fire feeds Wu Earth, a learning and mentoring pattern. Good for study and apprenticeships; read contracts such as a first lease carefully."],
    [1996, "Fire Rats turn 31. Bing and Ding are both Fire, the classic picture of peers sharing one pot. Agree on splits before starting anything with friends."],
    [1984, "Wood Rats turn 43. Jia Wood fuels Ding Fire: output, teaching, and visibility, at the price of energy. Pick one project to be known for and let two others go."],
    [1972, "Water Rats turn 55. Ren and Ding form a stem combination while the branches form a harm, so attractive offers can carry awkward terms. Read past the headline."],
    [1960, "Metal Rats turn 67. The year stem acts as authority over Geng Metal. Paperwork, pensions, and official matters move better when handled early in the year."],
    [1948, "Earth Rats turn 79. A supportive stem over a fussy branch: accept help, keep family arrangements written down, and leave disputes to someone neutral."],
  ],
  monthsIntro: (
    <p>
      March and July deserve the most tact. April and August are the easier windows for launching
      something, because both months belong to the Rat&rsquo;s own Water triad.
    </p>
  ),
  months: [
    ["Rabbit", "Zi and Mao form the so-called punishment of ungraciousness. Slow down replies to rude messages."],
    ["Dragon", "First supportive window of the year. Reopen talks that stalled in winter."],
    ["Horse", "The 2026 clash returns for one month. Avoid stacking travel, moves, and deadlines."],
    ["Goat", "The harm doubles: same branch in the year and the month. Recheck bills and shared accounts."],
    ["Monkey", "The strongest month for applications, pitches, and asking for help."],
    ["Rat", "Your own month, with a restful close to the solar year. Good for decisions about 2028."],
    ["Ox", "A close ally month. Repair any friendship the year has strained."],
  ],
  faqs: [
    {
      question: "Is 2027 a good year for the Rat?",
      answer:
        "Mixed, and generally read as easier than 2026. The Rat moves from a direct clash with the Horse to a six harm with the Goat. Harm points to misunderstandings and small losses, not major upheaval, and the full Bazi chart can strengthen or cancel it.",
    },
    {
      question: "Does the Rat offend Tai Sui in 2027?",
      answer:
        "Yes, in the mildest of the four usual ways. Goat (own year), Ox (clash), Dog (punishment), and Rat (six harm) make up the 2027 list. The Rat's category is hai tai sui (害太岁).",
    },
    {
      question: "What colors suit the Rat in 2027?",
      answer:
        "Lists differ between almanacs. By Five Element logic, Metal bridges the gap: Earth produces Metal and Metal produces Water, so white, silver, and gold are the usual choice for a Water sign in an Earth year. Treat it as symbolism, not protection.",
    },
    {
      question: "When will the Rat's luck improve after 2027?",
      answer: `The next change of year branch is ${NEXT_LNY}, when the Earth Monkey year begins. Monkey, Rat, and Dragon form the Water triad, so 2028 is traditionally read as a supportive year for the Rat.`,
    },
  ],
};

export const ox: SignForecast = {
  slug: "ox",
  animal: "Ox",
  title: "Ox 2027 Forecast: Tai Sui Clash Year, Key Months & Ages",
  description:
    "Ox 2027 forecast: why the Fire Goat year is the Ox's clash (冲太岁) year, how to plan job, home, and money changes, notes by birth year, and the months to avoid.",
  subtitle: "The most eventful sign of 2027, and the one that gains most from planning ahead.",
  directAnswer: `2027 is the Ox's clash year. The Goat branch Wei sits directly opposite the Ox branch Chou, the pattern almanacs call chong tai sui (冲太岁), so Ox people are told to expect movement in work, home, or commitments. A clash is change, not a verdict. It goes best when the Ox picks the change and its timing. The year runs from ${LNY} to ${LAST_DAY}.`,
  stats: [
    { value: "冲", label: "Direct clash with Wei", description: "The strongest Tai Sui pattern of 2027." },
    { value: "大耗", label: "Almanac star: Major Loss", description: "A reminder to keep reserves and avoid leverage." },
    { value: "Sep 2027", label: "Easiest month to act", description: "The Rooster month supports the Ox." },
  ],
  sections: [
    {
      heading: "What the Chou-Wei clash means",
      content: (
        <>
          <p>
            <strong>
              The Ox and the Goat stand six places apart on the zodiac wheel, so once every twelve
              years the Ox lives through a year of its opposite.
            </strong>{" "}
            The last ones were 2015, 2003, and 1991. If you are an Ox old enough to remember them,
            your own history is a better guide than any general forecast: look at what moved in
            those years, and whether you had chosen it.
          </p>
          <p>
            This clash has its own character. Chou and Wei are both Earth, so nothing is destroyed in
            the way Water puts out Fire. Older texts describe the four Earth branches as storehouses,
            and a clash as the thing that forces a storehouse open. Chou stores Metal; Wei stores
            Wood. What the Ox has kept shut (savings, an old grievance, a plan never mentioned)
            tends to come out into daylight.
          </p>
          <p>
            For a sign known for staying put, that is uncomfortable and sometimes overdue. For an Ox who has outgrown a job or a home, a clash year can be the push they would not have given themselves.
          </p>
        </>
      ),
    },
    {
      heading: "Ox career, home, and money in 2027",
      content: (
        <>
          <p>
            Schedule the disruption. Traditional advice for a clash year is to spend the movement on
            purpose: relocate, renovate, change teams, or travel for work, so that the restlessness
            has somewhere to go. Leaving with a plan reads as using the clash. Leaving in anger reads
            as being used by it.
          </p>
          <p>
            Money is the area almanacs underline, because the clash position also carries the Major
            Loss star (大耗). Sensible translations are a larger emergency fund, no guarantees for
            other people&rsquo;s loans, and a second opinion before a purchase that cannot be
            reversed. Buying a home you already budgeted for is itself a large outflow, and many
            readers treat it as an acceptable way for the &ldquo;loss&rdquo; to appear.
          </p>
        </>
      ),
    },
    {
      heading: "Ox relationships, and how people handle a clash year",
      content: (
        <>
          <p>
            Couples feel a clash as pressure to define things: marry, move in, have the hard
            conversation, or stop postponing the end. The pattern does not favour one answer. It does
            make limbo harder to keep up. Some families even plan a wedding for a clash year, on the strength of the saying that one happy event blocks three misfortunes (一喜挡三灾).
          </p>
          <p>
            Customs include a Tai Sui temple visit near Lunar New Year, wearing red, and carrying a{" "}
            <Sign slug="rat">Rat</Sign>{" "}token, because the Rat is the Ox&rsquo;s six-combination
            partner. The <Sign slug="snake">Snake</Sign>{" "}and{" "}
            <Sign slug="rooster">Rooster</Sign>, its triad partners, are the people to lean on. None
            of these change the calendar, but a yearly ritual that makes you review your plans has
            practical value.
          </p>
        </>
      ),
    },
  ],
  birthYearsIntro: (
    <p>
      One group stands out. People born in the 1973 Water Ox year meet Ding-Wei with both a stem
      clash (Ding against Gui) and a branch clash, which readers call a full pillar clash (天克地冲).
      The 1997 group shares the year&rsquo;s Fire stem instead.
    </p>
  ),
  birthYears: [
    [2021, "Metal Ox children turn six. New school, new home, or new routine are typical clash themes for a family. Keep bedtime and meals steady while other things move."],
    [2009, "Earth Oxen turn 18. The Fire stem nourishes Ji Earth, so support exists behind the upheaval. Leaving home for study fits the year well."],
    [1997, "Fire Oxen turn 30. Same stem as the year, opposite branch: strong views on both sides. Do not let a disagreement with an equal decide where you work."],
    [1985, "Wood Oxen turn 42. Yi Wood feeds Ding Fire, a creative and expressive link. A career change built on an existing skill reads better than a cold start."],
    [1973, "Water Oxen turn 54. The full pillar clash. Plan large moves with extra margin, keep cash available, and avoid several irreversible decisions in one quarter."],
    [1961, "Metal Oxen turn 66. Ding Fire presses on Xin Metal, so rules and deadlines weigh more. A common year for retiring or restructuring; get the terms checked."],
    [1949, "Earth Oxen turn 78. Family discussions about housing and care surface now. Better opened by you than decided for you."],
  ],
  monthsIntro: (
    <p>
      June through July is the tight stretch: a harm month followed by the month in which the clash
      repeats. If a move or resignation is optional, May or September gives you more allies.
    </p>
  ),
  months: [
    ["Snake", "Metal triad month. Best early window for interviews, contracts, and moving house."],
    ["Horse", "Tension with people close to you. Finish, do not start."],
    ["Goat", "The clash doubles. Drive carefully, travel light, and postpone signatures you can postpone."],
    ["Rooster", "The most helpful month of the year. Negotiate, sign, or relocate here if you can."],
    ["Dog", "Ox, Goat, and Dog are all present, which completes the Chou-Xu-Wei punishment. Keep disputes out of court and off group chats."],
    ["Rat", "Your closest partner sign. A good month to settle what the year left open."],
    ["Ox", "Own-branch month, and the clash shows itself one last time before spring."],
  ],
  faqs: [
    {
      question: "Is 2027 a bad year for the Ox?",
      answer:
        "It is the Ox's most demanding year in the twelve-year cycle by sign relations, because Wei directly opposes Chou. Demanding is not the same as bad: clash years are associated with moves, new roles, and decisions, many of them welcome. A full chart may contain branches that soften the clash.",
    },
    {
      question: "Should an Ox change jobs or move house in 2027?",
      answer:
        "Tradition does not forbid it, and choosing a change is often preferred to waiting for one. The advice is to avoid acting in July, prepare finances first, and use the Snake month (May) or Rooster month (September) when the branch relations support the Ox.",
    },
    {
      question: "Can an Ox get married in 2027?",
      answer:
        "Yes. There is no classical rule against marrying in a clash year, and some families believe a celebration offsets it. Couples who follow the almanac usually choose a date whose day branch does not clash with either partner.",
    },
    {
      question: "What colors suit the Ox in 2027?",
      answer:
        "With Earth facing Earth, the element that releases the tension is Metal, so white, gold, and silver are the logical picks. Red is also worn by custom in Tai Sui years. These are symbolic choices, and almanac lists vary.",
    },
    {
      question: "How long does the Ox's clash year last?",
      answer: `By the popular zodiac, from ${LNY} to ${LAST_DAY}. The 2028 Earth Monkey year that follows has no traditional clash or harm with the Ox.`,
    },
  ],
};

export const tiger: SignForecast = {
  slug: "tiger",
  animal: "Tiger",
  title: "Tiger 2027 Forecast: Love, Career & Key Months",
  description:
    "Tiger 2027 forecast: a calm Fire Goat year between the 2026 Fire triad and the 2028 clash. Work, money, and love themes, notes by birth year, and key months.",
  subtitle: "A breathing space between a fast Horse year and a clashing Monkey year.",
  directAnswer: `The Tiger has no clash, harm, or punishment with the Goat in 2027, and almanacs give it two of the year's kinder stars: Dragon Virtue (龙德) and Heavenly Happiness (天喜). That makes it a steady, sociable year to finish what the 2026 Fire Horse year started, and to prepare for 2028, when the Monkey clashes with the Tiger. It runs from ${LNY} to ${LAST_DAY}.`,
  stats: [
    { value: "0", label: "Tai Sui conflicts", description: "No clash, harm, or punishment with Wei." },
    { value: "天喜", label: "Heavenly Happiness", description: "Linked with weddings, births, and celebrations." },
    { value: "2028", label: "Clash year ahead", description: "The Monkey opposes the Tiger next." },
  ],
  sections: [
    {
      heading: "Why 2027 is the Tiger's in-between year",
      content: (
        <>
          <p>
            <strong>Position matters more than drama for the Tiger this year.</strong>{" "}In 2026 the
            Horse belonged to the Tiger&rsquo;s own Fire triad (Yin-Wu-Xu), so plans caught quickly
            and often ran hot. In 2028 the Monkey arrives, the branch directly opposite the Tiger.
            The Goat year sits between them with no traditional pair in either direction.
          </p>
          <p>
            A neutral branch leaves the elements to speak. Tiger is Yang Wood, a tall tree; Wei is
            dry late-summer soil that also happens to be the storehouse of Wood. Wood controls Earth,
            so the Tiger is the active party here. In classical shorthand that relationship is
            wealth: something to be worked, not something that falls into your lap.
          </p>
          <p>
            The risk is boredom. Tigers like a chase, and a year with no opponent can tempt them to
            invent one.
          </p>
        </>
      ),
    },
    {
      heading: "Tiger career and money in 2027: consolidate before the clash",
      content: (
        <>
          <p>
            Treat the year as a workshop. Whatever expanded in 2026 now needs a process, a contract,
            or a second person who can run it. Promotions based on last year&rsquo;s results are
            plausible, and the Dragon Virtue star is associated with help from people of standing, so
            ask senior contacts directly instead of waiting to be noticed.
          </p>
          <p>
            Financially, use the quiet to build slack. If 2028 brings a move or a change of role, you
            will want months of expenses in hand and few fixed commitments. Tigers planning to leave
            a job could do much worse than spending 2027 getting ready and going on their own terms.
          </p>
        </>
      ),
    },
    {
      heading: "Tiger love and family in 2027",
      content: (
        <>
          <p>
            This is the most promising part of the forecast. Heavenly Happiness falls on the Tiger
            branch only in Goat years, once in twelve, and readers connect it with engagements,
            weddings, pregnancies, and reconciliations. Single Tigers are more likely to meet someone
            through a family event or a friend&rsquo;s introduction than through pursuit.
          </p>
          <p>
            The <Sign slug="pig">Pig</Sign>{" "}is the Tiger&rsquo;s six-combination partner and is itself
            well placed in 2027. The <Sign slug="horse">Horse</Sign>{" "}and{" "}
            <Sign slug="dog">Dog</Sign>{" "}stay natural companions, though Dogs have a trickier year and
            may need the support this time.
          </p>
        </>
      ),
    },
  ],
  birthYearsIntro: (
    <p>
      Water Tigers of 1962 and 2022 have the closest stem link: Ren and Ding combine, and the product
      of that combination is Wood, the Tiger&rsquo;s own element.
    </p>
  ),
  birthYears: [
    [2022, "Water Tigers turn five. The combining stem suggests an easy, affectionate year. Friendships at nursery or school start to matter."],
    [2010, "Metal Tigers turn 17. Ding Fire works on Geng Metal like a forge: exams, coaching, and standards. Demanding teachers turn out to be useful ones."],
    [1998, "Earth Tigers turn 29. The Fire stem feeds Wu Earth. A strong year for qualifications and for a mentor who opens a door."],
    [1986, "Fire Tigers turn 41. Sibling stems, shared stage. Partnerships work if credit and money are divided in writing."],
    [1974, "Wood Tigers turn 53. Jia Wood gives itself to the Fire. Expect to be asked for advice often; charge for some of it."],
    [1962, "Water Tigers turn 65. A comfortable stem combination around retirement age, good for turning a role into a part-time or advisory one."],
    [1950, "Metal Tigers turn 77. Official letters and health appointments are best kept on a calendar someone else can see."],
  ],
  monthsIntro: (
    <p>
      The year is even, so its texture comes from the months. June and October relight the Fire
      triad. August is a preview of 2028 and worth observing for that reason.
    </p>
  ),
  months: [
    ["Tiger", "Your own month opens the solar year. Set one goal and tell someone."],
    ["Snake", "Harm and punishment meet here. Avoid office politics and rushed driving."],
    ["Horse", "Fire triad month. Launch, perform, or propose."],
    ["Monkey", "A one-month sample of the 2028 clash. Note what gets disrupted, then fix it while there is time."],
    ["Dog", "Triad support again. Good for closing deals opened in June."],
    ["Pig", "Six-combination month: the warmest for romance, family visits, and partnerships."],
  ],
  faqs: [
    {
      question: "Is 2027 a lucky year for the Tiger?",
      answer:
        "By sign relations it is calm and mildly favorable. The Tiger has no Tai Sui conflict in the Goat year, and almanacs list Dragon Virtue and Heavenly Happiness for it. Results still depend on the whole Bazi chart.",
    },
    {
      question: "Is 2027 good for a Tiger to get married?",
      answer:
        "It is one of the more traditional choices. The Heavenly Happiness star (天喜) reaches the Tiger in Goat years, and in 2028 the Tiger meets a clash, so families who follow the almanac often prefer 2027.",
    },
    {
      question: "Why do people warn Tigers about 2028?",
      answer: `The Earth Monkey year starts on ${NEXT_LNY}, and the Monkey branch Shen is directly opposite the Tiger branch Yin. That is the clash pattern the Ox faces in 2027. It signals change, so savings and flexibility built in 2027 help.`,
    },
    {
      question: "What colors suit the Tiger in 2027?",
      answer:
        "The Tiger is Wood in a year of Fire and Earth, which draws on Wood's strength. Greens add Wood and blues or black add the Water that feeds it. This is Five Element symbolism; published lucky-color lists do not agree with each other.",
    },
  ],
};

export const rabbit: SignForecast = {
  slug: "rabbit",
  animal: "Rabbit",
  title: "Rabbit 2027 Forecast: Wood Triad Year & Key Months",
  description:
    "Rabbit 2027 forecast: how the Hai-Mao-Wei Wood triad supports the Rabbit in the Fire Goat year, where the White Tiger star urges care, and notes by birth year.",
  subtitle: "Good company, real momentum, and one star that asks you not to rush.",
  directAnswer: `2027 is one of the Rabbit's better years. Rabbit and Goat belong to the same Wood triad (Hai-Mao-Wei, 亥卯未), so the year branch works with the Rabbit, and almanacs place the General Star (将星), a sign of leadership, on it. The same lists also name the White Tiger (白虎), a caution about accidents and haste. The year runs from ${LNY} to ${LAST_DAY}.`,
  stats: [
    { value: "亥卯未", label: "Wood triad", description: "Pig, Rabbit, and Goat support each other." },
    { value: "将星", label: "General Star", description: "Associated with leading people." },
    { value: "Nov 2027", label: "Full triad month", description: "The Pig month completes the set." },
  ],
  sections: [
    {
      heading: "Why the Goat year supports the Rabbit",
      content: (
        <>
          <p>
            <strong>
              In a triad, each branch plays a part: the Pig begins, the Rabbit peaks, and the Goat
              stores.
            </strong>{" "}
            Mao is the centre of the Wood frame, its strongest point, and Wei is where Wood is
            gathered in. A Goat year therefore reads as harvest time for the Rabbit: work done over
            several years becomes visible and countable.
          </p>
          <p>
            Compare that with recent history. The 2026 Horse branch forms a minor pattern with the
            Rabbit called a break (破), which some almanacs counted as a light Tai Sui offence. In
            2027 the Rabbit is off the list completely.
          </p>
          <p>
            One reservation: Wood feeds Fire, and the year stem is Ding Fire. Popular Rabbits give a
            lot away. Support from others is available, and so is the temptation to say yes to all
            of it.
          </p>
        </>
      ),
    },
    {
      heading: "Rabbit career and money in 2027: step forward",
      content: (
        <>
          <p>
            The General Star sits on the Rabbit in every Pig, Rabbit, and Goat year. It is linked with
            command, which is an odd costume for a sign that prefers influence to orders. Take the
            chair anyway: lead the committee, run the team, put your name on the proposal. The triad
            suggests that people will follow if asked politely, and politeness is a Rabbit
            speciality.
          </p>
          <p>
            Joint ventures, family businesses, and long-term contracts match the triad&rsquo;s theme of
            cooperation. Earth is the element that Wood works on for its living, so income tied to
            property, food, or services with regular clients fits the symbolism better than quick
            trades. The simple financial rule for the year is to share upside, in writing.
          </p>
        </>
      ),
    },
    {
      heading: "Rabbit love, home, and the White Tiger",
      content: (
        <>
          <p>
            Relationships benefit from the same goodwill. Couples can make long plans, and single
            Rabbits do well where a group already exists: classes, volunteering, friends of friends.
            The <Sign slug="pig">Pig</Sign>{" "}and <Sign slug="goat">Goat</Sign>{" "}are the easiest
            company this year, and the <Sign slug="dog">Dog</Sign>, the Rabbit&rsquo;s
            six-combination partner, will appreciate the kindness.
          </p>
          <p>
            About the White Tiger. It is a formula star, assigned to whichever sign stands eight
            places on from the year branch, and in folk practice it stands for cuts, falls, and
            quarrels. No calendar can predict an accident. If you want a use for it, let it be the
            nudge to replace worn tyres, wear the helmet, and book the check-up you were already
            due.
          </p>
        </>
      ),
    },
  ],
  birthYearsIntro: (
    <p>
      Every Rabbit shares the triad, but the 1963 and 2023 Water Rabbits also have Gui facing Ding, a
      stem clash. For them the surroundings help while the head argues.
    </p>
  ),
  birthYears: [
    [2023, "Water Rabbits turn four. Strong opinions inside a supportive family year. Offer two choices, not ten."],
    [2011, "Metal Rabbits turn 16. Ding Fire tests Xin Metal, so assessments feel personal. Friends are the cushion; choose them with care."],
    [1999, "Earth Rabbits turn 28. The Fire stem supports Ji Earth. Study, a specialist skill, or an unusual teacher can set the next decade."],
    [1987, "Fire Rabbits turn 40. Matching stems plus a friendly branch: the most sociable Rabbit group this year, and the one most likely to be offered a partnership."],
    [1975, "Wood Rabbits turn 52. Pure Wood feeding Ding Fire. Creative work and teaching flourish; protect sleep, because you are the fuel."],
    [1963, "Water Rabbits turn 64. The stem clash makes money conversations prickly. Let a third person read any agreement with relatives."],
    [1951, "Metal Rabbits turn 76. Good year for family gatherings and for handing over responsibilities in an orderly way."],
  ],
  monthsIntro: (
    <p>
      Two peaks frame the second half of the year. July repeats the Goat branch, and November brings
      the Pig, which completes Hai-Mao-Wei. September, the Rooster month, is the one real obstacle.
    </p>
  ),
  months: [
    ["Rabbit", "Your own month. Introduce yourself, publish, or start the search."],
    ["Dragon", "Six-harm month. A neighbour or colleague may take something the wrong way."],
    ["Goat", "Triad month at the centre of the year. Agree on partnerships."],
    ["Rooster", "The Mao-You clash, and the time to respect the White Tiger: slow driving, sharp tools away."],
    ["Dog", "Six-combination month. Mend whatever September bent."],
    ["Pig", "All three Wood branches meet. The best month of the year for commitments."],
    ["Rat", "Ungracious-punishment month. Skip the argument about who hosted."],
  ],
  faqs: [
    {
      question: "Is 2027 good for the Rabbit?",
      answer:
        "Traditionally yes. The Goat year shares the Wood triad with the Rabbit and brings no Tai Sui conflict. The one caution in the almanac lists is the White Tiger star, which is read as a reminder to be careful with safety and tempers.",
    },
    {
      question: "What does the White Tiger star mean for the Rabbit in 2027?",
      answer:
        "White Tiger (白虎) is one of twelve annual stars assigned by counting from the year branch. In Goat years it falls on the Rabbit. Folk tradition links it to injuries and disputes. It is a customary warning, not a prediction.",
    },
    {
      question: "Which signs should a Rabbit work with in 2027?",
      answer:
        "The Pig and Goat complete the Wood triad, and the Dog is the six-combination partner. The Rooster is the clash sign, so allow extra time for agreement in September.",
    },
    {
      question: "What colors suit the Rabbit in 2027?",
      answer:
        "The Rabbit already has Wood support, and the Fire stem uses it up, so blue and black (Water) are the replenishing colors by Five Element logic, with green as a second choice. Almanac color lists vary, and none is authoritative.",
    },
  ],
};
