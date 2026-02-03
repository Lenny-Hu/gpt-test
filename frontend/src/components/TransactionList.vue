<template>
  <section class="rounded-2xl bg-white p-6 shadow-sm">
    <div class="flex items-center justify-between">
      <h3 class="text-lg font-semibold">最近记录</h3>
      <button class="text-sm font-medium text-slate-500 hover:text-slate-800">查看全部</button>
    </div>
    <div class="mt-4 space-y-4">
      <div
        v-for="item in transactions"
        :key="item.id"
        class="flex flex-col gap-2 border-b border-slate-100 pb-4 last:border-none"
      >
        <div class="flex items-center justify-between">
          <div>
            <p class="font-medium">{{ item.title }}</p>
            <p class="text-xs text-slate-400">{{ item.category }} · {{ item.account }}</p>
          </div>
          <p
            class="text-sm font-semibold"
            :class="item.type === 'income' ? 'text-emerald-600' : 'text-rose-600'"
          >
            {{ item.type === 'income' ? '+' : '-' }}¥{{ item.amount.toLocaleString() }}
          </p>
        </div>
        <p class="text-xs text-slate-400">{{ item.date }}</p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { Transaction } from "../data/sample";

defineProps<{ transactions: Transaction[] }>();
</script>
