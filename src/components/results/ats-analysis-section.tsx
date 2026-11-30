"use client";

import * as React from "react";
import { AlertTriangle, CheckCircle2, FileCheck2, XCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { SectionWrapper } from "@/components/results/section-wrapper";
import { ResumeReview } from "@/lib/schemas";
import { getImpactBadgeClasses } from "@/lib/utils";

interface AtsAnalysisSectionProps {
  ats: ResumeReview["atsAnalysis"];
}

export function AtsAnalysisSection({ ats }: AtsAnalysisSectionProps) {
  const statusVariant =
    ats.compatibilityStatus === "Pass"
      ? "success"
      : ats.compatibilityStatus === "Fair"
      ? "warning"
      : "destructive";

  return (
    <SectionWrapper
      id="ats-analysis"
      title="ATS Compatibility Analysis"
      subtitle="How Applicant Tracking Systems parse your structure, headings, and file format."
      badge={<Badge variant={statusVariant}>{ats.compatibilityStatus}</Badge>}
    >
      <Card className="p-5 sm:p-6 space-y-6">
        <p className="text-sm leading-relaxed text-muted-foreground">
          {ats.summary}
        </p>

        {/* Formatting & Structural Checks */}
        <div className="space-y-2.5">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Formatting &amp; Layout Checks
          </h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {ats.formattingChecks.map((chk, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 rounded-xl border border-border bg-muted/30 p-3.5"
              >
                {chk.status === "Pass" ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                ) : chk.status === "Warning" ? (
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                ) : (
                  <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
                )}
                <div className="space-y-0.5">
                  <p className="text-sm font-medium text-foreground">
                    {chk.check}
                  </p>
                  <p className="text-xs text-muted-foreground">{chk.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Parsing Issues */}
        {ats.parsingIssues.length > 0 && (
          <div className="space-y-2.5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Parsing Risks &amp; Fixes
            </h3>
            <div className="space-y-2.5">
              {ats.parsingIssues.map((issue, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-border bg-card p-3.5 space-y-1.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-medium text-foreground">
                      {issue.issue}
                    </p>
                    <span
                      className={`rounded-full border px-2 py-0.5 text-[11px] font-medium ${getImpactBadgeClasses(
                        issue.severity
                      )}`}
                    >
                      {issue.severity}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    <span className="font-medium text-foreground">Fix: </span>
                    {issue.fix}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Standard Headings Audit */}
        {ats.standardHeadingsCheck.length > 0 && (
          <div className="space-y-2.5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Standard Heading Check
            </h3>
            <div className="overflow-x-auto rounded-xl border border-border">
              <table className="w-full text-left text-xs">
                <thead className="bg-muted/50 text-muted-foreground">
                  <tr>
                    <th className="px-4 py-2.5 font-medium">Found</th>
                    <th className="px-4 py-2.5 font-medium">Recommended</th>
                    <th className="px-4 py-2.5 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {ats.standardHeadingsCheck.map((h, idx) => (
                    <tr key={idx}>
                      <td className="px-4 py-2.5 font-medium text-foreground">
                        {h.headingFound}
                      </td>
                      <td className="px-4 py-2.5 text-muted-foreground">
                        {h.recommendedHeading}
                      </td>
                      <td className="px-4 py-2.5">
                        <Badge
                          variant={
                            h.status === "Standard"
                              ? "success"
                              : h.status === "Non-standard"
                              ? "warning"
                              : "destructive"
                          }
                        >
                          {h.status}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* File format advice */}
        <div className="flex items-start gap-2.5 rounded-xl border border-border bg-muted/40 p-3.5 text-xs">
          <FileCheck2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
          <div>
            <span className="font-semibold text-foreground">
              File format advice:{" "}
            </span>
            <span className="text-muted-foreground">{ats.fileFormatAdvice}</span>
          </div>
        </div>
      </Card>
    </SectionWrapper>
  );
}
