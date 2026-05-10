"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, Plus } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { categories } from "@/data/demo";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useExpenseStore } from "@/store/expense-store";

const expenseSchema = z.object({
  amount: z.coerce.number().positive("Enter an amount"),
  category: z.string().min(1, "Choose a category"),
  note: z.string().optional(),
  date: z.string().optional()
});

type ExpenseForm = z.infer<typeof expenseSchema>;

export function QuickAddExpense() {
  const isOpen = useExpenseStore((state) => state.isQuickAddOpen);
  const close = useExpenseStore((state) => state.closeQuickAdd);
  const [step, setStep] = useState(1);
  const form = useForm<ExpenseForm>({
    resolver: zodResolver(expenseSchema),
    defaultValues: { amount: 24, category: "food", note: "", date: new Date().toISOString().slice(0, 10) }
  });

  function submit() {
    form.reset();
    setStep(1);
    close();
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => (!open ? close() : null)}>
      <DialogContent>
        <DialogTitle className="text-2xl font-bold tracking-normal">Quick add expense</DialogTitle>
        <DialogDescription className="text-muted-foreground">Two steps, no spreadsheet energy.</DialogDescription>
        <form className="mt-5" onSubmit={form.handleSubmit(submit)}>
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
                  {categories.map((category) => {
                    const Icon = category.icon;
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
                  <Input placeholder="Note" {...form.register("note")} />
                  <Input type="date" {...form.register("date")} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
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
              <Button type="submit">
                Save
                <Check className="size-4" />
              </Button>
            )}
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
