/**
 * Release notes / changelog content.
 *
 * Releases up to Q3 2026 come from the quarterly business reviews, so only
 * their quarter is known. `date` places each one on a representative month
 * inside that quarter, and `precision` stays "month", so the page shows the
 * month and the year only and implies no precision we lack. A release that the
 * changelog routine writes carries the exact day of the push and sets
 * `precision` to "day", so the page shows that day. Several releases can ship
 * in one month, thus the day is what separates them.
 *
 * Add a new release by prepending an entry. Only shipped work belongs here —
 * never roadmap or committed-but-unreleased capabilities.
 *
 * A fix of a bug belongs in no entry. The reader pays for the product and
 * expects it to work, thus a line that says something now works tells them
 * only that it was broken. The test: if the customer would have called the
 * old behaviour broken, it stays off the page.
 *
 * Genezio is more than a tool that measures AI visibility. It also writes
 * content (Content Hub), analyses on request (Geo), tracks goals
 * (Scorecard), and captures the ads in AI answers. Do not use "AI
 * visibility" as the name of the product or as the sum of what it gives.
 * Use that phrase only for the measurement itself.
 *
 * Each title of a release or of a highlight names the part of Genezio that
 * it is about, such as Geo, Content Hub or the Scorecard. A reader who sees
 * only the title must know where the change is. "Review a draft with your
 * team" is not sufficient. "Review Content Hub articles with your team" is
 * correct.
 */

export type ChangelogTag = "New" | "Improved" | "API" | "Integrations";

export interface ChangelogHighlight {
  /** Feature name, rendered as the sub-heading of the block. */
  title: string;
  /** One or two sentences describing what shipped and why it matters. */
  description: string;
  /** Optional supporting bullets for the details that don't need a paragraph. */
  bullets?: string[];
  /** Optional screenshot or GIF illustrating the feature. */
  image?: { src: string; alt: string };
  /** Optional "Learn more" call to action. */
  link?: { label: string; href: string };
}

export interface ChangelogEntry {
  /** URL-safe id, used for the deep-link anchor (#<slug>). */
  slug: string;
  /**
   * ISO date, YYYY-MM-DD. For a quarterly release the month is representative;
   * from September 2026 on it is exact. Drives sorting and the RSS feed.
   */
  date: string;
  /**
   * How exact `date` is, and therefore how the page renders it. "day" shows
   * the day, and belongs to a release dated from its own push. "month" shows
   * the month and the year only, and is the default, because an older entry
   * knows its quarter and not its day.
   */
  precision?: "day" | "month";
  /** Headline for the whole release. */
  title: string;
  /** Short intro paragraph shown under the title. */
  summary: string;
  /** Labels shown next to the title. */
  tags: ChangelogTag[];
  /** Optional hero image for the release. */
  image?: { src: string; alt: string };
  /** The features that shipped in this period. */
  highlights: ChangelogHighlight[];
  /** Smaller items that don't warrant a full block. */
  otherUpdates?: string[];
}

export const changelog: ChangelogEntry[] = [
  {
    slug: "dec-2026-ai-readability-own-data",
    date: "2026-12-22",
    precision: "day",
    title: "Find what stops AI from quoting your site with AI readability, build personas and topics from your own data, and more",
    summary:
      "You can write the best page in your market and still lose the answer, because AI cannot open it, find it or quote it. Now you know which pages have that problem and who on your team can solve it. You also track what your real audience looks for, and you keep your data behind a safer sign-in.",
    tags: ["New", "Improved", "Integrations"],
    highlights: [
      {
        title: "Find the pages that AI cannot read or quote, with AI readability",
        description:
          "You see which pages of your site AI engines cannot open, find or quote, which problems to solve first, and if each one is work for your developers or for your content team. You hand over a list that is ready for their backlog, thus the content that you already paid for gets its chance to appear in the answers.",
      },
      {
        title: "Build the personas and topics that you track in Genezio from your own search and visitor data",
        description:
          "When Genezio suggests personas, topics and questions, it can now start from the searches that bring people to your site, the visitors that you really have, and the marketing tools that you choose to include. You measure your brand on the demand that you already see, and you spend less time on research before you start.",
      },
      {
        title: "Protect your Genezio account with two-factor sign-in",
        description:
          "A stolen password is no longer enough to open your brand and client data, because each person can add a second step to their sign-in. An account owner can make it mandatory for the team and see who still has to turn it on, thus you can meet the security policy of your company or of your clients.",
      },
    ],
    otherUpdates: [
      "Your Knowledge Base picks up the changes on your website each month, thus nobody has to remember to update it.",
      "See if your older AI answers also gave buyers a reason to choose you or to pass, thus you can judge a claim about your brand over a longer time.",
    ],
  },

  {
    slug: "dec-2026-perception-roles-content-versions",
    date: "2026-12-09",
    precision: "day",
    title: "See which perceptions win or lose you buyers, prove that your Content Analysis advice was done, and more",
    summary:
      "You knew what AI said about you, but not which claims sent buyers to a rival. You also could not prove that your team made the changes that the advice asked for. Now you see which claims win or lose you the sale, and you check each page against its advice.",
    tags: ["New", "Improved", "API"],
    highlights: [
      {
        title: "See which perceptions make AI choose you, and which send buyers to a rival",
        description:
          "For each claim that AI makes about your brand, you now see how often an answer uses it as a reason to choose you, as a reason to pass, or only as background, and how sure the AI sounds. You start with the claims that cost you recommendations, and with the doubtful claims that your content can change.",
      },
      {
        title: "Prove that your team did the Content Analysis advice on a page",
        description:
          "After you change a page, Content Analysis measures it again and marks each piece of its first advice as done, partly done, or not done. You show the progress of a page with numbers before you publish it again or report to a stakeholder.",
        link: { label: "Content Analysis", href: "/content-analysis/" },
      },
      {
        title: "Get Content Hub articles that use your own facts and house rules",
        description:
          "The Content Hub writer looks up your products, prices and policies in your Knowledge Base, and applies the writing rules of your brand that fit each brief. You paste fewer facts into the chat and correct fewer drafts.",
        link: { label: "Content Hub", href: "/content-hub/" },
      },
      {
        title: "Let Geo routines act in the tools that your team uses",
        description:
          "A Geo routine can now use the tools that you connect, for example to post its report in Slack, and you choose what each routine is allowed to change. The findings reach your team where it works, and nobody copies them by hand.",
      },
    ],
    otherUpdates: [
      "Invite your whole team or a client group in one step, with a different role and brand access for each person.",
      "Each question that Genezio asks AI now opens with what your buyer tells AI about themselves, thus the answers that you track are closer to those that your real buyers get.",
      "Your own programs can read the numbers of each custom answer engine of your brand apart from the standard engine, through the new version of the Genezio API.",
    ],
  },

  {
    slug: "nov-2026-content-analysis-brand-roles",
    date: "2026-11-24",
    precision: "day",
    title: "Content Analysis that knows your brand, the right access on each brand of your Genezio account, and more",
    summary:
      "Advice on a page that ignores who owns it is advice that you cannot use, and one person had the same access to each brand of your account. Now Content Analysis reads each page as part of your brand, you give each person a role for each brand, and you see how strongly AI recommends you in each answer.",
    tags: ["New", "Improved"],
    highlights: [
      {
        title: "Get Content Analysis advice that fits your brand and the page",
        description:
          "Content Analysis now reads each page in the context of your brand, follows the rules that you set for your brand, and does not mark a page down for a structure that does not suit it. On a page that you do not control, such as a partner's review, the advice becomes a request for its publisher, thus each piece of advice is one that you can act on.",
      },
      {
        title: "Give each person the right access to each brand in your Genezio account",
        description:
          "A person on your team can now have a different role on each brand, for example full access to one brand and read-only access to the others. You can bring in an agency or a country team for the brands that they run, and keep the rest of your account safe from their changes.",
      },
      {
        title: "See how strongly AI recommends you in each conversation that Genezio captures",
        description:
          "Each recommended brand in a conversation now shows if AI named it as the only choice, the first choice, one of several, or only a backup. You see where a rival takes first place while you only make the list, thus you know which answers to work on first.",
      },
    ],
    otherUpdates: [
      "A new Scorecard goal shows a month of history from its first day, thus you see the trend before you report it.",
      "See what AI tells buyers in the United Arab Emirates.",
      "Your AI assistant, such as Claude, can read which AI bots visit your site, and can manage the templates and the rules of your brand for you.",
      "Give more room to the chat or to the article in Content Hub, as the task needs.",
    ],
  },

  {
    slug: "nov-2026-geo-routines-article-comments",
    date: "2026-11-18",
    precision: "day",
    title: "Geo reports to you on a schedule, your team reviews Content Hub articles together, and more",
    summary:
      "You had to ask Geo each time that you wanted an update, and the feedback on a Content Hub draft got lost in email and chat. Now Geo brings you its report on your schedule, your team reviews each article where it is written, and Genezio works with your CRM, your team chat and your data warehouse.",
    tags: ["New", "Integrations"],
    highlights: [
      {
        title: "Geo, your AI analyst, reports to you on a schedule",
        description:
          "Tell Geo one time what to watch, such as how your brand moves in AI answers, the rivals that gain ground, or the sources that stop citing you, and Geo sends you its report on your schedule, in the app or by email. Each report says what changed since the last one and why, and stays quiet when nothing did, thus you spend time only on what needs you.",
      },
      {
        title: "Review Content Hub articles with your team before they go live",
        description:
          "Your team comments on the exact words of an article in Content Hub, and the writing agent makes the change that a comment asks for. All the feedback stays next to the draft, thus an article goes out after fewer rounds.",
      },
      {
        title: "Connect HubSpot, Slack, Snowflake and Databricks to Genezio",
        description:
          "Genezio now works with your CRM, your team chat and your data warehouse, next to the tools that you connected before. You tie what AI says about you to your pipeline and your own numbers, thus you can show your board what your work in AI search earns.",
      },
    ],
    otherUpdates: [
      "If your brand runs more than one site, such as one for each country, Genezio reads the Search Console and Bing data of all of them together.",
      "Download a Content Hub article as clean HTML that you paste into your CMS with no work on the format.",
    ],
  },

  {
    slug: "nov-2026-connectors-google-ads",
    date: "2026-11-13",
    precision: "day",
    title: "Bring your marketing tools to Genezio, see the ads in Google's AI answers, and more",
    summary:
      "Your AI visibility data sat apart from your SEO tools, your analytics and your search data, thus each question took a copy and a paste. Now Genezio works with the tools your team already uses, and shows you the ads that compete for your buyers in Google's AI answers.",
    tags: ["New", "Integrations"],
    highlights: [
      {
        title: "Ask one question across all your marketing tools",
        description:
          "Connect the tools your team already pays for, such as Semrush, Ahrefs, Similarweb, Amplitude, Klaviyo, Notion or Webflow, and Geo, Content Hub and the Scorecard use their data next to what AI says about you. You get one answer from all your sources, and you stop moving data from tool to tool by hand.",
      },
      {
        title: "Write the content your buyers already search for",
        description:
          "Content Hub now plans each article around the searches that bring people to your site, from Search Console, Bing or the export of any keyword tool. Your new content serves real demand, and not a guess.",
      },
      {
        title: "See who buys your buyers' attention in Google's AI answers",
        description:
          "Genezio now captures the ads in Google AI Mode and AI Overviews, as it already does in ChatGPT, and shows the share of each engine. You see which rivals pay to stand next to the answers about you, and you know where your ad budget can win.",
      },
      {
        title: "Give Geo the time a real analysis needs",
        description:
          "Geo now has a full page, your chats stay in a list that you can search and pin, and you get a notice when an answer is ready. You can run a deep question, do other work, and come back to it days later without starting again.",
      },
    ],
    otherUpdates: [
      "Limit your citations to the sources that an engine names in its answer, thus you know which pages AI trusts by name.",
      "See what the TikTok videos and profiles that AI cites say about your brand.",
      "An account owner can ask an AI assistant such as Claude who changed what, and on which brand.",
    ],
  },

  {
    slug: "oct-2026-netherlands-market",
    date: "2026-10-30",
    precision: "day",
    title: "See what AI tells buyers in the Netherlands",
    summary:
      "If you sell in the Netherlands, you could not see what AI tells a Dutch buyer about you. Now you can.",
    tags: ["New"],
    highlights: [
      {
        title: "Know what AI tells your Dutch buyers",
        description:
          "You can now track the answers that a buyer in Amsterdam gets, asked in Dutch, as you already track other European markets. A brand that sells in the Netherlands sees where it wins and where a local rival takes its place, before it puts budget into that market.",
      },
    ],
  },

  {
    slug: "oct-2026-facebook-citations",
    date: "2026-10-29",
    precision: "day",
    title: "See what the Facebook pages that AI cites say about you",
    summary:
      "When an engine cites a Facebook post as its source, you could not see what that post said about your brand. Now you can.",
    tags: ["New"],
    highlights: [
      {
        title: "Know what the Facebook posts that AI cites say about you",
        description:
          "Genezio now reads the Facebook posts, videos, reels, pages and events that the engines cite, as it already reads LinkedIn and Instagram. A consumer brand can see which community pages and which posts shape the answers about it, and decide where to show up or what to correct.",
      },
    ],
  },

  {
    // The slug stays as it is, because the entry is live and people can link to it.
    slug: "oct-2026-scorecard-deadlines-chart-color",
    date: "2026-10-28",
    precision: "day",
    title: "Catch the goal that is slipping, and the pages AI cannot cite",
    summary:
      "You cannot fix what you learn about too late. This release tells you which of your targets are at risk while you can still save them, which of your pages the AI engines cannot read, and which engine answers your buyers without you.",
    tags: ["New", "Improved"],
    highlights: [
      {
        title: "Save a goal before it misses",
        description:
          "You learn that a target is at risk weeks before the review, and not in it. The goals that need you come first, thus a quarter no longer ends with a surprise.",
      },
      {
        title: "Know which engine answers your buyers without you",
        description:
          "You can see where you win and where you are absent, one engine at a time, and you can show your CMO the answer as a buyer meets it. An engine that leaves you out is a market you can now name and work on.",
      },
      {
        title: "Stop paying for pages that AI cannot cite",
        description:
          "Some of your best content is invisible to the engines, thus it earns you no citation and no mention. Genezio names those pages and the exact text to fix, and content you already paid for starts to work.",
        link: { label: "See Content Analysis", href: "/content-analysis/" },
      },
      {
        title: "Hear what AI says about you within a day",
        description:
          "A false claim about your brand reaches you while it is still small, and not after your customers find it. Your reputation no longer waits for somebody to remember a check.",
      },
      {
        title: "Hours of citation admin, gone",
        description:
          "A brand with hundreds of citations sorts them in minutes. You also see which creators and which social accounts the engines trust about you, thus you know who to work with.",
      },
    ],
    otherUpdates: [
      "Charts carry the colour of your brand, thus a Genezio chart goes into a board deck with no work.",
      "Crawlability names the firewall that turns the AI bots away from your site.",
      "The brand picker tells two brands of one name apart, thus an agency works on the brand it means to.",
      "Your developers, and the AI assistants that help them, find the integration help faster.",
    ],
  },

  {
    slug: "oct-2026-perception-monitoring-public-api",
    // Shipped in October 2026, dated from the release history.
    date: "2026-10-20",
    title: "Perception Monitoring, the Public API and AI crawler analytics",
    summary:
      "Knowing that an engine mentions you is the start. This release tracks whether the specific claims it makes about you hold up over time, shows which AI bots actually read your site, and opens the platform's data to your own tools through a public API.",
    tags: ["New", "Improved", "API"],
    highlights: [
      {
        title: "Perception Monitoring",
        description:
          "Pick a claim about your brand and Genezio tracks it across every run: how often AI answers agree or disagree, how that agreement moves over time, and how it differs from one model to the next. Each verdict keeps the pages it cited, so you can see which domains sit behind the answers that get you right and the ones that get you wrong.",
      },
      {
        title: "Public API and API keys",
        description:
          "Account owners create API keys, each limited to the brands it needs, and read Genezio data from their own reporting stack. The API covers visibility, recommendation, citations, sentiment, fact checking, query fan-outs, products and conversations, and manages topics, scenarios, competitors and personas. It is described in OpenAPI and documented with a full reference.",
      },
      {
        title: "ChatGPT Ads",
        description:
          "ChatGPT now shows sponsored placements inside answers. A new Ads page captures each ad in your tracked conversations and shows who advertises on your topics, which creatives they run, the topics and scenarios that trigger them, and your share of ad visibility against competitors.",
      },
      {
        title: "Agent Analytics",
        description:
          "Upload an access log from your site or CDN and see which AI bots visit, what they read, how your server answers them, and how often the pages they read end up cited in AI answers. Each visit is checked against the IP ranges that the AI providers publish, so a fake user agent shows up as unverified instead of inflating the count.",
      },
      {
        title: "Crawlability",
        description:
          "For each website of a brand, Crawlability reads robots.txt and the sitemaps and shows which of 49 AI bots can crawl the site. A host is flagged when a main AI search bot is blocked, when robots.txt is unreachable, or when no valid sitemap exists.",
      },
      {
        title: "Custom roles",
        description:
          "Account owners define their own roles and give each one a level for every area of the product. Members and invites take a custom role or a built-in one.",
      },
      {
        title: "Content Hub: plans, formats and video",
        description:
          "Content Hub now shows the plan of an article for your approval before it writes, and one run produces every format you ask for.",
        bullets: [
          "Brand skills: house style and structure rules, written once or uploaded from PDF, Word or Markdown files, that the agents follow",
          "Content Analysis reads a YouTube link and gives a video analysis, with a partial report when the video has no transcript",
          "Topics in New Content have search and filters",
        ],
        link: { label: "See Content Hub", href: "/content-hub/" },
      },
      {
        title: "Scorecard goals over MCP",
        description:
          "An MCP client such as Claude can now create and change Scorecard goals. The goal agent does the build, the same way it does in the dashboard.",
        link: { label: "See the MCP server", href: "/mcp/" },
      },
    ],
    otherUpdates: [
      "A new sidebar for the brand, the account and the user, with a search of every page.",
      "ChatGPT answers that use generative UI show as ChatGPT draws them: layout, maps, images, forms and charts.",
      "Custom answer engines, with a plan limit and an explicit choice of the topics they run on.",
      "The prompts of a topic can come from Search Console queries.",
      "The users page exports the members as a CSV file.",
    ],
  },
  {
    slug: "sep-2026-scorecard-content-hub",
    // Shipped in September 2026, dated from the release history.
    date: "2026-09-25",
    title: "Scorecard, and a Content Hub that works the way editors do",
    summary:
      "Dashboards answer the questions someone thought to build them for. Scorecard answers yours: describe a business goal in plain words, and an agent turns it into a metric that updates every day.",
    tags: ["New", "Improved", "Integrations"],
    highlights: [
      {
        title: "Scorecard",
        description:
          "Describe a goal in a conversation, for example the share of recommendations you win against one competitor in one market. The goal agent writes the metric, runs it on yesterday's data every day, and puts it on a board you arrange yourself.",
        bullets: [
          "Views for checklists, step lines, share bars and day grids",
          "A row that names a product shows the product's photo",
          "Every action on the board goes to the audit log",
        ],
      },
      {
        title: "Content Hub editing",
        description:
          "The New Content wizard starts with the content type, and a brief can generate its own type. Each version highlights the text that changed, and an article gives its schema.org JSON-LD markup.",
        link: { label: "See Content Hub", href: "/content-hub/" },
      },
      {
        title: "Content Analysis for landing pages and lists of URLs",
        description:
          "Content Analysis has a mode for landing pages, and it can start one analysis for each URL of a list.",
        link: { label: "See Content Analysis", href: "/content-analysis/" },
      },
      {
        title: "Topics from a Search Console export",
        description:
          "A brand can seed its topics from a Search Console CSV export, which works without a live connection.",
      },
      {
        title: "Personas with a country",
        description:
          "Each persona shows its country, and its conversations take that country's language.",
      },
    ],
    otherUpdates: [
      "Free-text search across the conversations of a brand.",
      "A Usage tab for each brand.",
      "Master filters hold personas, and the topic list names the type of each topic.",
      "A knowledge base imports a CSV file or a workbook.",
      "The title of a citation fills in from the page itself.",
      "An owner renames the account from the menu.",
    ],
  },
  {
    slug: "sep-2026-analytics-integrations",
    // Reported in Q3 2026; the month below is representative, not exact.
    date: "2026-09-10",
    title: "Google Analytics 4 and Search Console integrations",
    summary:
      "Genezio now connects to the two places your traditional web data already lives, so AI visibility can be read next to the traffic and the search behaviour around it.",
    tags: ["New", "Integrations"],
    highlights: [
      {
        title: "Google Analytics 4 integration",
        description:
          "A native GA4 connection that correlates AI visibility and recommendation metrics with downstream web traffic behaviour, including attribution for AI-influenced visits that arrive without a referrer header.",
      },
      {
        title: "Google Search Console integration",
        description:
          "Connect Search Console to a brand to correlate traditional search visibility with AI recommendation trends, and to generate topics directly from the queries your site already ranks for.",
      },
    ],
  },
  {
    slug: "jun-2026-share-of-voice-fact-checker",
    // Reported in Q2 2026; the month below is representative, not exact.
    date: "2026-06-24",
    title: "AI Share of Voice, the Fact Checker agent and SOC 2 Type II",
    summary:
      "The market moved from “are we mentioned” to “are we mentioned correctly.” This release followed it: a new headline metric, an agent that catches false claims, and the enterprise certifications and coverage to run all of it at scale.",
    tags: ["New", "Improved", "Integrations"],
    highlights: [
      {
        title: "AI Share of Voice",
        description:
          "A new headline metric measuring a brand's share of visibility across AI answers versus its competitors, with sentence-level brand attribution per AI response.",
      },
      {
        title: "Fact Checker agent and the Knowledge Base Layer",
        description:
          "The Knowledge Base Layer is a brand truth layer that verifies what an AI engine states during a conversation. The Fact Checker agent sits on top of it and flags when an engine says something false about your brand — bringing the agent suite to five: Prompter, Comparer, Introspector, Recommender and Fact Checker.",
      },
      {
        title: "Brand Perception & Sentiment",
        description:
          "How AI talks about a brand, not just whether it does: tone, trend over time, and an AI-perceived SWOT.",
      },
      {
        title: "Passage-Level Retrieval Analysis",
        description:
          "Captures the exact text fragments AI engines cite and maps them back to the source sections they came from, so you can see which passages are being retrieved and which are ignored.",
        link: { label: "See Content Analysis", href: "/content-analysis/" },
      },
      {
        title: "CDN Log Ingestion & Clustering",
        description:
          "Process server logs to show which AI crawlers visit a site and which of those visits turn into citations — tying crawl activity to real server traffic instead of estimates.",
      },
      {
        title: "Shopping Analysis",
        description:
          "A new module for tracking product and retailer visibility inside AI shopping conversations. Launched and in active testing with clients.",
        link: { label: "See In-Chat Shopping", href: "/in-chat-shopping/" },
      },
      {
        title: "Enterprise readiness and engine coverage",
        description:
          "SOC 2 Type II certification achieved, removing a recurring blocker in enterprise procurement, alongside broader authentication and coverage.",
        bullets: [
          "Enterprise auth: SAML SSO and Microsoft login",
          "Three new AI engines: DeepSeek, Grok and Microsoft Copilot",
          "Dedicated in-country proxies for Germany, France, Australia, Czechia and Austria",
        ],
        link: { label: "Enterprise & security", href: "/security/" },
      },
      {
        title: "Content Hub templates and per-topic engines",
        description:
          "Reusable templates for generating on-brand articles and briefs, plus the ability to choose which AI engines run on each topic for more granular testing.",
        link: { label: "See Content Hub", href: "/content-hub/" },
      },
    ],
    otherUpdates: [
      "Introspector positive signals: positive statements and positive citation scoring added to the Introspector agent.",
      "Notifications system with automatic alerts.",
      "Custom tagging system for organising topics with your own labels.",
    ],
  },
  {
    slug: "mar-2026-self-serve-four-agents",
    // Reported in Q1 2026; the month below is representative, not exact.
    date: "2026-03-18",
    title: "Self-serve goes live, and the platform consolidates around four agents",
    summary:
      "Self-serve onboarding went into production in January, and the product consolidated around four specialised agents — each with a strategy adapted to the customer's business type.",
    tags: ["New", "Improved"],
    highlights: [
      {
        title: "Self-serve onboarding in production",
        description:
          "Self-serve functionality went live in January, removing the manual setup that every new account previously depended on.",
      },
      {
        title: "The four-agent suite",
        description:
          "Prompter, Comparer, Introspector and Recommender were refined into a coherent suite, each running a strategy adapted to the customer's business type. Personas and multi-turn conversations were sharpened as the core differentiators.",
      },
      {
        title: "Page Analyser",
        description:
          "Explains why a competitor's article gets cited — comparing the content against the topic and scenario it is winning on.",
        link: { label: "See Content Analysis", href: "/content-analysis/" },
      },
      {
        title: "Content Generation",
        description:
          "Generate an article or a brief from a topic, a set of keywords and a subject, closing the gap between finding a content gap and filling it.",
        link: { label: "See Content Hub", href: "/content-hub/" },
      },
      {
        title: "Competitor head-to-head analysis and query fanout clustering",
        description:
          "Direct brand-versus-competitor comparison, and clustering of the fanned-out queries an engine generates from a single prompt.",
      },
      {
        title: "Citation classification",
        description:
          "Every citation is now classified as first-party, competitor, social media, news or community, which required auto-detecting the domains each competitor owns.",
      },
      {
        title: "Chat with your data",
        description:
          "Ask questions of your own visibility data in natural language, including through the Genezio connector for Claude as a skill and over MCP.",
        link: { label: "See the MCP server", href: "/mcp/" },
      },
    ],
    otherUpdates: [
      "A Recommender question now closes the Comparer flow.",
      "UI Automation workers that run logged out or with a free account.",
      "Prompt Test Framework.",
      "Introspector KPIs, plus Recommender fixes to recommended competitors and to how recommendation rate is calculated.",
      "More actionable insights, and an improved empty state after onboarding.",
      "DRIP email campaigns.",
    ],
  },
  {
    slug: "nov-2025-brand-analysis-redesign",
    // Reported in Q4 2025; the month below is representative, not exact.
    date: "2025-11-26",
    title: "A rebuilt Brand Analysis experience and agency mode",
    summary:
      "Brand Analysis became the primary driver of sales conversations, so it was rebuilt from the ground up — new interface, deeper analysis types, and a mode for agencies running several brands.",
    tags: ["New", "Improved"],
    highlights: [
      {
        title: "New Brand Analysis UI and UX",
        description:
          "A rebuilt interface, significantly more advanced than the previous dashboard and designed for deeper analytical exploration.",
      },
      {
        title: "Fanout queries and statements",
        description:
          "Analysis now works at the level of the queries an engine fans out from a prompt, and of the individual statements it makes about a brand.",
      },
      {
        title: "Three new topic types",
        description:
          "Introspector, Recommender and Comparer joined the product as distinct topic types, each probing brand presence from a different angle.",
      },
      {
        title: "Agency mode",
        description:
          "Agency mode in Brand Analysis, for teams running the platform across multiple client brands.",
        link: { label: "For agencies", href: "/agencies/" },
      },
    ],
    otherUpdates: [
      "Brand Analysis self-serve reached near-production readiness.",
      "The Customer Support Evaluation Platform continued in enterprise testing.",
    ],
  },
  {
    slug: "sep-2025-brand-analysis-ships",
    // Reported in Q3 2025; the month below is representative, not exact.
    date: "2025-09-09",
    title: "Brand Analysis ships, across four AI engines",
    summary:
      "Brand Analysis went from feature to finished product, with coverage across the four engines that mattered most to customers, and user management to go with it.",
    tags: ["New"],
    highlights: [
      {
        title: "Brand Analysis",
        description:
          "The Brand Analysis feature was completed — a periodic report giving customers insight into their brand's visibility across leading LLMs.",
      },
      {
        title: "Four AI engines",
        description:
          "A brand can now be analysed across ChatGPT, Google AI Overview, Perplexity and Google AI Mode.",
      },
      {
        title: "User management",
        description:
          "User management functionality was added to the dashboard.",
      },
    ],
    otherUpdates: [
      "The Customer Support Evaluation Platform entered testing with an enterprise client.",
    ],
  },
  {
    slug: "may-2025-agents-audit-logs",
    // Reported in Q2 2025; the month below is representative, not exact.
    date: "2025-05-21",
    title: "More evaluation agents, audit logs and a metrics dashboard",
    summary:
      "The agent library grew in both directions — existing agents got better, and three new ones covered ground the suite had been missing.",
    tags: ["New", "Improved"],
    highlights: [
      {
        title: "Three new agents",
        description:
          "Industry Bias, Sanitization and Capability Detection joined the evaluation agent library.",
      },
      {
        title: "Improved existing agents",
        description:
          "Fact Checker, Functional Tester, Offtopic, Competitor Advertising and Security were all improved.",
      },
      {
        title: "Metrics dashboard",
        description:
          "A dashboard showing how a chatbot has evolved over time, rather than only how it performs in a single run.",
      },
      {
        title: "Audit logs",
        description:
          "Audit logs were added to the platform.",
      },
    ],
    otherUpdates: [
      "Improved testing conversations.",
      "Better fact and testing scenario generation.",
    ],
  },
  {
    slug: "feb-2025-evaluation-agents-platform",
    // Reported in Q1 2025; the month below is representative, not exact.
    date: "2025-02-19",
    title: "The Evaluation Agents Platform",
    summary:
      "The platform pivoted: a new core product for evaluating agentic AI applications, with a dashboard, a scalable simulation engine, and the first library of testing agents.",
    tags: ["New"],
    highlights: [
      {
        title: "Evaluation Agents Platform",
        description:
          "A new core product, with a dashboard where clients manage knowledge bases, personas, test agent libraries, simulations and detailed reports.",
      },
      {
        title: "Conversations at scale",
        description:
          "Clients can run thousands of conversations in parallel, across multiple languages and configurations.",
      },
      {
        title: "The first AI Test Agents Library",
        description:
          "The first version of our own suite of testing agents, covering three families.",
        bullets: [
          "Personality and behavioural profile agents",
          "Compliance and industry-specific agents",
          "Security evaluation agents",
        ],
      },
    ],
    otherUpdates: [
      "A new homepage and messaging aligned with the agentic app positioning.",
      "Infrastructure shifted to support Python-first, agent-based development and deployment.",
    ],
  },
];

const MONTHS_SHORT = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

/** Month and year, e.g. "September 2026". The day is never shown. */
export function formatChangelogMonth(iso: string): string {
  const [year, month] = iso.split("-").map(Number);
  const monthName = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ][month - 1];
  return `${monthName} ${year}`;
}

/**
 * The date as a reader says it. An entry of day precision gives
 * "23 October 2026", and any other entry gives "October 2026".
 */
export function formatChangelogDate(entry: ChangelogEntry): string {
  const month = formatChangelogMonth(entry.date);
  if (entry.precision !== "day") return month;
  return `${Number(entry.date.slice(8, 10))} ${month}`;
}

/**
 * The top line of the date rail. An entry of day precision gives "Oct 23", and
 * any other entry gives "Oct".
 */
export function formatChangelogRailDate(entry: ChangelogEntry): string {
  const short = formatChangelogMonthShort(entry.date);
  if (entry.precision !== "day") return short;
  return `${short} ${Number(entry.date.slice(8, 10))}`;
}

/** Abbreviated month for the date rail, e.g. "Sep". */
export function formatChangelogMonthShort(iso: string): string {
  return MONTHS_SHORT[Number(iso.split("-")[1]) - 1];
}

/** Four-digit year for the date rail. */
export function formatChangelogYear(iso: string): string {
  return iso.slice(0, 4);
}

/** Newest first. */
export function getChangelogEntries(): ChangelogEntry[] {
  return [...changelog].sort((a, b) => b.date.localeCompare(a.date));
}
