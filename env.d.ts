/// <reference types="vite/client" />

// 声明模块 '*.vue'
declare module '*.vue' {
  import type { DefineComponent } from 'vue';
  const component: DefineComponent;
  export default component;
}

declare module '*.mjs';
