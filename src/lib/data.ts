export const personalInfo = {
  name: "Rishikesh S",
  email: "rkesh2003@gmail.com",
  github: "https://github.com/rkeshs",
  linkedin: "https://www.linkedin.com/in/rishikeshs/",
  resume: "/Rishikesh_S_Software_Engineer_Resume.pdf",
  role: "Product Engineer",
  location: "India",
  timeZone: "Asia/Kolkata",
  ogImage: "/og.png",
  heroDescription:
    "I take products from the first idea to production, and keep them working after that. At Chatbyte, I’m the main engineer on persodesk, where people compare 90+ German health insurers and sign up online.",
  about:
    "I started building websites for clients while studying IT in Coimbatore, India, at a small web studio I ran with friends. Now I work remotely with a team in Germany.",
  approach:
    "I care most about what happens when things go wrong: the email that never arrives, the tab that closes halfway through a payment, the insurer whose form changed last month.",
  workflow:
    "I write code with AI tools like Claude Code and Codex, and I review, test and understand every change before it ships.",
  playground:
    "Things I’ve built outside Chatbyte: three mobile apps, from offline medication reminders to subscription tracking, and a system that sends market alerts.",
};

export const workExperience = [
  {
    company: "Chatbyte GmbH",
    location: "Remote",
    position: "Software Engineer",
    period: "Mar 2025 – Present",
    achievements: [
      "I’m the main engineer on persodesk, a health insurance platform with five apps for customers, employers, advisers, insurers and staff. We’re a three-person team, so I take features from the first request to release myself.",
      "I designed and built the service that delivers each application to its insurer, straight into the insurer’s system or as a filled-in PDF form or spreadsheet file. 14 insurers are connected so far.",
      "I built persodesk’s digital broker, an AI assistant that takes customers through private health insurance, from the health questions to the application.",
      "I also built background video rendering and an AI blog pipeline for Shortspilot, where I handled user support for more than three months, and a checkout for AutoDigital that delivers the book even if the reader closes the tab.",
    ],
    stack: ["TypeScript", "React", "Next.js", "PostgreSQL", "Bun", "AWS"],
  },
  {
    company: "DevCrew",
    location: "Coimbatore, India",
    position: "Co-founder",
    period: "Mar 2023 – Mar 2024",
    achievements: [
      "I started a small web studio with friends from college. We built websites in React for paying clients, adapted layouts for phones and desktops, and sped up page loads by changing how pages requested data.",
    ],
    stack: ["JavaScript", "React", "HTML", "CSS", "REST APIs"],
  },
];

export const education = [
  {
    institution: "Sri Krishna College of Engineering and Technology",
    location: "Coimbatore, India",
    degree: "B.Tech. in Information Technology",
    period: "Jun 2021 – Jun 2025",
    achievements: [
      "I led the IT department club, organized technical workshops and represented my college as a G20 student delegate.",
    ],
  },
];

export const selectedWork = [
  {
    id: "persodesk",
    title: "persodesk",
    context: "Health insurance",
    product: "persodesk",
    url: "https://www.persodesk.de/en",
    summary:
      "People and employers use persodesk to compare 90+ German health insurers and apply online. It’s five apps, for customers, employers, advisers, insurers and staff. I’ve built more of it than anyone else, from the comparison tool to the AI broker and the service that delivers each application to the insurer.",
    focus: ["Next.js", "PostgreSQL", "Claude API"],
    stack: [
      "TypeScript",
      "Next.js",
      "PostgreSQL",
      "Drizzle ORM",
      "Effect",
      "Elysia",
      "Claude API",
      "Microsoft Graph",
      "React PDF",
      "Playwright",
      "PostHog",
    ],
    description: [
      [
        "Getting applications to insurers",
        "Some insurers accept data straight into their own system. Others want their own PDF form filled in, or a spreadsheet file. I designed the service that turns one set of answers into all three, and connected 14 insurers to it. It saves a record before sending, rolls back if sending fails and gives every application a reference number both sides can search for. Months later, staff can recreate any document from the saved answers, using the form version that was valid at the time.",
      ],
      [
        "An AI broker for private insurance",
        "I built a digital broker: an AI assistant that takes a customer through private health insurance. It explains the options, asks the health questions, compares plans, sends inquiries to insurers, explains their replies and prepares the application. It can act only through 44 defined actions on the customer’s case, and the case record, not the chat, is its source of truth. Anything typed into the chat or a form counts as information, never as an instruction, so it can’t be talked into doing something else. Before I change its instructions or the model it runs on, 47 test conversations check how it behaves, some with a simulated customer.",
      ],
      [
        "Private insurance advice, start to finish",
        "I built the rest of private health insurance in about three months: the customer’s consultation, appointment booking that stays in sync with advisers’ Outlook calendars, and the advisers’ workspace. Advisers can see which answers changed, redact documents, follow up with insurers and sign the application together with the customer.",
      ],
      [
        "Choosing a health plan",
        "I built the mobile comparison flow. People can search for their current insurer, choose the benefits that matter to them and compare eligible plans side by side. They can see when a switch would take effect before applying.",
      ],
      [
        "Registering a workforce",
        "Employers can import seasonal workers from a spreadsheet, correct individual entries and get a receipt for the submission. I also built group enrollment and monthly reporting for company health plans.",
      ],
      [
        "Keeping five apps consistent",
        "I introduced a shared design system and redesigned all five apps with it. I added Arabic with right-to-left layouts, analytics that respect cookie consent and release checks that run only the tests a change affects.",
      ],
    ],
  },
  {
    id: "shortspilot",
    title: "Shortspilot",
    context: "Video automation",
    product: "Shortspilot",
    url: "https://www.shortspilot.ai/",
    summary:
      "Shortspilot turns an idea into short narrated videos and posts them on a schedule. I built a large part of it: the video templates and captions, the voices, background rendering, plan changes and billing, and an AI blog writer that runs on its own.",
    focus: ["Remotion", "AWS Lambda", "Vercel Workflow"],
    stack: [
      "TypeScript",
      "Next.js",
      "Remotion",
      "Trigger.dev",
      "AWS Lambda",
      "Stripe",
      "ElevenLabs",
      "Vercel Workflow",
      "Payload CMS",
    ],
    description: [
      [
        "Video templates and captions",
        "I built video templates in Remotion, which makes videos from React code: fake chats styled like iMessage and WhatsApp, Reddit stories and AI-generated videos. I also built the caption system they share, with themes, fonts, outlines, animated emoji and word groups timed to the narration.",
      ],
      [
        "Voices and drafts",
        "I added ElevenLabs voices, so creators can choose a voice by gender and speaking speed. A creator can change the voice and caption style while a video is still a draft, and the preview and the finished video use the same settings.",
      ],
      [
        "Rendering in the background",
        "I set up Trigger.dev, with its own release pipeline, to run video jobs after the creator leaves the page. Each job hands off to Remotion on AWS Lambda, which combines the visuals, narration and timed captions. I also built a test-render script and an admin page, so the team can reproduce a problem with a particular series.",
      ],
      [
        "Series on autopilot",
        "I built the flow for creating and editing a video series and showing when the next videos will be made. New videos are rendered automatically, and creators can review them before they’re posted.",
      ],
      [
        "Plans and accounts",
        "I built plan upgrades and downgrades that show the prorated price before anything changes, and cancellation at the end of the billing period. I also built account deletion, with warning emails and personal data anonymized.",
      ],
      [
        "An AI blog writer",
        "I built a pipeline that finds a trending topic, writes a brief, drafts a post, checks it against writing rules, edits it, makes a cover image and publishes it. A schedule starts each run exactly once, and after an outage it skips missed runs instead of posting a burst. In the admin console, the team can compare what each setup costs per usable post and edit a held post before approving it.",
      ],
      [
        "Listening to users",
        "For more than three months, I handled support for Shortspilot. I answered users, solved the problems they ran into and collected their feedback for the team.",
      ],
    ],
  },
  {
    id: "autodigital",
    title: "AutoDigital",
    context: "Digital commerce",
    product: "AutoDigital",
    url: "https://www.autodigital.io/",
    summary:
      "AutoDigital lets authors create e-books and sell them from their own shop. I built the selling side: the shop editor, checkout and payouts with Stripe Connect, sales analytics and the admin app the team uses to support customers.",
    focus: ["Next.js", "Stripe Connect", "Tinybird"],
    stack: [
      "TypeScript",
      "Next.js",
      "PostgreSQL",
      "Stripe Connect",
      "Tinybird",
      "Better Auth",
      "Playwright",
    ],
    description: [
      [
        "Opening a shop",
        "I built the shop editor and its themes, which stay in sync with the books linked to the shop. Authors get a checklist of the steps left before launch, social links and pages to manage their shop.",
      ],
      [
        "Getting paid",
        "Authors connect their own Stripe account, from any country Stripe supports for this, and manage payouts in their settings. The platform’s fee depends on the author’s plan, and prices stay accurate to the cent.",
      ],
      [
        "Finishing an interrupted order",
        "I save a pending order before sending a reader to Stripe Checkout. The server confirms payment and emails a link to the book, even if the reader never returns to the store. A repeated payment notification can’t create a second order.",
      ],
      [
        "Seeing what sells",
        "I added visitor and sales analytics with Tinybird. Shop visitors are counted only after they agree to it, and that consent is kept separate from the rest of the site.",
      ],
      [
        "An admin app for the team",
        "I built the admin app from scratch: users, e-books, shop statistics and a way to see the app as a specific user to solve support issues. I also set up feature flags that can switch a feature on for chosen users.",
      ],
      [
        "Testing before release",
        "I added Playwright tests for the storefront and checkout to the release checks. I also tested what happens when a buyer cancels, a payment notification arrives twice or an access link expires.",
      ],
      [
        "Faster everyday development",
        "I gave every working copy of the code its own local database, added checks that keep the code’s architecture boundaries intact and sped up the checks that run before each commit.",
      ],
    ],
  },
] as const;

export const persodeskHighlights = [
  ["90+", "Health insurers people can compare"],
  ["14", "Insurers I connected to the delivery service"],
  ["5", "Apps on one design system"],
];

export const personalProject = {
  title: "Vertex",
  purpose: "Market alerts",
  summary:
    "A private system I designed and built. It downloads crypto market data on a schedule, runs calculations across six timeframes and sends alerts to Discord. The database sleeps between reads to keep costs down, and every run is recorded, so I can see when something breaks.",
  stack: ["TypeScript", "Bun", "PostgreSQL", "Drizzle ORM", "Discord API"],
} as const;

export const personalProjects = [
  {
    title: "Rexi",
    purpose: "Medication reminders",
    repo: "rexi",
    github: "https://github.com/yeetfactory/rexi",
    summary:
      "A medication tracker that works entirely offline. I built reminders you can act on from the lock screen, refill alerts, and a 30-day report you can take to an appointment.",
    stack: ["Kotlin", "Jetpack Compose", "Room"],
  },
  {
    title: "Déjà",
    purpose: "Nearby devices",
    repo: "deja",
    github: "https://github.com/yeetfactory/deja",
    summary:
      "I built an app that remembers nearby Bluetooth and Wi-Fi devices. When the same signal appears in different places, you can review the sightings on a timeline that stays on your phone.",
    stack: ["Kotlin", "Jetpack Compose", "Bluetooth LE"],
  },
  {
    title: "Recur",
    purpose: "Subscription tracker",
    repo: "recur",
    github: "https://github.com/yeetfactory/recur",
    summary:
      "A subscription tracker that shows what you spend each month or year. I built onboarding, custom lists, renewal dates, and the controls for organizing subscriptions.",
    stack: ["React Native", "Expo", "MMKV"],
  },
];

export const skills = [
  {
    label: "Web applications",
    items: ["TypeScript", "React", "Next.js", "Tailwind CSS", "Remotion"],
    example: "One design system for five insurance apps",
    href: "/work/persodesk/",
  },
  {
    label: "Backend & data",
    items: ["Node.js", "Bun", "PostgreSQL", "Drizzle ORM", "Effect", "Elysia"],
    example: "One application, three ways to reach an insurer",
    href: "/blog/applications-to-insurers/",
  },
  {
    label: "Integrations",
    items: ["Stripe Connect", "Microsoft Graph", "Cloudflare R2", "Insurer APIs"],
    example: "Keeping advisers’ Outlook calendars in sync",
    href: "/work/persodesk/",
  },
  {
    label: "AI products",
    items: ["Claude API", "Tool calling", "Automated evaluations"],
    example: "An AI broker for private insurance",
    href: "/work/persodesk/",
  },
  {
    label: "Testing & releases",
    items: ["Playwright", "Bun test", "GitHub Actions", "PostHog"],
    example: "Checks that run before every release",
    href: "/work/autodigital/",
  },
];

export const blogInfo = {
  title: "Blog",
  description: "Notes on building software and the occasional cat.",
};

export const awards = [
  {
    name: "Cognizant ProDIGI",
    issuer: "Cognizant",
    date: "Feb 2023",
    type: "National",
    position: "Second Runner-up",
  },
  {
    name: "Cisco ThingQbator",
    issuer: "Cisco",
    date: "Jan 2023",
    type: "National",
    position: "First Runner-up",
  },
  {
    name: "IEEE YESIST12 Maker Fair",
    issuer: "IEEE",
    date: "Sep 2022",
    type: "International",
    position: "Second Place",
  },
];
