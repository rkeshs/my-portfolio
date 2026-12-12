export const personalInfo = {
  name: "Rishikesh S",
  email: "rkesh2003@gmail.com",
  github: "https://github.com/rkeshs",
  linkedin: "https://www.linkedin.com/in/rishikeshs/",
  resume: "/Rishikesh_S_Software_Engineer_Resume.pdf",
  role: "Software Engineer",
  location: "India",
  timeZone: "Asia/Kolkata",
  ogImage: "/og.png",
  heroDescription:
    "I’m a full-stack engineer at Chatbyte. Since 2024, I’ve built software for health insurance, video production and online stores.",
  about:
    "I started building client websites while studying IT in Coimbatore, India. Now I work remotely with a team in Germany. Outside work, I build Android apps for everyday problems.",
  approach:
    "I like working on the details you only notice when something goes wrong. In Rexi, that meant making reminders work on a train with no signal. In AutoDigital, it meant getting a book to a reader who closed the tab after paying.",
  playground:
    "Three mobile apps I’ve worked on outside Chatbyte, from offline medication reminders to subscription tracking.",
};

export const workExperience = [
  {
    company: "Chatbyte GmbH",
    location: "Remote",
    position: personalInfo.role,
    period: "Mar 2024 – Present",
    achievements: [
      "I take features from the first database design through the interface, automated tests and release. I also investigate production issues and build tools to recover interrupted work.",
      "For Chatbyte’s AI support agents, I built a setup process in multiple languages, connected signups to the sales team’s tools and worked on voice and SMS messaging.",
    ],
    stack: ["TypeScript", "React", "Next.js", "PostgreSQL", "Bun", "AWS"],
  },
  {
    company: "DevCrew",
    location: "Coimbatore, India",
    position: "Freelance Software Developer",
    period: "Mar 2023 – Mar 2024",
    achievements: [
      "I built websites for clients in React, adapted layouts for phones and desktops, and sped up page loads by changing how pages requested data.",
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
      "I built the mobile comparison tool for a service covering 90+ German health insurers. I also built the software that turns an application into the format each insurer needs.",
    focus: ["Next.js", "PostgreSQL", "TypeScript"],
    stack: [
      "TypeScript",
      "Next.js",
      "PostgreSQL",
      "Drizzle ORM",
      "React PDF",
      "Playwright",
      "PostHog",
    ],
    description: [
      [
        "Choosing a health plan",
        "I built the mobile comparison flow for a service that covers more than 90 German health insurers. People can search for their current insurer, choose the benefits that matter to them and compare eligible plans side by side. They can see when a switch would take effect before applying.",
      ],
      [
        "Private insurance advice",
        "I built a guided application for private insurance. An AI assistant collects the customer’s preferences, helps prepare questions for insurers and explains their replies. A human adviser can pick up the same case without asking the customer to start over.",
      ],
      [
        "Working with a broker",
        "I connected bookings to Outlook and built the adviser’s workspace. Advisers can see which answers changed when a customer returns a health questionnaire, redact documents and follow up with insurers. Both parties can review and sign the application.",
      ],
      [
        "Registering a workforce",
        "Employers can import seasonal workers from a spreadsheet, correct individual entries and get a receipt for the submission. I also built group enrollment and monthly reporting for company health plans.",
      ],
      [
        "Getting applications to insurers",
        "Some insurers accept an API request. Others need a completed PDF or CSV file. I built a service that maps one set of answers to all three formats. If delivery fails, staff can check the history and regenerate the document without retyping the application.",
      ],
      [
        "Keeping the apps consistent",
        "I introduced a shared design system and redesigned the customer, employer, broker, insurer, and admin experiences. I added right-to-left layouts for Arabic, consent-based analytics, and release checks that run before a deployment.",
      ],
    ],
  },
  {
    id: "shortspilot",
    title: "Shortspilot AI",
    context: "Video automation",
    product: "Shortspilot",
    url: "https://www.shortspilot.ai/",
    summary:
      "I built the system that turns a script into a narrated video. Creators can choose a voice, style the captions and review a draft before it goes live.",
    focus: ["Remotion", "AWS Lambda", "Trigger.dev"],
    stack: ["TypeScript", "Remotion", "Trigger.dev", "AWS Lambda", "Vercel Workflow"],
    description: [
      [
        "From draft to video",
        "A creator can change the voice and caption style while a video is still a draft. I connected those controls to speech generation and the renderer so the preview and finished video use the same settings.",
      ],
      [
        "Rendering in the background",
        "I used Trigger.dev to run video jobs after the creator leaves the page. Remotion on AWS Lambda combines the visuals, narration and timed captions. I also built a test-render tool so the team can reproduce a problem with a particular series.",
      ],
      [
        "Reviewing a series",
        "I built the views that show which videos need review, which are ready to publish and when the next video will be made. Creators can catch a problem before a scheduled post goes out.",
      ],
      [
        "Publishing articles",
        "I built a scheduled workflow for drafting blog posts and generating covers. Editors can review the draft, make changes, and approve it for publication.",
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
      "I built the storefront editor, checkout and digital delivery for authors selling e-books. Readers get their books even if they close the tab after paying.",
    focus: ["Next.js", "Stripe Connect", "Tinybird"],
    stack: ["Next.js", "Stripe Connect", "PostgreSQL", "Tinybird", "Playwright"],
    description: [
      [
        "Opening a shop",
        "I built storefront themes, a shop editor, and a checklist that shows authors which steps are left before launch. I added visitor and sales analytics so sellers can see how their shop is doing.",
      ],
      [
        "Finishing an interrupted order",
        "I save a pending order before sending a reader to Stripe Checkout. The server confirms payment and emails a link to the book, even if the reader never returns to the store. A repeated payment notification can’t create a second order.",
      ],
      [
        "Testing before release",
        "I added Playwright tests for the storefront and checkout to the release checks. I also tested what happens when a buyer cancels, a payment notification arrives twice or an access link expires.",
      ],
    ],
  },
] as const;

export const persodeskHighlights = [
  ["90+", "Health insurers compared by persodesk"],
  ["5", "Apps sharing one design system"],
  ["15", "Language and region options for customers"],
];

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
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    example: "One design system for five insurance workspaces",
    href: "/work/persodesk/",
  },
  {
    label: "AI & automation",
    items: ["AI agents", "Trigger.dev", "Remotion", "AWS Lambda"],
    example: "From a script to a scheduled video",
    href: "/work/shortspilot/",
  },
  {
    label: "Backend & data",
    items: ["Node.js", "Bun", "PostgreSQL", "Redis", "Drizzle ORM"],
    example: "Recovering an order after payment",
    href: "/work/autodigital/",
  },
  {
    label: "Mobile apps",
    items: ["Kotlin", "Jetpack Compose", "React Native", "Expo"],
    example: "Offline reminders and subscription tracking",
    href: "#playground",
  },
  {
    label: "Integrations",
    items: ["Stripe Connect", "Microsoft Graph", "REST APIs"],
    example: "Connecting advisers’ calendars to Outlook",
    href: "/work/persodesk/",
  },
  {
    label: "Testing & releases",
    items: ["Vitest", "Playwright", "GitHub Actions", "PostHog"],
    example: "Automated checks for insurance applications",
    href: "/work/persodesk/",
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
