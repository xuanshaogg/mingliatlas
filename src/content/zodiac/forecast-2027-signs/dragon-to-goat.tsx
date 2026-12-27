import { LAST_DAY, LI_CHUN, LNY, NEXT_LNY, Sign, type SignForecast } from "./shared";

export const dragon: SignForecast = {
  slug: "dragon",
  animal: "Dragon",
  title: "Dragon 2027 Forecast: Career, Love & Key Months",
  description:
    "Dragon 2027 forecast: Earth meets Earth in the Fire Goat year. What that means for career, money, and love, notes for Dragons born 1952–2024, and key months.",
  subtitle: "Solid ground, little friction, and a real chance of standing still too long.",
  directAnswer: `For the Dragon, 2027 is a stable, no-conflict year. Dragon (Chen) and Goat (Wei) are both Earth branches with no clash, harm, or combination between them, and almanacs give the Dragon the Fortune Virtue star (福德). The gain is security. The cost is inertia, because Earth added to Earth moves slowly. The year runs from ${LNY} to ${LAST_DAY}, ahead of a supportive Monkey year in 2028.`,
  stats: [
    { value: "土 + 土", label: "Earth on Earth", description: "Stability that can turn into stuckness." },
    { value: "福德", label: "Fortune Virtue star", description: "Read as quiet protection and goodwill." },
    { value: "2028", label: "Water triad year", description: "Monkey, Rat, and Dragon combine." },
  ],
  sections: [
    {
      heading: "What Earth on Earth means for the Dragon",
      content: (
        <>
          <p>
            <strong>
              The Dragon and the Goat are two of the four Earth branches, but they are different
              soils.
            </strong>{" "}
            Chen is the wet earth of late spring and holds Water in store. Wei is the dry earth of
            late summer and holds Wood. Put together, the picture is a well-watered field: productive,
            wide, and in no hurry.
          </p>
          <p>
            Ding Fire in the year stem produces still more Earth. If your chart is short of Earth, or
            has too much Water running loose, this is grounding. If it is already heavy with Earth,
            the same year can feel like walking through clay. That is why two Dragons can give
            opposite accounts of the same twelve months.
          </p>
          <p>
            Dragons are often told that they need a grand stage. The Goat year offers a site with good
            foundations instead, and it leaves the building to them.
          </p>
        </>
      ),
    },
    {
      heading: "Dragon career and money in 2027: build, then loosen",
      content: (
        <>
          <p>
            Work that compounds suits the year: systems, property, long contracts, reputation in one
            field. Fortune Virtue is associated with being given the benefit of the doubt, which is
            useful when asking for budget or forgiveness. What the pattern does not supply is
            urgency, so set your own deadlines and make them public.
          </p>
          <p>
            Metal is the way out of too much Earth, since Earth produces Metal. In plain words: turn
            what you have into something finished and defined. Publish the manual, certify the skill,
            price the service. On the money side, stable income is likelier than windfalls in this
            reading. A good question for each quarter is whether you are holding an asset or merely
            avoiding a decision about it.
          </p>
        </>
      ),
    },
    {
      heading: "Dragon love and relationships in 2027",
      content: (
        <>
          <p>
            Almanacs mention a Solitary Lodge star (寡宿) for the Dragon in Goat years. The name sounds
            bleak, but the behaviour it describes is ordinary: being busy, self-sufficient, and
            slightly out of reach. Partners may feel managed. Put time in the diary that has no
            purpose.
          </p>
          <p>
            Single Dragons will probably have to make the first move, as the year does little matchmaking
            for them. The <Sign slug="rooster">Rooster</Sign>{" "}is the Dragon&rsquo;s six-combination
            partner, and the <Sign slug="rat">Rat</Sign>{" "}and <Sign slug="monkey">Monkey</Sign>{" "}make up
            its Water triad. Friction is more likely with the <Sign slug="dog">Dog</Sign>, the clash
            sign, who has a prickly year of their own.
          </p>
        </>
      ),
    },
  ],
  birthYearsIntro: (
    <p>
      With a neutral branch, the birth stem carries most of the difference between one Dragon and
      another this year. Water and Earth Dragons are the furthest apart.
    </p>
  ),
  birthYears: [
    [2024, "Wood Dragons turn three. Jia Wood feeds the Fire stem: talkative, expressive, tiring. Routine is the kindest thing on offer."],
    [2012, "Water Dragons turn 15. Ren combines with Ding, which reads as charm and new interests. Help them choose one and stay with it."],
    [2000, "Metal Dragons turn 27. The year stem is the proper-authority star for Geng Metal. Titles, licences, and first management roles suit it."],
    [1988, "Earth Dragons turn 39. The most Earth of any Dragon: security is real, and so is the rut. Change one fixed thing deliberately, such as a role or a routine."],
    [1976, "Fire Dragons turn 51. Bing and Ding together attract collaborators and competitors alike. Keep accounts separate."],
    [1964, "Wood Dragons turn 63. A year for passing on what you know: writing, training, or advising before stepping back."],
    [1952, "Water Dragons turn 75. A gentle combining stem. Good for reunions and for putting documents in order without drama."],
  ],
  monthsIntro: (
    <p>
      August, September, and December do most of the lifting. If the first half of the year feels
      slow, that is the pattern and not a personal failure.
    </p>
  ),
  months: [
    ["Rabbit", "Six-harm month. Do not read coldness into short messages."],
    ["Dragon", "Your own branch, a self-punishment pattern: overthinking. Ask someone else to check your plan."],
    ["Monkey", "Water triad month. Movement returns; send the applications."],
    ["Rooster", "Six-combination month. The best window for agreements and for romance."],
    ["Dog", "The Chen-Xu clash shakes loose what has been stuck. Useful for clearing out, poor for signing."],
    ["Rat", "Second triad month and a preview of 2028. Set next year's budget now."],
  ],
  faqs: [
    {
      question: "Is 2027 a good year for the Dragon?",
      answer:
        "It is a steady one. The Dragon is not on the 2027 Tai Sui list and carries the Fortune Virtue star in almanac tables. Growth tends to be gradual, and how it feels depends on how much Earth the full Bazi chart already has.",
    },
    {
      question: "Do Dragon and Goat clash?",
      answer:
        "No. The Dragon's clash sign is the Dog, and the Goat's is the Ox. Chen and Wei are both Earth branches without a traditional pair, so the relationship is neutral.",
    },
    {
      question: "Will 2028 be better for the Dragon than 2027?",
      answer: `By branch relations it is more active and more supportive. The Earth Monkey year, from ${NEXT_LNY}, belongs to the Dragon's Water triad (Shen-Zi-Chen). Many Dragons can use 2027 to lay the groundwork.`,
    },
    {
      question: "What colors suit the Dragon in 2027?",
      answer:
        "Metal colors (white, silver, pale gold) give excess Earth an outlet, and green brings the Wood that breaks up heavy soil. Yellow and brown add more of what the year already has. This is element symbolism, and almanacs differ.",
    },
  ],
};

export const snake: SignForecast = {
  slug: "snake",
  animal: "Snake",
  title: "Snake 2027 Forecast: Travel, Career & Key Months",
  description:
    "Snake 2027 forecast: the Fire Goat year completes the Snake's southern Fire group and brings the Travelling Horse star. Career, love, birth years, and key months.",
  subtitle: "A warm, visible year with travel in it, and a risk of burning too brightly.",
  directAnswer: `2027 is a warm and mobile year for the Snake. Snake, Horse, and Goat form the southern Fire group (Si-Wu-Wei, 巳午未), so the Goat year closes a run of Fire that began with the Snake's own year in 2025. Almanacs add the Travelling Horse star (驿马), linked with trips and relocation. There is no Tai Sui conflict. The year runs from ${LNY} to ${LAST_DAY}.`,
  stats: [
    { value: "巳午未", label: "Southern Fire group", description: "2025, 2026, and 2027 in sequence." },
    { value: "驿马", label: "Travelling Horse", description: "Movement, trips, and changes of place." },
    { value: "Jun 2027", label: "Peak Fire month", description: "Visibility and fatigue rise together." },
  ],
  sections: [
    {
      heading: "The last year of the Snake's Fire run",
      content: (
        <>
          <p>
            <strong>
              Read 2027 as the third act: Snake year, Horse year, Goat year.
            </strong>{" "}
            In 2025 the Snake went through its ben ming nian. In 2026 Fire reached its height. Now Wei,
            the last summer branch, brings the season down to embers and banks the heat in Earth.
            Whatever began around 2025 is ready to be judged on results.
          </p>
          <p>
            A seasonal group differs from a triad. Triads link signs that are friends at a distance; a
            seasonal group links neighbours who share a climate. The Snake is at home in this weather.
            Recognition comes easily, and so does overheating, because nothing in the year supplies
            Water.
          </p>
          <p>
            After this the climate changes. The Monkey year of 2028 opens the Metal season and brings
            the Snake its six-combination partner, a relationship that classical lists also file under
            punishment. Close dealings, in other words, with conditions attached.
          </p>
        </>
      ),
    },
    {
      heading: "Snake career, travel, and money in 2027",
      content: (
        <>
          <p>
            The Travelling Horse falls on the Snake in Pig, Rabbit, and Goat years. Business trips,
            remote contracts, a transfer, or clients in another country all fit. So does moving the
            work itself: a new platform, a new market, a second language. Snakes who stay at one desk
            may simply feel restless.
          </p>
          <p>
            Fire produces Earth, and for a Fire sign Earth is output. The year favours showing
            finished work over hinting at it. Speak at the event, release the product, teach the
            course. Income follows output here, with a lag, so price travel and preparation time into
            the job. The Mourner&rsquo;s Guest star (吊客), also on the Snake&rsquo;s list, traditionally
            suggests keeping some money and leave free for family obligations.
          </p>
        </>
      ),
    },
    {
      heading: "Snake love and wellbeing in 2027",
      content: (
        <>
          <p>
            Attraction grows with visibility, and long distances feature often in readings of the
            Travelling Horse: meeting someone while away, or a couple working out two cities. Snakes
            keep their reasons private. This year the people close to you will need the itinerary and
            the reasoning.
          </p>
          <p>
            For balance, think in terms of the missing element. Water stands for rest, silence, and
            cool places. A Snake who plans recovery into the calendar in May and June will reach autumn
            in better shape. The <Sign slug="ox">Ox</Sign>{" "}and <Sign slug="rooster">Rooster</Sign>{" "}
            share the Snake&rsquo;s Metal triad, and the Ox in particular may need a calm friend during
            its clash year.
          </p>
        </>
      ),
    },
  ],
  birthYearsIntro: (
    <p>
      Fire Snakes of 1977 turn 50 with the same Yin Fire stem as the year, so they feel the heat most.
      Water Snakes of 1953 and 2013 bring the only Water in the group, and it meets Ding as a stem
      clash.
    </p>
  ),
  birthYears: [
    [2025, "Wood Snakes turn two. Everything is movement and babble. Expect family travel and a changing routine."],
    [2013, "Water Snakes turn 14. Gui opposes Ding: arguments about screens, money, and freedom. Fewer rules, firmly kept, work better than many."],
    [2001, "Metal Snakes turn 26. Pressure from the Fire stem sharpens Xin Metal. A demanding first employer or a relocation can pay off in skills."],
    [1989, "Earth Snakes turn 38. The stem feeds Ji Earth. Specialist knowledge gains value; consider the course you have been postponing."],
    [1977, "Fire Snakes turn 50. Double Yin Fire. High visibility and strong peers. Celebrate the birthday, then schedule a proper rest."],
    [1965, "Wood Snakes turn 62. Yi Wood expresses itself easily through Ding. Creative or advisory work with some travel suits this group."],
    [1953, "Water Snakes turn 74. Keep trips comfortable and finances simple. Decline loans to relatives kindly and early."],
  ],
  monthsIntro: (
    <p>
      From early May to early August the months run Snake, Horse, Goat, repeating the pattern of the
      last three years in miniature. Do the visible work then, and the thinking in September.
    </p>
  ),
  months: [
    ["Tiger", "Harm and punishment share this month. Begin the year with fewer promises."],
    ["Snake", "Own-branch month. Start the campaign or book the journey."],
    ["Horse", "Si, Wu, and Wei are all present, so Fire is complete. Peak exposure; guard your sleep."],
    ["Monkey", "Combination with a catch. Read the terms of any attractive offer twice."],
    ["Rooster", "Metal triad month. Convert attention into contracts."],
    ["Pig", "The Si-Hai clash. Travel plans change here; buy flexible tickets."],
    ["Ox", "Triad support returns. Close the accounts and thank the team."],
  ],
  faqs: [
    {
      question: "Is 2027 good for the Snake?",
      answer:
        "Generally favorable for visibility, travel, and showing results. The Snake has no clash, harm, or punishment with the Goat and belongs to the same southern Fire group. The usual caution is exhaustion, especially for charts already full of Fire.",
    },
    {
      question: "Will Snakes travel or move in 2027?",
      answer:
        "Almanacs place the Travelling Horse star (驿马) on the Snake in Goat years, which is associated with trips and relocation. It is a theme, not a certainty. Remote work or a new market can express it as well as a house move.",
    },
    {
      question: "Is the Snake still affected by its 2025 ben ming nian?",
      answer:
        "No. The Snake's own year ended when the Horse year began in February 2026. The next one is 2037. What carries over into 2027 is the Fire season that the Snake, Horse, and Goat branches share.",
    },
    {
      question: "What colors suit the Snake in 2027?",
      answer:
        "Blue and black bring in Water, the element a Fire-heavy year lacks, while white and gold match the Snake's Metal triad. Red intensifies what is already strong. Color advice is symbolic and varies between almanacs.",
    },
  ],
};

export const horse: SignForecast = {
  slug: "horse",
  animal: "Horse",
  title: "Horse 2027 Forecast: Six-Combination Year & Key Months",
  description:
    "Horse 2027 forecast: after the 2026 ben ming nian, the Goat is the Horse's closest partner sign. Career, money, love, notes by birth year, and key months.",
  subtitle: "Your own year is over, and the sign that follows is your best partner.",
  directAnswer: `2027 is usually read as a relief for the Horse. Its ben ming nian ends when the Goat year begins on ${LNY}, and the Goat is the Horse's six-combination partner (午未合), the closest bond in the zodiac. Partnership, marriage, and recovery are the main themes. Almanacs add one caution, the Sickness Talisman star (病符), which stands for tiredness carried over from 2026.`,
  stats: [
    { value: "午未合", label: "Six combination", description: "The closest pairing between two signs." },
    { value: "病符", label: "Sickness Talisman", description: "Falls on last year's sign, every year." },
    { value: "2002", label: "Best-matched year", description: "Ren-Wu combines with Ding-Wei twice." },
  ],
  sections: [
    {
      heading: "From ben ming nian to the partner year",
      content: (
        <>
          <p>
            <strong>
              The Horse has just finished the year of its own sign, which tradition treats as exposed
              and tiring, and moves straight into the year of its natural partner.
            </strong>{" "}
            Only two of the twelve signs get this sequence. The Rat&rsquo;s own year is followed by the
            Ox, the Horse&rsquo;s by the Goat; for every other sign the partner is further away.
          </p>
          <p>
            Wu and Wei are neighbours at the top of the summer sky. Texts link this pair with the sun
            and the moon, and describe the bond as warm instead of transforming. A combination also
            ties. The sign that hates a fence will be asked to share decisions, calendars, and credit,
            and the benefits of the year mostly come through accepting that.
          </p>
          <p>
            The Sickness Talisman needs a word of explanation, because the name frightens people. It is
            always assigned to the sign of the year just past. Think of it as the bill for 2026: the
            check-ups skipped, the holidays not taken. It is not a medical forecast.
          </p>
        </>
      ),
    },
    {
      heading: "Horse career and money in 2027: find the other half",
      content: (
        <>
          <p>
            Pair up. A co-founder, an agent, a deputy, a business-minded friend: the Horse supplies
            drive and the Goat year supplies people who finish things. Hiring and delegation go better
            than solo heroics. If 2026 scattered your effort over too many starts, choose the two that
            earned something and drop the rest.
          </p>
          <p>
            Fire produces Earth, so the Horse feeds the year. Generosity is the hidden expense:
            covering costs, working for equity, lending. Write down what you are giving and when it
            comes back. Joint purchases, including a home with a partner, suit the combination when
            both names and both contributions are on paper.
          </p>
        </>
      ),
    },
    {
      heading: "Horse love and marriage in 2027",
      content: (
        <>
          <p>
            For settled couples this is a natural year to formalise things, and Horse-Goat couples have
            the year itself on their side. Those who argued through 2026 often find the heat goes out of
            it. Single Horses should look at people already nearby; combinations describe closeness,
            not distance.
          </p>
          <p>
            The <Sign slug="goat">Goat</Sign>{" "}is meanwhile going through its own ben ming nian, so a
            Horse who has just been there can offer something better than luck: experience. The{" "}
            <Sign slug="tiger">Tiger</Sign>{" "}and <Sign slug="dog">Dog</Sign>{" "}remain the triad friends who
            will tell you when you are overcommitted.
          </p>
        </>
      ),
    },
  ],
  birthYearsIntro: (
    <p>
      The 2002 Water Horses are the pick of the group. Their stem Ren combines with Ding and their
      branch Wu combines with Wei, so stem and branch both match the year. This full pairing comes
      round once in sixty years.
    </p>
  ),
  birthYears: [
    [2026, "Fire Horse babies turn one. The first birthday falls in a gentler year than the birth. Parents may finally sleep."],
    [2014, "Wood Horses turn 13. Jia Wood fuels the stem: talent shows, big plans, late nights. One activity at a time."],
    [2002, "Water Horses turn 25. The full stem-and-branch combination. A first serious relationship, job, or business partner can define the year; check that the terms suit you too."],
    [1990, "Metal Horses turn 37. The stem acts as proper authority for Geng Metal. A formal role, licence, or legal commitment fits well."],
    [1978, "Earth Horses turn 49. Well supported by the Fire stem. Study, property, and help from an older relative are the themes."],
    [1966, "Fire Horses turn 61, one year past their sixty-year return. Rest is not retirement. Share the workload with peers."],
    [1954, "Wood Horses turn 73. Lively company and family visits, with quiet days in between."],
  ],
  monthsIntro: (
    <p>
      May to early August carries the year: all three southern branches, with the partner month of July
      at the end. December is when the Horse should be sitting down.
    </p>
  ),
  months: [
    ["Tiger", "Triad month. Ride the start of the year, but leave room for others."],
    ["Snake", "With Wu in the birth year and Wei in the year, Fire is complete. Fast progress, short temper."],
    ["Horse", "Own branch, self-punishment: the Horse argues with the mirror. Do not resign this month."],
    ["Goat", "The combination doubles. Sign partnerships, propose, or move in together."],
    ["Dog", "Second triad month. Good for hiring and for collecting what you are owed."],
    ["Rat", "The Zi-Wu clash. Keep December light and postpone confrontations."],
    ["Ox", "Six-harm month. Old irritations return; let most of them pass."],
  ],
  faqs: [
    {
      question: "Is 2027 better than 2026 for the Horse?",
      answer:
        "By traditional reading, yes. In 2026 the Horse was in its ben ming nian and first on the Tai Sui list. In 2027 it leaves the list and meets the Goat, its six-combination partner. Energy may take some months to recover.",
    },
    {
      question: "When does the Horse's ben ming nian end?",
      answer: `It ends on the eve of Lunar New Year; the Goat year begins on ${LNY}. Bazi readers who use Li Chun change the year two days earlier, on ${LI_CHUN}.`,
    },
    {
      question: "Is 2027 a good year for a Horse to marry?",
      answer:
        "It is a popular choice in traditional terms, since Horse and Goat form a six combination, the pairing most associated with marriage. A date is normally chosen against both partners' charts.",
    },
    {
      question: "What does the Sickness Talisman star mean for the Horse?",
      answer:
        "Bing fu (病符) falls on the sign of the previous year, so it reaches the Horse in every Goat year. Custom reads it as low energy after a big year. It says nothing about any person's actual health; see a doctor for that.",
    },
    {
      question: "What colors suit the Horse in 2027?",
      answer:
        "Yellow and brown echo the Earth of the partner branch, and green supplies the Wood that keeps a Fire sign going. After a double-Fire 2026, more red adds little. Treat color as symbolism; almanac lists disagree.",
    },
  ],
};

export const goat: SignForecast = {
  slug: "goat",
  animal: "Goat",
  title: "Goat 2027 Forecast: Ben Ming Nian Guide & Key Months",
  description:
    "Goat (Sheep) 2027 forecast: what ben ming nian means in your own Fire Goat year, customs such as wearing red, career and love themes, birth years, and key months.",
  subtitle: "Your own sign's year: more visible, more sensitive, and best taken slowly.",
  directAnswer: `2027 is the Goat's ben ming nian (本命年), the return of its own sign, which happens every twelve years. Tradition treats it as a year of exposure instead of automatic luck: habits, strengths, and unfinished business all become more obvious. The usual advice is to keep a steady pace, wear red, and avoid gambles. It begins on ${LNY} and ends on ${LAST_DAY}.`,
  stats: [
    { value: "本命年", label: "Own-sign year", description: "Also called sitting with Tai Sui (值太岁)." },
    { value: "60", label: "Age of the 1967 Goats", description: "Their exact pillar, Ding-Wei, returns." },
    { value: "Jun 2027", label: "Most supportive month", description: "The Horse month brings the partner sign." },
  ],
  sections: [
    {
      heading: "What ben ming nian means for the Goat",
      content: (
        <>
          <p>
            <strong>
              Many Western readers assume that the year of your sign is your lucky year. Chinese
              custom says nearly the opposite.
            </strong>{" "}
            The year branch is Tai Sui, the ruler of the year, and a person of the same sign is said to
            sit beside that ruler. You are seen by everyone, protected by nothing in particular, and
            expected to behave.
          </p>
          <p>
            In Bazi terms two identical branches intensify each other. Wei holds Earth, Fire, and Wood,
            so a Goat year gives Goats more of their own mixture: patience, imagination, care for other
            people, and also worry. If your chart uses those elements well, the year can be excellent.
            Being on the Tai Sui list does not settle the question.
          </p>
          <p>
            Almanacs add the Canopy star (华盖), a star of artists, scholars, and monks. It is
            associated with talent and with solitude, and it suits a year of making something quietly.
          </p>
        </>
      ),
    },
    {
      heading: "Red underwear and other ben ming nian customs",
      content: (
        <>
          <p>
            The best-known custom is to wear something red, commonly a belt, bracelet, socks, or
            underwear, and ideally a gift from someone older. Red stood for protection long before it
            became a New Year decoration. Many families visit a temple near Lunar New Year to register
            with Tai Sui and return at the end of the year to give thanks.
          </p>
          <p>
            Others carry a small <Sign slug="horse">Horse</Sign>, the six-combination partner, or a{" "}
            <Sign slug="rabbit">Rabbit</Sign>{" "}or <Sign slug="pig">Pig</Sign>{" "}from the Wood triad. These
            are gestures, not insurance, and there is no need to buy anything costly. Be sceptical of
            anyone who says that your year will go badly unless you pay for a remedy.
          </p>
        </>
      ),
    },
    {
      heading: "Goat career, money, and love in 2027",
      content: (
        <>
          <p>
            At work, depth beats expansion. Refine the craft, complete the qualification, repair the
            client relationship. If you must change jobs, change to something you understand. Being more
            visible, the Goat is also more likely to be blamed, so keep a record of decisions. Money
            follows the same rule: known costs, no speculation, and no signing on someone else&rsquo;s
            behalf.
          </p>
          <p>
            In love, sensitivity is running high. Say when you need reassurance instead of testing
            whether it will be offered. Marrying in one&rsquo;s own year is avoided in some families and
            perfectly normal in others; no classical text settles it. The most stressful company this
            year is likely to be the <Sign slug="ox">Ox</Sign>, who is being pushed by the same branch
            from the other side.
          </p>
        </>
      ),
    },
  ],
  birthYearsIntro: (
    <p>
      The group to congratulate is 1967. Ding-Wei returns only once every sixty years, so in 2027 these
      Fire Goats complete the full cycle, a birthday that Chinese and other East Asian families
      celebrate with special care.
    </p>
  ),
  birthYears: [
    [2015, "Wood Goats turn 12, their first ben ming nian. Growing up is the theme. A red bracelet from a grandparent is the classic gift."],
    [2003, "Water Goats turn 24. Gui meets Ding as a stem clash on top of the own-sign year. First jobs and first flats test patience; do not decide anything after midnight."],
    [1991, "Metal Goats turn 36. Fire presses on Xin Metal: responsibility arrives before recognition. Protect weekends and ask for terms in writing."],
    [1979, "Earth Goats turn 48. The best supported by the stem, since Ding feeds Ji Earth. A good year for study, teaching, or a book."],
    [1967, "Fire Goats turn 60. The birth pillar returns exactly, which readers call fu yin (伏吟), an echo. Old themes come back to be completed. Celebrate properly."],
    [1955, "Wood Goats turn 72, their sixth own-sign year. Creative interests and grandchildren take the energy; leave administration to others."],
  ],
  monthsIntro: (
    <p>
      Support comes in March, June, and November. The month to respect is January 2028, when the Ox
      month clashes with both your sign and the year just before it ends.
    </p>
  ),
  months: [
    ["Rabbit", "Wood triad month. Ask for help early in the year; it will be given."],
    ["Horse", "Your partner sign. The best month for a wedding, launch, or reconciliation."],
    ["Goat", "Year, month, and birth sign are all Wei. Emotions run high. Keep the diary half empty."],
    ["Dog", "Punishment month. Stay out of other people's quarrels, and get legal papers checked."],
    ["Pig", "Triad support returns. Finish creative work and share it."],
    ["Rat", "Six-harm month. Do not assume that silence means agreement."],
    ["Ox", "The Chou-Wei clash closes the year. Travel light and leave big decisions until after Lunar New Year."],
  ],
  faqs: [
    {
      question: "Is 2027 a lucky year for the Goat?",
      answer:
        "Not automatically. In Chinese custom one's own zodiac year, ben ming nian, calls for caution. It magnifies what is already in the chart, so it can be a very productive year for some Goats and a tiring one for others.",
    },
    {
      question: "What should Goats wear in 2027?",
      answer:
        "Red is the customary color: a belt, string bracelet, socks, or underwear, often given by an elder and first worn at Lunar New Year. It is a tradition of protection and good wishes, not a guarantee.",
    },
    {
      question: "Which birth years are Goats in 2027?",
      answer:
        "Goats turning 72, 60, 48, 36, 24, and 12 in 2027 were born in the 1955, 1967, 1979, 1991, 2003, and 2015 zodiac years. January and February births may belong to the Horse, because each Goat year starts at Lunar New Year.",
    },
    {
      question: "Can a Goat get married or change jobs in 2027?",
      answer:
        "Yes. Some families prefer to wait, but classical sources give no fixed ban. If you do go ahead, the Horse month (June) and Rabbit month (March) have the most supportive branch relations, and January 2028 has the least.",
    },
    {
      question: "Is Goat the same as Sheep or Ram in 2027?",
      answer:
        "Yes. All three translate the Chinese character 羊. The Earthly Branch is Wei (未) and the year pillar is Ding-Wei, so Fire Goat, Fire Sheep, and Fire Ram describe the same year.",
    },
    {
      question: "What year comes after the 2027 Goat year?",
      answer: `The Earth Monkey year (Wu-Shen, 戊申) starts on ${NEXT_LNY}, and that ends the Goat's ben ming nian.`,
    },
  ],
};
