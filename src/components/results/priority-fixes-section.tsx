"use client";

import * as React from "react";
import { Wrench } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { SectionWrapper } from "@/components/results/section-wrapper";
import { ResumeReview } from "@/lib/schemas";
import { getImpactBadgeClasses } from "@/lib/utils";

interface PriorityFixesSectionProps {
  fixes: ResumeReview["topPriorityFixes"];
}

export function PriorityFixesSection({ fixes }: PriorityFixesSectionProps) {
  const sorted = [...fixes].sort((a, b) => a.rank - b.rank);

  return (
    <SectionWrapper
      id="priority-fixes"
      title="Top 5 Priority Fixes"
      subtitle="The highest-leverage changes ranked by hiring impact."
    >
      <div className="space-y-3">
        {sorted.map((fix) => (
          <Card key={fix.rank} className="p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-3.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent-soft text-xs font-semibold text-accent-soft-foreground font-mono">
                  {fix.rank}
                </span>
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base font-semibold text-foreground">
                      {fix.title}
                    </h3>
                    <Badge variant="secondary">{fix.section}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{fix.issue}</p>
                </div>
              </div>

              <span
                className={`inline-flex shrink-0 items-center rounded-full border px-2.5 py-0.5 text-xs font-medium self-start ${getImpactBadgeClasses(
                  fix.impact
                )}`}
              >
                {fix.impact} impact
              </span>
            </div>

            <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-border bg-muted/40 p-3.5 text-sm">
              <Wrench className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <div>
                <span className="font-medium text-foreground">Concrete fix: </span>
                <span className="text-muted-foreground">{fix.concreteFix}</span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </SectionWrapper>
  );
}
