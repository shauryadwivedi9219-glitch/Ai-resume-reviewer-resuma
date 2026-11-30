"use client";

import * as React from "react";
import { AlertTriangle, Check, PlusCircle, Sparkles } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { SectionWrapper } from "@/components/results/section-wrapper";
import { ResumeReview } from "@/lib/schemas";
import { getScoreColorClasses } from "@/lib/utils";

interface SectionAnalysisSectionProps {
  sectionAnalysis: ResumeReview["sectionAnalysis"];
}

export function SectionAnalysisSection({
  sectionAnalysis,
}: SectionAnalysisSectionProps) {
  const defaultOpen = sectionAnalysis.sections
    .slice(0, 2)
    .map((s) => s.sectionName);

  return (
    <SectionWrapper
      id="section-analysis"
      title="Section-by-Section Analysis"
      subtitle="Detailed critique of each resume section, plus missing sections worth adding."
    >
      <Accordion type="multiple" defaultValue={defaultOpen} className="space-y-3">
        {sectionAnalysis.sections.map((sec) => {
          const color = getScoreColorClasses(sec.score);
          return (
            <AccordionItem key={sec.sectionName} value={sec.sectionName}>
              <AccordionTrigger>
                <div className="flex flex-1 items-center justify-between gap-4 pr-2">
                  <div className="flex items-center gap-2.5">
                    <span className="text-base font-semibold text-foreground">
                      {sec.sectionName}
                    </span>
                    {!sec.present && (
                      <Badge variant="secondary">Not found</Badge>
                    )}
                  </div>
                  <span
                    className={`font-mono text-sm font-semibold ${color.text}`}
                  >
                    {sec.score}/100
                  </span>
                </div>
              </AccordionTrigger>

              <AccordionContent>
                <div className="grid gap-4 pt-2 md:grid-cols-3">
                  <div className="rounded-xl border border-emerald-200/60 bg-emerald-50/40 p-3.5 dark:border-emerald-900/50 dark:bg-emerald-950/20 space-y-2">
                    <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                      <Check className="h-3.5 w-3.5" />
                      <span>What&apos;s good</span>
                    </p>
                    {sec.whatsGood.length > 0 ? (
                      <ul className="space-y-1.5 text-xs leading-relaxed text-foreground/90">
                        {sec.whatsGood.map((item, i) => (
                          <li key={i}>• {item}</li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-xs text-muted-foreground">
                        Nothing notable in this section yet.
                      </p>
                    )}
                  </div>

                  <div className="rounded-xl border border-rose-200/60 bg-rose-50/40 p-3.5 dark:border-rose-900/50 dark:bg-rose-950/20 space-y-2">
                    <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-rose-700 dark:text-rose-300">
                      <AlertTriangle className="h-3.5 w-3.5" />
                      <span>What&apos;s wrong</span>
                    </p>
                    {sec.whatsWrong.length > 0 ? (
                      <ul className="space-y-1.5 text-xs leading-relaxed text-foreground/90">
                        {sec.whatsWrong.map((item, i) => (
                          <li key={i}>• {item}</li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-xs text-muted-foreground">
                        No major issues detected.
                      </p>
                    )}
                  </div>

                  <div className="rounded-xl border border-border bg-muted/40 p-3.5 space-y-2">
                    <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-accent">
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>Suggested improvements</span>
                    </p>
                    {sec.suggestedImprovements.length > 0 ? (
                      <ul className="space-y-1.5 text-xs leading-relaxed text-foreground/90">
                        {sec.suggestedImprovements.map((item, i) => (
                          <li key={i}>→ {item}</li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-xs text-muted-foreground">
                        Section is in great shape.
                      </p>
                    )}
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          );
        })}
      </Accordion>

      {sectionAnalysis.missingRecommendedSections.length > 0 && (
        <Card className="p-5 space-y-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <PlusCircle className="h-4 w-4 text-accent" />
            <span>Missing Recommended Sections</span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {sectionAnalysis.missingRecommendedSections.map((missing, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-border bg-muted/30 p-3.5 space-y-1.5"
              >
                <p className="text-sm font-medium text-foreground">
                  {missing.sectionName}
                </p>
                <p className="text-xs text-muted-foreground">
                  {missing.whyRecommended}
                </p>
                <p className="text-xs text-foreground/90">
                  <span className="font-medium">Include: </span>
                  {missing.whatToInclude}
                </p>
              </div>
            ))}
          </div>
        </Card>
      )}
    </SectionWrapper>
  );
}
