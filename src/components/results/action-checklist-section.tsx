"use client";

import * as React from "react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { SectionWrapper } from "@/components/results/section-wrapper";
import { ImpactLevel, ResumeReview } from "@/lib/schemas";
import { cn, getImpactBadgeClasses } from "@/lib/utils";

interface ActionChecklistSectionProps {
  items: ResumeReview["actionChecklist"];
}

export function ActionChecklistSection({ items }: ActionChecklistSectionProps) {
  const [checkedIds, setCheckedIds] = React.useState<Record<string, boolean>>(
    {}
  );

  const toggleItem = (id: string) => {
    setCheckedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const completedCount = items.filter((item) => checkedIds[item.id]).length;
  const pct =
    items.length > 0 ? Math.round((completedCount / items.length) * 100) : 0;

  const groups: ImpactLevel[] = ["High", "Medium", "Low"];

  return (
    <SectionWrapper
      id="action-checklist"
      title="Action Checklist"
      subtitle="Work through these edits in priority order and check them off as you update your resume."
      badge={
        <Badge variant="secondary" className="font-mono">
          {completedCount} / {items.length} done
        </Badge>
      }
    >
      <Card className="p-5 sm:p-6 space-y-6">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground">Completion progress</span>
            <span className="font-mono font-semibold text-foreground">
              {pct}%
            </span>
          </div>
          <Progress value={pct} />
        </div>

        <div className="space-y-6">
          {groups.map((priority) => {
            const groupItems = items.filter((i) => i.priority === priority);
            if (groupItems.length === 0) return null;

            return (
              <div key={priority} className="space-y-2.5">
                <div className="flex items-center gap-2">
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${getImpactBadgeClasses(
                      priority
                    )}`}
                  >
                    {priority} priority
                  </span>
                  <span className="text-xs text-muted-foreground">
                    ({groupItems.length})
                  </span>
                </div>

                <div className="divide-y divide-border rounded-xl border border-border overflow-hidden">
                  {groupItems.map((item) => {
                    const checked = Boolean(checkedIds[item.id]);
                    return (
                      <label
                        key={item.id}
                        className={cn(
                          "flex items-start gap-3.5 px-4 py-3 text-sm transition-colors cursor-pointer hover:bg-muted/40",
                          checked && "bg-muted/30"
                        )}
                      >
                        <Checkbox
                          checked={checked}
                          onCheckedChange={() => toggleItem(item.id)}
                          className="mt-0.5"
                        />
                        <div className="flex-1 space-y-1">
                          <p
                            className={cn(
                              "leading-snug text-foreground transition-opacity",
                              checked && "line-through opacity-55"
                            )}
                          >
                            {item.task}
                          </p>
                          <div className="flex flex-wrap items-center gap-2 text-[11px] text-muted-foreground">
                            <span>{item.category}</span>
                            <span>·</span>
                            <span>~{item.estimatedEffort}</span>
                          </div>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </SectionWrapper>
  );
}
