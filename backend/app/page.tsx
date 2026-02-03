import VueWidget from "../components/VueWidget";

const Page = () => (
  <main className="mx-auto max-w-4xl space-y-6 px-6 py-10">
    <section className="rounded-3xl bg-white p-6 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-500">Backend Console</p>
      <h1 className="mt-2 text-2xl font-semibold">Core Ledger API 状态</h1>
      <p className="mt-2 text-sm text-slate-500">
        这里是 Next.js + TypeScript + Tailwind 构建的后台壳，内嵌 Vue 微组件便于扩展管理端功能。
      </p>
      <div className="mt-4">
        <VueWidget />
      </div>
    </section>
    <section className="grid gap-4 md:grid-cols-2">
      <div className="rounded-2xl bg-white p-5 shadow-sm">
        <h2 className="text-sm font-semibold text-slate-700">当前服务</h2>
        <ul className="mt-3 space-y-2 text-sm text-slate-500">
          <li>· 交易记录 API（/api/transactions）</li>
          <li>· 分类 API（/api/categories）</li>
        </ul>
      </div>
      <div className="rounded-2xl bg-white p-5 shadow-sm">
        <h2 className="text-sm font-semibold text-slate-700">技术栈</h2>
        <ul className="mt-3 space-y-2 text-sm text-slate-500">
          <li>· Next.js + TypeScript</li>
          <li>· Mongoose + MongoDB</li>
          <li>· Tailwind UI 构建</li>
          <li>· Vue（微组件示例）</li>
        </ul>
      </div>
    </section>
  </main>
);

export default Page;
