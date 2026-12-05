/**
 * Blog articles. Plain data only (no imports), so the React pages and the
 * build-time pre-renderer in vite.config.ts can both read it.
 *
 * Text supports inline links written as [label](https://url) and bold as **text**.
 * Images live in public/blog/. Dates are the day the event happened.
 */

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "quote"; text: string; cite?: string }

export type Article = {
  slug: string
  /** ISO date (YYYY-MM-DD) of the event the article covers. */
  date: string
  title: string
  /** One or two sentences, used as the lead, the meta description and the card text. */
  description: string
  image: string
  imageAlt: string
  imageCredit: string
  /** CSS object-position for cropped cards, e.g. "50% 30%". */
  imageFocus?: string
  tags: string[]
  body: Block[]
}

/** People named in structured data when an article mentions them. */
export const FOUNDERS = {
  mukhethwa: { name: "Mukhethwa Ravele", role: "Co-Founder and Backend Engineering Lead" },
} as const

const ARTICLES: Article[] = [
  {
    slug: "commuttr-web-app-opens-for-public-testing",
    date: "2026-10-02",
    title: "Commuttr opens its mobile web app for public testing",
    description:
      "People on the Commuttr waitlist can now plan journeys across Metrorail, MyCiTi and Golden Arrow in Cape Town, straight from their phone's browser.",
    image: "/blog/web-app-public-testing.jpg",
    imageAlt: "Two Commuttr screens: recommended routes from My location to Cape Town, and a journey with a change from Metrorail to MyCiTi",
    imageCredit: "Commuttr",
    tags: ["Product", "Launch"],
    body: [
      {
        type: "p",
        text: "On 2 October 2026, Commuttr opened its mobile web app to the first group of public testers: the people who signed up to the Commuttr waitlist. It is the first time commuters outside the team can plan real journeys with Commuttr, and it marks the move from building in private to learning in public.",
      },
      { type: "h2", text: "What testers can do" },
      {
        type: "p",
        text: "The first release focuses on one job: helping someone in Cape Town work out how to get where they are going by public transport, before they leave home.",
      },
      {
        type: "ul",
        items: [
          "Plan a journey from where you are to where you need to be.",
          "Compare options across **Metrorail**, **MyCiTi** and **Golden Arrow** in one view, including journeys that need a change.",
          "Check departure times and see estimated fares before you travel.",
          "Save the journeys you take most often.",
        ],
      },
      {
        type: "p",
        text: "More than 850 routes are available for journey planning in this first version. Planning a trip does not need an account or any payment details.",
      },
      { type: "h2", text: "Built for how South Africans actually travel" },
      {
        type: "p",
        text: "Commuttr runs in the browser, so there is nothing to download. It has been built for everyday phones and lighter data use, and for the reality that many journeys involve more than one operator, each publishing information in its own format and place.",
      },
      { type: "h2", text: "Why test with the waitlist first" },
      {
        type: "p",
        text: "Opening the app to waitlist members first gives the team a group of real commuters who asked to be involved early. Their feedback on routes, fares and timings shapes what gets fixed and built next, before Commuttr is opened more widely.",
      },
      {
        type: "p",
        text: "If you are on the waitlist, you can start planning at [app.commuttr.co.za](https://app.commuttr.co.za). Feedback is welcome at [hello@commuttr.co.za](mailto:hello@commuttr.co.za).",
      },
    ],
  },
  {
    slug: "commuttr-recognised-by-rizepreneur-edge",
    date: "2026-10-14",
    title: "Commuttr recognised as a Rising Entrepreneur in Rizepreneur Edge",
    description:
      "Rizepreneur Edge named Commuttr in its Rizepreneur Select 5 for 2026, with a two-page feature on how Commuttr is building the digital layer for how South Africa moves.",
    image: "/blog/rizepreneur-edge-october-2026.jpg",
    imageAlt: "Cover of Rizepreneur Edge, October 2026, Issue 10: The Long Game",
    imageCredit: "Rizepreneur Edge",
    imageFocus: "50% 20%",
    tags: ["Recognition", "Press"],
    body: [
      {
        type: "p",
        text: "Commuttr has been recognised in the October 2026 issue of [Rizepreneur Edge](https://rizepreneur.co.za), the magazine for South African entrepreneurs and growing businesses. The issue, Issue 10, is themed **The Long Game: building beyond the moment**.",
      },
      {
        type: "p",
        text: "Commuttr was named in **Rizepreneur Select 5 | 2026** in the **Rising Entrepreneur** category. Rizepreneur Select recognises South Africa's emerging businesses at different stages of their journey. Commuttr appears alongside BIM Legal Advisory Services, ZS Uniforms, PharmaKids, Fed Waste Care Solution and Alakhe Group Holdings, and is the only Cape Town business in the group.",
      },
      { type: "h2", text: "Building the digital layer for how South Africa moves" },
      {
        type: "p",
        text: "The issue includes a two-page feature on Commuttr. It describes how the company is starting with smarter journey planning and building towards a more connected public transport experience.",
      },
      {
        type: "p",
        text: "The article looks at the gap Commuttr is built around. Every day, millions of South Africans rely on public transport, yet the information they need is scattered across operators, timetables, websites and services. It notes that Commuttr's platform is already open for public testing in Cape Town, with Golden Arrow, MyCiTi and Metrorail and more than 850 routes available for journey planning.",
      },
      { type: "h2", text: "The team building the journey" },
      {
        type: "p",
        text: "The feature introduces the Commuttr team and the work behind the product, from the company's vision, partnerships and growth to the backend systems and technical infrastructure that turn that vision into a scalable product.",
      },
      {
        type: "quote",
        text: "We are building Commuttr for the journeys we take ourselves.",
        cite: "The Commuttr team, in Rizepreneur Edge",
      },
      {
        type: "p",
        text: "The article closes on the approach behind the company: understand real commuter problems, validate assumptions, and build one exceptional product before scaling into a broader mobility ecosystem.",
      },
      {
        type: "p",
        text: "Read the full issue on the [Rizepreneur website](https://rizepreneur.co.za/wp-content/uploads/2026/10/Rizepreneur-Edge-October-2026-4.pdf). The Commuttr feature is on pages 24 and 25.",
      },
    ],
  },
  {
    slug: "commuttr-team-on-938-tech-giants",
    date: "2026-10-27",
    title: "The Commuttr team featured on 938's Tech Giants segment",
    description:
      "The Commuttr team joined Kea Boya on Culture Capital for the Tech Giants segment, to talk about Commuttr and public transport in South Africa.",
    image: "/blog/938-tech-giants.jpg",
    imageAlt: "938 Culture Capital poster for the Tech Giants segment with the Commuttr team at 11:35",
    imageCredit: "938",
    imageFocus: "50% 25%",
    tags: ["Media"],
    body: [
      {
        type: "p",
        text: "On 27 October 2026, the Commuttr team was featured on the **Tech Giants** segment of **Culture Capital with Kea Boya** on [938](https://938.co.za), at 11:35.",
      },
      {
        type: "p",
        text: "Tech Giants spotlights the people building technology businesses in South Africa. The segment was a chance to share the story behind Commuttr with a broad audience: why a team that relies on public transport set out to make it easier to plan, and what they are building.",
      },
      { type: "h2", text: "The problem Commuttr is solving" },
      {
        type: "p",
        text: "Millions of South Africans travel by train and bus every day, but the information they need to plan a trip is spread across different operators, each with its own timetables and channels. Working out the fastest or cheapest way to get somewhere often means checking several sources, or simply leaving early and hoping for the best.",
      },
      {
        type: "p",
        text: "Commuttr brings that information together. In Cape Town, commuters can plan a journey across Metrorail, MyCiTi and Golden Arrow, compare options, check departure times, see estimated fares and get disruption reports on the routes they use.",
      },
      {
        type: "p",
        text: "Thank you to Kea Boya and the 938 team for having us. You can try Commuttr at [app.commuttr.co.za](https://app.commuttr.co.za).",
      },
    ],
  },
  {
    slug: "terrafoundry-founders-bootcamp-monkey-valley",
    date: "2026-10-31",
    title: "Commuttr at the TerraFoundry Cohort 2 founders bootcamp in Noordhoek",
    description:
      "The Commuttr team joined the 20 ventures of TerraFoundry Cohort 2 at Monkey Valley in Noordhoek for a weekend of sessions on growth, investment and pitching.",
    image: "/blog/terrafoundry-bootcamp-monkey-valley.jpg",
    imageAlt: "Founders from TerraFoundry Cohort 2 on a deck at Monkey Valley, Noordhoek, with the sea behind them and a TerraFoundry banner",
    imageCredit: "French South African Tech Labs",
    imageFocus: "50% 70%",
    tags: ["Programmes", "TerraFoundry"],
    body: [
      {
        type: "p",
        text: "On 31 October and 1 November 2026, the Commuttr team joined the first **TerraFoundry Cohort 2 Founders Bootcamp** at **Monkey Valley in Noordhoek**, on the Cape Peninsula. The weekend brought together all 20 ventures in the cohort, run by [French South African Tech Labs](https://www.linkedin.com/company/frenchsouthafricantechlabs/) with AfricArena.",
      },
      {
        type: "p",
        text: "For two days, founders working on climate data, the circular economy, food, water, energy and mobility shared one room, one set of sessions and a lot of honest questions about building a business.",
      },
      { type: "h2", text: "Saturday: build the business" },
      {
        type: "p",
        text: "The first day focused on growth. Sessions covered scaling through partnerships and channels, using AI for outbound sales, and building a team and finding talent at an early stage. The day closed with a first look at the anatomy of a pitch, a sunset walk on the beach and a founders dinner.",
      },
      { type: "h2", text: "Sunday: get investor ready" },
      {
        type: "p",
        text: "The second day turned to investment: telling a clear story as a climate tech founder, what investors look for, valuations and data rooms, and a pitch dry run where every venture practised in front of its peers. It ended with the road ahead to the cohort's Demo Day in November.",
      },
      { type: "h2", text: "Who was in the room" },
      {
        type: "p",
        text: "The cohort was grouped into four circles. Commuttr sat in the **water and mobility** circle as the cohort's green mobility venture, building journey planning that makes public transport the easier choice in Cape Town.",
      },
      {
        type: "ul",
        items: [
          "**Climate data and ESG:** Prim-U (Sustivate), CarbonLedger AI, GreenLeap, NES Consult & Associates and DAS/Africa.",
          "**Circular economy:** Plant the Seed, Holistic Smart Solutions (Pickio), Limrod Environmental, ReSurfify and BAOM Eco Solutions.",
          "**Consumer and food:** Earthleaf Group, Just Grow with Onie, Eggxellent Yolks, Agririgo and Feeding Africa Aqua Farming.",
          "**Water and mobility:** Commuttr, GABA Water (Andulusia Environmental Intelligence), Suntribe, Bokamoso Tech and Powertime.",
        ],
      },
      { type: "h2", text: "What we took away" },
      {
        type: "p",
        text: "The weekend's rules were simple: be in the room, take notes, ask everything, and sit with someone new at every meal. Every session fed into the pitch we would give at Demo Day, and the conversations between sessions were as useful as the sessions themselves.",
      },
      {
        type: "p",
        text: "Thank you to French South African Tech Labs, AfricArena and every speaker who gave their weekend to the cohort, and to the founders we now count as peers.",
      },
    ],
  },
  {
    slug: "commuttr-joins-terrafoundry-cohort-2",
    date: "2026-10-01",
    title: "Commuttr selected for TerraFoundry Cohort 2 by French South African Tech Labs",
    description:
      "Commuttr is one of 20 Western Cape ventures in TerraFoundry Cohort 2, the climate-tech programme delivered by French South African Tech Labs and funded by the Western Cape Government.",
    image: "/blog/terrafoundry-cohort-2.jpg",
    imageAlt: "TerraFoundry Cohort 2: the logos of the 20 selected ventures, including Commuttr",
    imageCredit: "French South African Tech Labs",
    tags: ["Programmes", "TerraFoundry"],
    body: [
      {
        type: "p",
        text: "Commuttr has been selected for **Cohort 2 of TerraFoundry**, the programme for Western Cape climate-tech ventures delivered by [French South African Tech Labs](https://www.linkedin.com/company/frenchsouthafricantechlabs/) (FSAT Labs). The programme is funded by the Western Cape Government's Department of Economic Development and Tourism (DEDAT).",
      },
      {
        type: "p",
        text: "On 1 October 2026, Commuttr was accepted into the cohort, one of 20 ventures selected from across the Western Cape, including DAS/Africa, GreenLeap, Powertime, CarbonLedger, GABA, ReSurfify, BAOM, Agririgo and Just Grow.",
      },
      { type: "h2", text: "Why a journey planner belongs in climate tech" },
      {
        type: "p",
        text: "In Cape Town, most trips are made by car. When public transport is hard to understand, anyone who can afford to drive usually does. Making trains and buses easier to plan, and more predictable to rely on, is one of the most practical ways to move more journeys onto shared transport and cut the emissions that come with them.",
      },
      {
        type: "p",
        text: "That is the role Commuttr plays: one place to plan across Metrorail, MyCiTi and Golden Arrow, with fares, departure times and disruption reports, so choosing public transport becomes the easier option.",
      },
      { type: "h2", text: "What comes next" },
      {
        type: "p",
        text: "The programme opens with a founders bootcamp at the end of October, and the cohort then pitches to a jury at the **TerraFoundry Cohort 2 Demo Day on 18 November 2026**. Five ventures will be chosen to go on to the accelerator phase and pitch at a Grand Summit later in the year.",
      },
      {
        type: "p",
        text: "We are grateful to French South African Tech Labs and the Western Cape Government for the opportunity, and to the other founders in the cohort for the company along the way.",
      },
    ],
  },
  {
    slug: "commuttr-named-terrafoundry-top-5",
    date: "2026-11-18",
    title: "Commuttr named in the TerraFoundry Cohort 2 top five",
    description:
      "At the TerraFoundry Demo Day, Mukhethwa Ravele pitched Commuttr to a jury alongside 19 other Western Cape ventures. Commuttr was selected for the top five.",
    image: "/blog/terrafoundry-top-5.jpg",
    imageAlt: "TerraFoundry Top 5 Winners, Cohort 2: Commuttr, BAOM, DAS/Africa, ReSurfify and Just Grow",
    imageCredit: "French South African Tech Labs",
    tags: ["Programmes", "TerraFoundry", "Pitch"],
    body: [
      {
        type: "p",
        text: "On 18 November 2026, Commuttr was selected as one of the **top five ventures** of TerraFoundry Cohort 2, the climate-tech programme delivered by French South African Tech Labs with the Western Cape Government's Department of Economic Development and Tourism.",
      },
      {
        type: "p",
        text: "At the programme's Demo Day, 20 Western Cape businesses each pitched their solution and made their case for growth. **Mukhethwa Ravele**, Co-Founder and Backend Engineering Lead, pitched for Commuttr.",
      },
      { type: "h2", text: "The jury" },
      {
        type: "ul",
        items: [
          "**Ofek Liepaz**, Africa Venture Capital Scout at Katapult Ocean, a Norwegian ocean-impact investment fund.",
          "**Gugulethu Rajuili**, Entrepreneurship Development Practitioner, business mentor and founder of Your Support.",
          "**Mahdi Hendricks**, Director: Connected Business, Technology and Innovation at the Western Cape Government Department of Economic Development and Tourism.",
        ],
      },
      { type: "h2", text: "The top five" },
      {
        type: "p",
        text: "The jury selected five ventures to go forward: **Commuttr**, **BAOM**, **DAS/Africa**, **ReSurfify** and **Just Grow**. The five move on to the accelerator phase and will represent TerraFoundry at the Grand Summit at AfricArena in Cape Town on 2 December 2026.",
      },
      { type: "h2", text: "What we pitched" },
      {
        type: "p",
        text: "Commuttr's pitch focused on a simple problem: in Cape Town, each public transport operator publishes its information separately, so there is no single way for a commuter to plan a journey. Commuttr brings Metrorail, MyCiTi and Golden Arrow into one planner with fares, departure times and disruption reports. It also turns the same disruption data into a feed that businesses can plug into to know when their people's commute is affected.",
      },
      {
        type: "p",
        text: "Congratulations to BAOM, DAS/Africa, ReSurfify and Just Grow, and to every founder in Cohort 2. Thank you to the jury, French South African Tech Labs and the Western Cape Government.",
      },
    ],
  },
  {
    slug: "commuttr-africarena-rise-founders-week",
    date: "2026-11-28",
    title: "The road to AfricArena: Commuttr's Rise Founders week in Cape Town",
    description:
      "Before pitching at the AfricArena Rise Summit, the Commuttr team spent a week with the other selected startups: a bootcamp at Monkey Valley, padel with investors and an evening at the V&A Waterfront.",
    image: "/blog/africarena-rise-week.jpg",
    imageAlt: "Aerial view of Cape Town, Table Mountain and the V&A Waterfront, from the AfricArena Rise Founders Programme",
    imageCredit: "AfricArena",
    imageFocus: "50% 45%",
    tags: ["Events", "AfricArena", "TerraFoundry"],
    body: [
      {
        type: "p",
        text: "Being named in the TerraFoundry top five came with a place at the [AfricArena](https://africarena.com) Grand Summit, and the summit came with a week of build-up. From 28 November to 2 December 2026, the Commuttr team joined the **AfricArena Rise Founders Programme**: five days for the 20 startups selected to pitch at the Rise Summit.",
      },
      { type: "h2", text: "Back to Monkey Valley" },
      {
        type: "p",
        text: "The week opened where TerraFoundry's bootcamp had a month earlier: **Monkey Valley in Noordhoek**, above the beach on the Atlantic side of the peninsula. The AfricArise Founders Bootcamp ran over Saturday and Sunday and went deeper than the pitch itself.",
      },
      {
        type: "ul",
        items: [
          "**Day one: your story, your pitch, your diligence.** The narrative behind a pitch on the road to Series A, what happens after an investor says \"send me more\", and a pitch clinic in Rise format with feedback from every table. The day ended with a founders dinner, a speaker at every table.",
          "**Day two: growth, Series A and the rehearsal.** Raising and operating towards Series A, a hands-on workshop on data rooms and due diligence, and what technical due diligence looks for when you build in the cloud.",
          "**A founders lunch to close,** with the founders of the Scale Summit joining the cohort: about 35 founders around one table.",
        ],
      },
      { type: "h2", text: "Padel and an evening at the V&A" },
      {
        type: "p",
        text: "Monday was a free day to rest and work in the weekend's fixes. On Tuesday the week turned social: an afternoon padel tournament, **Founders vs Funders**, put founders and investors on the same court, with 60 to 70 players across the draw.",
      },
      {
        type: "p",
        text: "In the evening the week moved to the **V&A Waterfront**, with the founders, investors and partners in town for the summit in one room. It was the point of the whole programme: the people we met on the court and over dinner were the people in the room when we pitched the next day.",
      },
      { type: "h2", text: "Ready for Wednesday" },
      {
        type: "p",
        text: "By Wednesday the deck had been rehearsed, questioned and reworked, and the room was full of faces we already knew. Read how the pitch went in [Commuttr represents TerraFoundry at AfricArena in Cape Town](/blog/commuttr-pitches-at-africarena-cape-town).",
      },
      {
        type: "p",
        text: "Thank you to AfricArena, AfricArise and French South African Tech Labs for a week that was as much fun as it was useful.",
      },
    ],
  },
  {
    slug: "commuttr-pitches-at-africarena-cape-town",
    date: "2026-12-02",
    title: "Commuttr represents TerraFoundry at AfricArena in Cape Town",
    description:
      "Mukhethwa Ravele took the stage at AfricArena in Cape Town to pitch Commuttr as one of TerraFoundry's top five ventures.",
    image: "/blog/africarena-pitch.jpg",
    imageAlt: "Mukhethwa Ravele presenting Commuttr on stage at AfricArena in Cape Town, in front of a slide titled Four operators, four silos. No single way to plan.",
    imageCredit: "Commuttr",
    imageFocus: "50% 40%",
    tags: ["Events", "TerraFoundry", "Pitch"],
    body: [
      {
        type: "p",
        text: "On 2 December 2026, **Mukhethwa Ravele**, Co-Founder and Backend Engineering Lead, represented Commuttr on stage at the **AfricArena** summit in Cape Town. Commuttr pitched at the TerraFoundry Grand Summit as one of the programme's top five ventures, alongside BAOM, DAS/Africa, ReSurfify and Just Grow.",
      },
      {
        type: "p",
        text: "AfricArena brings together startups, investors and corporate partners from across the continent. Presenting there puts Commuttr in front of the people who fund and partner with African technology companies.",
      },
      { type: "h2", text: "Four operators, four silos" },
      {
        type: "p",
        text: "The pitch opened with the problem every Cape Town commuter knows: four ways of getting around, and no single way to plan.",
      },
      {
        type: "ul",
        items: [
          "**Golden Arrow**: 218,146 trips a weekday, with 1,955 timetables, each a separate PDF poster.",
          "**MyCiTi**: 64,000 journeys a weekday, on the City's own buses, in their own separate app.",
          "**Metrorail**: more than 150,000 passengers a day, with timetables published as scanned images.",
          "**Global apps miss the local players**: Google Maps does not show Golden Arrow at all, and Moovit shows 91 Golden Arrow stops. Commuttr has 527.",
        ],
      },
      {
        type: "p",
        text: "The cost of that fragmentation is real. **57.5% of Cape Town's trips are made by car**: anyone who can afford to drive, does. When public transport is hard to rely on, the whole economy feels it.",
      },
      {
        type: "p",
        text: "Sources used in the pitch include the City of Cape Town's Comprehensive Integrated Transport Plan 2024 update and MyCiTi figures from April 2024.",
      },
      { type: "h2", text: "One place to plan, and a feed for business" },
      {
        type: "p",
        text: "Commuttr brings Metrorail, MyCiTi and Golden Arrow into one journey planner with fares, departure times and live disruption reports. The same disruption data, from operator releases and rider reports, is also available to businesses through the Commuttr Disruptions API, so employers know when their people's commute is affected.",
      },
      {
        type: "p",
        text: "Thank you to AfricArena, French South African Tech Labs and the Western Cape Government for the platform, and to everyone who came to speak to us afterwards. Businesses interested in the Disruptions API can [see our packages](/api), and anyone can [try Commuttr](https://app.commuttr.co.za).",
      },
    ],
  },
]

/** All articles, oldest first. */
export const ARTICLES_CHRONOLOGICAL: Article[] = [...ARTICLES].sort((a, b) => a.date.localeCompare(b.date))

export function findArticle(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug)
}

/** "2 October 2026" */
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number)
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
  return `${d} ${months[m - 1]} ${y}`
}
