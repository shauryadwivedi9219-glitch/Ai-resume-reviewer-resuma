"use client";

import * as React from "react";
import { MessageSquareQuote } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { SectionWrapper } from "@/components/results/section-wrapper";
import { ResumeReview } from "@/lib/schemas";

interface InterviewQuestionsSectionProps {
  questions: ResumeReview["likelyInterviewQuestions"];
}

export function InterviewQuestionsSection({
  questions,
}: InterviewQuestionsSectionProps) {
  return (
    <SectionWrapper
      id="interview-questions"
      title="Likely Interview Questions"
      subtitle="Questions an interviewer will likely ask based directly on claims and gaps in your resume."
      badge={<Badge variant="secondary">{questions.length} questions</Badge>}
    >
      <Accordion type="multiple" defaultValue={["q-0", "q-1"]} className="space-y-2.5">
        {questions.map((q, idx) => (
          <AccordionItem key={idx} value={`q-${idx}`}>
            <AccordionTrigger>
              <div className="flex flex-1 items-start gap-3 pr-2 text-left">
                <span className="mt-0.5 font-mono text-xs font-semibold text-accent">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <div className="space-y-1">
                  <p className="text-sm font-medium text-foreground">
                    {q.question}
                  </p>
                  <Badge variant="secondary" className="text-[11px]">
                    {q.focusArea}
                  </Badge>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <div className="space-y-2 pl-7 text-xs leading-relaxed">
                <p className="text-muted-foreground">
                  <span className="font-semibold text-foreground">
                    Why they&apos;ll ask:{" "}
                  </span>
                  {q.resumeTrigger}
                </p>
                <div className="flex items-start gap-2 rounded-xl border border-border bg-muted/40 p-3">
                  <MessageSquareQuote className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                  <p className="text-foreground/90">
                    <span className="font-semibold">How to prepare: </span>
                    {q.answeringTip}
                  </p>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </SectionWrapper>
  );
}
