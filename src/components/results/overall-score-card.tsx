"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { FileText, Gauge, Hash, Layers } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ResumeReview, ReviewResponsePayload } from "@/lib/schemas";
import { getScoreColorClasses } from "@/lib/utils";

interface OverallScoreCardProps {
  review: ResumeReview;
  meta: ReviewResponsePayload["meta"];
}

export function OverallScoreCard({ review, meta }: OverallScoreCardProps) {
  const [displayScore, setDisplayScore] = React.useState(0);
  const target = Math.round(review.overallScore);
  const color = getScoreColorClasses(target);

  React.useEffect(() => {
    let frame = 0;
    const totalFrames = 36;
    const timer = setInterval(() => {
      frame += 1;
      const progress = Math.min(1, frame / totalFrames);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayScore(Math.round(target * eased));
      if (frame >= totalFrames) {
        clearInterval(timer);
      }
    }, 18);
    return () => clearInterval(timer);
  }, [target]);

  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - target / 100);

  return (
    <section id="overview" className="scroll-mt-24">
      <Card className="overflow-hidden">
        <CardContent className="p-6 sm:p-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:gap-10">
            {/* Animated Circular Score Gauge */}
            <div className="relative flex shrink-0 flex-col items-center justify-center self-center md:self-start">
              <div className="relative h-36 w-36">
                <svg
                  viewBox="0 0 140 140"
                  className="h-full w-full -rotate-90"
                  role="img"
                  aria-label={`Overall resume score: ${target} out of 100`}
                >
                  <circle
                    cx="70"
                    cy="70"
                    r={radius}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="10"
                    className="text-muted"
                  />
                  <motion.circle
                    cx="70"
                    cy="70"
                    r={radius}
                    fill="none"
                    stroke={color.stroke}
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    initial={{ strokeDashoffset: circumference }}
                    animate={{ strokeDashoffset: dashOffset }}
                    transition={{ duration: 0.9, ease: "easeOut" }}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span
                    className={`font-mono text-4xl font-semibold tracking-tight ${color.text}`}
                  >
                    {displayScore}
                  </span>
                  <span className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                    out of 100
                  </span>
                </div>
              </div>
            </div>

            {/* Verdict & Key Metrics */}
            <div className="flex-1 space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <Badge
                  variant={
                    target >= 80
                      ? "success"
                      : target >= 60
                      ? "warning"
                      : "destructive"
                  }
                  className="px-3 py-1 text-xs font-semibold"
                >
                  {review.gradeLabel}
                </Badge>
                {meta.targetRole && (
                  <Badge variant="outline">{meta.targetRole}</Badge>
                )}
                {meta.experienceLevel && (
                  <Badge variant="secondary">{meta.experienceLevel} level</Badge>
                )}
              </div>

              <h1 className="font-serif text-3xl tracking-tight text-foreground">
                Overall Resume Verdict
              </h1>

              <p className="text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                {review.verdict}
              </p>

              <div className="grid grid-cols-2 gap-3 pt-2 sm:grid-cols-4">
                <div className="rounded-xl border border-border bg-muted/40 px-3 py-2.5">
                  <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                    <FileText className="h-3.5 w-3.5" />
                    <span>Length</span>
                  </div>
                  <p className="mt-0.5 font-mono text-sm font-semibold">
                    {review.formattingAndLength.estimatedPageCount}{" "}
                    {review.formattingAndLength.estimatedPageCount === 1
                      ? "page"
                      : "pages"}
                  </p>
                </div>

                <div className="rounded-xl border border-border bg-muted/40 px-3 py-2.5">
                  <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                    <Hash className="h-3.5 w-3.5" />
                    <span>Word count</span>
                  </div>
                  <p className="mt-0.5 font-mono text-sm font-semibold">
                    {review.formattingAndLength.wordCount}
                  </p>
                </div>

                <div className="rounded-xl border border-border bg-muted/40 px-3 py-2.5">
                  <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                    <Layers className="h-3.5 w-3.5" />
                    <span>ATS status</span>
                  </div>
                  <p className="mt-0.5 font-mono text-sm font-semibold">
                    {review.atsAnalysis.compatibilityStatus}
                  </p>
                </div>

                <div className="rounded-xl border border-border bg-muted/40 px-3 py-2.5">
                  <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                    <Gauge className="h-3.5 w-3.5" />
                    <span>Quantified</span>
                  </div>
                  <p className="mt-0.5 font-mono text-sm font-semibold">
                    {review.quantificationAudit.quantificationRate}%
                  </p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
