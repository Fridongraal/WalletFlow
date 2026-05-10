"use client";

import { formatCurrency } from "@/lib/format";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useExpenseStore } from "@/store/expense-store";

export function Budgets() {
  const budgets = useExpenseStore((state) => state.data?.budgets ?? []);

  return (
    <section id="budgets" className="space-y-4">
      <div>
        <p className="text-sm font-medium text-muted-foreground">Limits</p>
        <h2 className="text-2xl font-bold tracking-normal">Category budgets</h2>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {budgets.map((budget) => {
          const ratio = (budget.spent / budget.limit) * 100;
          const state = ratio > 90 ? "Tight" : ratio > 75 ? "Watch" : "Healthy";
          return (
            <Card key={budget.category}>
              <CardHeader>
                <CardTitle>{budget.category}</CardTitle>
                <span className="rounded-full bg-muted px-3 py-1 text-xs font-bold text-muted-foreground">{state}</span>
              </CardHeader>
              <CardContent>
                <div className="flex items-end justify-between">
                  <p className="text-2xl font-bold">{formatCurrency(budget.spent)}</p>
                  <p className="text-sm text-muted-foreground">of {formatCurrency(budget.limit)}</p>
                </div>
                <div className="mt-4">
                  <Progress value={ratio} indicatorClassName={ratio > 90 ? "bg-[#FF7A7A]" : ratio > 75 ? "bg-[#F2B84B]" : "bg-[#37C99E]"} />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
