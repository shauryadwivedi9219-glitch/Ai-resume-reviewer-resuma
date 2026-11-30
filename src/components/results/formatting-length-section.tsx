"use client";

import * as React from "react";
import { BookOpen, Calendar, FileText, LayoutGrid } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { SectionWrapper } from "@/components/results/section-wrapper";
import { ResumeReview } from "@/lib/schemas";
import { getScoreColorClasses } from "@/lib/utils";

interface FormattingLengthSectionProps {
  formatting: ResumeReview["formattingAndLength"];
}

export function FormattingLengthSection({
  formatting,
}: FormattingLengthSectionProps) {
  const readabilityColor = getScoreColorClasses(
    formatting.readabilityScore.score
  );

  return (
    <SectionWrapper
      id="formatting-length"
      title="Formatting & Length Review"
      subtitle="Document length, visual density, date formatting, and readability."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card className="p-5 space-y-2">
          <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
            <FileText className="h-4 w-4 text-accent" />
            <span>Page &amp; Word Count</span>
          </div>
          <p className="font-mono text-xl font-semibold text-foreground">
            {formatting.estimatedPageCount}{" "}
            {formatting.estimatedPageCount === 1 ? "page" : "pages"} ·{" "}
            {formatting.wordCount} words
          </p>
          <p className="text-xs leading-relaxed text-muted-foreground">
            {formatting.idealLengthAssessment}
          </p>
        </Card>

        <Card className="p-5 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
              <BookOpen className="h-4 w-4 text-accent" />
              <span>Readability Score</span>
            </div>
            <Badge variant="secondary">{formatting.readabilityScore.gradeLevel}</Badge>
          </div>
          <p className={`font-mono text-xl font-semibold ${readabilityColor.text}`}>
            {formatting.readabilityScore.score}/100
          </p>
          <p className="text-xs leading-relaxed text-muted-foreground">
            {formatting.readabilityScore.note}
          </p>
        </Card>

        <Card className="p-5 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
              <Calendar className="h-4 w-4 text-accent" />
              <span>Date Consistency</span>
            </div>
            <Badge
              variant={
                formatting.dateConsistency.status === "Consistent"
                  ? "success"
                  : formatting.dateConsistency.status === "Minor Issues"
                  ? "warning"
                  : "destructive"
              }
            >
              {formatting.dateConsistency.status}
            </Badge>
          </div>
          <p className="text-xs leading-relaxed text-muted-foreground pt-1">
            {formatting.dateConsistency.details}
          </p>
        </Card>
      </div>

      <Card className="p-5 grid gap-4 md:grid-cols-3">
        <div className="space-y-1.5">
          <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            <LayoutGrid className="h-3.5 w-3.5" />
            <span>Bullet Density</span>
          </p>
          <p className="text-xs leading-relaxed text-foreground/90">
            {formatting.bulletDensity}
          </p>
        </div>

        <div className="space-y-1.5">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Whitespace &amp; Scannability
          </p>
          <p className="text-xs leading-relaxed text-foreground/90">
            {formatting.whitespaceAndScannability}
          </p>
        </div>

        <div className="space-y-1.5">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Font &amp; Layout Notes
          </p>
          <p className="text-xs leading-relaxed text-foreground/90">
            {formatting.fontAndLayoutObservations}
          </p>
        </div>
      </Card>
    </SectionWrapper>
  );
}
