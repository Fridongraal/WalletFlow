import { differenceInCalendarDays } from "date-fns";
import { goals } from "@/data/demo";
import { formatCurrency } from "@/lib/format";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export function Goals() {
  return (
    <section id="goals" className="space-y-4">
      <div>
        <p className="text-sm font-medium text-muted-foreground">Savings</p>
        <h2 className="text-2xl font-bold tracking-normal">Goals that feel reachable</h2>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {goals.map((goal) => {
          const Icon = goal.icon;
          const progress = (goal.current / goal.target) * 100;
          const daysLeft = differenceInCalendarDays(new Date(`2026 ${goal.date}`), new Date("2026-05-10"));
          return (
            <Card key={goal.name}>
              <CardHeader>
                <div className="grid size-11 place-items-center rounded-full" style={{ backgroundColor: `${goal.color}22`, color: goal.color }}>
                  <Icon className="size-5" />
                </div>
                <span className="text-sm font-semibold text-muted-foreground">{Math.max(daysLeft, 0)} days</span>
              </CardHeader>
              <CardContent>
                <CardTitle>{goal.name}</CardTitle>
                <p className="mt-2 text-sm text-muted-foreground">{formatCurrency(goal.current)} saved of {formatCurrency(goal.target)}</p>
                <div className="mt-5">
                  <Progress value={progress} indicatorClassName="bg-[#37C99E]" />
                </div>
                <p className="mt-3 text-sm font-semibold">{Math.round(progress)}% complete</p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
