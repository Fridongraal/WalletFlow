"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, Plus, TrendingDown, TrendingUp } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useExpenseStore } from "@/store/expense-store";
import { getIcon } from "@/lib/category-icons";
import type { TransactionKind } from "@/lib/finance-types";

const expenseSchema = z.object({
  amount: z.coerce.number().positive("Enter an amount"),
  type: z.enum(["INCOME", "EXPENSE"]),
  category: z.string().min(1, "Choose a category"),
  note: z.string().optional(),
  date: z.string().optional()
});

type ExpenseForm = z.infer<typeof expenseSchema>;

export function QuickAddExpense() {
  const isOpen = useExpenseStore((state) => state.isQuickAddOpen);
  const close = useExpenseStore((state) => state.closeQuickAdd);
  const categories = useExpenseStore((state) => state.data?.categories ?? []);
  const addTransaction = useExpenseStore((state) => state.addTransaction);
  const isSaving = useExpenseStore((state) => state.isSaving);
  const error = useExpenseStore((state) => state.error);
  const [step, setStep] = useState(1);
  const form = useForm<ExpenseForm>({
    resolver: zodResolver(expenseSchema),
    defaultValues: { amount: 24, type: "EXPENSE", category: "", note: "", date: new Date().toISOString().slice(0, 10) }
  });
  const selectedType = form.watch("type");
  const visibleCategories = useMemo(
    () => categories.filter((category) => category.type === selectedType),
    [categories, selectedType]
  );

  useEffect(() => {
    if (!visibleCategories.length) return;
    const currentCategory = form.getValues("category");
    if (!visibleCategories.some((category) => category.id === currentCategory)) {
      form.setValue("category", visibleCategories[0].id);
    }
  }, [form, visibleCategories]);

  async function submit(values: ExpenseForm) {
    await addTransaction({
      amount: values.amount,
      type: values.type,
      categoryId: values.category,
      note: values.note,
      date: values.date
    });
    form.reset();
    setStep(1);
  }

  function setType(type: TransactionKind) {
    form.setValue("type", type);
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => (!open ? close() : null)}>
      <DialogContent>
        <DialogTitle className="text-2xl font-bold tracking-normal">Quick add expense</DialogTitle>
        <DialogDescription className="text-muted-foreground">Add income or expenses in seconds.</DialogDescription>
        <form className="mt-5" onSubmit={form.handleSubmit(submit)}>
          <div className="mb-4 grid grid-cols-2 gap-2 rounded-full bg-muted p-1" role="tablist" aria-label="Transaction type">
            <button
              type="button"
              className={`flex items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-bold transition ${selectedType === "EXPENSE" ? "bg-card shadow-soft" : "text-muted-foreground"}`}
              onClick={() => setType("EXPENSE")}
            >
              <TrendingDown className="size-4" />
              Expense
            </button>
            <button
              type="button"
              className={`flex items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-bold transition ${selectedType === "INCOME" ? "bg-card shadow-soft" : "text-muted-foreground"}`}
              onClick={() => setType("INCOME")}
            >
              <TrendingUp className="size-4" />
              Income
            </button>
          </div>
          <AnimatePresence mode="wait">
            {step === 1 ? (
              <motion.div key="amount" initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -18 }}>
                <label className="text-sm font-semibold" htmlFor="amount">Amount</label>
                <div className="mt-3 flex items-center gap-3 rounded-lg border border-border bg-background/80 px-4 py-3">
                  <span className="text-3xl font-bold text-muted-foreground">$</span>
                  <input
                    id="amount"
                    inputMode="decimal"
                    className="w-full bg-transparent text-5xl font-bold tracking-normal outline-none"
                    aria-label="Expense amount"
                    {...form.register("amount")}
                  />
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2">
                  {[12, 24, 48, 80, 120, 200].map((value) => (
                    <Button key={value} type="button" variant="secondary" onClick={() => form.setValue("amount", value)}>
                      ${value}
                    </Button>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div key="category" initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -18 }}>
                <p className="text-sm font-semibold">Category</p>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  {visibleCategories.map((category) => {
                    const Icon = getIcon(category.icon);
                    const selected = form.watch("category") === category.id;
                    return (
                      <button
                        key={category.id}
                        type="button"
                        className={`flex items-center gap-3 rounded-lg border p-3 text-left transition ${selected ? "border-primary bg-primary/10" : "border-border bg-background/70 hover:bg-muted"}`}
                        onClick={() => form.setValue("category", category.id)}
                      >
                        <span className="grid size-10 place-items-center rounded-full" style={{ backgroundColor: `${category.color}22`, color: category.color }}>
                          <Icon className="size-5" />
                        </span>
                        <span className="font-semibold">{category.name}</span>
                      </button>
                    );
                  })}
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <Input placeholder={selectedType === "INCOME" ? "Source or note" : "Note"} {...form.register("note")} />
                  <Input type="date" {...form.register("date")} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          {error && <p className="mt-4 rounded-lg bg-destructive/10 px-4 py-3 text-sm font-semibold text-destructive">{error}</p>}
          <div className="mt-6 flex justify-between">
            <Button type="button" variant="outline" onClick={() => (step === 1 ? close() : setStep(1))}>
              {step === 1 ? <Plus className="size-4 rotate-45" /> : <ArrowLeft className="size-4" />}
              {step === 1 ? "Cancel" : "Back"}
            </Button>
            {step === 1 ? (
              <Button type="button" onClick={() => setStep(2)}>
                Category
                <ArrowRight className="size-4" />
              </Button>
            ) : (
              <Button type="submit" disabled={isSaving}>
                {isSaving ? "Saving" : "Save"}
                <Check className="size-4" />
              </Button>
            )}
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
