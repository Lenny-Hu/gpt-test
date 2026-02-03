import { NextResponse } from "next/server";
import { connectToDatabase } from "../../../lib/mongoose";
import { Transaction } from "../../../lib/models/Transaction";

export type TransactionPayload = {
  title: string;
  amount: number;
  type: "income" | "expense";
  category: string;
  account: string;
  date: string;
  notes?: string;
};

export const GET = async () => {
  await connectToDatabase();
  const transactions = await Transaction.find({}).sort({ date: -1 }).limit(20).lean();
  return NextResponse.json({ data: transactions });
};

export const POST = async (request: Request) => {
  const payload = (await request.json()) as TransactionPayload;
  await connectToDatabase();
  const created = await Transaction.create(payload);
  return NextResponse.json({ insertedId: created._id });
};
