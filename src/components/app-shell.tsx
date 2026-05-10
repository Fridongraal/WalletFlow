"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { BarChart3, CreditCard, Home, PiggyBank, Settings, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useExpenseStore } from "@/store/expense-store";
import { QuickAddExpense } from "@/components/quick-add-expense";

const navItems = [
  { label: "Home", icon: Home },
  { label: "History", icon: CreditCard },
  { label: "Goals", icon: PiggyBank },
  { label: "Budgets", icon: BarChart3 },
  { label: "Settings", icon: Settings }
];

export function AppShell({ children }: { children: ReactNode }) {
  const openQuickAdd = useExpenseStore((state) => state.openQuickAdd);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-[-12rem] top-[-8rem] h-80 w-80 rounded-full bg-primary/12 blur-3xl" />
        <div className="absolute right-[-10rem] top-32 h-72 w-72 rounded-full bg-[#37C99E]/12 blur-3xl" />
      </div>
      <div className="relative mx-auto flex w-full max-w-7xl gap-6 px-4 pb-28 pt-5 md:px-6 lg:pb-8">
        <aside className="sticky top-5 hidden h-[calc(100vh-2.5rem)] w-64 shrink-0 rounded-lg border border-border/70 bg-card/80 p-4 shadow-soft backdrop-blur lg:block">
          <div className="flex items-center gap-3 px-2 py-3">
            <div className="grid size-11 place-items-center rounded-full bg-primary text-primary-foreground shadow-glow">
              <Sparkles className="size-5" />
            </div>
            <div>
              <p className="text-lg font-bold">WalletFlow</p>
              <p className="text-xs text-muted-foreground">Personal finance</p>
            </div>
          </div>
          <nav className="mt-8 space-y-2" aria-label="Primary navigation">
            {navItems.map((item, index) => (
              <a
                key={item.label}
                href={`#${item.label.toLowerCase()}`}
                className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground"
              >
                <item.icon className="size-5" />
                {item.label}
                {index === 0 && <span className="ml-auto size-2 rounded-full bg-primary" />}
              </a>
            ))}
          </nav>
          <Button className="mt-8 w-full" onClick={openQuickAdd}>
            <Sparkles className="size-4" />
            Quick add
          </Button>
        </aside>
        <motion.main
          className="w-full min-w-0"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        >
          {children}
        </motion.main>
      </div>
      <Button
        className="fixed bottom-24 right-5 z-40 size-14 shadow-glow lg:hidden"
        size="icon"
        onClick={openQuickAdd}
        aria-label="Quick add expense"
      >
        <Sparkles className="size-6" />
      </Button>
      <nav className="fixed inset-x-3 bottom-3 z-40 rounded-lg border border-border bg-card/92 px-2 py-2 shadow-soft backdrop-blur lg:hidden" aria-label="Mobile navigation">
        <div className="grid grid-cols-5">
          {navItems.map((item) => (
            <a key={item.label} href={`#${item.label.toLowerCase()}`} className="flex flex-col items-center gap-1 rounded-lg px-2 py-2 text-[11px] font-medium text-muted-foreground hover:bg-muted hover:text-foreground">
              <item.icon className="size-5" />
              {item.label}
            </a>
          ))}
        </div>
      </nav>
      <QuickAddExpense />
    </div>
  );
}
