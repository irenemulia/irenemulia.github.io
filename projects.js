// ============================================================
//  YOUR PROJECTS — edit this list to update the website.
//  Copy one { ... } block to add a new project. Newest first.
//
//  slug         : short id used in the case-study link (no spaces)
//  name         : project name
//  logo         : logo file, e.g. "images/logos/my-project.svg" (required)
//  brand        : the project's main colour, tints its card
//  status       : "Live" or "In progress"
//  date         : when you started it (any text, e.g. "Nov 2026")
//  pitch        : one short line: what it is
//  description  : 1–3 sentences: what it does and why you built it
//  tags         : technologies / topics
//  demo         : link to try it (leave "" to hide)
//  code         : link to the source code (leave "" to hide)
//
//  caseStudy    : the product thinking behind it
//    problem    : the problem, in one or two sentences
//    users      : who it's for
//    goal       : what success looks like
//    must / should / wont : requirements, prioritised (MoSCoW)
//    decisions  : key decisions, each { title, why }
//    validation : how you check that it works (optional)
//    differently: what you'd do differently next time (optional, in your own words)
//    next       : what comes next (optional list)
// ============================================================

const PROJECTS = [
  {
    slug: "cyber-glitch",
    name: "Cyber Glitch",
    logo: "images/logos/cyber-glitch.svg",
    brand: "#8a5cff",
    status: "Live",
    date: "Nov 2026",
    pitch: "Run, jump and stay ahead of the glitch.",
    description:
      "An endless neon platformer: guide BYTE, a hooded android, through a city at night, collect data coins, stomp drones, dodge lasers and stay ahead of the corruption wall that chases you. Plays in the browser on desktop and phone.",
    tags: ["JavaScript", "Canvas", "Game"],
    demo: "https://irenemulia.github.io/cyber-glitch/",
    code: "https://github.com/irenemulia/cyber-glitch",
    caseStudy: {
      problem:
        "Most quick browser games are either too simple to keep you playing or too complicated to pick up. I wanted to see if I could make one that's easy to learn in seconds and still hard to put down.",
      users: "Casual players on desktop or phone who want a quick game they can replay in short breaks.",
      goal: "Learn it in seconds, want one more run: every run should feel different and give you a reason to try again.",
      must: [
        "Simple controls: move, jump and double jump",
        "An original hero, BYTE, and a dark neon look that doesn't copy any existing game",
        "Coins to collect and hazards to avoid: spikes, laser gates, drones, crawlers and pits",
        "An endless level that is generated as you play and gets harder with distance",
        "Works on desktop and phones, with touch buttons that appear automatically",
      ],
      should: [
        "A combo multiplier, up to ×5, for collecting coins quickly",
        "Magnet and shield power-ups",
        "Best score saved, with a BEST line marking your record in the world",
        "Synth music and sound effects, with a mute key",
      ],
      wont: [
        "Accounts, servers or online leaderboards: scores stay in your browser",
        "Hand-built levels: one endless, generated level instead",
        "Game engines or bought assets: plain canvas, with all sound generated in the browser",
      ],
      decisions: [
        {
          title: "Pressure that keeps you moving",
          why: "A red corruption wall follows you and speeds up the farther you go. You can't play it safe by waiting, so every run has tension.",
        },
        {
          title: "Forgiving where it should be",
          why: "You have three integrity cells, and falling into a pit costs one and respawns you at the last safe spot instead of ending the run. Stomping an enemy refreshes your double jump, which rewards skill.",
        },
        {
          title: "Fair warning",
          why: "Laser gates flicker yellow before they fire, so a hit feels like your mistake, not the game's.",
        },
        {
          title: "No dependencies",
          why: "Plain HTML canvas and Web Audio, with no build step: it loads instantly and is free to host.",
        },
      ],
      validation:
        "A test bot plays the game in a headless browser for a set number of simulated seconds and reports the result, so I can check changes to the level generator and physics automatically.",
    },
  },
  {
    slug: "fridge-to-fork",
    name: "Fridge to Fork",
    logo: "images/logos/fridge-to-fork.svg",
    brand: "#ff6b4a",
    status: "Live",
    date: "Nov 2026",
    pitch: "What can I cook with what's in my fridge?",
    description:
      "Pick the ingredients you have and get cooking and baking ideas from around the world: about 200 recipes across nine regions, so leftovers turn into dinner instead of waste.",
    tags: ["JavaScript", "Food", "Web app"],
    demo: "https://irenemulia.github.io/fridge-to-fork/",
    code: "https://github.com/irenemulia/fridge-to-fork",
    caseStudy: {
      problem:
        "You open the fridge, see a few leftovers, and end up cooking the same dish again or throwing food away. Recipe sites start from the dish, not from what you already have.",
      users: "Home cooks with a few main ingredients or leftovers and no plan, anywhere in the world.",
      goal: "Go from \"what's in my fridge?\" to a dish you can make in under a minute, without favouring one cuisine.",
      must: [
        "Pick ingredients from a list, or add your own local ingredient",
        "Match on main ingredients; seasonings count less",
        "Split results into \"Ready to make\" and \"Almost there\"",
        "Ideas from nine world regions, with equal matches mixed across regions",
      ],
      should: [
        "Remember kitchen staples once (\"Always in my kitchen\")",
        "Saved ingredient sets, reloaded with one tap",
        "Filters: region, vegetarian, 30 minutes or less, missing ingredients allowed",
        "Baking & sweets mode with quantities",
      ],
      wont: [
        "Accounts or a server: everything stays on your device",
        "Exact amounts for everyday cooking: quantities only where they matter, in baking",
      ],
      decisions: [
        {
          title: "Fairness across cuisines",
          why: "When several recipes match equally well, regions are interleaved in a random order, so the results never lean toward one kitchen.",
        },
        {
          title: "No backend",
          why: "A static site with local storage costs nothing to run, loads instantly and keeps people's kitchens private.",
        },
        {
          title: "Baking as its own mode",
          why: "Baking needs precise quantities and cooking doesn't, so baking got its own filter, ingredient tab and amounts instead of being mixed in.",
        },
      ],
      validation:
        "I use it in my own kitchen. The baking mode came straight from that: I had flour, butter, eggs and chocolate chips and the first version couldn't help me.",
    },
  },
  {
    slug: "report-radar",
    name: "Report Radar",
    logo: "images/logos/report-radar.svg",
    brand: "#1d5bff",
    status: "Live",
    date: "Nov 2026",
    pitch: "Financial reports, explained in plain language.",
    description:
      "Reads the financial reports of about 17,000 listed companies worldwide and turns them into a health score with green and red flags, written for people who have never read a financial report. Updates itself four times a day.",
    tags: ["Python", "JavaScript", "Data", "Finance"],
    demo: "https://irenemulia.github.io/report-radar/",
    code: "https://github.com/irenemulia/report-radar",
    caseStudy: {
      problem:
        "Financial reports are written for experts. Someone who just wants to know whether a company is healthy faces hundreds of numbers and no explanation.",
      users: "Beginner investors with no finance background.",
      goal: "Understand a company's financial health in plain language, in about a minute.",
      must: [
        "Cover listed companies worldwide (about 17,000 worth more than ~US$200M)",
        "One health score out of 100 from five checks: growth, profitability, real cash, debt, steadiness",
        "Green and red flags, each explained in everyday language",
        "Update automatically, reading companies that just published results first",
      ],
      should: [
        "Daily feed: fresh reports, flags gained or cleared, upcoming results dates",
        "Ranking, search and a watchlist",
        "A Learn section for the basics",
      ],
      wont: [
        "Share price in the score: it rates the business, not the stock",
        "Buy or sell advice: it's an educational tool",
        "A paid AI API for explanations: rule-based wording keeps it free and consistent",
      ],
      decisions: [
        {
          title: "Fair across industries",
          why: "Banks, insurers and property companies skip the cash and debt checks, which don't fit how they work, and their score is rescaled instead of punished.",
        },
        {
          title: "Losses can't hide",
          why: "Loss-making companies are capped at 45, so a strong balance sheet can't make an unprofitable business look healthy.",
        },
        {
          title: "Free to run at scale",
          why: "A scheduled pipeline on GitHub Actions reads about 3,000 companies per run, four times a day, and publishes a static site. No servers to pay for.",
        },
      ],
      validation:
        "Every run compares each company with its previous analysis, so changes (new flags, score moves, fresh reports) are visible instead of silently overwritten.",
    },
  },
  {
    slug: "dividend-radar",
    name: "Dividend Radar",
    logo: "images/logos/dividend-radar.svg",
    brand: "#12805c",
    status: "Live",
    date: "Nov 2026",
    pitch: "Daily health checks of dividend companies.",
    description:
      "Plain-language health checks of dividend-paying companies worldwide, scored on what makes a dividend stock solid: a generous dividend paid from real cash, little debt, steady profits and a fair price.",
    tags: ["Python", "JavaScript", "Data", "Finance"],
    demo: "https://irenemulia.github.io/dividend-radar/",
    code: "https://github.com/irenemulia/dividend-radar",
    caseStudy: {
      problem:
        "I wanted to find healthy dividend companies similar to the one I invest in, but stock screeners assume you already speak finance.",
      users: "Beginner dividend investors.",
      goal: "Every day, a short list of healthy dividend companies, each with a plain explanation of why.",
      must: [
        "Score companies out of 100 on five qualities: generous dividend, paid from real cash, little debt, steady profits, fair price",
        "A plain-language explanation behind every score",
        "Refresh ~450 well-known dividend companies daily; the wider set of ~17,000 about weekly",
      ],
      should: [
        "Today, Daily ranking, Search, Watchlist and Learn tabs",
        "Watchlist saved on the device, no account needed",
      ],
      wont: [
        "Buy or sell advice: it's an educational tool",
        "A paid AI API: rule-based explanations keep it free",
      ],
      decisions: [
        {
          title: "A real benchmark",
          why: "Scores compare companies with the qualities that made me choose my own dividend stock, which gives beginners a concrete reference point.",
        },
        {
          title: "Daily for what matters, weekly for the rest",
          why: "The hand-picked list refreshes every morning; the long tail refreshes about weekly. Fresh where people look, within free limits.",
        },
      ],
    },
  },
  {
    slug: "aligned",
    name: "Aligned",
    logo: "images/logos/aligned.svg",
    brand: "#c2456b",
    status: "In progress",
    date: "Oct 2026",
    pitch: "Don't find out in year two.",
    description:
      "A dating app idea that matches people on their core relationship values, such as privacy versus transparency, intent and pace, so people with incompatible values never meet in the first place. Currently a questionnaire and matching prototype.",
    tags: ["JavaScript", "Product discovery"],
    demo: "",
    code: "",
    caseStudy: {
      problem:
        "Couples often discover that their core relationship values don't match only after months or years, when it hurts most.",
      users: "People looking for a serious relationship who care about values like transparency, intent and pace.",
      goal: "Two people with incompatible values never meet.",
      must: [
        "17 scenario-based questions that measure values indirectly, not \"rate your honesty 1–10\"",
        "No wrong answers: every value type is valid and has its own matches, so people answer honestly",
        "Match what you expect from a partner against how they actually are, in both directions",
        "Hard dealbreakers: relationship intent always, plus up to three of your choice",
      ],
      should: [
        "Built-in tester feedback: \"Does this feel right?\" for every value",
        "Combine feedback from many testers and flag a value when 40%+ say it's off",
      ],
      wont: [
        "Accounts, photos or chat until the questionnaire is validated",
        "A public launch before verification, block & report and a GDPR-ready privacy policy",
      ],
      decisions: [
        {
          title: "Validate the riskiest part first",
          why: "The whole idea depends on the questionnaire measuring values well, so the prototype is only the questionnaire and the matching, not a full app.",
        },
        {
          title: "Double standards count",
          why: "The score compares what each person expects from a partner with how the other actually is, in both directions. Expecting full transparency while staying private yourself counts against a match.",
        },
      ],
      validation:
        "Tested with friends through the built-in feedback flow, plus automated tests of the matching engine, including the rule that a casual dater and a marriage-minded person never meet.",
      next: [
        "Publish the questionnaire as a free quiz; measure completion and sharing",
        "Learn value types from real, anonymous answers",
        "A first full version with profiles, matching and chat, launched in one city",
      ],
    },
  },
];
