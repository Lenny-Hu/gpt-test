<template>
  <div class="min-h-screen bg-slate-50">
    <header class="border-b border-slate-100 bg-white">
      <div class="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <div>
          <p class="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-500">Core Ledger</p>
          <h1 class="text-xl font-semibold text-slate-900">记账核心面板</h1>
        </div>
        <div class="flex items-center gap-3 text-sm text-slate-500">
          <span class="rounded-full bg-slate-100 px-3 py-1">PWA 已启用</span>
          <button class="rounded-full border border-slate-200 px-3 py-1 text-slate-600">同步云端</button>
        </div>
      </div>
    </header>

    <main class="mx-auto grid max-w-6xl gap-6 px-6 py-8 lg:grid-cols-[1.2fr_0.8fr]">
      <section class="space-y-6">
        <SummaryCards :income="income" :expense="expense" :balance="balance" />
        <TransactionForm />
        <TransactionList :transactions="transactions" />
      </section>

      <aside class="space-y-6">
        <BudgetPanel :budgets="budgets" />
        <AccountList :accounts="accounts" />
        <section class="rounded-2xl bg-slate-900 p-6 text-white shadow-sm">
          <h3 class="text-lg font-semibold">MVP 功能清单</h3>
          <ul class="mt-4 space-y-2 text-sm text-slate-200">
            <li>· 收支记录（金额 / 分类 / 账户 / 备注）</li>
            <li>· 快速记账模板与常用分类</li>
            <li>· 账户余额实时汇总</li>
            <li>· 月度预算与超支提醒</li>
          </ul>
          <button class="mt-6 w-full rounded-xl bg-white/10 px-4 py-2 text-sm font-semibold">生成月报</button>
        </section>
      </aside>
    </main>
  </div>
</template>

<script setup lang="ts">
import SummaryCards from "./components/SummaryCards.vue";
import TransactionForm from "./components/TransactionForm.vue";
import TransactionList from "./components/TransactionList.vue";
import BudgetPanel from "./components/BudgetPanel.vue";
import AccountList from "./components/AccountList.vue";
import { sampleTransactions } from "./data/sample";

const transactions = sampleTransactions;
const income = transactions.filter((item) => item.type === "income").reduce((sum, item) => sum + item.amount, 0);
const expense = transactions.filter((item) => item.type === "expense").reduce((sum, item) => sum + item.amount, 0);
const balance = income - expense;

const budgets = [
  { name: "餐饮", spent: 480, limit: 800 },
  { name: "交通", spent: 120, limit: 300 },
  { name: "娱乐", spent: 260, limit: 400 }
];

const accounts = [
  { name: "银行卡", balance: 12800, note: "工资与储蓄" },
  { name: "支付宝", balance: 980, note: "日常消费" },
  { name: "微信", balance: 420, note: "交通出行" }
];
</script>
