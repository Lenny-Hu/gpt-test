import { Schema, model, models } from "mongoose";

export type TransactionDocument = {
  title: string;
  amount: number;
  type: "income" | "expense";
  category: string;
  account: string;
  date: string;
  notes?: string;
  createdAt: Date;
};

const transactionSchema = new Schema<TransactionDocument>(
  {
    title: { type: String, required: true },
    amount: { type: Number, required: true },
    type: { type: String, enum: ["income", "expense"], required: true },
    category: { type: String, required: true },
    account: { type: String, required: true },
    date: { type: String, required: true },
    notes: { type: String, required: false },
    createdAt: { type: Date, default: Date.now }
  },
  { versionKey: false }
);

export const Transaction = models.Transaction || model("Transaction", transactionSchema);
