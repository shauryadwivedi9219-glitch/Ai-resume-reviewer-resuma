"use client";

import * as React from "react";
import { Eye, EyeOff } from "lucide-react";
import { Card } from "@/components/ui/card";
import { SectionWrapper } from "@/components/results/section-wrapper";
import { ResumeReview } from "@/lib/schemas";

interface SixSecondScanSectionProps {
  scan: ResumeReview["sixSecondScan"];
}

export function SixSecondScanSection({ scan }: SixSecondScanSectionProps) {
  return (
    <SectionWrapper
      id="six-second-scan"
      title="Recruiter's 6-Second Scan"
      subtitle="What stands out immediately on an initial skim—and what gets overlooked."
    >
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="p-5 space-y-3 border-emerald-200/70 dark:border-emerald-900/40">
          <div className="flex items-center gap-2 text-sm font-semibold text-emerald-700 dark:text-emerald-300">
            <Eye className="h-4 w-4" />
            <span>Noticed First</span>
          </div>
          <ul className="space-y-2 text-sm text-foreground/90">
            {scan.firstImpressions.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card className="p-5 space-y-3 border-amber-200/70 dark:border-amber-900/40">
          <div className="flex items-center gap-2 text-sm font-semibold text-amber-700 dark:text-amber-300">
            <EyeOff className="h-4 w-4" />
            <span>Missed or Buried</span>
          </div>
          <ul className="space-y-2 text-sm text-foreground/90">
            {scan.missedOrBuried.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <Card className="p-4 text-sm text-muted-foreground">
        <span className="font-semibold text-foreground">Scan takeaway: </span>
        {scan.verdict}
      </Card>
    </SectionWrapper>
  );
}
