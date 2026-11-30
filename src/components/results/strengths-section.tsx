"use client";

import * as React from "react";
import { CheckCircle2, Quote } from "lucide-react";
import { Card } from "@/components/ui/card";
import { SectionWrapper } from "@/components/results/section-wrapper";
import { ResumeReview } from "@/lib/schemas";

interface StrengthsSectionProps {
  strengths: ResumeReview["strengths"];
}

export function StrengthsSection({ strengths }: StrengthsSectionProps) {
  return (
    <SectionWrapper
      id="strengths"
      title="Strengths"
      subtitle="What your resume already does well, backed by direct quotes."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {strengths.map((item, idx) => (
          <Card key={idx} className="flex flex-col justify-between p-5 space-y-4">
            <div className="space-y-2">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <h3 className="text-sm font-semibold text-foreground">
                  {item.title}
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {item.explanation}
              </p>
            </div>

            <blockquote className="rounded-xl border border-emerald-200/70 bg-emerald-50/50 p-3 text-xs leading-relaxed text-emerald-950 dark:border-emerald-900/50 dark:bg-emerald-950/30 dark:text-emerald-200">
              <div className="flex items-start gap-2">
                <Quote className="mt-0.5 h-3.5 w-3.5 shrink-0 opacity-60" />
                <span className="italic">&ldquo;{item.quotedExample}&rdquo;</span>
              </div>
            </blockquote>
          </Card>
        ))}
      </div>
    </SectionWrapper>
  );
}
