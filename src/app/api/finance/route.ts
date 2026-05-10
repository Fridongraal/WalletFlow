import { NextResponse } from "next/server";
import { getFinanceData } from "@/lib/finance-service";

export async function GET() {
  try {
    return NextResponse.json(await getFinanceData());
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Unable to load finance data" }, { status: 500 });
  }
}
