import { InsightType, TransactionType } from "@prisma/client";
import { endOfMonth, startOfMonth, subMonths } from "date-fns";
import { prisma } from "@/lib/prisma";
import type { FinanceData, FinanceInsight, TransactionKind } from "@/lib/finance-types";

const demoEmail = "demo@walletflow.app";

const baseCategories = [
  { name: "Food", slug: "food", icon: "Utensils", color: "#4F7CFF", type: TransactionType.EXPENSE },
  { name: "Transport", slug: "transport", icon: "Train", color: "#37C99E", type: TransactionType.EXPENSE },
  { name: "Subscriptions", slug: "subscriptions", icon: "Repeat", color: "#A78BFA", type: TransactionType.EXPENSE },
  { name: "Gym", slug: "gym", icon: "Dumbbell", color: "#F2B84B", type: TransactionType.EXPENSE },
  { name: "Gaming", slug: "gaming", icon: "Gamepad2", color: "#FF7A7A", type: TransactionType.EXPENSE },
  { name: "Coffee", slug: "coffee", icon: "Coffee", color: "#8B5E3C", type: TransactionType.EXPENSE },
  { name: "Salary", slug: "salary", icon: "Wallet", color: "#37C99E", type: TransactionType.INCOME }
];

export async function ensureDemoUser() {
  const user = await prisma.user.upsert({
    where: { email: demoEmail },
    update: {},
    create: {
      email: demoEmail,
      name: "Tiago",
      currency: "USD",
      locale: "en",
      monthlyTarget: 1100
    }
  });

  await Promise.all(
    baseCategories.map((category) =>
      prisma.category.upsert({
        where: { userId_slug: { userId: user.id, slug: category.slug } },
        update: category,
        create: { ...category, userId: user.id }
      })
    )
  );

  return user;
}

function asNumber(value: unknown) {
  return Number(value ?? 0);
}

function monthKey(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

function buildSeries(transactions: Array<{ amount: unknown; type: TransactionType; occurredAt: Date }>, currentMonth: Date) {
  const previousMonth = subMonths(currentMonth, 1);
  const days = [1, 5, 10, 15, 20, 25, endOfMonth(currentMonth).getDate()];

  return days.map((day) => {
    const current = transactions
      .filter((transaction) => monthKey(transaction.occurredAt).getTime() === currentMonth.getTime())
      .filter((transaction) => transaction.type === TransactionType.EXPENSE && transaction.occurredAt.getDate() <= day)
      .reduce((sum, transaction) => sum + asNumber(transaction.amount), 0);
    const previous = transactions
      .filter((transaction) => monthKey(transaction.occurredAt).getTime() === previousMonth.getTime())
      .filter((transaction) => transaction.type === TransactionType.EXPENSE && transaction.occurredAt.getDate() <= day)
      .reduce((sum, transaction) => sum + asNumber(transaction.amount), 0);

    return { day: String(day), current: Math.round(current), previous: Math.round(previous) };
  });
}

function buildInsights(input: {
  currentExpenses: number;
  previousExpenses: number;
  budgets: Array<{ category: { name: string }; amount: unknown; spent: unknown }>;
  goals: Array<{ name: string; targetAmount: unknown; currentAmount: unknown }>;
  fridaySpend: number;
}): FinanceInsight[] {
  const change = input.previousExpenses > 0 ? Math.round(((input.currentExpenses - input.previousExpenses) / input.previousExpenses) * 100) : 0;
  const busiestBudget = input.budgets
    .map((budget) => ({ name: budget.category.name, ratio: asNumber(budget.spent) / Math.max(asNumber(budget.amount), 1) }))
    .sort((a, b) => b.ratio - a.ratio)[0];
  const nextGoal = input.goals[0];
  const monthsToGoal = nextGoal
    ? Math.max(1, Math.ceil((asNumber(nextGoal.targetAmount) - asNumber(nextGoal.currentAmount)) / 370))
    : 1;

  return [
    {
      id: "spend-trend",
      tone: change <= 0 ? "green" : change < 12 ? "blue" : "yellow",
      title: change <= 0 ? "Spending is calmer this month" : "Spending is climbing",
      body:
        change <= 0
          ? `You are spending ${Math.abs(change)}% less than last month at the same point.`
          : `You are spending ${change}% more than last month. Check flexible categories before the weekend.`,
      score: change <= 0 ? 86 : 72
    },
    {
      id: "budget-watch",
      tone: busiestBudget && busiestBudget.ratio > 0.9 ? "coral" : busiestBudget && busiestBudget.ratio > 0.75 ? "yellow" : "blue",
      title: busiestBudget ? `${busiestBudget.name} budget needs attention` : "Budgets are ready",
      body: busiestBudget
        ? `You have used ${Math.round(busiestBudget.ratio * 100)}% of this budget.`
        : "Add a budget to start receiving smarter spending nudges.",
      score: busiestBudget ? Math.max(45, 100 - Math.round(busiestBudget.ratio * 30)) : 60
    },
    {
      id: "goal-pace",
      tone: "green",
      title: nextGoal ? `${nextGoal.name} is ${monthsToGoal} months away` : "Create your first savings goal",
      body: nextGoal
        ? "At your current saving pace, this goal still looks reachable."
        : "Savings goals make the dashboard more personal and actionable.",
      score: 88
    },
    {
      id: "weekday-habit",
      tone: input.fridaySpend > 150 ? "yellow" : "blue",
      title: "Friday spending is worth watching",
      body: `Recent Friday expenses add up to $${Math.round(input.fridaySpend)}.`,
      score: 74
    }
  ];
}

export async function getFinanceData(): Promise<FinanceData> {
  const user = await ensureDemoUser();
  const now = new Date();
  const currentMonth = startOfMonth(now);
  const previousMonth = startOfMonth(subMonths(now, 1));
  const currentMonthEnd = endOfMonth(now);

  const [categories, transactions, budgets, goals] = await Promise.all([
    prisma.category.findMany({ where: { userId: user.id }, orderBy: { name: "asc" } }),
    prisma.transaction.findMany({
      where: { userId: user.id },
      include: { category: true },
      orderBy: { occurredAt: "desc" }
    }),
    prisma.budget.findMany({
      where: { userId: user.id, month: currentMonth },
      include: { category: true },
      orderBy: { updatedAt: "desc" }
    }),
    prisma.savingsGoal.findMany({ where: { userId: user.id }, orderBy: { targetDate: "asc" } })
  ]);

  const currentTransactions = transactions.filter((transaction) => transaction.occurredAt >= currentMonth && transaction.occurredAt <= currentMonthEnd);
  const previousTransactions = transactions.filter((transaction) => transaction.occurredAt >= previousMonth && transaction.occurredAt < currentMonth);
  const currentIncome = currentTransactions
    .filter((transaction) => transaction.type === TransactionType.INCOME)
    .reduce((sum, transaction) => sum + asNumber(transaction.amount), 0);
  const currentExpenses = currentTransactions
    .filter((transaction) => transaction.type === TransactionType.EXPENSE)
    .reduce((sum, transaction) => sum + asNumber(transaction.amount), 0);
  const previousExpenses = previousTransactions
    .filter((transaction) => transaction.type === TransactionType.EXPENSE)
    .reduce((sum, transaction) => sum + asNumber(transaction.amount), 0);
  const budgetLimit = budgets.reduce((sum, budget) => sum + asNumber(budget.amount), 0);
  const budgetSpent = budgets.reduce((sum, budget) => sum + asNumber(budget.spent), 0);
  const fridaySpend = transactions
    .filter((transaction) => transaction.occurredAt.getDay() === 5 && transaction.type === TransactionType.EXPENSE)
    .reduce((sum, transaction) => sum + asNumber(transaction.amount), 0);

  return {
    summary: {
      income: Math.round(currentIncome),
      expenses: Math.round(currentExpenses),
      balance: Math.round(currentIncome - currentExpenses),
      previousExpenses: Math.round(previousExpenses),
      expenseChangePercent: previousExpenses > 0 ? Math.round(((currentExpenses - previousExpenses) / previousExpenses) * 100) : 0,
      flexibleBudgetRemainingRatio: budgetLimit > 0 ? Math.max(0, (budgetLimit - budgetSpent) / budgetLimit) : 1
    },
    categories: categories.map((category) => ({
      id: category.id,
      name: category.name,
      slug: category.slug,
      icon: category.icon,
      color: category.color,
      type: category.type as TransactionKind,
      amount: Math.round(
        currentTransactions
          .filter((transaction) => transaction.categoryId === category.id && transaction.type === TransactionType.EXPENSE)
          .reduce((sum, transaction) => sum + asNumber(transaction.amount), 0)
      )
    })),
    transactions: transactions.slice(0, 40).map((transaction) => ({
      id: transaction.id,
      categoryId: transaction.categoryId,
      category: transaction.category.name,
      categorySlug: transaction.category.slug,
      merchant: transaction.merchant ?? transaction.category.name,
      note: transaction.note ?? "",
      amount: transaction.type === TransactionType.INCOME ? asNumber(transaction.amount) : -asNumber(transaction.amount),
      type: transaction.type as TransactionKind,
      date: transaction.occurredAt.toISOString(),
      icon: transaction.category.icon,
      color: transaction.category.color
    })),
    budgets: budgets.map((budget) => ({
      id: budget.id,
      category: budget.category.name,
      spent: Math.round(asNumber(budget.spent)),
      limit: Math.round(asNumber(budget.amount)),
      color: budget.category.color
    })),
    goals: goals.map((goal) => ({
      id: goal.id,
      name: goal.name,
      current: Math.round(asNumber(goal.currentAmount)),
      target: Math.round(asNumber(goal.targetAmount)),
      date: goal.targetDate.toISOString(),
      icon: goal.icon,
      color: goal.color
    })),
    insights: buildInsights({ currentExpenses, previousExpenses, budgets, goals, fridaySpend }),
    monthlySeries: buildSeries(transactions, currentMonth),
    heatmap: Array.from({ length: currentMonthEnd.getDate() }, (_, index) => {
      const day = index + 1;
      const value = currentTransactions
        .filter((transaction) => transaction.occurredAt.getDate() === day && transaction.type === TransactionType.EXPENSE)
        .reduce((sum, transaction) => sum + asNumber(transaction.amount), 0);
      return { day, value: Math.round(value) };
    })
  };
}

export async function createTransaction(input: {
  amount: number;
  type: TransactionKind;
  categoryId: string;
  note?: string;
  date?: string;
}) {
  const user = await ensureDemoUser();
  const category = await prisma.category.findFirstOrThrow({
    where: { id: input.categoryId, userId: user.id }
  });
  const occurredAt = input.date ? new Date(input.date) : new Date();

  await prisma.transaction.create({
    data: {
      userId: user.id,
      categoryId: category.id,
      type: input.type,
      amount: input.amount,
      note: input.note || null,
      merchant: input.type === "INCOME" ? "Income" : category.name,
      occurredAt
    }
  });

  if (input.type === "EXPENSE") {
    const month = startOfMonth(occurredAt);
    await prisma.budget.updateMany({
      where: { userId: user.id, categoryId: category.id, month },
      data: { spent: { increment: input.amount } }
    });
  }

  await prisma.insight.create({
    data: {
      userId: user.id,
      type: input.type === "INCOME" ? InsightType.TREND : InsightType.HABIT,
      title: input.type === "INCOME" ? "Income added" : `${category.name} updated`,
      body: input.type === "INCOME" ? "Your monthly balance now includes this income." : "Your budget and spending rhythm were refreshed.",
      score: 80
    }
  });
}
