"use client";

import * as React from "react";
import { ArrowRight, Check, Copy } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SectionWrapper } from "@/components/results/section-wrapper";
import { ResumeReview } from "@/lib/schemas";

interface BulletRewritesSectionProps {
  rewrites: ResumeReview["bulletRewrites"];
}

export function BulletRewritesSection({ rewrites }: BulletRewritesSectionProps) {
  const [copiedIndex, setCopiedIndex] = React.useState<number | null>(null);

  const handleCopy = async (text: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIndex(idx);
      setTimeout(() => setCopiedIndex(null), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <SectionWrapper
      id="bullet-rewrites"
      title="Bullet-Point Rewrite Tool"
      subtitle="Side-by-side upgrades for weak bullets—ready to copy straight into your resume."
      badge={<Badge variant="secondary">{rewrites.length} rewrites</Badge>}
    >
      <div className="space-y-4">
        {rewrites.map((item, idx) => {
          const isCopied = copiedIndex === idx;
          return (
            <Card key={idx} className="p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="outline">{item.section}</Badge>
                  <span className="text-xs font-medium text-muted-foreground">
                    {item.roleOrContext}
                  </span>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => handleCopy(item.improved, idx)}
                  aria-label={`Copy improved bullet for ${item.roleOrContext}`}
                >
                  {isCopied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy rewrite</span>
                    </>
                  )}
                </Button>
              </div>

              <div className="grid gap-3 md:grid-cols-2">
                <div className="rounded-xl border border-rose-200/70 bg-rose-50/40 p-3.5 dark:border-rose-900/50 dark:bg-rose-950/20 space-y-1.5">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-rose-700 dark:text-rose-300">
                    Original
                  </span>
                  <p className="text-sm leading-relaxed text-foreground/85">
                    {item.original}
                  </p>
                </div>

                <div className="rounded-xl border border-emerald-200/70 bg-emerald-50/40 p-3.5 dark:border-emerald-900/50 dark:bg-emerald-950/20 space-y-1.5">
                  <span className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                    <ArrowRight className="h-3 w-3" />
                    <span>Improved</span>
                  </span>
                  <p className="text-sm leading-relaxed text-foreground">
                    {item.improved}
                  </p>
                </div>
              </div>

              <p className="text-xs leading-relaxed text-muted-foreground">
                <span className="font-semibold text-foreground">
                  Why this is better:{" "}
                </span>
                {item.whyBetter}
              </p>
            </Card>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
