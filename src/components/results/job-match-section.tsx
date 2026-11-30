"use client";

import * as React from "react";
import { CheckCircle2, Sparkles, XCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { SectionWrapper } from "@/components/results/section-wrapper";
import { ResumeReview } from "@/lib/schemas";
import { getScoreColorClasses } from "@/lib/utils";

interface JobMatchSectionProps {
  jobMatch: NonNullable<ResumeReview["jobMatch"]>;
}

export function JobMatchSection({ jobMatch }: JobMatchSectionProps) {
  const color = getScoreColorClasses(jobMatch.matchPercentage);

  return (
    <SectionWrapper
      id="job-match"
      title="Job Description Match"
      subtitle="Alignment against the specific requirements in your target job posting."
      badge={
        <Badge
          variant={
            jobMatch.matchPercentage >= 80
              ? "success"
              : jobMatch.matchPercentage >= 60
              ? "warning"
              : "destructive"
          }
          className="font-mono"
        >
          {jobMatch.matchPercentage}% match
        </Badge>
      }
    >
      <Card className="p-5 sm:p-6 space-y-6">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground">Overall JD alignment</span>
            <span className={`font-mono font-semibold ${color.text}`}>
              {jobMatch.matchPercentage}%
            </span>
          </div>
          <Progress
            value={jobMatch.matchPercentage}
            indicatorClassName={color.bar}
          />
          <p className="pt-2 text-sm leading-relaxed text-muted-foreground">
            {jobMatch.summary}
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-xl border border-emerald-200/70 bg-emerald-50/40 p-4 dark:border-emerald-900/50 dark:bg-emerald-950/20 space-y-2.5">
            <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
              <CheckCircle2 className="h-4 w-4" />
              <span>Requirements Met ({jobMatch.requirementsMet.length})</span>
            </h3>
            <ul className="space-y-1.5 text-xs leading-relaxed text-foreground/90">
              {jobMatch.requirementsMet.map((req, i) => (
                <li key={i}>• {req}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-rose-200/70 bg-rose-50/40 p-4 dark:border-rose-900/50 dark:bg-rose-950/20 space-y-2.5">
            <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-rose-700 dark:text-rose-300">
              <XCircle className="h-4 w-4" />
              <span>
                Requirements Missing ({jobMatch.requirementsMissing.length})
              </span>
            </h3>
            <ul className="space-y-1.5 text-xs leading-relaxed text-foreground/90">
              {jobMatch.requirementsMissing.length > 0 ? (
                jobMatch.requirementsMissing.map((req, i) => (
                  <li key={i}>• {req}</li>
                ))
              ) : (
                <li className="text-muted-foreground">
                  No major requirements missing!
                </li>
              )}
            </ul>
          </div>
        </div>

        {jobMatch.tailoringSuggestions.length > 0 && (
          <div className="rounded-xl border border-border bg-muted/40 p-4 space-y-2">
            <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-accent">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Tailoring Suggestions</span>
            </h3>
            <ul className="space-y-1.5 text-xs leading-relaxed text-foreground/90">
              {jobMatch.tailoringSuggestions.map((s, i) => (
                <li key={i}>→ {s}</li>
              ))}
            </ul>
          </div>
        )}
      </Card>
    </SectionWrapper>
  );
}
