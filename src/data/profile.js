export const profile = {
  name: "Mani Ramezan",
  firstName: "Mani",
  role: "Founder, Arjang Consulting",
  email: "mani@arjangconsulting.com",
  location: { locality: "Brooklyn", region: "NY", country: "US" },
  shortBio:
    "Staff software engineer and hands-on tech lead with 12+ years building mobile apps at Capital One, LinkedIn, and Amazon. I lead cross-functional initiatives, mentor engineers, and build native mobile products and developer tools for testing, release automation, and AI-assisted workflows.",
  links: {
    linkedin: "https://www.linkedin.com/in/maniramezan",
    github: "https://github.com/maniramezan",
    speakerDeck: "https://speakerdeck.com/maniramezan",
    twitter: "https://x.com/maniramezan",
    bluesky: "https://bsky.app/profile/maniramezan.bsky.social",
    mastodon: "https://mastodon.social/@maanmaan",
    medium: "https://medium.com/@maniramezan"
  }
};

export const socials = [
  { id: "linkedin", label: "LinkedIn", url: profile.links.linkedin },
  { id: "github", label: "GitHub", url: profile.links.github },
  { id: "twitter", label: "Twitter / X", url: profile.links.twitter },
  { id: "bluesky", label: "Bluesky", url: profile.links.bluesky },
  { id: "mastodon", label: "Mastodon", url: profile.links.mastodon },
  { id: "speakerDeck", label: "Speaker Deck", url: profile.links.speakerDeck }
];

export const highlights = [
  "Architecting maintainable, modular codebases for iOS applications",
  "Speaking about practical testing strategies and modern Xcode tooling",
  "Writing guides based on real-world engineering challenges, not just theory"
];

// Add new talks at the TOP of this array — they are sorted newest-first by year.
// youtube: "VIDEO_ID"  — the part after ?v= (enables embedded player)
// youtubeStart: SECONDS — optional; seek to this timestamp in the embed
// kodecoUrl: "URL"      — links to Kodeco video page when available
export const talks = [
  {
    title: "iOSoho: WWDC 2025 Lightning Talks",
    description: "Lightning talk covering the highlights and most impactful announcements from WWDC 2025 for iOS developers.",
    tag: "Tooling",
    tagColor: "rose",
    venue: "iOSoho",
    year: 2025,
    youtube: "q31uzuyQuK8",
    youtubeStart: 2452,
    speakerDeckId: null,
    url: null
  },
  {
    title: "iOSoho 2025: What's New in Xcode",
    description: "Exploring the latest Xcode features and testing enhancements available for iOS developers.",
    tag: "Tooling",
    tagColor: "rose",
    venue: "iOSoho",
    year: 2025,
    youtube: null,
    speakerDeckId: "bb5cb938059648499ca1316c40fe7b1f",
    url: "https://speakerdeck.com/maniramezan/iosoho-2025-whats-new-in-xcode-exploring-latest-features-and-testing-enhancements"
  },
  {
    title: "Enhancing Swift Development Through Modularization and Automation",
    description: "How modular design and automation improve delivery velocity across iOS teams.",
    tag: "Architecture",
    tagColor: "lilac",
    venue: "iOSoho",
    year: 2024,
    youtube: "E5J_9M3EQVY",
    youtubeStart: 1931,
    speakerDeckId: "a7d80619c8e74182aead5397a62189ce",
    url: "https://speakerdeck.com/maniramezan/enhancing-swift-development-through-modularization-and-automation"
  },
  {
    title: "Writing Reliable Tests in iOS",
    description: "Testing strategies for long-term maintainability — avoiding brittle assertions and designing test suites that scale.",
    tag: "Testing",
    tagColor: "sage",
    venue: "Kodeco",
    year: 2023,
    youtube: null,
    kodecoUrl: "https://www.kodeco.com/10528490-mani-ramezan-writing-reliable-tests-in-ios",
    speakerDeckId: "710853d6c1de45a1a78ecb2a04361cc2",
    url: "https://speakerdeck.com/maniramezan/writing-reliable-tests-in-ios"
  },
  {
    title: "Tips and Tricks to Write Reliable Tests",
    description: "Tactical testing improvements for iOS teams — practical techniques you can adopt immediately.",
    tag: "Testing",
    tagColor: "sage",
    venue: "iOSoho",
    year: 2022,
    youtube: null,
    speakerDeckId: "981c421c03d0440fa34d9a655252a922",
    url: "https://speakerdeck.com/maniramezan/tips-and-tricks-to-write-reliable-tests"
  },
  {
    title: "CI for Projects Sharing Code",
    description: "Continuous integration patterns for shared mobile codebases and multi-team iOS projects.",
    tag: "Tooling",
    tagColor: "rose",
    venue: "iOSoho",
    year: 2021,
    youtube: null,
    speakerDeckId: "45610d4d5e2340a7af1c5c7d0a9bda43",
    url: "https://speakerdeck.com/maniramezan/ci-for-projects-sharing-code"
  }
];

export const resumeProjectGroups = [
  {
    label: "MCPs",
    projects: [
      {
        name: "App Store Connect MCP",
        description: "Swift SDK and MCP server for investigating Xcode Cloud failures, reviewing test results, and checking TestFlight and App Store submission status.",
        url: "https://github.com/ShipItSwifty/app-store-connect-mcp"
      },
      {
        name: "Google Play MCP",
        description: "Swift SDKs and an MCP server for managing Google Play releases and investigating crashes and ANRs with Android vitals.",
        url: "https://github.com/ShipItSwifty/google-play-store-mcp"
      }
    ]
  },
  {
    label: "Tooling",
    projects: [
      {
        name: "ShipItSwifty",
        description: "Swift-native CLI and framework for building, signing, testing, and distributing iOS and Android apps from a declarative Shipfile.",
        url: "https://github.com/ShipItSwifty/shipitswifty"
      },
      {
        name: "amoo-ai",
        description: "Mobile testing framework with deterministic device automation and native XCUITest and Espresso test generation for engineers and AI agents.",
        url: "https://github.com/ArjangConsulting/amoo-ai"
      },
      {
        name: "Moqserver",
        description: "API mocking platform built with Swift, Vapor, and Compose Multiplatform. Supports isolated parallel test sessions, network simulation, and native mobile test integrations.",
        url: "https://github.com/ArjangConsulting/moqserver"
      },
      {
        name: "amoo-studio",
        description: "Compose Multiplatform desktop interface for the amoo testing tools.",
        url: "https://github.com/ArjangConsulting/amoo-studio"
      }
    ]
  },
  {
    label: "Libraries",
    projects: [
      {
        name: "SwiftyChain",
        description: "Swift 6 Keychain access with a typed actor and an @KeychainStorage property wrapper.",
        url: "https://github.com/maniramezan/SwiftyChain"
      },
      {
        name: "credential-keychain-kotlin",
        description: "Kotlin Multiplatform credential storage backed by each platform’s secure storage.",
        url: "https://github.com/maniramezan/credential-keychain-kotlin"
      },
      {
        name: "SwiftyNetwork",
        description: "Async Swift networking with caching, authentication, and type-safe endpoints.",
        url: "https://github.com/maniramezan/SwiftyNetwork"
      },
      {
        name: "kenwork",
        description: "Android networking library with caching and authentication.",
        url: "https://github.com/maniramezan/kenwork"
      },
      {
        name: "kommon",
        description: "Shared Kotlin utilities and design-system foundations.",
        url: "https://github.com/maniramezan/kommon"
      },
      {
        name: "ComposeUIComponents",
        description: "Reusable UI components for Android and Jetpack Compose.",
        url: "https://github.com/maniramezan/ComposeUIComponents"
      },
      {
        name: "KMPComponents",
        description: "Reusable Compose Multiplatform UI components for Android, iOS, desktop, and web.",
        url: "https://github.com/ArjangConsulting/KMPComponents"
      },
      {
        name: "SwiftUIComponents",
        description: "Reusable components for SwiftUI apps.",
        url: "https://github.com/maniramezan/SwiftUIComponents"
      },
      {
        name: "SwiftUICalendar",
        description: "Customizable SwiftUI calendars with single, range, and multiple selection.",
        url: "https://github.com/maniramezan/SwiftUICalendar"
      },
      {
        name: "SwiftyShell",
        description: "Type-safe, testable shell commands and pipelines in Swift.",
        url: "https://github.com/maniramezan/SwiftyShell"
      },
      {
        name: "SwiftCommons",
        description: "Shared Swift utilities for reusable app code.",
        url: "https://github.com/maniramezan/SwiftCommons"
      },
      {
        name: "UserDefaultMacro",
        description: "Swift macros for UserDefaults-backed storage.",
        url: "https://github.com/maniramezan/UserDefaultMacro"
      },
      {
        name: "SwiftTestCommons",
        description: "Shared Swift helpers for async tests, fixtures, and UI tests.",
        url: "https://github.com/maniramezan/SwiftTestCommons"
      },
      {
        name: "KotlinTestCommons",
        description: "Shared test helpers for Kotlin, Android, and Compose Multiplatform.",
        url: "https://github.com/maniramezan/KotlinTestCommons"
      }
    ]
  },
  {
    label: "Apps",
    projects: [
      {
        name: "Jot: Habit Tracker & Calendar",
        description: "Privacy-focused iPhone and iPad app for tracking customizable habits and logging daily activity on a visual calendar.",
        url: "https://apps.apple.com/us/app/jot-habit-tracker-calendar/id6779810169"
      }
    ]
  }
];

export const podcasts = [
  {
    title: "How to Read Code",
    publisher: "Kodeco",
    year: 2025,
    url: "https://www.kodeco.com/46567685-kodeco-podcast-how-to-read-code-podcast-v2-s3-e1"
  }
];

export const resumeExperience = [
  {
    title: "Tech Lead",
    company: "Capital One",
    companyUrl: "https://www.capitalone.com",
    period: "Feb 2026 – Present",
    notes: [
      "Lead architecture, feature design, and code quality for a four-engineer mobile team in partnership with Product and Backend.",
      "Drive a cross-team initiative to move the joint account ownership flow from web to native mobile.",
      "Expand the team’s iOS and Android capabilities and enable mobile engineers to contribute to backend-for-frontend design and implementation.",
      "Improved test reliability and maintainability, reducing duplicated tests by ~50% and failing and flaky tests by ~90% on iOS and ~85% on Android.",
      "Explore spec-driven development and agentic workflows with Claude Code and Windsurf, and lead hands-on workshops on AI development practices."
    ]
  },
  {
    title: "Founder",
    company: "Arjang Consulting",
    companyUrl: "https://arjang.consulting",
    period: "May 2023 – Present",
    notes: [
      "Build and maintain open-source mobile tools for release automation, device testing, and API mocking, plus Swift SDKs and MCP integrations for App Store Connect and Google Play.",
      "Develop and maintain Jot, a privacy-focused habit tracker and calendar for iPhone and iPad."
    ]
  },
  {
    title: "Staff Software Engineer",
    company: "LinkedIn",
    period: "Jun 2021 – Feb 2026",
    notes: [
      "Led a four-engineer Sponsored Messaging team across iOS and Android, setting technical direction, mentoring engineers, running iOS workshops for new hires, and improving code sharing with the flagship Messaging team.",
      "Owned architecture, planning, and delivery for the greenfield Sponsored Messaging redesign during LinkedIn’s server-driven UI migration. Coordinated two engineers and built full-stack features with Kotlin DSL, Java, GraphQL, and gRPC.",
      "Resolved a social authentication issue in advertiser deep links across legacy and server-driven UI flows, unblocking an estimated $24M in revenue.",
      "Championed the Not Interested feature and unified organic and sponsored messaging experiences, partnering with Product and Design on A/B experiments, success metrics, and rollout.",
      "Developed Apollo GraphQL code-generation plugins for Kotlin that simplify nullability handling and reduce boilerplate in generated API clients.",
      "Modernized [LayoutTest-iOS](https://github.com/linkedin/LayoutTest-iOS), a snapshot-testing library used across LinkedIn and by external developers, with idiomatic Swift APIs that simplify test authoring.",
      "Improved production reliability through crash monitoring, root cause analysis, and issue resolution."
    ]
  },
  {
    title: "Mobile SDE II",
    company: "Comixology (Amazon)",
    period: "Nov 2019 – Jun 2021",
    notes: [
      "Integrated Comixology features and business logic into the Amazon Kindle codebase, designing a Swift framework to enable a Swift-first approach within the existing Objective-C codebase.",
      "Refactored Fastlane release automation so engineers could run releases locally, reducing release time by 30%.",
      "Created a troubleshooting knowledge base adopted by 40+ engineers across three teams.",
      "Interviewed, onboarded, and mentored engineers."
    ]
  },
  {
    title: "Senior Mobile Engineer",
    company: "Zocdoc",
    period: "Sep 2017 – Nov 2019",
    notes: [
      "Led product ideation and implementation of iMessage and Siri integrations.",
      "Owned iOS CI/CD and built modularization tooling, reducing compile time by 21%.",
      "Analyzed startup performance and migrated dependencies to static libraries and Swift Package Manager.",
      "Improved reliability and runtime performance by investigating production crashes and resolving scrolling issues.",
      "Consolidated four app targets into one and refactored the codebase, eliminating ~200 compile-time warnings."
    ]
  },
  {
    title: "Mobile Engineer",
    company: "VenueNext",
    period: "Sep 2015 – Sep 2017",
    notes: [
      "Developed native iOS and Android features for a server-driven UI platform supporting white-label apps for six Fortune 500 customers.",
      "Built CI/CD pipelines for ~18 enterprise and App Store apps across iOS and Android, reducing build times by 45% per platform.",
      "Collaborated with Product, Design, and an offshore engineering team on feature development, roadmap priorities, and cross-time-zone delivery."
    ]
  },
  {
    title: "Associate Software Engineer",
    company: "Pearson",
    period: "Sep 2013 – Sep 2015",
    notes: [
      "Collaborated with 35+ engineers across multiple teams to develop cross-platform mobile applications using Xamarin.",
      "Served as team lead for support and feature teams, coordinating delivery of new functionality and production fixes.",
      "Implemented cross-platform conflict resolution for user content synchronization across native iOS and Xamarin."
    ]
  },
  {
    title: "Senior Expert of Architecture and Infrastructures",
    company: "Chargoon",
    period: "Feb 2008 – Jun 2011",
    notes: [
      "Developed full-stack enterprise applications and system integrations using .NET, SQL Server, and Windows Communication Foundation (WCF)."
    ]
  }
];

export const resumeSkillGroups = [
  { label: "Languages", skills: ["Swift", "Objective-C", "Kotlin", "Java", "JavaScript", "TypeScript", "SQL"] },
  {
    label: "Mobile & Architecture",
    skills: ["iOS", "Android", "SwiftUI", "UIKit", "Swift Concurrency", "React Native", "Server-Driven UI (SDUI)", "SDK Development", "Modular Architecture", "Swift Package Manager", "Runtime Performance Optimization"]
  },
  {
    label: "AI Engineering",
    skills: ["LLM Integration", "AI Agents", "Model Context Protocol (MCP)", "Agentic Workflows", "Spec-Driven Development", "Claude Code", "Windsurf"]
  },
  {
    label: "Developer Productivity & Testing",
    skills: ["CI/CD", "Build & Release Automation", "Code Generation", "Compiler Plugins", "GitHub Actions", "CircleCI", "Bitrise", "Xcode Cloud", "Fastlane", "XCTest", "XCUITest", "Espresso", "Snapshot Testing", "UI Automation", "API Mocking", "Crash Diagnostics"]
  },
  { label: "Backend & Cloud", skills: ["gRPC", "GraphQL", "REST", "Vapor", "Firebase", "Google Cloud", "AWS"] }
];

export const resumeEducation = [
  { school: "University of Texas at San Antonio", degree: "M.S. in Computer Science, Software Engineering", year: 2013 },
  { school: "Islamic Azad University, Tehran North Branch", degree: "B.S. in Computer Engineering", year: 2011 }
];

export const siteCopy = {
  navigation: [
    { to: "/", label: "Home" },
    { to: "/blogs", label: "Writing" },
    { to: "/talks", label: "Talks" },
    { to: "/resume", label: "Resume" }
  ],
  home: {
    eyebrow: "Staff mobile engineer & founder",
    headline: "Building software.",
    headlineAccent: "Sharing what works.",
    introduction: "I’m Mani, a staff-level iOS engineer and founder. I build mobile products, lead teams, and share what I learn along the way.",
    writingLabel: "Explore the writing",
    contactLabel: "Get in touch",
    writingTitle: "Recent writing",
    writingDescription: "Practical ideas on testing, architecture, and the craft of building software.",
    aboutTitle: "About",
    aboutDescription: "12+ years building mobile applications at LinkedIn, Amazon, and other technology companies. My work spans native iOS architecture, consumer apps, performance optimization, and full-stack development. Today I lead a mobile team at Capital One and build developer tools through Arjang Consulting.",
    aboutLink: "More about my work",
    currentTitle: "Currently",
    current: [
      { title: "Leading mobile at Capital One", description: "Building products and helping a team do its best work.", to: "/resume" },
      { title: "Building Arjang Consulting", description: "Developer tools, test automation, and open source.", url: "https://arjang.consulting" }
    ],
    talksTitle: "Recent talks",
    talksDescription: "Talks and conversations with the developer community.",
    allPosts: "All writing",
    allTalks: "All talks"
  },
  writing: {
    eyebrow: "The notebook",
    title: "Writing",
    description: "Notes on mobile engineering, reliable tests, and tools that make the everyday work a little better.",
    searchLabel: "Search articles",
    searchPlaceholder: "Search a title or topic…",
    allTopics: "All topics",
    emptyTitle: "No articles found.",
    emptyDescription: "Try another search or explore all topics.",
    resetLabel: "Clear filters",
    emptyArchive: "New writing is on the way."
  },
  speaking: {
    eyebrow: "On stage & in conversation",
    title: "Talks",
    description: "Sharing what I’ve learned about building better mobile software, one conversation at a time."
  },
  resume: {
    eyebrow: "The work so far",
    description: profile.shortBio,
    sections: ["Experience", "Projects", "Community", "Skills", "Education"]
  },
  footer: {
    eyebrow: "Keep the conversation going",
    title: "Have something in mind?",
    contactLabel: "Say hello",
    note: "Built with care. Shared with curiosity."
  }
};
