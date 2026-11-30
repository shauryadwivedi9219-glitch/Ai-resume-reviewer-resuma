import { ResumeReview } from "@/lib/schemas";

export const BASE_MOCK_REVIEW: ResumeReview = {
  overallScore: 78,
  gradeLabel: "Solid",
  verdict:
    "Alexander Chen shows strong technical foundations with React, TypeScript, and Next.js, but his resume is currently written as a job duty checklist rather than an achievement showcase. By quantifying team and business impact in his recent Nimbus Cloud role and replacing passive phrasing ('Helped migrate', 'Responsible for') with assertive ownership verbs, this resume can easily convert into senior-level interview loops.",
  scoreBreakdown: {
    atsCompatibility: {
      score: 92,
      explanation:
        "Standard headings, linear single-column layout, and direct contact info parse cleanly without ATS layout corruption.",
    },
    contentQuality: {
      score: 74,
      explanation:
        "Work experience reflects relevant modern web tech, but bullet points are brief and omit architectural challenges or measurable outcomes.",
    },
    impactAndQuantification: {
      score: 62,
      explanation:
        "Only 2 of 10 bullets contain quantitative metrics (28% bundle reduction and 14% conversion bump at BrightPath). Nimbus Cloud experience has zero numbers.",
    },
    clarityAndConciseness: {
      score: 82,
      explanation:
        "Bullet statements are concise and readable, though several entries end prematurely without stating business results.",
    },
    formattingAndLayout: {
      score: 88,
      explanation:
        "Clean structure, consistent indentation, and distinct section breaks make visual scanning straightforward.",
    },
    grammarAndSpelling: {
      score: 95,
      explanation:
        "No spelling errors detected. Minor punctuation inconsistency with date dashes (en-dash vs hyphen).",
    },
    keywordRelevance: {
      score: 84,
      explanation:
        "Matches primary frontend keywords (React, Next.js, TypeScript, Tailwind CSS), but misses testing tooling (Vitest/Playwright), observability, and Core Web Vitals.",
    },
    professionalTone: {
      score: 85,
      explanation:
        "Maintains a professional voice; summary includes slight clichés ('results-driven', 'team player') that should be replaced with concrete specializations.",
    },
    sectionCompleteness: {
      score: 80,
      explanation:
        "Covers Contact, Summary, Experience, Education, Skills, and Projects. Missing dedicated Certifications or quantified Achievements section.",
    },
    roleSeniorityFit: {
      score: 68,
      explanation:
        "Candidate is targeting Senior Frontend Engineer, but bullet points describe mid-level contributor tasks rather than technical leadership, architecture, and mentoring scale.",
    },
  },
  topPriorityFixes: [
    {
      rank: 1,
      title: "Quantify Nimbus Cloud Experience",
      impact: "High",
      section: "Experience",
      issue:
        "Current bullets at Nimbus lack all scale and business impact (user count, latency drops, ARR).",
      concreteFix:
        "Specify the scale of enterprise dashboards (e.g. 'serving 45k+ active daily users') and measure the Next.js migration impact (e.g. 'cut LCP by 35%').",
    },
    {
      rank: 2,
      title: "Eliminate Passive Responsibility Language",
      impact: "High",
      section: "Experience",
      issue:
        "Started bullets with 'Responsible for developing' and 'Helped migrate'.",
      concreteFix:
        "Replace with assertive power verbs like 'Architected', 'Spearheaded', 'Engineered', and 'Migrated'.",
    },
    {
      rank: 3,
      title: "Add Frontend Observability & Testing Keywords",
      impact: "Medium",
      section: "Skills & Experience",
      issue:
        "Senior frontend postings require automated testing (E2E) and monitoring which are currently omitted.",
      concreteFix:
        "Highlight testing frameworks (Playwright/Cypress/Vitest) and observability tooling (Sentry, Datadog, Web Vitals).",
    },
    {
      rank: 4,
      title: "Refactor Summary to Remove Generic Buzzwords",
      impact: "Medium",
      section: "Summary",
      issue:
        "Uses 'Results-driven software engineer' and 'passionate team player' which waste valuable top-of-fold attention.",
      concreteFix:
        "Rewrite into a 2-line technical hook highlighting 4 years specialized in React/TypeScript performance and design systems.",
    },
    {
      rank: 5,
      title: "Expand on Engineering Leadership & Mentorship",
      impact: "Low",
      section: "Experience",
      issue:
        "Mentoring two junior engineers is listed as an afterthought without detailing the outcome.",
      concreteFix:
        "Specify: 'Mentored 2 junior engineers through code reviews and bi-weekly pairings, accelerating time-to-first-PR by 3 weeks.'",
    },
  ],
  strengths: [
    {
      title: "Quantified Storefront Conversion Win",
      explanation:
        "Explicitly states both the integration scope and commercial result for the business.",
      quotedExample:
        "Integrated Stripe checkout for three client e-commerce storefronts, increasing conversion rates by 14%.",
    },
    {
      title: "Performance Optimization Metric",
      explanation:
        "Demonstrates technical awareness of frontend performance profiling and assets.",
      quotedExample:
        "Improved page load speed by optimizing images and reducing bundle size by 28%.",
    },
    {
      title: "Modern In-Demand Technology Stack",
      explanation:
        "Skillset aligns cleanly with current enterprise tech requirements.",
      quotedExample:
        "Languages: TypeScript, JavaScript, Python, HTML, CSS, SQL | Frameworks: React, Next.js, Node.js",
    },
  ],
  sectionAnalysis: {
    sections: [
      {
        sectionName: "Contact Info",
        present: true,
        score: 95,
        whatsGood: [
          "Includes clean email, phone, location, LinkedIn, and GitHub links",
          "No excessive home address details",
        ],
        whatsWrong: [
          "Ensure LinkedIn and GitHub handles are clickable hyperlinks in final PDF exports",
        ],
        suggestedImprovements: [
          "Include a personal portfolio domain if available",
        ],
      },
      {
        sectionName: "Summary / Objective",
        present: true,
        score: 65,
        whatsGood: [
          "Clearly states 4 years of experience and desired target role",
        ],
        whatsWrong: [
          "Relies on filler adjectives ('results-driven', 'passionate')",
          "Lacks specific technical domains or domain expertise",
        ],
        suggestedImprovements: [
          "Replace generic phrases with concrete technical competencies (e.g. Core Web Vitals, Design Systems, TypeScript Architecture)",
        ],
      },
      {
        sectionName: "Experience",
        present: true,
        score: 72,
        whatsGood: [
          "Clear chronological order and job titles",
          "Mentions modern React and Next.js App Router",
        ],
        whatsWrong: [
          "Current Nimbus role is unquantified",
          "Passive verbs like 'Helped' and 'Responsible for'",
        ],
        suggestedImprovements: [
          "Use STAR/XYZ bullet formats across all roles",
          "Elevate individual contributions to senior scope",
        ],
      },
      {
        sectionName: "Education",
        present: true,
        score: 90,
        whatsGood: [
          "Legitimate accredited CS degree from UC Davis",
          "Strong GPA (3.6/4.0) included",
        ],
        whatsWrong: [
          "At 4 years of experience, GPA is no longer strictly necessary",
        ],
        suggestedImprovements: [
          "Move Education below Experience to prioritize production work history",
        ],
      },
      {
        sectionName: "Skills",
        present: true,
        score: 85,
        whatsGood: [
          "Categorized cleanly into Languages, Frameworks, and Tools",
        ],
        whatsWrong: [
          "Missing modern testing libraries (Playwright/Vitest) and CI/CD tools",
        ],
        suggestedImprovements: [
          "Add state management, testing, and observability tooling",
        ],
      },
      {
        sectionName: "Projects",
        present: true,
        score: 70,
        whatsGood: [
          "TaskFlow Kanban demonstrates full-stack React and Postgres capability",
        ],
        whatsWrong: [
          "Only 2 brief bullets with no live URL or GitHub repo link",
        ],
        suggestedImprovements: [
          "Add clickable demo link and describe technical challenges (e.g. optimistic concurrency, drag-and-drop state sync)",
        ],
      },
      {
        sectionName: "Certifications",
        present: false,
        score: 0,
        whatsGood: [],
        whatsWrong: [
          "No certifications listed; optional for senior engineers but helpful for cloud platforms",
        ],
        suggestedImprovements: [
          "Add AWS Certified Cloud Practitioner or Meta Frontend Specialization if attained",
        ],
      },
      {
        sectionName: "Achievements",
        present: false,
        score: 0,
        whatsGood: [],
        whatsWrong: [
          "Key recognitions or hackathon wins are omitted",
        ],
        suggestedImprovements: [
          "Highlight internal hackathon wins, top open source contributions, or standout performance awards",
        ],
      },
    ],
    missingRecommendedSections: [
      {
        sectionName: "Certifications & Professional Development",
        whyRecommended:
          "Demonstrates continuous learning and cloud/platform credibility.",
        whatToInclude:
          "AWS Certified Developer, Google Cloud Engineer, or relevant security/accessibility badges.",
      },
    ],
  },
  bulletRewrites: [
    {
      section: "Experience (Nimbus Cloud)",
      roleOrContext: "Software Engineer — Next.js Migration",
      original:
        "Helped migrate legacy pages to Next.js App Router which improved performance and developer experience.",
      improved:
        "Co-architected the incremental migration of 14 core dashboard routes to Next.js App Router, cutting Largest Contentful Paint (LCP) by [35%] and accelerating CI build cycles by [20%].",
      whyBetter:
        "Eliminates passive 'Helped migrate', specifies the exact scope (14 routes), and quantifies performance and developer efficiency gains.",
    },
    {
      section: "Experience (Nimbus Cloud)",
      roleOrContext: "Software Engineer — Billing Features",
      original:
        "Worked closely with product managers and designers to implement new billing features and onboarding flows.",
      improved:
        "Engineered self-serve enterprise billing tier and onboarding workflows using React and TypeScript, driving an estimated [$X00K] in annual recurring upgrades and reducing customer drop-off by [18%].",
      whyBetter:
        "Replaces collaborative filler ('Worked closely') with ownership language ('Engineered') and links technical deliverables directly to revenue and churn reduction.",
    },
    {
      section: "Experience (Nimbus Cloud)",
      roleOrContext: "Software Engineer — Dashboard Maintenance",
      original:
        "Responsible for developing and maintaining React and TypeScript dashboards used by enterprise customers.",
      improved:
        "Developed and maintained mission-critical React/TypeScript analytics dashboards delivering real-time telemetry to [40,000+] enterprise users across [50+] Fortune 500 accounts.",
      whyBetter:
        "Removes bureaucratic 'Responsible for' phrasing and immediately conveys system scale to the recruiter.",
    },
    {
      section: "Experience (Nimbus Cloud)",
      roleOrContext: "Software Engineer — Testing & Reliability",
      original:
        "Fixed various bugs in the API layer and wrote unit tests for critical components.",
      improved:
        "Expanded Jest/Vitest unit and integration test coverage from [45%] to [82%] across core authentication and billing modules, eliminating [90%] of recurring regression tickets.",
      whyBetter:
        "Turns vague bug fixing into a measurable quality assurance standard with quantifiable test coverage.",
    },
    {
      section: "Experience (Nimbus Cloud)",
      roleOrContext: "Software Engineer — Mentorship",
      original: "Mentored two junior engineers during onboarding.",
      improved:
        "Mentored and paired with 2 associate engineers on codebase conventions, TypeScript patterns, and PR reviews, decreasing onboarding time-to-first-feature from [4 weeks to 10 days].",
      whyBetter:
        "Demonstrates senior-level leadership and measurable impact on team velocity.",
    },
  ],
  atsAnalysis: {
    compatibilityStatus: "Pass",
    summary:
      "Your resume passes standard ATS parsing filters. It uses clean chronological headings, linear layout flow, and avoids multi-column table traps that scramble text order in legacy ATS parsers.",
    parsingIssues: [
      {
        issue: "Non-standard date separators",
        severity: "Low",
        fix: "Standardize on en-dashes with spaces: 'Jun 2021 – Feb 2023'.",
      },
    ],
    formattingChecks: [
      {
        check: "Single-column linear flow",
        status: "Pass",
        detail: "No multi-column divs or sidebars that could scramble parser reading order.",
      },
      {
        check: "Standard Heading Names",
        status: "Pass",
        detail: "Standard headings (SUMMARY, EXPERIENCE, EDUCATION, SKILLS, PROJECTS) are easily detected by ATS parsers.",
      },
      {
        check: "Graphics, Tables & Icons",
        status: "Pass",
        detail: "No problematic vector icons, progress bars, or graphic ratings detected.",
      },
      {
        check: "Font & Unicode Encoding",
        status: "Pass",
        detail: "Clean standard Unicode text extractable via pdf-parse and mammoth.",
      },
    ],
    standardHeadingsCheck: [
      {
        headingFound: "SUMMARY",
        recommendedHeading: "Professional Summary",
        status: "Standard",
      },
      {
        headingFound: "EXPERIENCE",
        recommendedHeading: "Work Experience",
        status: "Standard",
      },
      {
        headingFound: "EDUCATION",
        recommendedHeading: "Education",
        status: "Standard",
      },
      {
        headingFound: "SKILLS",
        recommendedHeading: "Technical Skills",
        status: "Standard",
      },
      {
        headingFound: "PROJECTS",
        recommendedHeading: "Projects",
        status: "Standard",
      },
    ],
    fileFormatAdvice:
      "Submit as a text-based PDF or .docx. Always verify your PDF text is selectable with Ctrl+A before applying.",
  },
  keywordAnalysis: {
    matchContext: "Evaluated against Senior Frontend Engineer role and job posting requirements",
    matchPercentage: 81,
    keywordsFound: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "REST APIs",
      "Jest",
      "Git",
      "Docker",
      "Mentoring",
      "Performance",
    ],
    keywordsMissing: [
      "Core Web Vitals",
      "Playwright / Vitest",
      "Design Systems / WCAG AA",
      "Observability (Sentry / Datadog)",
      "GraphQL",
      "CI/CD Pipelines",
    ],
    recommendations:
      "Integrate missing testing (Playwright/Vitest), web performance metrics (LCP/CLS), and accessibility standards into your Nimbus Cloud bullet points.",
  },
  languageCheck: {
    grammarAndSpellingErrors: [],
    weakOrOverusedWords: [
      {
        word: "Helped",
        context: "Helped migrate legacy pages...",
        alternatives: ["Co-led", "Spearheaded", "Engineered", "Executed"],
      },
      {
        word: "Responsible for",
        context: "Responsible for developing and maintaining...",
        alternatives: ["Developed", "Maintained", "Architected", "Delivered"],
      },
      {
        word: "Worked closely with",
        context: "Worked closely with product managers...",
        alternatives: ["Partnered cross-functionally with", "Collaborated with"],
      },
    ],
    passiveVoiceInstances: [
      {
        excerpt: "dashboards used by enterprise customers",
        activeSuggestion: "dashboards delivering real-time analytics to 40k+ enterprise users",
      },
    ],
    tenseInconsistencies: [
      {
        excerpt: "Mar 2023 – Present uses both past and present tense",
        issue: "Current position mixes present tense ('maintaining') and past tense ('Fixed', 'Mentored')",
        correction:
          "Use present tense for ongoing initiatives ('Lead', 'Maintain') and past tense only for completed projects ('Delivered', 'Migrated').",
      },
    ],
    buzzwordsAndCliches: [
      {
        phrase: "Results-driven software engineer",
        replacement:
          "Replace with specific expertise: 'Senior Frontend Engineer specializing in high-throughput React/Next.js architectures'",
      },
      {
        phrase: "Team player",
        replacement:
          "Demonstrate collaboration with specific mentorship and cross-functional design system workflows.",
      },
    ],
    actionVerbAnalysis: {
      strongVerbsCount: 4,
      weakVerbsCount: 6,
      summary:
        "The resume currently relies on passive duty descriptors ('Responsible for', 'Helped', 'Worked closely'). Upgrading these to high-ownership power verbs will dramatically improve recruiter impact.",
      topStrongVerbs: ["Built", "Improved", "Integrated", "Mentored"],
      suggestedPowerVerbs: [
        "Architected",
        "Spearheaded",
        "Accelerated",
        "Standardized",
        "Automated",
      ],
    },
  },
  quantificationAudit: {
    totalBulletsAnalyzed: 10,
    bulletsWithMetrics: 2,
    quantificationRate: 20,
    summary:
      "Only 20% of your experience bullets contain quantifiable numbers. Standout engineering resumes maintain a 60–80% quantification rate using the Google XYZ formula: 'Accomplished [X] as measured by [Y] by doing [Z]'.",
    unquantifiedBullets: [
      {
        bullet: "Responsible for developing and maintaining React and TypeScript dashboards used by enterprise customers.",
        suggestedMetricPrompt:
          "How many active users or enterprise accounts rely on these dashboards? What was the uptime or request volume?",
      },
      {
        bullet: "Helped migrate legacy pages to Next.js App Router which improved performance and developer experience.",
        suggestedMetricPrompt:
          "What percentage did LCP or page load time drop? How much faster were CI build times?",
      },
      {
        bullet: "Worked closely with product managers and designers to implement new billing features and onboarding flows.",
        suggestedMetricPrompt:
          "What was the conversion improvement, sign-up lift, or revenue increase tied to the new billing flows?",
      },
      {
        bullet: "Fixed various bugs in the API layer and wrote unit tests for critical components.",
        suggestedMetricPrompt:
          "What was the resulting test coverage percentage increase or regression rate decrease?",
      },
    ],
  },
  formattingAndLength: {
    estimatedPageCount: 1,
    wordCount: 268,
    idealLengthAssessment:
      "1 page is the ideal length for 4 years of experience. Content fits neatly without unnecessary overflow.",
    bulletDensity:
      "Appropriate density (3–5 bullets per role). Leaves sufficient breathing room for the 6-second scan.",
    whitespaceAndScannability:
      "Strong vertical hierarchy and section margins allow effortless skimmability.",
    dateConsistency: {
      status: "Minor Issues",
      details:
        "Mixes month abbreviations ('Mar 2023', 'Jun 2021') with full month names ('August 2020') and inconsistent date hyphens vs en-dashes.",
    },
    fontAndLayoutObservations:
      "Clean standard sans-serif layout. All text extracts reliably.",
    readabilityScore: {
      score: 86,
      gradeLevel: "Grade 10–11",
      note: "Clear, direct, and accessible to non-technical recruiters while retaining engineering precision.",
    },
  },
  redFlags: {
    summary:
      "No critical red flags detected. The 7-month gap between August 2020 (internship end) and June 2021 (graduation) is standard for full-time students finishing degrees.",
    flags: [
      {
        flag: "Unquantified Current Role",
        severity: "Medium",
        evidence:
          "Candidate's most senior position at Nimbus Cloud has 0 numerical metrics, whereas earlier junior roles have 2.",
        howToAddress:
          "Prioritize business and team metrics in your most recent Nimbus Cloud position.",
      },
    ],
  },
  sixSecondScan: {
    firstImpressions: [
      "Software Engineer with 4 years React/TypeScript experience",
      "UC Davis CS Graduate with solid 3.6 GPA",
      "Promoted/progressed from Intern to Junior Developer to Software Engineer",
    ],
    missedOrBuried: [
      "Mentorship capability is buried at the bottom of the Nimbus section",
      "Next.js App Router migration experience is phrased passively as 'Helped'",
    ],
    verdict:
      "A recruiter will quickly see you are a solid mid-level React engineer, but will need to see quantified senior leadership signals before routing to Senior Engineer loops.",
  },
  likelyInterviewQuestions: [
    {
      question:
        "Can you walk me through your migration from legacy React to Next.js App Router at Nimbus? What technical challenges did you face with Server Components and caching?",
      focusArea: "Architecture & Next.js Internals",
      resumeTrigger:
        "Claimed: 'Helped migrate legacy pages to Next.js App Router which improved performance'.",
      answeringTip:
        "Focus on architecture: streaming SSR, client/server boundary separation, route handlers, and measurable LCP gains.",
    },
    {
      question:
        "How did you optimize images and reduce bundle size by 28% at BrightPath Studio? What tools did you use to profile the application?",
      focusArea: "Web Performance Profiling",
      resumeTrigger:
        "Claimed: 'Improved page load speed by optimizing images and reducing bundle size by 28%'.",
      answeringTip:
        "Discuss webpack/rollup bundle analyzers, dynamic code splitting (React.lazy), tree-shaking, and next/image WebP conversions.",
    },
    {
      question:
        "You integrated Stripe checkout for three storefronts and boosted conversions by 14%. How did you test payment flows and handle webhook failures?",
      focusArea: "API Integration & Reliability",
      resumeTrigger:
        "Claimed: 'Integrated Stripe checkout for three client e-commerce storefronts, increasing conversion rates by 14%'.",
      answeringTip:
        "Highlight idempotent webhook handlers, optimistic UI updates, SCA/3D Secure compliance, and error boundary UX.",
    },
    {
      question:
        "What was your approach to mentoring the two junior engineers at Nimbus Cloud? How do you provide constructive code review feedback?",
      focusArea: "Engineering Leadership & Mentorship",
      resumeTrigger:
        "Claimed: 'Mentored two junior engineers during onboarding'.",
      answeringTip:
        "Use the STAR method: describe paired programming sessions, creating architectural guidelines, and setting clear PR review standards.",
    },
    {
      question:
        "How do you approach automated testing and code quality across a large enterprise codebase?",
      focusArea: "Testing & Code Quality",
      resumeTrigger:
        "Claimed: 'Fixed various bugs in the API layer and wrote unit tests for critical components'.",
      answeringTip:
        "Mention the testing pyramid: unit tests for business logic, integration tests for critical flows, and end-to-end tests with Playwright.",
    },
    {
      question:
        "Tell me about a time you had to balance product feature velocity with technical debt or refactoring.",
      focusArea: "Cross-functional Collaboration",
      resumeTrigger:
        "Claimed: 'Worked closely with product managers and designers to implement new billing features'.",
      answeringTip:
        "Explain how you negotiated tech debt sprints with PMs using latency or error metrics to justify engineering time.",
    },
    {
      question:
        "How does your TaskFlow Kanban App manage real-time board state between multiple concurrent users?",
      focusArea: "Full-Stack System Design",
      resumeTrigger:
        "Projects: 'TaskFlow Kanban App with drag-and-drop boards and real-time updates'.",
      answeringTip:
        "Explain optimistic UI updates, drag-and-drop collision detection, and WebSocket or polling synchronization logic.",
    },
    {
      question:
        "What criteria do you use when deciding whether to adopt a new library or build a custom component in-house?",
      focusArea: "Senior Decision Making",
      resumeTrigger: "Targeting Senior Frontend Engineer role.",
      answeringTip:
        "Discuss bundle size impact, accessibility compliance (ARIA), maintenance overhead, and licensing considerations.",
    },
  ],
  actionChecklist: [
    {
      id: "chk-1",
      task: "Quantify the scale of Nimbus Cloud dashboards (add active users and account volume)",
      priority: "High",
      category: "Impact",
      estimatedEffort: "10 min",
    },
    {
      id: "chk-2",
      task: "Calculate and insert exact performance metrics for the Next.js App Router migration (e.g. LCP % drop)",
      priority: "High",
      category: "Impact",
      estimatedEffort: "15 min",
    },
    {
      id: "chk-3",
      task: "Replace all passive verb openings ('Responsible for', 'Helped') with high-ownership action verbs",
      priority: "High",
      category: "Language",
      estimatedEffort: "10 min",
    },
    {
      id: "chk-4",
      task: "Add testing keywords (Vitest/Jest, Playwright) and observability tooling to Skills section",
      priority: "Medium",
      category: "Keywords",
      estimatedEffort: "5 min",
    },
    {
      id: "chk-5",
      task: "Rewrite Professional Summary to remove 'results-driven' cliché and highlight frontend specializations",
      priority: "Medium",
      category: "Content",
      estimatedEffort: "10 min",
    },
    {
      id: "chk-6",
      task: "Expand the mentorship bullet to include outcome (e.g. 'reduced onboarding time by 3 weeks')",
      priority: "Medium",
      category: "Leadership",
      estimatedEffort: "5 min",
    },
    {
      id: "chk-7",
      task: "Standardize all date ranges to use consistent month abbreviations and en-dashes ('Jun 2021 – Feb 2023')",
      priority: "Low",
      category: "Formatting",
      estimatedEffort: "5 min",
    },
    {
      id: "chk-8",
      task: "Add clickable GitHub and live demo URLs to the TaskFlow Kanban project entry",
      priority: "Low",
      category: "Projects",
      estimatedEffort: "5 min",
    },
  ],
  jobMatch: {
    matchPercentage: 83,
    summary:
      "Strong alignment on primary technologies (React, Next.js App Router, TypeScript, and Tailwind CSS). Gaps primarily stem from unlisted automated E2E testing tooling, design system governance, and explicit Core Web Vitals terminology.",
    requirementsMet: [
      "4+ years of production experience with React and TypeScript",
      "Hands-on Next.js App Router migration and architecture",
      "Track record quantifying frontend performance (28% bundle reduction)",
      "Cross-functional collaboration with Product and Design on user onboarding",
      "Mentorship and pairing with junior engineers",
    ],
    requirementsMissing: [
      "Explicit E2E testing framework experience (Playwright / Cypress)",
      "Core Web Vitals monitoring and frontend observability (Sentry / Datadog)",
      "Design Systems governance and WCAG AA accessibility compliance documentation",
      "GraphQL production API experience",
    ],
    tailoringSuggestions: [
      "In your Next.js migration bullet, mention 'Core Web Vitals (LCP, FID, CLS)' explicitly.",
      "Add a bullet describing WCAG AA accessibility compliance across reusable component libraries.",
      "Highlight CI/CD test automation pipelines and error tracking tooling.",
    ],
  },
};
