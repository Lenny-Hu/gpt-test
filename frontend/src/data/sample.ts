export type Transaction = {
  id: string;
  title: string;
  amount: number;
  type: "income" | "expense";
  category: string;
  account: string;
  date: string;
  notes?: string;
};

export const sampleTransactions: Transaction[] = [
  {
    id: "t-100",
    title: "早餐",
    amount: 22,
    type: "expense",
    category: "餐饮",
    account: "支付宝",
    date: "2024-07-28"
  },
  {
    id: "t-101",
    title: "地铁",
    amount: 6,
    type: "expense",
    category: "交通",
    account: "微信",
    date: "2024-07-28"
  },
  {
    id: "t-102",
    title: "自由职业项目",
    amount: 3200,
    type: "income",
    category: "工作收入",
    account: "银行卡",
    date: "2024-07-27"
  }
];
