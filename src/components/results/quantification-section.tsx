"use client";

import * as React from "react";
import { BarChart3 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { SectionWrapper } from "@/components/results/section-wrapper";
import { ResumeReview } from "@/lib/schemas";
import { getScoreColorClasses } from "@/lib/utils";

interface QuantificationSectionProps {
  audit: ResumeReview["quantificationAudit"];
}

export function QuantificationSection({ audit }: QuantificationSectionProps) {
  const color = getScoreColorClasses(audit.quantificationRate);

  return (
    <SectionWrapper
      id="quantification"
      title="Quantification Audit"
      subtitle="Measurable outcomes separate standout resumes from generic job descriptions."
      badge={
        <Badge variant="secondary" className="font-mono">
          {audit.bulletsWithMetrics} / {audit.totalBulletsAnalyzed} bullets quantified
        </Badge>
      }
    >
      <Card className="p-5 sm:p-6 space-y-5">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground">Quantification rate</span>
            <span className={`font-mono font-semibold ${color.text}`}>
              {audit.quantificationRate}%
            </span>
          </div>
          <Progress
            value={audit.quantificationRate}
            indicatorClassName={color.bar}
          />
          <p className="pt-1 text-sm text-muted-foreground">{audit.summary}</p>
        </div>

        {audit.unquantifiedBullets.length > 0 && (
          <div className="space-y-2.5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Bullets Missing Metrics
            </h3>
            <div className="space-y-2.5">
              {audit.unquantifiedBullets.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-border bg-muted/30 p-3.5 space-y-1.5"
                >
                  <p className="text-sm text-foreground">&ldquo;{item.bullet}&rdquo;</p>
                  <p className="flex items-start gap-1.5 text-xs text-muted-foreground">
                    <BarChart3 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                    <span>
                      <strong className="text-foreground">Add metric: </strong>
                      {item.suggestedMetricPrompt}
                    </span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </Card>
    </SectionWrapper>
  );
}
