import { budgets, goals, monthlySeries, transactions } from "@/data/demo";

export type Insight = {
  id: string;
  tone: "blue" | "green" | "yellow" | "coral";
  title: string;
  body: string;
  score: number;
};

const toneByScore = (score: number): Insight["tone"] => {
  if (score >= 85) return "green";
  if (score >= 70) return "blue";
  if (score >= 55) return "yellow";
  return "coral";
};

export function generateInsights(): Insight[] {
  const currentTotal = monthlySeries.at(-1)?.current ?? 0;
  const previousTotal = monthlySeries.at(-1)?.previous ?? 0;
  const change = Math.round(((currentTotal - previousTotal) / previousTotal) * 100);
  const busiestBudget = budgets
    .map((budget) => ({ ...budget, ratio: budget.spent / budget.limit }))
    .sort((a, b) => b.ratio - a.ratio)[0];
  const pcGoal = goals.find((goal) => goal.name === "New PC") ?? goals[0];
  const remaining = pcGoal.target - pcGoal.current;
  const estimatedMonths = Math.max(1, Math.ceil(remaining / 370));
  const fridaySpend = transactions
    .filter((transaction) => new Date(transaction.date).getDay() === 5)
    .reduce((sum, transaction) => sum + Math.abs(Math.min(transaction.amount, 0)), 0);

  return [
    {
      id: "spend-trend",
      tone: toneByScore(82),
      title: change < 0 ? "Spending is calmer this month" : "Spending is climbing",
      body:
        change < 0
          ? `You are spending ${Math.abs(change)}% less than last month at the same point. Keep the pace and you will free up extra cash.`
          : `You are spending ${change}% more than last month. Check flexible categories before the weekend.`,
      score: 82
    },
    {
      id: "budget-watch",
      tone: toneByScore(68),
      title: `${busiestBudget.category} is close to its limit`,
      body: `You have used ${Math.round(busiestBudget.ratio * 100)}% of this budget. A small cap for the next few days keeps it comfortable.`,
      score: 68
    },
    {
      id: "goal-pace",
      tone: toneByScore(88),
      title: `${pcGoal.name} is ${estimatedMonths} months away`,
      body: `If you keep saving around $370 monthly, this goal lands on schedule with room for a softer month.`,
      score: 88
    },
    {
      id: "weekday-habit",
      tone: toneByScore(74),
      title: "Fridays are your highest-spend moment",
      body: `Recent Friday spending is $${Math.round(fridaySpend)}. Planning one Friday budget in advance will make the week feel lighter.`,
      score: 74
    }
  ];
}
