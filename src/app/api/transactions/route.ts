import { NextResponse } from "next/server";
import { z } from "zod";
import { createTransaction, getFinanceData } from "@/lib/finance-service";

const transactionSchema = z.object({
  amount: z.coerce.number().positive(),
  type: z.enum(["INCOME", "EXPENSE"]),
  categoryId: z.string().min(1),
  note: z.string().optional(),
  date: z.string().optional()
});

export async function POST(request: Request) {
  try {
    const payload = transactionSchema.parse(await request.json());
    await createTransaction(payload);
    return NextResponse.json(await getFinanceData(), { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Unable to create transaction" }, { status: 400 });
  }
}
