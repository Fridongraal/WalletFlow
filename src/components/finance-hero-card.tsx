"use client";

import { ArrowDownRight, ArrowUpRight, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { formatCurrency } from "@/lib/format";
import { useCountUp } from "@/hooks/use-count-up";
import { useExpenseStore } from "@/store/expense-store";

export function FinanceHeroCard() {
  const summary = useExpenseStore((state) => state.data?.summary);
  const income = useCountUp(summary?.income ?? 0);
  const expenses = useCountUp(summary?.expenses ?? 0);
  const balance = useCountUp(summary?.balance ?? 0);
  const change = summary?.expenseChangePercent ?? 0;

  return (
    <Card className="overflow-hidden border-primary/20 bg-primary text-primary-foreground">
      <CardContent className="relative p-6 sm:p-7">
        <div className="absolute right-[-3rem] top-[-4rem] size-44 rounded-full bg-white/12 blur-2xl" />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex items-center gap-2 text-sm font-semibold text-primary-foreground/80">
              <TrendingUp className="size-4" />
              May balance
            </div>
            <p className="mt-4 text-5xl font-bold tracking-normal sm:text-6xl">{formatCurrency(balance)}</p>
            <p className="mt-3 max-w-xl text-sm text-primary-foreground/80">
              {change <= 0
                ? `You are spending ${Math.abs(change)}% less than last month with a softer daily rhythm.`
                : `Expenses are ${change}% above last month. A small adjustment keeps the month calm.`}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:min-w-80">
            <motion.div className="rounded-lg bg-white/14 p-4" whileHover={{ y: -3 }}>
              <div className="flex items-center gap-2 text-sm text-primary-foreground/75">
                <ArrowUpRight className="size-4" />
                Income
              </div>
              <p className="mt-2 text-2xl font-bold">{formatCurrency(income)}</p>
            </motion.div>
            <motion.div className="rounded-lg bg-white/14 p-4" whileHover={{ y: -3 }}>
              <div className="flex items-center gap-2 text-sm text-primary-foreground/75">
                <ArrowDownRight className="size-4" />
                Expenses
              </div>
              <p className="mt-2 text-2xl font-bold">{formatCurrency(expenses)}</p>
            </motion.div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
