import { ReviewInput } from "@/lib/gemini";
import { ResumeReview } from "@/lib/schemas";
import { BASE_MOCK_REVIEW } from "@/lib/base-mock-review";

export function getDeterministicMockReview(input: ReviewInput): ResumeReview {
  const text = input.resumeText.toLowerCase();
  const wordCount = input.wordCount;
  const hasJd = Boolean(input.jobDescription && input.jobDescription.trim());

  // Detect whether resume is weak, average, or strong
  const isWeak =
    wordCount < 100 ||
    text.includes("student intern") ||
    text.includes("objective: get any job") ||
    text.includes("fast learner seeking an entry level role") ||
    (text.includes("duties included") && !text.includes("improved"));

  const isStrong =
    text.includes("staff") ||
    text.includes("principal") ||
    text.includes("spearheaded") ||
    text.includes("patents") ||
    (text.includes("increased revenue") && text.includes("45,000+"));

  if (isWeak) {
    return {
      overallScore: 42,
      gradeLabel: "Needs work",
      verdict:
        "This resume presents high risk for technical recruiters. It is structured around generic task lists rather than demonstrated accomplishments, contains zero measurable metrics, and omits critical sections such as detailed project architectures and skills categorizations.",
      scoreBreakdown: {
        atsCompatibility: {
          score: 55,
          explanation:
            "Missing standard technical category tags and has sparse text density which triggers low ATS relevancy rankings.",
        },
        contentQuality: {
          score: 38,
          explanation:
            "Bullets read like passive job descriptions rather than contributions.",
        },
        impactAndQuantification: {
          score: 15,
          explanation:
            "0 out of all bullets analyzed contain quantitative metrics, financial impact, or user scale.",
        },
        clarityAndConciseness: {
          score: 60,
          explanation:
            "Content is short, but lacks substantive depth or clear context.",
        },
        formattingAndLayout: {
          score: 58,
          explanation:
            "Under-fills the page leaving excessive empty whitespace.",
        },
        grammarAndSpelling: {
          score: 82,
          explanation:
            "Basic spelling is adequate, but phrasing is repetitive.",
        },
        keywordRelevance: {
          score: 35,
          explanation:
            "Misses over 70% of core role keywords, frameworks, and testing standards.",
        },
        professionalTone: {
          score: 52,
          explanation:
            "Uses obsolete phrases like 'References available upon request' and 'Looking for an entry level position'.",
        },
        sectionCompleteness: {
          score: 45,
          explanation:
            "Projects and technical skills are either absent or unelaborated.",
        },
        roleSeniorityFit: {
          score: 30,
          explanation:
            "Does not substantiate capabilities beyond beginner contributor level.",
        },
      },
      topPriorityFixes: [
        {
          rank: 1,
          title: "Add Concrete Quantifiable Metrics",
          impact: "High",
          section: "Experience",
          issue: "No bullet includes measurable outcomes or business impact.",
          concreteFix:
            "Use the Google XYZ formula: 'Accomplished [X] as measured by [Y%] by doing [Z]'.",
        },
        {
          rank: 2,
          title: "Eliminate Passive Responsibility Language",
          impact: "High",
          section: "Experience",
          issue: "Bullets start with 'Helped with' and 'Responsible for duties'.",
          concreteFix: "Start every line with an active, high-impact verb.",
        },
        {
          rank: 3,
          title: "Build a Dedicated Technical Projects Section",
          impact: "High",
          section: "Projects",
          issue: "No portfolio or deployed projects demonstrated.",
          concreteFix:
            "Include 2 substantial production-grade applications with GitHub links.",
        },
        {
          rank: 4,
          title: "Remove Obsolete Resume Clichés",
          impact: "Medium",
          section: "Summary / Footer",
          issue: "Uses generic filler like 'hard-working self-starter'.",
          concreteFix:
            "Replace filler with specific tools, frameworks, and domain expertise.",
        },
        {
          rank: 5,
          title: "Structure Technical Skills by Sub-domain",
          impact: "Medium",
          section: "Skills",
          issue: "Skills are listed in an undifferentiated string.",
          concreteFix:
            "Categorize into Languages, Frameworks, Developer Tooling, and Databases.",
        },
      ],
      strengths: [
        {
          title: "Foundation in Modern Languages",
          explanation: "Candidate has baseline exposure to JavaScript or HTML.",
          quotedExample: "HTML, CSS, JavaScript basics",
        },
      ],
      sectionAnalysis: {
        sections: [
          {
            sectionName: "Contact Info",
            present: true,
            score: 75,
            whatsGood: ["Email and phone number are present"],
            whatsWrong: ["Missing LinkedIn and GitHub profiles"],
            suggestedImprovements: ["Add portfolio and public code links"],
          },
          {
            sectionName: "Summary / Objective",
            present: true,
            score: 40,
            whatsGood: ["Brief"],
            whatsWrong: ["Candidate-focused rather than employer-focused"],
            suggestedImprovements: ["Rewrite to highlight technical competencies"],
          },
          {
            sectionName: "Experience",
            present: true,
            score: 35,
            whatsGood: ["Chronological"],
            whatsWrong: ["No quantification or technical depth"],
            suggestedImprovements: ["Describe architectural complexity"],
          },
          {
            sectionName: "Education",
            present: true,
            score: 80,
            whatsGood: ["Institution and degree clearly shown"],
            whatsWrong: ["Missing coursework details"],
            suggestedImprovements: ["Add relevant core CS courses"],
          },
          {
            sectionName: "Skills",
            present: true,
            score: 45,
            whatsGood: ["Lists baseline tools"],
            whatsWrong: ["Uncategorized and sparse"],
            suggestedImprovements: ["Group by domain"],
          },
          {
            sectionName: "Projects",
            present: false,
            score: 0,
            whatsGood: [],
            whatsWrong: ["Section is missing"],
            suggestedImprovements: ["Add at least 2 complete projects"],
          },
          {
            sectionName: "Certifications",
            present: false,
            score: 0,
            whatsGood: [],
            whatsWrong: ["None listed"],
            suggestedImprovements: ["Optional"],
          },
          {
            sectionName: "Achievements",
            present: false,
            score: 0,
            whatsGood: [],
            whatsWrong: ["None listed"],
            suggestedImprovements: ["Add academic or hackathon recognitions"],
          },
        ],
        missingRecommendedSections: [
          {
            sectionName: "Projects",
            whyRecommended: "Crucial for establishing technical credibility.",
            whatToInclude: "Full-stack apps with deployed live URLs.",
          },
        ],
      },
      bulletRewrites: [
        {
          section: "Experience",
          roleOrContext: "Intern / Contributor",
          original: "Responsible for fixing bugs and helping senior developers.",
          improved:
            "Diagnosed and resolved [15+] frontend regression issues across core modules, reducing defect turnaround time by [25%].",
          whyBetter:
            "Quantifies bug volume and turnaround velocity instead of generic 'helping'.",
        },
      ],
      atsAnalysis: {
        compatibilityStatus: "At Risk",
        summary:
          "ATS parsing may flag this resume due to low keyword density and absent technical sections.",
        parsingIssues: [
          {
            issue: "Low technical keyword volume",
            severity: "High",
            fix: "Add specific frameworks and libraries.",
          },
        ],
        formattingChecks: [
          {
            check: "Single column flow",
            status: "Pass",
            detail: "Linear layout parses without column interleaving.",
          },
          {
            check: "Standard Headings",
            status: "Warning",
            detail: "Several expected sections are missing.",
          },
        ],
        standardHeadingsCheck: [
          {
            headingFound: "DUTIES",
            recommendedHeading: "Work Experience",
            status: "Non-standard",
          },
        ],
        fileFormatAdvice: "Use standard text-based PDF or DOCX.",
      },
      keywordAnalysis: {
        matchContext: "Evaluated against entry-to-mid technical roles",
        matchPercentage: 35,
        keywordsFound: ["JavaScript", "HTML", "CSS"],
        keywordsMissing: [
          "TypeScript",
          "React",
          "Next.js",
          "Testing",
          "CI/CD",
          "Git",
          "Docker",
        ],
        recommendations:
          "Substantially expand your technical tooling stack with in-demand frameworks.",
      },
      languageCheck: {
        grammarAndSpellingErrors: [],
        weakOrOverusedWords: [
          {
            word: "Helped",
            context: "Helped senior developers...",
            alternatives: ["Collaborated with", "Engineered", "Executed"],
          },
        ],
        passiveVoiceInstances: [
          {
            excerpt: "Tasks were assigned by manager",
            activeSuggestion: "Executed priority sprint deliverables",
          },
        ],
        tenseInconsistencies: [],
        buzzwordsAndCliches: [
          {
            phrase: "Hard worker",
            replacement: "Demonstrate via completed deliverables.",
          },
        ],
        actionVerbAnalysis: {
          strongVerbsCount: 1,
          weakVerbsCount: 5,
          summary: "Overwhelmingly passive language.",
          topStrongVerbs: ["Assisted"],
          suggestedPowerVerbs: ["Developed", "Delivered", "Automated"],
        },
      },
      quantificationAudit: {
        totalBulletsAnalyzed: 4,
        bulletsWithMetrics: 0,
        quantificationRate: 0,
        summary: "0% of bullets contain metrics.",
        unquantifiedBullets: [
          {
            bullet: "Worked on customer support tickets and bug fixes.",
            suggestedMetricPrompt:
              "How many tickets per week? What was customer resolution satisfaction score?",
          },
        ],
      },
      formattingAndLength: {
        estimatedPageCount: 1,
        wordCount: wordCount,
        idealLengthAssessment:
          "Too brief. Fails to demonstrate sufficient technical breadth.",
        bulletDensity: "Low density leaving large gaps.",
        whitespaceAndScannability: "Too much blank space.",
        dateConsistency: {
          status: "Consistent",
          details: "Basic dates are consistent.",
        },
        fontAndLayoutObservations: "Sparse content layout.",
        readabilityScore: {
          score: 65,
          gradeLevel: "Grade 8",
          note: "Very plain diction.",
        },
      },
      redFlags: {
        summary: "Contains multiple weak signals for technical hiring managers.",
        flags: [
          {
            flag: "Zero Quantified Accomplishments",
            severity: "High",
            evidence: "All bullet points list duties without outcomes.",
            howToAddress: "Add numbers, percentages, and user counts.",
          },
        ],
      },
      sixSecondScan: {
        firstImpressions: [
          "Sparse resume with minimal commercial engineering evidence",
        ],
        missedOrBuried: ["Candidate's actual technical strengths are unclear"],
        verdict: "High risk of immediate rejection during the 6-second scan.",
      },
      likelyInterviewQuestions: [
        {
          question: "Can you walk me through your largest coding project from scratch?",
          focusArea: "Baseline Technical Competence",
          resumeTrigger: "Resume lacks detail on project architectures.",
          answeringTip: "Focus on technical choices, trade-offs, and lessons learned.",
        },
      ],
      actionChecklist: [
        {
          id: "chk-w-1",
          task: "Add metrics to every single bullet point using the Google XYZ formula",
          priority: "High",
          category: "Content",
          estimatedEffort: "30 min",
        },
        {
          id: "chk-w-2",
          task: "Create a Projects section with 2 deployed web applications",
          priority: "High",
          category: "Projects",
          estimatedEffort: "45 min",
        },
      ],
      jobMatch: hasJd
        ? {
            matchPercentage: 32,
            summary: "Candidate meets fewer than half of the posted prerequisites.",
            requirementsMet: ["Basic programming interest"],
            requirementsMissing: [
              "Production framework experience",
              "Testing & QA",
              "CI/CD & DevOps",
            ],
            tailoringSuggestions: [
              "Acquire and highlight production framework experience.",
            ],
          }
        : null,
    };
  }

  if (isStrong) {
    return {
      overallScore: 94,
      gradeLabel: "Exceptional",
      verdict:
        "An elite, high-conviction engineering profile. Demonstrates clear technical leadership, organizational impact, and high-scale system architecture backed by rigorous metrics across all roles.",
      scoreBreakdown: {
        atsCompatibility: {
          score: 98,
          explanation:
            "Perfect semantic heading structure, optimal keyword distribution, and clean linear layout.",
        },
        contentQuality: {
          score: 95,
          explanation:
            "Compelling STAR framing with high commercial and architectural impact.",
        },
        impactAndQuantification: {
          score: 96,
          explanation:
            "Over 85% of bullets feature measurable business or latency outcomes.",
        },
        clarityAndConciseness: {
          score: 92,
          explanation:
            "High information density with crisp, precise phrasing.",
        },
        formattingAndLayout: {
          score: 94,
          explanation:
            "Flawless visual hierarchy and balanced margins.",
        },
        grammarAndSpelling: {
          score: 99,
          explanation:
            "Impeccable grammar and consistent typography.",
        },
        keywordRelevance: {
          score: 93,
          explanation:
            "Exemplary coverage of modern distributed systems, cloud primitives, and engineering leadership.",
        },
        professionalTone: {
          score: 96,
          explanation:
            "Authoritative, executive engineering voice.",
        },
        sectionCompleteness: {
          score: 95,
          explanation:
            "Comprehensive across Experience, Architecture, Patents, Skills, and Open Source.",
        },
        roleSeniorityFit: {
          score: 96,
          explanation:
            "Unequivocally qualifies for Senior/Staff Engineering loops.",
        },
      },
      topPriorityFixes: [
        {
          rank: 1,
          title: "Highlight Open Source & Architectural RFCs",
          impact: "Low",
          section: "Projects / Leadership",
          issue: "Substantial architectural leadership can be given top billing.",
          concreteFix: "Add links to public RFCs or keynote presentations.",
        },
      ],
      strengths: [
        {
          title: "Scale and Revenue Impact",
          explanation: "Explicitly quantifies multi-million dollar business outcomes.",
          quotedExample: "Increased revenue by $1.8M and authored 3 cloud architecture patents.",
        },
      ],
      sectionAnalysis: {
        sections: [
          {
            sectionName: "Contact Info",
            present: true,
            score: 100,
            whatsGood: ["Clean links and portfolio"],
            whatsWrong: [],
            suggestedImprovements: [],
          },
          {
            sectionName: "Summary / Objective",
            present: true,
            score: 95,
            whatsGood: ["Authoritative hook"],
            whatsWrong: [],
            suggestedImprovements: [],
          },
          {
            sectionName: "Experience",
            present: true,
            score: 96,
            whatsGood: ["Masterclass in quantified impact"],
            whatsWrong: [],
            suggestedImprovements: [],
          },
          {
            sectionName: "Education",
            present: true,
            score: 95,
            whatsGood: ["Top tier engineering degree"],
            whatsWrong: [],
            suggestedImprovements: [],
          },
          {
            sectionName: "Skills",
            present: true,
            score: 94,
            whatsGood: ["Comprehensive modern stack"],
            whatsWrong: [],
            suggestedImprovements: [],
          },
          {
            sectionName: "Projects",
            present: true,
            score: 92,
            whatsGood: ["High-impact open source work"],
            whatsWrong: [],
            suggestedImprovements: [],
          },
          {
            sectionName: "Certifications",
            present: true,
            score: 95,
            whatsGood: ["AWS Solutions Architect Professional"],
            whatsWrong: [],
            suggestedImprovements: [],
          },
          {
            sectionName: "Achievements",
            present: true,
            score: 96,
            whatsGood: ["Patents and top conference papers"],
            whatsWrong: [],
            suggestedImprovements: [],
          },
        ],
        missingRecommendedSections: [],
      },
      bulletRewrites: [
        {
          section: "Experience",
          roleOrContext: "Staff Engineer",
          original: "Maintained cloud infrastructure for global customer base.",
          improved:
            "Architected multi-region Kubernetes infrastructure spanning [3 cloud providers], cutting annual compute expenditures by [$1.8M] while sustaining [99.999%] uptime.",
          whyBetter: "Brings financial and architectural scale to the forefront.",
        },
      ],
      atsAnalysis: {
        compatibilityStatus: "Pass",
        summary: "Flawless parsing across all major ATS platforms.",
        parsingIssues: [],
        formattingChecks: [
          {
            check: "Structure & Parsing",
            status: "Pass",
            detail: "Industry standard layout flow.",
          },
        ],
        standardHeadingsCheck: [
          {
            headingFound: "EXPERIENCE",
            recommendedHeading: "Work Experience",
            status: "Standard",
          },
        ],
        fileFormatAdvice: "Ready for immediate enterprise submission.",
      },
      keywordAnalysis: {
        matchContext: "Evaluated against Senior / Staff Engineering profiles",
        matchPercentage: 94,
        keywordsFound: [
          "Distributed Systems",
          "Kubernetes",
          "TypeScript",
          "Next.js",
          "GraphQL",
          "Observability",
          "System Architecture",
        ],
        keywordsMissing: ["Rust"],
        recommendations: "Keyword coverage is exceptional.",
      },
      languageCheck: {
        grammarAndSpellingErrors: [],
        weakOrOverusedWords: [],
        passiveVoiceInstances: [],
        tenseInconsistencies: [],
        buzzwordsAndCliches: [],
        actionVerbAnalysis: {
          strongVerbsCount: 14,
          weakVerbsCount: 0,
          summary: "Masterful command of active leadership verbs.",
          topStrongVerbs: [
            "Architected",
            "Spearheaded",
            "Pioneered",
            "Accelerated",
          ],
          suggestedPowerVerbs: ["Orchestrated"],
        },
      },
      quantificationAudit: {
        totalBulletsAnalyzed: 12,
        bulletsWithMetrics: 11,
        quantificationRate: 92,
        summary: "92% quantification rate places this resume in the top 1% of applicants.",
        unquantifiedBullets: [],
      },
      formattingAndLength: {
        estimatedPageCount: 2,
        wordCount: wordCount,
        idealLengthAssessment: "Ideal 2-page length for 8+ years of engineering leadership.",
        bulletDensity: "Balanced spacing and high signal density.",
        whitespaceAndScannability: "Exceptional skimmability.",
        dateConsistency: {
          status: "Consistent",
          details: "All dates follow uniform notation.",
        },
        fontAndLayoutObservations: "Executive-grade layout.",
        readabilityScore: {
          score: 92,
          gradeLevel: "Grade 11",
          note: "Authoritative and precise.",
        },
      },
      redFlags: {
        summary: "Zero red flags detected.",
        flags: [],
      },
      sixSecondScan: {
        firstImpressions: [
          "High-impact Staff / Lead Engineer with proven business scale",
          "Proven track record cutting millions in infrastructure costs",
        ],
        missedOrBuried: [],
        verdict: "Immediate fast-track to hiring manager loop.",
      },
      likelyInterviewQuestions: [
        {
          question:
            "How did you design for multi-region failover when scaling to 1.2M QPS?",
          focusArea: "Distributed Systems Architecture",
          resumeTrigger: "Claimed 1.2M QPS multi-region uptime.",
          answeringTip:
            "Explain consensus protocols, partition tolerance, and cache invalidation strategies.",
        },
      ],
      actionChecklist: [
        {
          id: "chk-s-1",
          task: "Review formatting consistency before final export",
          priority: "Low",
          category: "Polish",
          estimatedEffort: "5 min",
        },
      ],
      jobMatch: hasJd
        ? {
            matchPercentage: 95,
            summary: "Candidate exceeds all listed qualifications for the role.",
            requirementsMet: [
              "Technical leadership and mentoring",
              "Production scale architecture",
              "Observability and automated testing",
            ],
            requirementsMissing: [],
            tailoringSuggestions: [
              "Emphasize your direct experience leading cross-functional roadmaps.",
            ],
          }
        : null,
    };
  }

  // Otherwise return standard calibrated review (average/solid profile)
  const base = { ...BASE_MOCK_REVIEW };
  base.jobMatch = hasJd ? BASE_MOCK_REVIEW.jobMatch : null;
  return base;
}
