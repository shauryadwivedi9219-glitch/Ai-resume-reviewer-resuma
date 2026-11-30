"use client";

import * as React from "react";
import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { SectionWrapper } from "@/components/results/section-wrapper";
import { ResumeReview } from "@/lib/schemas";
import { getScoreColorClasses } from "@/lib/utils";

interface ScoreBreakdownSectionProps {
  breakdown: ResumeReview["scoreBreakdown"];
}

const emptySubscribe = () => () => {};

export function ScoreBreakdownSection({
  breakdown,
}: ScoreBreakdownSectionProps) {
  const mounted = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const dimensions = [
    { key: "ATS compatibility", short: "ATS", ...breakdown.atsCompatibility },
    { key: "Content quality", short: "Content", ...breakdown.contentQuality },
    {
      key: "Impact & quantification",
      short: "Impact",
      ...breakdown.impactAndQuantification,
    },
    {
      key: "Clarity & conciseness",
      short: "Clarity",
      ...breakdown.clarityAndConciseness,
    },
    {
      key: "Formatting & layout",
      short: "Format",
      ...breakdown.formattingAndLayout,
    },
    {
      key: "Grammar & spelling",
      short: "Grammar",
      ...breakdown.grammarAndSpelling,
    },
    {
      key: "Keyword relevance",
      short: "Keywords",
      ...breakdown.keywordRelevance,
    },
    { key: "Professional tone", short: "Tone", ...breakdown.professionalTone },
    {
      key: "Section completeness",
      short: "Sections",
      ...breakdown.sectionCompleteness,
    },
    {
      key: "Role / seniority fit",
      short: "Role Fit",
      ...breakdown.roleSeniorityFit,
    },
  ];

  const radarData = dimensions.map((d) => ({
    subject: d.short,
    fullName: d.key,
    score: d.score,
  }));

  return (
    <SectionWrapper
      id="score-breakdown"
      title="Score Breakdown"
      subtitle="Every dimension is scored 0–100 and grounded in specific resume evidence."
    >
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Radar Chart Card */}
        <Card className="lg:col-span-5 flex flex-col justify-center">
          <CardContent className="p-4 sm:p-6">
            <div className="h-[320px] w-full">
              {mounted ? (
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart
                    cx="50%"
                    cy="50%"
                    outerRadius="72%"
                    data={radarData}
                  >
                    <PolarGrid stroke="var(--border)" />
                    <PolarAngleAxis
                      dataKey="subject"
                      tick={{
                        fill: "var(--muted-foreground)",
                        fontSize: 11,
                      }}
                    />
                    <PolarRadiusAxis
                      angle={30}
                      domain={[0, 100]}
                      tick={false}
                      axisLine={false}
                    />
                    <Radar
                      name="Score"
                      dataKey="score"
                      stroke="var(--accent)"
                      fill="var(--accent)"
                      fillOpacity={0.2}
                      strokeWidth={2}
                      isAnimationActive={false}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "var(--card)",
                        borderColor: "var(--border)",
                        borderRadius: "12px",
                        fontSize: "12px",
                        color: "var(--foreground)",
                      }}
                      formatter={(value) => [`${value}/100`, "Score"]}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full w-full animate-pulse rounded-xl bg-muted/50" />
              )}
            </div>
          </CardContent>
        </Card>

        {/* Individual Dimension Cards */}
        <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
          {dimensions.map((dim) => {
            const color = getScoreColorClasses(dim.score);
            return (
              <Card key={dim.key} className="p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-medium text-foreground">
                    {dim.key}
                  </span>
                  <span className={`font-mono text-sm font-semibold ${color.text}`}>
                    {dim.score}
                  </span>
                </div>
                <Progress
                  value={dim.score}
                  className="mt-2 h-1.5"
                  indicatorClassName={color.bar}
                />
                <p className="mt-2.5 text-xs leading-relaxed text-muted-foreground">
                  {dim.explanation}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
}
