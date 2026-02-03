"use client";

import { useEffect, useRef } from "react";

const VueWidget = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let app: { unmount: () => void } | null = null;

    const mount = async () => {
      if (!containerRef.current) {
        return;
      }
      const { createApp } = await import("https://unpkg.com/vue@3/dist/vue.esm-browser.prod.js");
      app = createApp({
        template: `
          <div class="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">
            <p class="font-semibold">Vue 微组件已挂载</p>
            <p class="mt-1 text-emerald-600">可用于后台快速预览或嵌入式面板。</p>
          </div>
        `
      });
      app.mount(containerRef.current);
    };

    mount();

    return () => {
      if (app) {
        app.unmount();
      }
    };
  }, []);

  return <div ref={containerRef} />;
};

export default VueWidget;
