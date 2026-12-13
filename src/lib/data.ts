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
    "I’m a software engineer at Chatbyte, where I build web apps from the database to the screen. My main project is persodesk, a platform for comparing and joining 90+ German health insurers.",
  about:
    "I started building websites for clients while studying IT in Coimbatore, India, at a small web studio I ran with friends. Now I work remotely with a team in Germany.",
  approach:
    "I care most about what happens when things go wrong: the email that never arrives, the tab that closes halfway through a payment, the insurer whose form changed last month.",
};

export const workExperience = [
  {
    company: "Chatbyte GmbH",
    location: "Remote",
    position: personalInfo.role,
    period: "Mar 2025 – Present",
    achievements: [
      "Most of my work is on persodesk, a health insurance platform covering 90+ German insurers. I’m the top contributor across its five apps. I built the design system they share, and I’m the main developer of the service that delivers applications to insurers.",
      "I also built features for Shortspilot, an AI video platform, and AutoDigital, an e-book shop builder. Those include background video rendering and a checkout that delivers the book even if the reader closes the tab.",
      "Smaller projects include the setup flow for new AI agents at Chatbyte, and consent records and billing for a CRM used by creators.",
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
      "People and employers use persodesk to compare 90+ German health insurers and apply online. I’m the top contributor across its five apps, from the comparison tool to the service that delivers each application to the insurer.",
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
        "I built the mobile comparison flow. People can search for their current insurer, choose the benefits that matter to them and compare eligible plans side by side. They can see when a switch would take effect before applying.",
      ],
      [
        "Private insurance advice",
        "I built a guided application for private health insurance. Customers record their preferences and answer the health questions online. A human adviser picks up the same case and follows up with insurers, without asking the customer to start over.",
      ],
      [
        "Working with a broker",
        "I connected bookings to Outlook and built the adviser’s workspace. Advisers can see which answers changed when a customer returns a health questionnaire, redact documents and follow up with insurers. The customer and the adviser can both review and sign the application.",
      ],
      [
        "Registering a workforce",
        "Employers can import seasonal workers from a spreadsheet, correct individual entries and get a receipt for the submission. I also built group enrollment and monthly reporting for company health plans.",
      ],
      [
        "Getting applications to insurers",
        "Some insurers accept an API request. Others need a completed PDF or CSV file. I’m the main developer of the service that maps one set of answers to all three formats. If delivery fails, staff can check the history and regenerate the document from the saved answers, using the form version that was valid at the time.",
      ],
      [
        "Keeping the apps consistent",
        "I introduced a shared design system and redesigned the customer, employer, broker, insurer and admin apps. I added Arabic with right-to-left layouts, analytics that respect cookie consent and checks that run before every release.",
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
      "Shortspilot turns a script into a narrated video. I built the controls creators use to pick a voice and style captions, the jobs that render videos in the background and an automated blog pipeline.",
    focus: ["Remotion", "AWS Lambda", "Trigger.dev"],
    stack: ["TypeScript", "Remotion", "Trigger.dev", "AWS Lambda", "Vercel Workflow"],
    description: [
      [
        "From draft to video",
        "A creator can change the voice and caption style while a video is still a draft. I connected those controls to speech generation and the renderer so the preview and finished video use the same settings.",
      ],
      [
        "Rendering in the background",
        "I used Trigger.dev to run video jobs after the creator leaves the page. Each job hands off to Remotion on AWS Lambda, which combines the visuals, narration and timed captions. I also wrote a test-render script so the team can reproduce a problem with a particular series.",
      ],
      [
        "Setting up a series",
        "I built the flow for creating and editing a video series. Once a creator sets one up, new videos are rendered automatically and saved as drafts for them to check.",
      ],
      [
        "Publishing articles",
        "I built a scheduled workflow that drafts blog posts with AI and generates their cover images. Editors can review a draft, make changes and approve it for publication.",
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
        "I built storefront themes, a shop editor and a checklist that shows authors which steps are left before launch. I added visitor and sales analytics so sellers can see how their shop is doing.",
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

export const skills = [
  {
    label: "Web applications",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    example: "One design system for five insurance workspaces",
    href: "/work/persodesk/",
  },
  {
    label: "AI & automation",
    items: ["AI APIs", "Trigger.dev", "Remotion", "AWS Lambda"],
    example: "From a script to a scheduled video",
    href: "/work/shortspilot/",
  },
  {
    label: "Backend & data",
    items: ["Node.js", "Bun", "PostgreSQL", "Drizzle ORM"],
    example: "Recovering an order after payment",
    href: "/work/autodigital/",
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
