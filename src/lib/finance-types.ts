export type TransactionKind = "INCOME" | "EXPENSE";

export type FinanceCategory = {
  id: string;
  name: string;
  slug: string;
  icon: string;
  color: string;
  type: TransactionKind;
  amount: number;
};

export type FinanceTransaction = {
  id: string;
  categoryId: string;
  category: string;
  categorySlug: string;
  merchant: string;
  note: string;
  amount: number;
  type: TransactionKind;
  date: string;
  icon: string;
  color: string;
};

export type FinanceBudget = {
  id: string;
  category: string;
  spent: number;
  limit: number;
  color: string;
};

export type FinanceGoal = {
  id: string;
  name: string;
  current: number;
  target: number;
  date: string;
  icon: string;
  color: string;
};

export type FinanceInsight = {
  id: string;
  tone: "blue" | "green" | "yellow" | "coral";
  title: string;
  body: string;
  score: number;
};

export type MonthlyPoint = {
  day: string;
  current: number;
  previous: number;
};

export type HeatmapPoint = {
  day: number;
  value: number;
};

export type FinanceSummary = {
  income: number;
  expenses: number;
  balance: number;
  previousExpenses: number;
  expenseChangePercent: number;
  flexibleBudgetRemainingRatio: number;
};

export type FinanceData = {
  summary: FinanceSummary;
  categories: FinanceCategory[];
  transactions: FinanceTransaction[];
  budgets: FinanceBudget[];
  goals: FinanceGoal[];
  insights: FinanceInsight[];
  monthlySeries: MonthlyPoint[];
  heatmap: HeatmapPoint[];
};
