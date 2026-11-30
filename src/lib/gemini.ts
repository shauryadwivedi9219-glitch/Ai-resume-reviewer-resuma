import { GoogleGenAI } from "@google/genai";
import {
  ExperienceLevel,
  ResumeReview,
  ResumeReviewSchema,
} from "@/lib/schemas";

export class GeminiReviewError extends Error {
  statusCode: number;

  constructor(message: string, statusCode = 502) {
    super(message);
    this.name = "GeminiReviewError";
    this.statusCode = statusCode;
  }
}

export interface ReviewInput {
  resumeText: string;
  sourceType: "pdf" | "docx" | "text";
  fileName?: string;
  wordCount: number;
  estimatedPageCount: number;
  targetRole?: string;
  experienceLevel?: ExperienceLevel;
  jobDescription?: string;
}

const SYSTEM_PROMPT = `You are a Senior Recruiter and Enterprise ATS Specialist with 15+ years of hiring experience across top technology, finance, product, and consulting organizations.

Your job is to deliver an exhaustive, structured, brutally honest yet deeply constructive critique of the candidate's resume.

NON-NEGOTIABLE RULES:
1. Be hyper-specific. Quote exact lines, phrases, headings, and bullet points from the resume. Never give generic advice like "add more metrics" without pointing to the exact bullet and showing what metric belongs there.
2. Never invent facts, employers, degrees, technologies, or numbers that do not appear in the resume. When rewriting a bullet that lacks metrics, use explicit bracketed placeholders like "[X%]" or "[N users]" and explain what the candidate should fill in.
3. Every score (0-100) must be calibrated realistically (most unpolished resumes score 55-75; 85+ is genuinely standout) and paired with a concrete explanation citing the resume.
4. Every issue identified must include an actionable, concrete fix.
5. Output strictly valid JSON matching the exact schema requested—no markdown fences, no commentary outside JSON.
6. Ensure Section-by-Section analysis covers: Contact Info, Summary/Objective, Experience, Education, Skills, Projects, Certifications, and Achievements (even if missing—mark present: false and explain what to add or whether optional for their level), plus list any additional missingRecommendedSections.
7. Provide 8 to 10 likely interview questions tailored specifically to claims, gaps, or projects in THIS resume.
8. Include every meaningful recommended improvement in actionChecklist with unique ids ("chk-1", "chk-2", ...), grouped by High, Medium, and Low priority.`;

function buildUserPrompt(input: ReviewInput): string {
  const hasJd = Boolean(input.jobDescription && input.jobDescription.trim());

  return `Analyze the following resume and return ONLY a single valid JSON object matching the exact structure below.

CANDIDATE CONTEXT:
- Source Type: ${input.sourceType.toUpperCase()}${input.fileName ? ` (${input.fileName})` : ""}
- Exact Word Count: ${input.wordCount}
- Estimated Page Count: ${input.estimatedPageCount}
- Target Role: ${input.targetRole?.trim() || "Not specified (infer best-fit role from resume)"}
- Experience Level: ${input.experienceLevel || "Not specified (infer from resume)"}
- Job Description Provided: ${hasJd ? "YES" : "NO"}

${
  hasJd
    ? `TARGET JOB DESCRIPTION:\n"""\n${input.jobDescription!.trim()}\n"""\n`
    : ""
}
RESUME TEXT:
"""
${input.resumeText}
"""

REQUIRED JSON SCHEMA (every key is required; respect types strictly):
{
  "overallScore": number (0-100),
  "gradeLabel": string (one of: "Exceptional", "Strong", "Solid", "Needs work", "Critical"),
  "verdict": string (one concise, sharp paragraph summarizing overall readiness and biggest lever),
  "scoreBreakdown": {
    "atsCompatibility": { "score": number (0-100), "explanation": string },
    "contentQuality": { "score": number (0-100), "explanation": string },
    "impactAndQuantification": { "score": number (0-100), "explanation": string },
    "clarityAndConciseness": { "score": number (0-100), "explanation": string },
    "formattingAndLayout": { "score": number (0-100), "explanation": string },
    "grammarAndSpelling": { "score": number (0-100), "explanation": string },
    "keywordRelevance": { "score": number (0-100), "explanation": string },
    "professionalTone": { "score": number (0-100), "explanation": string },
    "sectionCompleteness": { "score": number (0-100), "explanation": string },
    "roleSeniorityFit": { "score": number (0-100), "explanation": string }
  },
  "topPriorityFixes": [
    {
      "rank": number (1-5),
      "title": string,
      "impact": "High" | "Medium" | "Low",
      "section": string,
      "issue": string,
      "concreteFix": string
    }
  ] (exactly 5 ranked fixes),
  "strengths": [
    {
      "title": string,
      "explanation": string,
      "quotedExample": string (verbatim quote from resume)
    }
  ] (3-6 strengths),
  "sectionAnalysis": {
    "sections": [
      {
        "sectionName": string ("Contact Info", "Summary / Objective", "Experience", "Education", "Skills", "Projects", "Certifications", "Achievements"),
        "present": boolean,
        "score": number (0-100),
        "whatsGood": string[],
        "whatsWrong": string[],
        "suggestedImprovements": string[]
      }
    ],
    "missingRecommendedSections": [
      {
        "sectionName": string,
        "whyRecommended": string,
        "whatToInclude": string
      }
    ]
  },
  "bulletRewrites": [
    {
      "section": string,
      "roleOrContext": string,
      "original": string (exact weak bullet from resume),
      "improved": string (rewritten high-impact bullet using XYZ / STAR framing without fabricating facts; use [X%] placeholders where user must supply metric),
      "whyBetter": string
    }
  ] (every weak bullet found, typically 4-10 items),
  "atsAnalysis": {
    "compatibilityStatus": "Pass" | "Fair" | "At Risk",
    "summary": string,
    "parsingIssues": [
      { "issue": string, "severity": "High" | "Medium" | "Low", "fix": string }
    ],
    "formattingChecks": [
      { "check": string (cover tables/columns, graphics/icons, fonts/encoding, headers/footers), "status": "Pass" | "Warning" | "Fail", "detail": string }
    ],
    "standardHeadingsCheck": [
      { "headingFound": string, "recommendedHeading": string, "status": "Standard" | "Non-standard" | "Missing" }
    ],
    "fileFormatAdvice": string
  },
  "keywordAnalysis": {
    "matchContext": string,
    "matchPercentage": number (0-100),
    "keywordsFound": string[],
    "keywordsMissing": string[],
    "recommendations": string
  },
  "languageCheck": {
    "grammarAndSpellingErrors": [
      { "original": string, "correction": string, "explanation": string }
    ],
    "weakOrOverusedWords": [
      { "word": string, "context": string, "alternatives": string[] }
    ],
    "passiveVoiceInstances": [
      { "excerpt": string, "activeSuggestion": string }
    ],
    "tenseInconsistencies": [
      { "excerpt": string, "issue": string, "correction": string }
    ],
    "buzzwordsAndCliches": [
      { "phrase": string, "replacement": string }
    ],
    "actionVerbAnalysis": {
      "strongVerbsCount": number,
      "weakVerbsCount": number,
      "summary": string,
      "topStrongVerbs": string[],
      "suggestedPowerVerbs": string[]
    }
  },
  "quantificationAudit": {
    "totalBulletsAnalyzed": number,
    "bulletsWithMetrics": number,
    "quantificationRate": number (0-100),
    "summary": string,
    "unquantifiedBullets": [
      { "bullet": string, "suggestedMetricPrompt": string }
    ]
  },
  "formattingAndLength": {
    "estimatedPageCount": number (use ${input.estimatedPageCount}),
    "wordCount": number (use ${input.wordCount}),
    "idealLengthAssessment": string,
    "bulletDensity": string,
    "whitespaceAndScannability": string,
    "dateConsistency": {
      "status": "Consistent" | "Minor Issues" | "Inconsistent",
      "details": string
    },
    "fontAndLayoutObservations": string,
    "readabilityScore": {
      "score": number (0-100),
      "gradeLevel": string,
      "note": string
    }
  },
  "redFlags": {
    "summary": string,
    "flags": [
      {
        "flag": string,
        "severity": "High" | "Medium" | "Low",
        "evidence": string,
        "howToAddress": string
      }
    ]
  },
  "sixSecondScan": {
    "firstImpressions": string[] (what a recruiter sees immediately in 6 seconds),
    "missedOrBuried": string[] (important qualifications they would miss or struggle to spot),
    "verdict": string
  },
  "likelyInterviewQuestions": [
    {
      "question": string,
      "focusArea": string,
      "resumeTrigger": string,
      "answeringTip": string
    }
  ] (8-10 tailored questions),
  "actionChecklist": [
    {
      "id": string ("chk-1", "chk-2", ...),
      "task": string,
      "priority": "High" | "Medium" | "Low",
      "category": string,
      "estimatedEffort": string (e.g. "5 min", "15 min")
    }
  ] (10-16 concrete action items covering every key fix),
  "jobMatch": ${
    hasJd
      ? `{
    "matchPercentage": number (0-100),
    "summary": string,
    "requirementsMet": string[],
    "requirementsMissing": string[],
    "tailoringSuggestions": string[]
  }`
      : "null (MUST be null because no job description was provided)"
  }
}`;
}

function stripJsonFences(raw: string): string {
  const trimmed = raw.trim();
  if (trimmed.startsWith("```")) {
    return trimmed
      .replace(/^```(?:json)?\s*/i, "")
      .replace(/\s*```$/, "")
      .trim();
  }
  return trimmed;
}

function tryParseAndValidate(
  rawText: string,
  hasJobDescription: boolean
):
  | { ok: true; data: ResumeReview }
  | { ok: false; errorSummary: string; cleanedText: string } {
  const cleanedText = stripJsonFences(rawText);
  let parsed: unknown;
  try {
    parsed = JSON.parse(cleanedText);
  } catch (err) {
    return {
      ok: false,
      cleanedText,
      errorSummary: `Invalid JSON syntax: ${
        err instanceof Error ? err.message : "Failed to parse JSON"
      }`,
    };
  }

  // Enforce jobMatch nullness consistency if model returned {} instead of null
  if (!hasJobDescription && parsed && typeof parsed === "object") {
    (parsed as Record<string, unknown>).jobMatch = null;
  }

  const result = ResumeReviewSchema.safeParse(parsed);
  if (!result.success) {
    const issues = result.error.issues
      .slice(0, 12)
      .map((i) => `${i.path.join(".") || "root"}: ${i.message}`)
      .join("; ");
    return {
      ok: false,
      cleanedText,
      errorSummary: `Schema validation failed: ${issues}`,
    };
  }

  return { ok: true, data: result.data };
}

function classifyGeminiError(error: unknown): GeminiReviewError {
  if (error instanceof GeminiReviewError) {
    return error;
  }

  const message =
    error instanceof Error ? error.message : "Unknown Gemini API error";
  const lower = message.toLowerCase();

  if (
    lower.includes("api key") ||
    lower.includes("api_key_invalid") ||
    lower.includes("unauthorized") ||
    lower.includes("401")
  ) {
    return new GeminiReviewError(
      "The configured GEMINI_API_KEY was rejected by Google Gemini. Please verify your API key in .env.local.",
      401
    );
  }

  if (lower.includes("429") || lower.includes("quota") || lower.includes("rate")) {
    return new GeminiReviewError(
      "Gemini API rate limit or quota exceeded. Please wait a moment and try again.",
      429
    );
  }

  if (lower.includes("404") || lower.includes("not found")) {
    return new GeminiReviewError(
      "Configured Gemini model was not found. Check GEMINI_MODEL in your environment settings.",
      502
    );
  }

  return new GeminiReviewError(
    "The AI analysis service encountered a temporary error. Please try again in a few seconds.",
    502
  );
}

export async function generateResumeReview(
  input: ReviewInput
): Promise<ResumeReview> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    // If no API key is provided, return rich calibrated mock data so the app runs out-of-the-box locally
    const { getDeterministicMockReview } = await import("@/lib/mock-review");
    return getDeterministicMockReview(input);
  }

  const model = process.env.GEMINI_MODEL?.trim() || "gemini-2.5-flash";
  const ai = new GoogleGenAI({ apiKey });
  const hasJd = Boolean(input.jobDescription && input.jobDescription.trim());
  const userPrompt = buildUserPrompt(input);

  let firstResponseText = "";
  try {
    const response = await ai.models.generateContent({
      model,
      contents: userPrompt,
      config: {
        systemInstruction: SYSTEM_PROMPT,
        responseMimeType: "application/json",
        temperature: 0.25,
      },
    });
    firstResponseText = response.text || "";
  } catch (error) {
    throw classifyGeminiError(error);
  }

  const firstAttempt = tryParseAndValidate(firstResponseText, hasJd);
  if (firstAttempt.ok) {
    return firstAttempt.data;
  }

  // Retry once on malformed JSON or Zod validation failure
  const repairPrompt = `Your previous JSON response failed validation.

VALIDATION ERRORS:
${firstAttempt.errorSummary}

ORIGINAL TASK CONTEXT:
- Exact Word Count: ${input.wordCount}
- Estimated Page Count: ${input.estimatedPageCount}
- Job Description Provided: ${hasJd ? "YES (jobMatch must be a full object)" : "NO (jobMatch must be null)"}

PREVIOUS MALFORMED OUTPUT (truncated if long):
${firstAttempt.cleanedText.slice(0, 14000)}

Fix ALL validation errors and return ONLY the complete, strictly valid JSON object matching every field in the schema.`;

  let retryResponseText = "";
  try {
    const retryResponse = await ai.models.generateContent({
      model,
      contents: [
        { role: "user", parts: [{ text: userPrompt }] },
        { role: "model", parts: [{ text: firstAttempt.cleanedText }] },
        { role: "user", parts: [{ text: repairPrompt }] },
      ],
      config: {
        systemInstruction: SYSTEM_PROMPT,
        responseMimeType: "application/json",
        temperature: 0.1,
      },
    });
    retryResponseText = retryResponse.text || "";
  } catch (error) {
    throw classifyGeminiError(error);
  }

  const secondAttempt = tryParseAndValidate(retryResponseText, hasJd);
  if (secondAttempt.ok) {
    return secondAttempt.data;
  }

  throw new GeminiReviewError(
    "We received an incomplete analysis format from the AI model after retrying. Please try submitting your resume again.",
    502
  );
}
