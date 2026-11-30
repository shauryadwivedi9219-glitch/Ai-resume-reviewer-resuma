"use client";

import * as React from "react";
import { Check, Copy, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ActionChecklistSection } from "@/components/results/action-checklist-section";
import { AtsAnalysisSection } from "@/components/results/ats-analysis-section";
import { BulletRewritesSection } from "@/components/results/bullet-rewrites-section";
import { FormattingLengthSection } from "@/components/results/formatting-length-section";
import { InterviewQuestionsSection } from "@/components/results/interview-questions-section";
import { JobMatchSection } from "@/components/results/job-match-section";
import { KeywordsSection } from "@/components/results/keywords-section";
import { LanguageCheckSection } from "@/components/results/language-check-section";
import { OverallScoreCard } from "@/components/results/overall-score-card";
import { PriorityFixesSection } from "@/components/results/priority-fixes-section";
import { QuantificationSection } from "@/components/results/quantification-section";
import { RedFlagsSection } from "@/components/results/red-flags-section";
import { ScoreBreakdownSection } from "@/components/results/score-breakdown-section";
import { SectionAnalysisSection } from "@/components/results/section-analysis-section";
import { SixSecondScanSection } from "@/components/results/six-second-scan-section";
import { StrengthsSection } from "@/components/results/strengths-section";
import { buildTextSummary, downloadPdfReport } from "@/lib/export-report";
import { ReviewResponsePayload } from "@/lib/schemas";
import { cn } from "@/lib/utils";

interface ResultsDashboardProps {
  data: ReviewResponsePayload;
}

export function ResultsDashboard({ data }: ResultsDashboardProps) {
  const { review, meta } = data;
  const [copiedSummary, setCopiedSummary] = React.useState(false);

  const navItems = React.useMemo(() => {
    const items = [
      { id: "overview", label: "Overview" },
      ...(review.jobMatch ? [{ id: "job-match", label: "Job Match" }] : []),
      { id: "score-breakdown", label: "Score Breakdown" },
      { id: "priority-fixes", label: "Top 5 Fixes" },
      { id: "strengths", label: "Strengths" },
      { id: "section-analysis", label: "Sections" },
      { id: "bullet-rewrites", label: "Bullet Rewrites" },
      { id: "ats-analysis", label: "ATS Audit" },
      { id: "keywords", label: "Keywords" },
      { id: "language-check", label: "Language" },
      { id: "quantification", label: "Quantification" },
      { id: "formatting-length", label: "Formatting" },
      { id: "red-flags", label: "Red Flags" },
      { id: "six-second-scan", label: "6-Second Scan" },
      { id: "interview-questions", label: "Interview Prep" },
      { id: "action-checklist", label: "Action Checklist" },
    ];
    return items;
  }, [review.jobMatch]);

  const [activeId, setActiveId] = React.useState<string>("overview");

  React.useEffect(() => {
    const elements = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-18% 0px -68% 0px",
        threshold: 0.01,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [navItems]);

  const handleCopySummary = async () => {
    try {
      const summary = buildTextSummary(data);
      await navigator.clipboard.writeText(summary);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleDownloadPdf = () => {
    downloadPdfReport(data);
  };

  return (
    <div className="mx-auto w-full max-w-6xl flex-1 px-4 pb-20 pt-6 sm:px-6">
      {/* Top Export & Metadata Bar */}
      <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card px-4 py-3 sm:px-5">
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-foreground">
            {meta.fileName ? meta.fileName : "Pasted Resume Review"}
          </p>
          <p className="text-xs text-muted-foreground">
            {meta.wordCount} words · {meta.estimatedPageCount}{" "}
            {meta.estimatedPageCount === 1 ? "page" : "pages"}
            {meta.hasJobDescription ? " · Tailored to job description" : ""}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleCopySummary}
          >
            {copiedSummary ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>Summary copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy summary</span>
              </>
            )}
          </Button>
          <Button type="button" size="sm" onClick={handleDownloadPdf}>
            <Download className="h-3.5 w-3.5" />
            <span>Download report as PDF</span>
          </Button>
        </div>
      </div>

      {/* Mobile Horizontal Scroll-Spy Tab Bar */}
      <nav
        aria-label="Review sections"
        className="no-print sticky top-16 z-30 -mx-4 mb-6 border-b border-border bg-background/90 px-4 py-2 backdrop-blur-md lg:hidden"
      >
        <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setActiveId(item.id)}
              className={cn(
                "shrink-0 rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
                activeId === item.id
                  ? "bg-accent text-accent-foreground"
                  : "bg-muted text-muted-foreground hover:text-foreground"
              )}
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      <div className="grid gap-10 lg:grid-cols-[210px_minmax(0,1fr)]">
        {/* Sticky Desktop Sidebar Navigation */}
        <aside className="no-print hidden lg:block">
          <nav
            aria-label="Review sections"
            className="sticky top-24 space-y-1 pr-2"
          >
            <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Sections
            </p>
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setActiveId(item.id)}
                className={cn(
                  "block rounded-xl px-3 py-1.5 text-sm transition-colors",
                  activeId === item.id
                    ? "bg-accent-soft font-medium text-accent-soft-foreground"
                    : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                )}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </aside>

        {/* Main Review Feed */}
        <main className="min-w-0 space-y-12">
          <OverallScoreCard review={review} meta={meta} />

          {review.jobMatch && <JobMatchSection jobMatch={review.jobMatch} />}

          <ScoreBreakdownSection breakdown={review.scoreBreakdown} />

          <PriorityFixesSection fixes={review.topPriorityFixes} />

          <StrengthsSection strengths={review.strengths} />

          <SectionAnalysisSection sectionAnalysis={review.sectionAnalysis} />

          <BulletRewritesSection rewrites={review.bulletRewrites} />

          <AtsAnalysisSection ats={review.atsAnalysis} />

          <KeywordsSection keywords={review.keywordAnalysis} />

          <LanguageCheckSection language={review.languageCheck} />

          <QuantificationSection audit={review.quantificationAudit} />

          <FormattingLengthSection formatting={review.formattingAndLength} />

          <RedFlagsSection redFlags={review.redFlags} />

          <SixSecondScanSection scan={review.sixSecondScan} />

          <InterviewQuestionsSection
            questions={review.likelyInterviewQuestions}
          />

          <ActionChecklistSection items={review.actionChecklist} />
        </main>
      </div>
    </div>
  );
}
