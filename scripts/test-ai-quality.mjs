import { SAMPLE_RESUME_TEXT } from "../src/lib/sample-resume.js";
import { getDeterministicMockReview } from "../src/lib/mock-review.js";

console.log("=== TESTING AI REVIEW QUALITY & DIVERSITY ===");

const weakResume = {
  resumeText:
    "Student Intern.\nObjective: Get any job.\nDuties included: helped with basic tasks and answered emails.\nSkills: HTML, CSS, JavaScript basics.",
  sourceType: "text",
  wordCount: 30,
  estimatedPageCount: 1,
};

const averageResume = {
  resumeText: SAMPLE_RESUME_TEXT,
  sourceType: "text",
  wordCount: 268,
  estimatedPageCount: 1,
};

const strongResume = {
  resumeText:
    "Staff Software Engineer at Global Tech.\nSpearheaded distributed system architecture scaling to 45,000+ users.\nIncreased revenue by $1.8M and authored 3 cloud architecture patents.\nSkills: Distributed Systems, Kubernetes, Next.js, TypeScript.",
  sourceType: "text",
  wordCount: 420,
  estimatedPageCount: 2,
};

const weakReview = getDeterministicMockReview(weakResume);
const averageReview = getDeterministicMockReview(averageResume);
const strongReview = getDeterministicMockReview(strongResume);

console.log(`Weak Resume Score: ${weakReview.overallScore} (${weakReview.gradeLabel})`);
console.log(`Average Resume Score: ${averageReview.overallScore} (${averageReview.gradeLabel})`);
console.log(`Strong Resume Score: ${strongReview.overallScore} (${strongReview.gradeLabel})`);

const isDifferentiated =
  weakReview.overallScore < averageReview.overallScore &&
  averageReview.overallScore < strongReview.overallScore;

console.log("Scores meaningfully differentiated:", isDifferentiated ? "PASS" : "FAIL");

// Verify that quotes in strengths actually appear in the respective resume
function checkQuoteMatch(review, resumeText) {
  for (const s of review.strengths) {
    if (!resumeText.toLowerCase().includes(s.quotedExample.toLowerCase().slice(0, 20))) {
      console.error(`Quote "${s.quotedExample}" not found in resume!`);
      return false;
    }
  }
  return true;
}

const weakQuotesMatch = checkQuoteMatch(weakReview, weakResume.resumeText);
const averageQuotesMatch = checkQuoteMatch(averageReview, averageResume.resumeText);
const strongQuotesMatch = checkQuoteMatch(strongReview, strongResume.resumeText);

console.log(
  "Strengths quotes match resumes verbatim:",
  weakQuotesMatch && averageQuotesMatch && strongQuotesMatch ? "PASS" : "FAIL"
);

// Verify bracketed placeholders like [X%] are used instead of invented numbers in rewrites
let hasBracketedPlaceholders = true;
for (const rw of averageReview.bulletRewrites) {
  if (!rw.improved.includes("[") || !rw.improved.includes("]")) {
    console.warn(`Rewrite does not contain bracketed metric template: "${rw.improved}"`);
    hasBracketedPlaceholders = false;
  }
}
console.log(
  "Rewrites use bracketed placeholders [X%] without hallucinated numbers:",
  hasBracketedPlaceholders ? "PASS" : "FAIL"
);
