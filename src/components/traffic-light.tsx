"use client";

import { CheckCircle2, CircleAlert, CircleGauge } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useExpenseStore } from "@/store/expense-store";

export function TrafficLight() {
  const remainingBudget = useExpenseStore((state) => state.data?.summary.flexibleBudgetRemainingRatio ?? 1);
  const state = remainingBudget > 0.45 ? "blue" : remainingBudget > 0.18 ? "yellow" : "red";

  const copy = {
    blue: {
      icon: CheckCircle2,
      title: "You are cruising",
      body: `${Math.round(remainingBudget * 100)}% of flexible budget is still available.`,
      className: "bg-primary/12 text-primary"
    },
    yellow: {
      icon: CircleGauge,
      title: "Keep it light",
      body: "Budget is getting tighter this week.",
      className: "bg-[#F2B84B]/18 text-[#9B6B00]"
    },
    red: {
      icon: CircleAlert,
      title: "Over budget",
      body: "Pause flexible spending until next cycle.",
      className: "bg-[#FF7A7A]/18 text-[#B83232]"
    }
  }[state];
  const Icon = copy.icon;

  return (
    <Card>
      <CardContent className="p-5">
        <div className="flex items-center gap-4">
          <div className={`grid size-14 place-items-center rounded-full ${copy.className}`}>
            <Icon className="size-7" />
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground">Financial traffic light</p>
            <h2 className="text-xl font-bold">{copy.title}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{copy.body}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
