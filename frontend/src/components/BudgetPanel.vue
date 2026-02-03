<template>
  <section class="rounded-2xl bg-white p-6 shadow-sm">
    <h3 class="text-lg font-semibold">本月预算</h3>
    <div class="mt-4 space-y-4">
      <div v-for="budget in budgets" :key="budget.name" class="space-y-2">
        <div class="flex items-center justify-between text-sm">
          <span>{{ budget.name }}</span>
          <span class="text-slate-500">¥{{ budget.spent }} / ¥{{ budget.limit }}</span>
        </div>
        <div class="h-2 rounded-full bg-slate-100">
          <div
            class="h-2 rounded-full"
            :class="budget.spent / budget.limit > 0.8 ? 'bg-rose-500' : 'bg-emerald-500'"
            :style="{ width: `${Math.min((budget.spent / budget.limit) * 100, 100)}%` }"
          ></div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
type Budget = {
  name: string;
  spent: number;
  limit: number;
};

defineProps<{ budgets: Budget[] }>();
</script>
