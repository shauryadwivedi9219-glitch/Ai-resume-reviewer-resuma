"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Check, Loader2 } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

const STEPS = [
  {
    label: "Parsing",
    detail: "Extracting text, structure, and layout signals",
  },
  {
    label: "Checking ATS",
    detail: "Auditing headings, formatting, and parseability",
  },
  {
    label: "Analyzing content",
    detail: "Evaluating impact, metrics, and language clarity",
  },
  {
    label: "Scoring",
    detail: "Calibrating all 10 rubric dimensions",
  },
  {
    label: "Writing feedback",
    detail: "Crafting concrete bullet rewrites and action items",
  },
];

interface AnalyzingViewProps {
  fileName?: string;
  onCancel?: () => void;
}

export function AnalyzingView({ fileName, onCancel }: AnalyzingViewProps) {
  const [activeIndex, setActiveIndex] = React.useState(0);

  React.useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    const delays = [1400, 3200, 5600, 8200];

    delays.forEach((delay, idx) => {
      timers.push(
        setTimeout(() => {
          setActiveIndex(idx + 1);
        }, delay)
      );
    });

    return () => {
      timers.forEach(clearTimeout);
    };
  }, []);

  const progressPct = Math.min(94, Math.round(((activeIndex + 1) / STEPS.length) * 90));

  return (
    <main className="mx-auto flex w-full max-w-xl flex-1 items-center justify-center px-4 py-16 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="w-full rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-[0_1px_2px_rgba(0,0,0,0.03),0_12px_32px_-12px_rgba(0,0,0,0.08)] dark:shadow-none space-y-7"
        aria-live="polite"
        aria-busy="true"
      >
        <div className="space-y-2 text-center">
          <p className="text-xs font-medium uppercase tracking-widest text-accent">
            Deep Review in Progress
          </p>
          <h1 className="font-serif text-3xl tracking-tight text-foreground">
            Reviewing your resume
          </h1>
          {fileName && (
            <p className="text-xs text-muted-foreground truncate">
              Analyzing <span className="font-medium text-foreground">{fileName}</span>
            </p>
          )}
        </div>

        <Progress value={progressPct} className="h-1.5" />

        <ol className="space-y-3">
          {STEPS.map((step, index) => {
            const isDone = index < activeIndex;
            const isActive = index === activeIndex;

            return (
              <motion.li
                key={step.label}
                initial={{ opacity: 0.5 }}
                animate={{ opacity: isDone || isActive ? 1 : 0.45 }}
                className={cn(
                  "flex items-start gap-3.5 rounded-xl border px-4 py-3 transition-colors",
                  isActive
                    ? "border-accent/40 bg-accent-soft/40"
                    : isDone
                    ? "border-border bg-muted/30"
                    : "border-transparent bg-transparent"
                )}
              >
                <div
                  className={cn(
                    "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-medium",
                    isDone
                      ? "bg-emerald-500 text-white"
                      : isActive
                      ? "bg-accent text-accent-foreground"
                      : "border border-border bg-muted text-muted-foreground"
                  )}
                >
                  {isDone ? (
                    <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                  ) : isActive ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <span>{index + 1}</span>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <p
                    className={cn(
                      "text-sm font-medium",
                      isActive || isDone
                        ? "text-foreground"
                        : "text-muted-foreground"
                    )}
                  >
                    {step.label}
                  </p>
                  <p className="text-xs text-muted-foreground">{step.detail}</p>
                </div>
              </motion.li>
            );
          })}
        </ol>

        <div className="flex flex-col items-center gap-2 pt-2 text-center">
          <p className="text-xs text-muted-foreground">
            Usually completes in 8–18 seconds. Processing strictly in memory.
          </p>
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="mt-1 text-xs text-muted-foreground underline underline-offset-4 hover:text-foreground cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
            >
              Cancel and return to upload
            </button>
          )}
        </div>
      </motion.div>
    </main>
  );
}
