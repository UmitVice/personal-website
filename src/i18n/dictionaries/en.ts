/**
 * Interface copy for English pages. Content (projects, roles, skills) lives
 * in src/content; this file holds headings, buttons and accessible labels.
 * `{name}` placeholders are filled with `format()`.
 */
export const en = {
  meta: {
    description:
      "Umithan Vice is a Senior AI & Full Stack Engineer with 8+ years shipping LLM, RAG and machine learning products end to end in Python and TypeScript.",
    ogHomeSubtitle: "I build AI products and the full stack around them.",
    ogHomeFooter: "umitvice.com  ·  LLMs, RAG & my own ML models",
    ogCaseEyebrow: "Case study · {name}",
  },
  layout: {
    skipLink: "Skip to content",
    homeLabel: "{name}, home",
    wordmarkRole: "Senior AI & Full Stack",
    primaryNav: "Primary",
    nav: { work: "Work", experience: "Experience", capabilities: "Capabilities", contact: "Contact" },
    emailCta: "Email me",
    language: "Language",
    switchTo: "Read this page in Turkish",
    footerNav: "Contact and profiles",
    location: "Istanbul, Türkiye",
    newTab: "(opens in a new tab)",
  },
  home: {
    seeWork: "See selected work",
    emailMe: "Email me",
    previously: "Previously",
    previousEmployers: "Previous employers",
    careerHighlights: "Career highlights",
    work: {
      label: "Independent products",
      title: "Products I built end to end.",
      body: "AI products, an agent-ready commerce platform and a marketplace, each owned from architecture to deployment. Swipe, drag, use the arrows or jump straight to a product.",
      noun: "product",
      nounPlural: "products",
    },
    company: {
      label: "Company projects",
      title: "Shipped inside product teams.",
      body: "AI features, real-time systems, enterprise platforms and trading products, built with teams at Bolt Insight, Marti, Vodafone, Talent500 and Optimus Software.",
      noun: "project",
      nounPlural: "projects",
    },
    experience: {
      label: "Experience",
      title: "Built across teams, sectors and borders.",
      body: "Remote work with teams in the U.S. and the U.K., and hands-on technical leadership in Istanbul across AI, mobility, telecom, HR tech and trading.",
      education: "Education",
      projects: "Projects",
      earlier: "Earlier",
    },
    capabilities: {
      label: "Capabilities",
      title: "Hands-on enough to go deep. Experienced enough to see the whole system.",
    },
    contact: {
      label: "Contact",
      title: "Hiring a Senior AI or Full Stack Engineer?",
      body: "I am looking for senior roles where applied AI meets end-to-end product delivery. Email is the fastest way to reach me.",
    },
  },
  slide: {
    readCaseStudy: "Read case study",
    position: "{index} of {count}: {name}",
    focusAreas: "{name} focus areas",
    technologies: "{name} technologies",
    references: "{name} references",
  },
  rail: {
    jumpTo: "Jump to a {noun}",
    previous: "Previous {noun}",
    next: "Next {noun}",
    goTo: "Go to {noun} {index}: {label}",
    pagination: "Choose a {noun}",
    instructions:
      "Use the left and right arrow keys, the previous and next buttons or the dots to browse. With a mouse you can also drag.",
    announceOne: "{label}, {noun} {index} of {count}",
    announceRange: "{nounPlural} {first} to {last} of {count}",
    list: "{label} list",
  },
  caseStudy: {
    breadcrumb: "Breadcrumb",
    home: "Home",
    work: "Work",
    eyebrow: "Case study",
    tryProduct: "Try {name}",
    moreWork: "More work",
    allWork: "All work",
    next: "Next case study",
    contactTitle: "Want this kind of ownership on your team?",
    contactBody: "I am open to Senior AI and Full Stack Engineer roles. Email is the fastest way to reach me.",
  },
  vanirasVisual: {
    label:
      "Illustrative Vaniras forecast: lower, median and upper price estimates at 3, 6, 9 and 12 months, next to a 0 to 100 scorecard.",
    ticker: "Illustrative stock",
    start: "Start",
    range: "Lower to upper (P10–P90)",
    median: "Median (P50)",
    scorecard: "Scorecard",
    scores: ["Overall", "Value", "Quality", "Growth", "Safety", "Momentum"],
    foot: "Illustrative example · Model estimates, not financial advice",
  },
};

export type Dictionary = typeof en;
