<template>
  <section class="rounded-2xl bg-white p-6 shadow-sm">
    <h3 class="text-lg font-semibold">账户概览</h3>
    <div class="mt-4 space-y-3">
      <div v-for="account in accounts" :key="account.name" class="flex items-center justify-between">
        <div>
          <p class="font-medium">{{ account.name }}</p>
          <p class="text-xs text-slate-400">{{ account.note }}</p>
        </div>
        <p class="text-sm font-semibold">¥{{ account.balance.toLocaleString() }}</p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
type Account = {
  name: string;
  balance: number;
  note: string;
};

defineProps<{ accounts: Account[] }>();
</script>
