"use client";

import { Lightbulb, Sparkles, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useExpenseStore } from "@/store/expense-store";

const toneClasses = {
  blue: "bg-primary/12 text-primary",
  green: "bg-[#37C99E]/15 text-[#168568]",
  yellow: "bg-[#F2B84B]/18 text-[#9B6B00]",
  coral: "bg-[#FF7A7A]/16 text-[#B83232]"
};

export function Insights() {
  const insights = useExpenseStore((state) => state.data?.insights ?? []);

  return (
    <section className="space-y-4">
      <div>
        <p className="text-sm font-medium text-muted-foreground">Automatic insights</p>
        <h2 className="text-2xl font-bold tracking-normal">Small nudges, better habits</h2>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {insights.map((insight, index) => (
          <Card key={insight.id} className={index === 0 ? "md:col-span-2" : ""}>
            <CardHeader>
              <div className={`grid size-11 place-items-center rounded-full ${toneClasses[insight.tone]}`}>
                {index === 0 ? <Sparkles className="size-5" /> : index === 1 ? <TrendingUp className="size-5" /> : <Lightbulb className="size-5" />}
              </div>
              <span className="text-sm font-bold text-muted-foreground">{insight.score}/100</span>
            </CardHeader>
            <CardContent>
              <CardTitle>{insight.title}</CardTitle>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{insight.body}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
