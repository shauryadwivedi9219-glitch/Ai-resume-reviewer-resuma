"use client";

import * as React from "react";
import { Check, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { SectionWrapper } from "@/components/results/section-wrapper";
import { ResumeReview } from "@/lib/schemas";
import { getScoreColorClasses } from "@/lib/utils";

interface KeywordsSectionProps {
  keywords: ResumeReview["keywordAnalysis"];
}

export function KeywordsSection({ keywords }: KeywordsSectionProps) {
  const color = getScoreColorClasses(keywords.matchPercentage);

  return (
    <SectionWrapper
      id="keywords"
      title="Keyword Analysis"
      subtitle={keywords.matchContext}
      badge={
        <span className={`font-mono text-sm font-semibold ${color.text}`}>
          {keywords.matchPercentage}% match
        </span>
      }
    >
      <Card className="p-5 sm:p-6 space-y-6">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>Keyword coverage</span>
            <span className="font-mono font-medium text-foreground">
              {keywords.keywordsFound.length} found /{" "}
              {keywords.keywordsFound.length + keywords.keywordsMissing.length}{" "}
              expected
            </span>
          </div>
          <Progress
            value={keywords.matchPercentage}
            indicatorClassName={color.bar}
          />
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-2.5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
              Keywords Found ({keywords.keywordsFound.length})
            </h3>
            <div className="flex flex-wrap gap-2">
              {keywords.keywordsFound.length > 0 ? (
                keywords.keywordsFound.map((kw, idx) => (
                  <Badge key={idx} variant="success" className="gap-1">
                    <Check className="h-3 w-3" />
                    <span>{kw}</span>
                  </Badge>
                ))
              ) : (
                <p className="text-xs text-muted-foreground">
                  No strong role keywords detected.
                </p>
              )}
            </div>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-rose-700 dark:text-rose-300">
              Keywords Missing ({keywords.keywordsMissing.length})
            </h3>
            <div className="flex flex-wrap gap-2">
              {keywords.keywordsMissing.length > 0 ? (
                keywords.keywordsMissing.map((kw, idx) => (
                  <Badge key={idx} variant="destructive" className="gap-1">
                    <X className="h-3 w-3" />
                    <span>{kw}</span>
                  </Badge>
                ))
              ) : (
                <p className="text-xs text-muted-foreground">
                  Great coverage—no major keywords missing!
                </p>
              )}
            </div>
          </div>
        </div>

        <p className="rounded-xl border border-border bg-muted/30 p-3.5 text-xs leading-relaxed text-muted-foreground">
          <span className="font-semibold text-foreground">Recommendation: </span>
          {keywords.recommendations}
        </p>
      </Card>
    </SectionWrapper>
  );
}
