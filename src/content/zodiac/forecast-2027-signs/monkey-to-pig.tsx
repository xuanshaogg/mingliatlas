import { LAST_DAY, LNY, NEXT_LNY, Sign, type SignForecast } from "./shared";

export const monkey: SignForecast = {
  slug: "monkey",
  animal: "Monkey",
  title: "Monkey 2027 Forecast: Love, Money & the Year Before 2028",
  description:
    "Monkey 2027 forecast: a neutral Fire Goat year with the Sun and Red Phoenix stars, one year before the Monkey's own 2028 ben ming nian. Birth years and key months.",
  subtitle: "Sociable, bright, and the right time to prepare for your own year.",
  directAnswer: `The Monkey is neutral to the Goat in 2027: no clash, harm, or punishment, and Goat Earth produces Monkey Metal. Almanacs give it the Sun star (太阳) for visibility and the Red Phoenix (红鸾) for romance. It is also the last year before the Monkey's own ben ming nian in 2028, so it suits preparation. It runs from ${LNY} to ${LAST_DAY}.`,
  stats: [
    { value: "红鸾", label: "Red Phoenix", description: "The best-known romance star of the almanac." },
    { value: "太阳", label: "Sun star", description: "Being noticed, and helpful contacts." },
    { value: "2028", label: "Own-sign year next", description: "Earth Monkey, Wu-Shen (戊申)." },
  ],
  sections: [
    {
      heading: "A year of light before the Monkey's own year",
      content: (
        <>
          <p>
            <strong>
              The Monkey stands directly behind the Goat in the zodiac order, so 2027 is the eve of its
              own year.
            </strong>{" "}
            In the ring of twelve annual stars, the position just after the ruler of the year is called
            the Sun. The image is easy to picture: the one walking behind the general is caught in the
            same light.
          </p>
          <p>
            Element by element the year is kind as well. Wei Earth produces Shen Metal, which readers
            call resource: teaching, backing, a parent&rsquo;s help, a budget approved. The Ding stem is
            Fire, and Fire works on Metal the way a smith does. Expect support that comes with
            standards.
          </p>
          <p>
            The practical question is what you want to have in place on {NEXT_LNY}. Own-sign years
            amplify whatever they find, and there are twelve months to decide what that will be.
          </p>
        </>
      ),
    },
    {
      heading: "Monkey love in 2027: the Red Phoenix year",
      content: (
        <>
          <p>
            Red Phoenix moves through the signs in reverse and reaches the Monkey only in Goat years. It
            is the star matchmakers look for first, tied to engagements, weddings, and new attraction.
            Single Monkeys have a good excuse to accept invitations. Partnered Monkeys might use the
            theme on their own relationship, because charm without direction is how misunderstandings
            begin.
          </p>
          <p>
            The Lonely star (孤辰) appears on the same list. Together they describe someone surrounded by
            people who still goes home alone. The cure is follow-up: the second message, the actual
            date in the diary. <Sign slug="snake">Snake</Sign>{" "}is the Monkey&rsquo;s six-combination
            partner; <Sign slug="rat">Rat</Sign>{" "}and <Sign slug="dragon">Dragon</Sign>{" "}are its Water
            triad.
          </p>
        </>
      ),
    },
    {
      heading: "Monkey career and money in 2027: get backing first",
      content: (
        <>
          <p>
            With resource as the theme, the useful move is to secure sponsorship: training paid by an
            employer, a grant, an investor, a senior person who will vouch for you. Monkeys improvise
            brilliantly and document poorly. The Fire stem will ask to see the plan.
          </p>
          <p>
            Financial decisions with a long tail are better finished in 2027 than carried into an
            own-sign year, when tradition recommends caution. That includes refinancing, a home purchase
            already in progress, or the sale of something you no longer use. Leave experiments small. A
            clever scheme that needs explaining twice can wait.
          </p>
        </>
      ),
    },
  ],
  birthYearsIntro: (
    <p>
      For 1968 and 2028 the comparison is worth knowing: the Earth Monkeys born in 1968 will meet their
      exact pillar in 2028, their sixtieth year, which makes 2027 a natural time to plan it.
    </p>
  ),
  birthYears: [
    [2016, "Fire Monkeys turn 11. Two Fire stems and a quick mind. Give competitions and clubs, not only screens."],
    [2004, "Wood Monkeys turn 23. Jia Wood feeds the Fire stem: portfolios, performances, first clients. Share work before it feels ready."],
    [1992, "Water Monkeys turn 35. Ren combines with Ding and the Red Phoenix is on the sign, so relationships and joint finances lead the agenda."],
    [1980, "Metal Monkeys turn 47. Strong Metal meets the forge. Senior responsibility is on offer, with someone checking the numbers."],
    [1968, "Earth Monkeys turn 59. Well supported by the stem. Decide this year how you want to mark sixty in 2028."],
    [1956, "Fire Monkeys turn 71. Company is good, rivalry is not. Enjoy the group trip and skip the debate."],
  ],
  monthsIntro: (
    <p>
      Spring opens with a clash and then improves quickly. For anything romantic look at April and May;
      for anything contractual look at December.
    </p>
  ),
  months: [
    ["Tiger", "The Yin-Shen clash opens the solar year. Expect a change of plan in February."],
    ["Dragon", "Water triad month. Good for study, interviews, and introductions."],
    ["Snake", "Six combination, with a punishment inside it. Attraction is strong; read the small print."],
    ["Monkey", "Own-branch month and a rehearsal for 2028. Notice what gets amplified."],
    ["Pig", "Six-harm month. Be careful with gossip and with borrowed equipment."],
    ["Rat", "Triad month to close the year. Sign, celebrate, and budget for your own year."],
  ],
  faqs: [
    {
      question: "Is 2027 a good year for the Monkey?",
      answer:
        "It reads as neutral to good. There is no Tai Sui conflict, Goat Earth supports Monkey Metal, and almanacs add the Sun and Red Phoenix stars. As always, the year sign is only one part of a Bazi chart.",
    },
    {
      question: "Will a Monkey find love in 2027?",
      answer:
        "The Red Phoenix star (红鸾) reaches the Monkey in Goat years, and tradition links it with new relationships and weddings. It describes a favorable mood and cannot promise a meeting. Accepting invitations still does most of the work.",
    },
    {
      question: "How should a Monkey prepare for its 2028 ben ming nian?",
      answer: `Finish large financial commitments, organise paperwork, and build a routine before ${NEXT_LNY}, when the Earth Monkey year starts. Own-sign years are treated as a time for steadiness, and preparation makes that easy.`,
    },
    {
      question: "What colors suit the Monkey in 2027?",
      answer:
        "Yellow and brown match the Earth that supports Metal, and white strengthens the Monkey's own element. Heavy red adds to the Fire that presses on it. These are Five Element associations, and published lists vary.",
    },
  ],
};

export const rooster: SignForecast = {
  slug: "rooster",
  animal: "Rooster",
  title: "Rooster 2027 Forecast: Work, Family & Key Months",
  description:
    "Rooster 2027 forecast: Goat Earth supports Rooster Metal while the Ding Fire stem tests it. Career, money, family themes, notes by birth year, and key months.",
  subtitle: "Support from below, pressure from above, and family matters in the foreground.",
  directAnswer: `The Rooster has no clash, harm, or punishment with the Goat in 2027. Goat Earth produces Rooster Metal, which is supportive, while the year's Ding Fire stem tests it. Almanacs also assign the Funeral Gate star (丧门), traditionally a reminder to look after older relatives. The result is a serious, useful year for skill and duty. It runs from ${LNY} to ${LAST_DAY}.`,
  stats: [
    { value: "土生金", label: "Earth produces Metal", description: "The Goat branch feeds the Rooster branch." },
    { value: "丧门", label: "Funeral Gate star", description: "Custom: give elders time and attention." },
    { value: "Apr–May", label: "Best window", description: "Dragon and Snake months in a row." },
  ],
  sections: [
    {
      heading: "The Goat year from the Rooster's side",
      content: (
        <>
          <p>
            <strong>
              Think of a blade being made: Earth supplies the ore and Fire does the shaping.
            </strong>{" "}
            You (酉) is the purest Metal branch, holding only Xin, the metal of jewellery and scalpels.
            Wei Earth feeds it. Ding Fire, the candle or the lamp, is the kind of heat used for fine
            work. For a sign that cares about precision, the symbolism fits unusually well.
          </p>
          <p>
            Texts do add a qualification. Wei is dry soil with Fire inside, and dry earth produces Metal
            reluctantly. The support is real but not instant, more like a slow teacher than a
            generous uncle.
          </p>
          <p>
            Compared with 2026, when strong Horse Fire bore down on the Rooster directly, criticism in
            2027 should be easier to use. Something is being built with it.
          </p>
        </>
      ),
    },
    {
      heading: "Rooster career and money in 2027: earn the credential",
      content: (
        <>
          <p>
            This is a year for being examined and passing. Certifications, audits, probation periods, peer
            review, a portfolio seen by someone tougher than your friends: the Fire stem likes all of
            them. Roosters who manage others should watch the opposite tendency and not become the
            examiner of everybody else.
          </p>
          <p>
            Income is more likely to come through qualification than through luck. Spend on tools and
            education that you will use weekly. Since family responsibilities may need cash or leave at
            short notice, keep an accessible reserve and avoid tying up everything in fixed terms.
          </p>
        </>
      ),
    },
    {
      heading: "Rooster family, love, and the Funeral Gate star",
      content: (
        <>
          <p>
            Few names in the almanac sound worse than sang men (丧门), so here is what it is. Twelve
            stars are laid around the zodiac each year, starting from the ruling sign, and the third
            place carries this name. In a Goat year the third place is the Rooster. One in twelve people
            has it at any time. It does not foretell a death.
          </p>
          <p>
            Custom turns it into something sensible: visit parents and grandparents, help them with
            appointments, take photographs, ask the questions you mean to ask one day. In relationships
            the same seriousness can make Roosters sound stern. Praise first, correct second. Good
            company this year includes the <Sign slug="dragon">Dragon</Sign>, the six-combination
            partner, and the <Sign slug="snake">Snake</Sign>. The <Sign slug="ox">Ox</Sign>, the third
            member of the Metal triad, will be grateful for a loyal friend.
          </p>
        </>
      ),
    },
  ],
  birthYearsIntro: (
    <p>
      The year asks most of the Metal Roosters of 1981, whose Xin stem meets Ding head-on, and is
      kindest to the Earth Roosters of 1969.
    </p>
  ),
  birthYears: [
    [2017, "Fire Roosters turn ten. Matching Fire stems bring confidence and competition. Praise effort over ranking."],
    [2005, "Wood Roosters turn 22. Yi Wood expresses itself through Ding: final projects, exhibitions, first public work."],
    [1993, "Water Roosters turn 34. Gui and Ding clash at the stem, usually over money or freedom. Agree on a budget before a shared move."],
    [1981, "Metal Roosters turn 46. The most tested group. Heavy responsibility can lead to real authority if you refuse the tasks that are not yours."],
    [1969, "Earth Roosters turn 58. Fire feeds Ji Earth, and Earth feeds the Metal branch, an unbroken line of support. Good for mentoring and property matters."],
    [1957, "Fire Roosters turn 70. A landmark birthday with peers around. Let the younger generation organise it."],
  ],
  monthsIntro: (
    <p>
      The Rooster&rsquo;s year begins with its hardest month, March, and is followed at once by its two
      best ones. Do not judge 2027 by the first six weeks.
    </p>
  ),
  months: [
    ["Rabbit", "The Mao-You clash. Schedules break, tempers shorten. Keep commitments few."],
    ["Dragon", "Six-combination month. Repair, reconcile, and ask for what you need."],
    ["Snake", "Metal triad month. The best time to apply, launch, or negotiate pay."],
    ["Rooster", "Own branch with self-punishment: perfectionism. Send it at 90 percent."],
    ["Dog", "Six-harm month. A colleague may repeat something you said in private."],
    ["Ox", "Triad month before the new year. Settle accounts and thank those who helped."],
  ],
  faqs: [
    {
      question: "Is 2027 a good year for the Rooster?",
      answer:
        "It is productive more than easy. The Goat's Earth supports the Rooster's Metal and there is no Tai Sui conflict, while the Fire stem brings tests and responsibility. Skills and qualifications gained in 2027 tend to be the main reward in this reading.",
    },
    {
      question: "Should Roosters worry about the Funeral Gate star in 2027?",
      answer:
        "No. Sang men (丧门) is one of twelve annual stars that rotate through the signs, and it reaches the Rooster in every Goat year. Custom reads it as a prompt to care for elders. It does not predict illness or death.",
    },
    {
      question: "What is the best month for a Rooster in 2027?",
      answer:
        "The Snake month, from early May to early June, joins the Rooster's Metal triad, and the Dragon month just before it is the six-combination month. March, the Rabbit month, brings the clash.",
    },
    {
      question: "What colors suit the Rooster in 2027?",
      answer:
        "Earth tones such as yellow, beige, and brown carry the supporting element, and white or gold strengthens Metal. Strong red adds Fire, which already tests the Rooster this year. Color lists are symbolic and differ by almanac.",
    },
  ],
};

export const dog: SignForecast = {
  slug: "dog",
  animal: "Dog",
  title: "Dog 2027 Forecast: Tai Sui Punishment Year & Key Months",
  description:
    "Dog 2027 forecast: what the Xu-Wei punishment (刑太岁) means in the Fire Goat year, how to handle contracts and disputes, notes by birth year, and key months.",
  subtitle: "A year when being right is not enough, and paperwork is your friend.",
  directAnswer: `In 2027 the Dog is on the Tai Sui list through punishment (刑太岁), because the Dog, Goat, and Ox form the Chou-Xu-Wei punishment group. It is read as friction with rules, contracts, and stubborn people, not as disaster. Clear documents and early compromise are the classic remedies. The Moon star (太阴) offers quiet help. The year runs from ${LNY} to ${LAST_DAY}.`,
  stats: [
    { value: "刑", label: "Punishment with Wei", description: "Tension over principle and obligation." },
    { value: "太阴", label: "Moon star", description: "Traditionally, help from women and from patience." },
    { value: "Jan 2028", label: "Most delicate month", description: "The Ox completes the group of three." },
  ],
  sections: [
    {
      heading: "What the punishment between Dog and Goat means",
      content: (
        <>
          <p>
            <strong>
              Chinese texts call the Chou-Xu-Wei set the punishment of relying on one&rsquo;s strength
              (恃势之刑).
            </strong>{" "}
            All three branches are Earth, all three hold hidden stores, and none of them likes to move
            first. The pattern describes what happens when solid people with good reasons meet and each
            waits for the others to give way.
          </p>
          <p>
            For the Dog, the most principled sign in popular zodiac writing, the risk is easy to name.
            You may be right about the policy, the neighbour, or the invoice, and still lose a year to
            it. The word punishment (xing, 刑) also carries the old sense of law, which explains why
            almanacs talk about contracts, fines, and official letters.
          </p>
          <p>
            2026 was very different. The Horse belonged to the Dog&rsquo;s Fire triad, and allies were
            easy to find. Some of that goodwill can still be used, so call in favours early in 2027.
          </p>
        </>
      ),
    },
    {
      heading: "Dog career, contracts, and money in 2027",
      content: (
        <>
          <p>
            Put process between you and trouble. Keep written summaries of meetings, renew licences before
            the reminder arrives, and have an outsider read any contract longer than two pages. If a
            dispute has already started, price the settlement honestly against another six months of
            attention.
          </p>
          <p>
            The better news is that Earth years suit work that protects or maintains: compliance, care,
            operations, property, public service, quality control. Dogs in those fields may find that
            caution is suddenly valued. For money, steady wins. Avoid acting as guarantor, and check that
            insurance covers what you think it covers.
          </p>
        </>
      ),
    },
    {
      heading: "Dog love and family in 2027",
      content: (
        <>
          <p>
            Loyalty is the Dog&rsquo;s gift and scorekeeping is its shadow. In a punishment year, old
            entries in the ledger get read aloud. Couples do well to pick one unresolved subject and
            actually finish it, preferably in a place that is not the kitchen at eleven at night.
          </p>
          <p>
            The Moon star is said to work through women friends, mothers, sisters, and mentors, and through
            tact in general. Listen to the person who advises you to wait a day. The{" "}
            <Sign slug="rabbit">Rabbit</Sign>, the Dog&rsquo;s six-combination partner, has one of the
            better forecasts of 2027 and makes a good go-between. With a{" "}
            <Sign slug="goat">Goat</Sign>{" "}or an <Sign slug="ox">Ox</Sign>, agree on the rules before you
            begin.
          </p>
        </>
      ),
    },
  ],
  birthYearsIntro: (
    <p>
      The stem decides how the friction arrives. Water Dogs of 1982 have a combining stem that softens
      it, whereas Metal Dogs of 1970 feel formal pressure most directly.
    </p>
  ),
  birthYears: [
    [2018, "Earth Dogs turn nine. A strong sense of fairness meets playground politics. Teach the difference between telling and tattling."],
    [2006, "Fire Dogs turn 21. Bing beside Ding: loyal friends, shared bills. Put names on the tenancy and split costs monthly."],
    [1994, "Wood Dogs turn 33. Jia Wood spends itself on the Fire stem. Speak up about workload before resentment does it for you."],
    [1982, "Water Dogs turn 45. Ren and Ding combine, so there is usually someone willing to mediate. Money through partnership is possible with clear terms."],
    [1970, "Metal Dogs turn 57. The stem brings authority, inspections, and official roles. Do it by the book, and the book protects you."],
    [1958, "Earth Dogs turn 69. The Fire stem supports, the branch argues. Family property and wills deserve a professional this year."],
  ],
  monthsIntro: (
    <p>
      February, March, and June bring support and are the months to settle anything that needs goodwill.
      After that the punishment pattern returns in July and again in January 2028.
    </p>
  ),
  months: [
    ["Tiger", "Fire triad month. Start with allies around you."],
    ["Rabbit", "Six combination. The best month to negotiate a truce or an agreement."],
    ["Dragon", "The Chen-Xu clash. Expect a sudden change and keep replies short."],
    ["Horse", "Second triad month. Present, publish, or ask for a decision."],
    ["Goat", "Punishment twice over. Do not sue, threaten, or resign by email."],
    ["Rooster", "Six-harm month. Double-check what you were told second-hand."],
    ["Ox", "Chou, Xu, and Wei are complete. Let disputes wait until the Monkey year begins."],
  ],
  faqs: [
    {
      question: "Is 2027 a bad year for the Dog?",
      answer:
        "It is a cautious one. The Dog falls under punishment (刑太岁), one of the four Tai Sui patterns, which is associated with disputes and red tape. Many Dogs will notice little beyond extra paperwork, particularly if the rest of the chart is balanced.",
    },
    {
      question: "What does xing tai sui mean for the Dog?",
      answer:
        "Xing (刑) means punishment. The Ox, Dog, and Goat branches form one punishment group, so in a Goat year the Dog is said to be in punishment with Tai Sui. It suggests friction caused by rigidity on all sides.",
    },
    {
      question: "Should a Dog sign contracts in 2027?",
      answer:
        "Yes, with care. Have them reviewed, keep copies, and prefer the Rabbit month (March) or Horse month (June), when the branch relations support the Dog. July repeats the punishment branch, so leave more time then.",
    },
    {
      question: "What colors suit the Dog in 2027?",
      answer:
        "Three stubborn Earth branches need an outlet, and Metal provides it, so white, silver, and gold are the logical choice. Red is worn by custom in Tai Sui years. Neither replaces a well-written contract.",
    },
    {
      question: "Which sign helps the Dog most in 2027?",
      answer:
        "The Rabbit is the Dog's six-combination partner and is well supported in the Goat year. The Tiger and Horse complete the Dog's Fire triad and are also good company.",
    },
  ],
};

export const pig: SignForecast = {
  slug: "pig",
  animal: "Pig",
  title: "Pig 2027 Forecast: Wood Triad Year, Money & Key Months",
  description:
    "Pig 2027 forecast: the Goat year joins the Pig's Wood triad, but almanacs flag official and legal matters. Career, love, notes by birth year, and key months.",
  subtitle: "Friends and family are on your side. Read what you sign.",
  directAnswer: `2027 is a friendly year for the Pig. Pig, Rabbit, and Goat form the Wood triad (Hai-Mao-Wei, 亥卯未), so cooperation, family life, and creative work are well supported. Almanacs name one weak spot, the Official Talisman (官符), which points to paperwork, taxes, and legal details. Enjoy the company and read the contract. The year runs from ${LNY} to ${LAST_DAY}.`,
  stats: [
    { value: "亥卯未", label: "Wood triad", description: "The Pig is where Wood begins." },
    { value: "官符", label: "Official Talisman", description: "Taxes, permits, and signatures need care." },
    { value: "Mar 2027", label: "Full triad month", description: "The Rabbit month completes the set." },
  ],
  sections: [
    {
      heading: "Why the Goat year is friendly to the Pig",
      content: (
        <>
          <p>
            <strong>
              The Pig is a Water sign with a Wood seed inside it, and 2027 is a year in which seeds find
              soil.
            </strong>{" "}
            Hai holds Jia Wood as a hidden stem, which is why the Wood triad is said to be born in the
            Pig. The Goat, at the other end of the same triad, is where Wood is collected. Beginning and
            storehouse meet this year, with only the middle, the Rabbit, missing until March.
          </p>
          <p>
            People usually notice a triad as ease. Introductions work. Relatives cooperate. A neighbour has
            the tool you need. The Three Steps star (三台), also on the Pig&rsquo;s list, is an old emblem
            of rank and support from above.
          </p>
          <p>
            Earth does control Water, so there is a boundary in the picture too. Friendly years are when
            generous people get overcommitted, and the Pig is the most generous sign in the popular
            tradition.
          </p>
        </>
      ),
    },
    {
      heading: "Pig career, money, and the Official Talisman",
      content: (
        <>
          <p>
            Collaborations are the strong suit: a studio with friends, a family firm, a community project, a
            department that likes working with yours. Creative and hospitality work match the Goat image
            particularly well. The Pig&rsquo;s best contribution is trust, which lets a group move
            faster than its competitors.
          </p>
          <p>
            Trust is also where the Official Talisman enters. The star is associated with authorities and
            documents, and the fix is unglamorous: file taxes early, keep receipts, check visas and
            permits, and turn handshake deals into a page of text. Do that and the rest of the money
            picture is pleasant, with modest growth through people you already know. Lend only what you
            could afford to give.
          </p>
        </>
      ),
    },
    {
      heading: "Pig love and family in 2027",
      content: (
        <>
          <p>
            Home life is where the triad is most visible. Hosting, moving closer to relatives, planning
            children, or blending two households are all in character. Couples who have been drifting can
            find each other again over a shared project more easily than over a serious talk.
          </p>
          <p>
            Single Pigs should let friends introduce them. The <Sign slug="tiger">Tiger</Sign>, the
            Pig&rsquo;s six-combination partner, carries the Heavenly Happiness star this year, and the{" "}
            <Sign slug="rabbit">Rabbit</Sign>{" "}and <Sign slug="goat">Goat</Sign>{" "}complete the triad. Look
            ahead as well: the 2028 Monkey is the Pig&rsquo;s six-harm sign, so agreements made now should
            be clear enough to survive a less forgiving year.
          </p>
        </>
      ),
    },
  ],
  birthYearsIntro: (
    <p>
      The 1983 Water Pigs were born in Gui-Hai, the last pillar of the sixty-year cycle, and are the only
      Pigs here whose stem clashes with Ding. Fire Pigs of 2007 share the year&rsquo;s stem.
    </p>
  ),
  birthYears: [
    [2019, "Earth Pigs turn eight. The Fire stem encourages curiosity. Music, cooking, and animals are happy subjects."],
    [2007, "Fire Pigs turn 20. Same Yin Fire stem as the year plus a friendly branch. Easy popularity; choose flatmates for their habits, not their jokes."],
    [1995, "Wood Pigs turn 32. Yi Wood flowers through Ding. A creative project or a small business with friends has real support."],
    [1983, "Water Pigs turn 44. The stem clash shows up as disagreements over spending inside a year that is otherwise warm. Use one shared spreadsheet."],
    [1971, "Metal Pigs turn 56. Ding presses on Xin Metal while the triad supports: a respected position with strict reporting. Keep the files tidy."],
    [1959, "Earth Pigs turn 68. Supported by stem and branch alike. Family, garden, travel, and advice given freely."],
  ],
  monthsIntro: (
    <p>
      The Pig&rsquo;s best stretch comes early. February and March bring its two most supportive signs one
      after the other, so make agreements in spring and enjoy them for the rest of the year.
    </p>
  ),
  months: [
    ["Tiger", "Six-combination month. Meet people, make plans, and get engaged if you were going to."],
    ["Rabbit", "Pig, Rabbit, and Goat are all present, so the Wood triad is complete. The strongest month of the year."],
    ["Snake", "The Si-Hai clash. Travel and paperwork go wrong in small ways; double-check both."],
    ["Goat", "Triad month at midsummer. Good for family events and joint decisions."],
    ["Monkey", "Six-harm month, and a taste of 2028. Clarify what was promised."],
    ["Pig", "Own branch with self-punishment: too much food, too many yeses. Rest."],
  ],
  faqs: [
    {
      question: "Is 2027 a lucky year for the Pig?",
      answer:
        "It is among the more favorable signs. The Goat year belongs to the Pig's own Wood triad and there is no Tai Sui conflict. The caution in almanac lists concerns legal and official matters, so tidy documents matter.",
    },
    {
      question: "What does the Official Talisman star mean for the Pig?",
      answer:
        "Guan fu (官符) is an annual star that falls on the Pig in Goat years. It is associated with lawsuits, fines, and bureaucracy. In practice people respond by filing on time and getting contracts checked.",
    },
    {
      question: "Is 2027 good for a Pig to start a business?",
      answer:
        "Branch relations support partnerships, particularly in February, March, and July. The Official Talisman suggests setting up the company, licences, and shareholder terms properly from the first day.",
    },
    {
      question: "What colors suit the Pig in 2027?",
      answer:
        "Green carries the Wood of the triad, and white or silver brings the Metal that feeds the Pig's own Water. Yellow and brown add Earth, which limits Water. This is symbolic, and almanacs disagree on lucky colors.",
    },
  ],
};
