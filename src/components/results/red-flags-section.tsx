"use client";

import * as React from "react";
import { Flag, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { SectionWrapper } from "@/components/results/section-wrapper";
import { ResumeReview } from "@/lib/schemas";
import { getImpactBadgeClasses } from "@/lib/utils";

interface RedFlagsSectionProps {
  redFlags: ResumeReview["redFlags"];
}

export function RedFlagsSection({ redFlags }: RedFlagsSectionProps) {
  return (
    <SectionWrapper
      id="red-flags"
      title="Red Flags"
      subtitle="Potential hiring concerns such as employment gaps, inconsistent dates, vague claims, or missing links."
      badge={
        <Badge
          variant={redFlags.flags.length === 0 ? "success" : "warning"}
        >
          {redFlags.flags.length}{" "}
          {redFlags.flags.length === 1 ? "flag" : "flags"}
        </Badge>
      }
    >
      <Card className="p-5 sm:p-6 space-y-4">
        <p className="text-sm text-muted-foreground">{redFlags.summary}</p>

        {redFlags.flags.length === 0 ? (
          <div className="flex items-center gap-2.5 rounded-xl border border-emerald-200/70 bg-emerald-50/40 p-4 text-sm text-emerald-900 dark:border-emerald-900/50 dark:bg-emerald-950/20 dark:text-emerald-200">
            <ShieldCheck className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <span>No major recruiter red flags found.</span>
          </div>
        ) : (
          <div className="space-y-3">
            {redFlags.flags.map((rf, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-border bg-muted/30 p-4 space-y-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Flag className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                    <span className="text-sm font-semibold text-foreground">
                      {rf.flag}
                    </span>
                  </div>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${getImpactBadgeClasses(
                      rf.severity
                    )}`}
                  >
                    {rf.severity} risk
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">
                  <span className="font-medium text-foreground">Evidence: </span>
                  {rf.evidence}
                </p>
                <p className="text-xs text-muted-foreground">
                  <span className="font-medium text-foreground">
                    How to address:{" "}
                  </span>
                  {rf.howToAddress}
                </p>
              </div>
            ))}
          </div>
        )}
      </Card>
    </SectionWrapper>
  );
}
