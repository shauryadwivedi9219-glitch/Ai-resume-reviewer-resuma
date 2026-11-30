"use client";

import * as React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { SectionWrapper } from "@/components/results/section-wrapper";
import { ResumeReview } from "@/lib/schemas";

interface LanguageCheckSectionProps {
  language: ResumeReview["languageCheck"];
}

export function LanguageCheckSection({ language }: LanguageCheckSectionProps) {
  const { actionVerbAnalysis } = language;

  return (
    <SectionWrapper
      id="language-check"
      title="Language & Writing Check"
      subtitle="Grammar accuracy, passive voice, tense consistency, clichés, and action-verb strength."
    >
      {/* Action Verb Summary */}
      <Card className="p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-foreground">
            Action-Verb Strength Analysis
          </h3>
          <div className="flex items-center gap-2 text-xs">
            <Badge variant="success">
              {actionVerbAnalysis.strongVerbsCount} strong verbs
            </Badge>
            <Badge variant="warning">
              {actionVerbAnalysis.weakVerbsCount} weak verbs
            </Badge>
          </div>
        </div>

        <p className="text-sm text-muted-foreground">
          {actionVerbAnalysis.summary}
        </p>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-muted-foreground">
              Strong verbs used
            </p>
            <div className="flex flex-wrap gap-1.5">
              {actionVerbAnalysis.topStrongVerbs.length > 0 ? (
                actionVerbAnalysis.topStrongVerbs.map((v, i) => (
                  <Badge key={i} variant="secondary">
                    {v}
                  </Badge>
                ))
              ) : (
                <span className="text-xs text-muted-foreground">None highlighted</span>
              )}
            </div>
          </div>

          <div className="space-y-1.5">
            <p className="text-xs font-medium text-muted-foreground">
              Suggested power verbs to swap in
            </p>
            <div className="flex flex-wrap gap-1.5">
              {actionVerbAnalysis.suggestedPowerVerbs.map((v, i) => (
                <Badge key={i} variant="default">
                  {v}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* Collapsible Detailed Writing Checks */}
      <Accordion
        type="multiple"
        defaultValue={["grammar", "weak-words"]}
        className="space-y-3"
      >
        <AccordionItem value="grammar">
          <AccordionTrigger>
            <div className="flex flex-1 items-center justify-between pr-2">
              <span>Grammar &amp; Spelling Errors</span>
              <Badge
                variant={
                  language.grammarAndSpellingErrors.length === 0
                    ? "success"
                    : "destructive"
                }
              >
                {language.grammarAndSpellingErrors.length}
              </Badge>
            </div>
          </AccordionTrigger>
          <AccordionContent>
            {language.grammarAndSpellingErrors.length === 0 ? (
              <p className="text-xs text-muted-foreground">
                No grammar or spelling mistakes detected.
              </p>
            ) : (
              <div className="space-y-2.5">
                {language.grammarAndSpellingErrors.map((err, i) => (
                  <div
                    key={i}
                    className="rounded-xl border border-border bg-muted/30 p-3 text-xs space-y-1"
                  >
                    <p>
                      <span className="line-through text-rose-600 dark:text-rose-400">
                        {err.original}
                      </span>{" "}
                      →{" "}
                      <span className="font-semibold text-emerald-700 dark:text-emerald-300">
                        {err.correction}
                      </span>
                    </p>
                    <p className="text-muted-foreground">{err.explanation}</p>
                  </div>
                ))}
              </div>
            )}
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="weak-words">
          <AccordionTrigger>
            <div className="flex flex-1 items-center justify-between pr-2">
              <span>Weak or Overused Words</span>
              <Badge variant="secondary">
                {language.weakOrOverusedWords.length}
              </Badge>
            </div>
          </AccordionTrigger>
          <AccordionContent>
            {language.weakOrOverusedWords.length === 0 ? (
              <p className="text-xs text-muted-foreground">
                No glaring overused words found.
              </p>
            ) : (
              <div className="space-y-2.5">
                {language.weakOrOverusedWords.map((w, i) => (
                  <div
                    key={i}
                    className="rounded-xl border border-border bg-muted/30 p-3 text-xs space-y-1"
                  >
                    <p className="font-semibold text-foreground">
                      &ldquo;{w.word}&rdquo;{" "}
                      <span className="font-normal text-muted-foreground">
                        — {w.context}
                      </span>
                    </p>
                    <p className="text-muted-foreground">
                      Try instead:{" "}
                      <span className="font-medium text-foreground">
                        {w.alternatives.join(", ")}
                      </span>
                    </p>
                  </div>
                ))}
              </div>
            )}
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="passive">
          <AccordionTrigger>
            <div className="flex flex-1 items-center justify-between pr-2">
              <span>Passive Voice &amp; Tense Consistency</span>
              <Badge variant="secondary">
                {language.passiveVoiceInstances.length +
                  language.tenseInconsistencies.length}
              </Badge>
            </div>
          </AccordionTrigger>
          <AccordionContent>
            <div className="space-y-3 text-xs">
              {language.passiveVoiceInstances.length === 0 &&
              language.tenseInconsistencies.length === 0 ? (
                <p className="text-muted-foreground">
                  Active voice and verb tenses are consistent throughout.
                </p>
              ) : (
                <>
                  {language.passiveVoiceInstances.map((p, i) => (
                    <div
                      key={`p-${i}`}
                      className="rounded-xl border border-border bg-muted/30 p-3 space-y-1"
                    >
                      <Badge variant="warning">Passive voice</Badge>
                      <p className="text-muted-foreground italic">
                        &ldquo;{p.excerpt}&rdquo;
                      </p>
                      <p className="text-foreground">
                        <span className="font-medium">Active: </span>
                        {p.activeSuggestion}
                      </p>
                    </div>
                  ))}
                  {language.tenseInconsistencies.map((t, i) => (
                    <div
                      key={`t-${i}`}
                      className="rounded-xl border border-border bg-muted/30 p-3 space-y-1"
                    >
                      <Badge variant="warning">Tense inconsistency</Badge>
                      <p className="text-muted-foreground italic">
                        &ldquo;{t.excerpt}&rdquo; — {t.issue}
                      </p>
                      <p className="text-foreground">
                        <span className="font-medium">Correction: </span>
                        {t.correction}
                      </p>
                    </div>
                  ))}
                </>
              )}
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="buzzwords">
          <AccordionTrigger>
            <div className="flex flex-1 items-center justify-between pr-2">
              <span>Buzzwords &amp; Clichés</span>
              <Badge variant="secondary">
                {language.buzzwordsAndCliches.length}
              </Badge>
            </div>
          </AccordionTrigger>
          <AccordionContent>
            {language.buzzwordsAndCliches.length === 0 ? (
              <p className="text-xs text-muted-foreground">
                No empty corporate clichés detected.
              </p>
            ) : (
              <div className="space-y-2.5">
                {language.buzzwordsAndCliches.map((b, i) => (
                  <div
                    key={i}
                    className="rounded-xl border border-border bg-muted/30 p-3 text-xs space-y-1"
                  >
                    <p className="font-medium text-rose-700 dark:text-rose-300">
                      Cliché: &ldquo;{b.phrase}&rdquo;
                    </p>
                    <p className="text-muted-foreground">
                      Replace with concrete evidence:{" "}
                      <span className="text-foreground">{b.replacement}</span>
                    </p>
                  </div>
                ))}
              </div>
            )}
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </SectionWrapper>
  );
}
