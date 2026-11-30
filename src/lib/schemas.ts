import { z } from "zod";

export const ExperienceLevelSchema = z.enum([
  "Student",
  "Entry",
  "Mid",
  "Senior",
]);

export type ExperienceLevel = z.infer<typeof ExperienceLevelSchema>;

export const ImpactLevelSchema = z.enum(["High", "Medium", "Low"]);
export type ImpactLevel = z.infer<typeof ImpactLevelSchema>;

export const ScoreDimensionSchema = z.object({
  score: z.number().min(0).max(100),
  explanation: z.string().min(1),
});

export const ScoreBreakdownSchema = z.object({
  atsCompatibility: ScoreDimensionSchema,
  contentQuality: ScoreDimensionSchema,
  impactAndQuantification: ScoreDimensionSchema,
  clarityAndConciseness: ScoreDimensionSchema,
  formattingAndLayout: ScoreDimensionSchema,
  grammarAndSpelling: ScoreDimensionSchema,
  keywordRelevance: ScoreDimensionSchema,
  professionalTone: ScoreDimensionSchema,
  sectionCompleteness: ScoreDimensionSchema,
  roleSeniorityFit: ScoreDimensionSchema,
});

export const PriorityFixSchema = z.object({
  rank: z.number().int().min(1).max(5),
  title: z.string().min(1),
  impact: ImpactLevelSchema,
  section: z.string().min(1),
  issue: z.string().min(1),
  concreteFix: z.string().min(1),
});

export const StrengthItemSchema = z.object({
  title: z.string().min(1),
  explanation: z.string().min(1),
  quotedExample: z.string().min(1),
});

export const SectionAnalysisItemSchema = z.object({
  sectionName: z.string().min(1),
  present: z.boolean(),
  score: z.number().min(0).max(100),
  whatsGood: z.array(z.string()),
  whatsWrong: z.array(z.string()),
  suggestedImprovements: z.array(z.string()),
});

export const MissingSectionSchema = z.object({
  sectionName: z.string().min(1),
  whyRecommended: z.string().min(1),
  whatToInclude: z.string().min(1),
});

export const BulletRewriteSchema = z.object({
  section: z.string().min(1),
  roleOrContext: z.string().min(1),
  original: z.string().min(1),
  improved: z.string().min(1),
  whyBetter: z.string().min(1),
});

export const AtsParsingIssueSchema = z.object({
  issue: z.string().min(1),
  severity: ImpactLevelSchema,
  fix: z.string().min(1),
});

export const AtsFormattingCheckSchema = z.object({
  check: z.string().min(1),
  status: z.enum(["Pass", "Warning", "Fail"]),
  detail: z.string().min(1),
});

export const StandardHeadingCheckSchema = z.object({
  headingFound: z.string().min(1),
  recommendedHeading: z.string().min(1),
  status: z.enum(["Standard", "Non-standard", "Missing"]),
});

export const AtsAnalysisSchema = z.object({
  compatibilityStatus: z.enum(["Pass", "Fair", "At Risk"]),
  summary: z.string().min(1),
  parsingIssues: z.array(AtsParsingIssueSchema),
  formattingChecks: z.array(AtsFormattingCheckSchema),
  standardHeadingsCheck: z.array(StandardHeadingCheckSchema),
  fileFormatAdvice: z.string().min(1),
});

export const KeywordAnalysisSchema = z.object({
  matchContext: z.string().min(1),
  matchPercentage: z.number().min(0).max(100),
  keywordsFound: z.array(z.string()),
  keywordsMissing: z.array(z.string()),
  recommendations: z.string().min(1),
});

export const GrammarErrorSchema = z.object({
  original: z.string().min(1),
  correction: z.string().min(1),
  explanation: z.string().min(1),
});

export const WeakWordSchema = z.object({
  word: z.string().min(1),
  context: z.string().min(1),
  alternatives: z.array(z.string()),
});

export const PassiveVoiceItemSchema = z.object({
  excerpt: z.string().min(1),
  activeSuggestion: z.string().min(1),
});

export const TenseInconsistencySchema = z.object({
  excerpt: z.string().min(1),
  issue: z.string().min(1),
  correction: z.string().min(1),
});

export const BuzzwordItemSchema = z.object({
  phrase: z.string().min(1),
  replacement: z.string().min(1),
});

export const LanguageCheckSchema = z.object({
  grammarAndSpellingErrors: z.array(GrammarErrorSchema),
  weakOrOverusedWords: z.array(WeakWordSchema),
  passiveVoiceInstances: z.array(PassiveVoiceItemSchema),
  tenseInconsistencies: z.array(TenseInconsistencySchema),
  buzzwordsAndCliches: z.array(BuzzwordItemSchema),
  actionVerbAnalysis: z.object({
    strongVerbsCount: z.number().int().min(0),
    weakVerbsCount: z.number().int().min(0),
    summary: z.string().min(1),
    topStrongVerbs: z.array(z.string()),
    suggestedPowerVerbs: z.array(z.string()),
  }),
});

export const UnquantifiedBulletSchema = z.object({
  bullet: z.string().min(1),
  suggestedMetricPrompt: z.string().min(1),
});

export const QuantificationAuditSchema = z.object({
  totalBulletsAnalyzed: z.number().int().min(0),
  bulletsWithMetrics: z.number().int().min(0),
  quantificationRate: z.number().min(0).max(100),
  summary: z.string().min(1),
  unquantifiedBullets: z.array(UnquantifiedBulletSchema),
});

export const FormattingLengthReviewSchema = z.object({
  estimatedPageCount: z.number().min(1),
  wordCount: z.number().int().min(0),
  idealLengthAssessment: z.string().min(1),
  bulletDensity: z.string().min(1),
  whitespaceAndScannability: z.string().min(1),
  dateConsistency: z.object({
    status: z.enum(["Consistent", "Minor Issues", "Inconsistent"]),
    details: z.string().min(1),
  }),
  fontAndLayoutObservations: z.string().min(1),
  readabilityScore: z.object({
    score: z.number().min(0).max(100),
    gradeLevel: z.string().min(1),
    note: z.string().min(1),
  }),
});

export const RedFlagItemSchema = z.object({
  flag: z.string().min(1),
  severity: ImpactLevelSchema,
  evidence: z.string().min(1),
  howToAddress: z.string().min(1),
});

export const RedFlagsSchema = z.object({
  summary: z.string().min(1),
  flags: z.array(RedFlagItemSchema),
});

export const SixSecondScanSchema = z.object({
  firstImpressions: z.array(z.string()),
  missedOrBuried: z.array(z.string()),
  verdict: z.string().min(1),
});

export const InterviewQuestionSchema = z.object({
  question: z.string().min(1),
  focusArea: z.string().min(1),
  resumeTrigger: z.string().min(1),
  answeringTip: z.string().min(1),
});

export const ActionChecklistItemSchema = z.object({
  id: z.string().min(1),
  task: z.string().min(1),
  priority: ImpactLevelSchema,
  category: z.string().min(1),
  estimatedEffort: z.string().min(1),
});

export const JobMatchSchema = z.object({
  matchPercentage: z.number().min(0).max(100),
  summary: z.string().min(1),
  requirementsMet: z.array(z.string()),
  requirementsMissing: z.array(z.string()),
  tailoringSuggestions: z.array(z.string()),
});

export const ResumeReviewSchema = z.object({
  overallScore: z.number().min(0).max(100),
  gradeLabel: z.string().min(1),
  verdict: z.string().min(1),
  scoreBreakdown: ScoreBreakdownSchema,
  topPriorityFixes: z.array(PriorityFixSchema).min(1).max(5),
  strengths: z.array(StrengthItemSchema),
  sectionAnalysis: z.object({
    sections: z.array(SectionAnalysisItemSchema),
    missingRecommendedSections: z.array(MissingSectionSchema),
  }),
  bulletRewrites: z.array(BulletRewriteSchema),
  atsAnalysis: AtsAnalysisSchema,
  keywordAnalysis: KeywordAnalysisSchema,
  languageCheck: LanguageCheckSchema,
  quantificationAudit: QuantificationAuditSchema,
  formattingAndLength: FormattingLengthReviewSchema,
  redFlags: RedFlagsSchema,
  sixSecondScan: SixSecondScanSchema,
  likelyInterviewQuestions: z.array(InterviewQuestionSchema).min(6).max(12),
  actionChecklist: z.array(ActionChecklistItemSchema).min(1),
  jobMatch: JobMatchSchema.nullable(),
});

export type ResumeReview = z.infer<typeof ResumeReviewSchema>;

export interface ReviewResponsePayload {
  review: ResumeReview;
  meta: {
    sourceType: "pdf" | "docx" | "text";
    fileName?: string;
    wordCount: number;
    estimatedPageCount: number;
    targetRole?: string;
    experienceLevel?: ExperienceLevel;
    hasJobDescription: boolean;
    analyzedAt: string;
  };
}
