<template>
  <section class="grid gap-4 md:grid-cols-3">
    <div class="rounded-2xl bg-white p-5 shadow-sm">
      <p class="text-sm text-slate-500">本月收入</p>
      <p class="mt-2 text-2xl font-semibold text-emerald-600">¥{{ income.toLocaleString() }}</p>
      <p class="mt-3 text-xs text-slate-400">较上月 +8%</p>
    </div>
    <div class="rounded-2xl bg-white p-5 shadow-sm">
      <p class="text-sm text-slate-500">本月支出</p>
      <p class="mt-2 text-2xl font-semibold text-rose-600">¥{{ expense.toLocaleString() }}</p>
      <p class="mt-3 text-xs text-slate-400">较上月 -3%</p>
    </div>
    <div class="rounded-2xl bg-white p-5 shadow-sm">
      <p class="text-sm text-slate-500">结余</p>
      <p class="mt-2 text-2xl font-semibold text-slate-900">¥{{ balance.toLocaleString() }}</p>
      <p class="mt-3 text-xs text-slate-400">自动根据收入-支出计算</p>
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps<{ income: number; expense: number; balance: number }>();
</script>
