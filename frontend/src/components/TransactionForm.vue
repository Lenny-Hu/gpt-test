<template>
  <form class="space-y-4 rounded-2xl bg-white p-6 shadow-sm">
    <div class="flex items-center justify-between">
      <h3 class="text-lg font-semibold">快速记账</h3>
      <span class="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-500">
        支持桌面 & 移动
      </span>
    </div>
    <div class="grid gap-4 md:grid-cols-2">
      <label class="space-y-2 text-sm">
        <span class="text-slate-600">金额</span>
        <input
          type="number"
          placeholder="0.00"
          class="w-full rounded-xl border border-slate-200 px-4 py-2 focus:border-slate-400 focus:outline-none"
        />
      </label>
      <label class="space-y-2 text-sm">
        <span class="text-slate-600">类型</span>
        <select class="w-full rounded-xl border border-slate-200 px-4 py-2 focus:border-slate-400 focus:outline-none">
          <option>支出</option>
          <option>收入</option>
        </select>
      </label>
      <label class="space-y-2 text-sm">
        <span class="text-slate-600">分类</span>
        <select class="w-full rounded-xl border border-slate-200 px-4 py-2 focus:border-slate-400 focus:outline-none">
          <option>餐饮</option>
          <option>交通</option>
          <option>住房</option>
          <option>工作收入</option>
        </select>
      </label>
      <label class="space-y-2 text-sm">
        <span class="text-slate-600">账户</span>
        <select class="w-full rounded-xl border border-slate-200 px-4 py-2 focus:border-slate-400 focus:outline-none">
          <option>现金</option>
          <option>银行卡</option>
          <option>支付宝</option>
        </select>
      </label>
      <label class="space-y-2 text-sm md:col-span-2">
        <span class="text-slate-600">备注</span>
        <input
          type="text"
          placeholder="例如：与朋友聚餐"
          class="w-full rounded-xl border border-slate-200 px-4 py-2 focus:border-slate-400 focus:outline-none"
        />
      </label>
    </div>
    <button
      type="button"
      class="w-full rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
    >
      保存记录
    </button>
  </form>
</template>
