## 📖 项目简介

一个基于 Vue 3 生态的现代化企业级后台管理系统，采用最新的前端技术栈，提供了完整的权限管理、数据可视化、系统配置等功能模块。项目遵循最佳实践，代码结构清晰，易于维护和扩展。

### �️ 技术栈
**Vue 3.5**：最新的 Vue 框架，使用 Composition API + `<script setup>` 语法糖  
**TypeScript 5.9**：提供完整的类型支持，提升代码质量  
**Vite 7**：下一代前端构建工具，极速的开发体验  
**Pinia**：Vue 3 官方推荐的状态管理库  
**Vue Router 4**：Vue 3 官方路由解决方案

## 老师：codewhy


## 🖼️ 项目展示

### 登录页面
![登录页面](./doc/images/img1.png)
![登录页面](./doc/images/img2.png)


### 数据仪表板

![数据仪表板](./doc/images/img3.png)

### 系统管理
#### 用户管理
![系统管理](./doc/images/img4.png)
![系统管理](./doc/images/img5.png)

#### 部门管理
![系统管理](./doc/images/img6.png)

#### 角色管理
![系统管理](./doc/images/img8.png)
![系统管理](./doc/images/img9.png)
![系统管理](./doc/images/img10.png)



## 技术亮点
🎯 **组件化开发**：抽离可复用的基础组件（page-content、page-modal、page-search 等）  
🚀 **状态管理**：Pinia + 模块化设计，清晰的状态管理架构  
🎨 **UI 组件库**：Element Plus + 按需自动导入，减少打包体积  
📊 **数据可视化**：ECharts 5.5 + 自定义图表组件封装  
🔐 **权限系统**：完整的 RBAC 权限模型 + 动态路由  
🌐 **网络请求**：Axios 二次封装 + 请求/响应拦截器  
💅 **样式方案**：Less + scoped + normalize.css  
🔧 **工程化**：ESLint + Prettier + TypeScript 严格模式  
⚡ **开发优化**：unplugin 自动导入插件，提升开发效率  
📱 **响应式布局**：Element Plus 栅格系统，适配多端


## 🚀 快速开始

### 环境要求

- **Node.js**: ^20.19.0 || >=22.12.0
- **包管理器**: npm / pnpm / yarn

### 📖 推荐 IDE 配置
#### VS Code


### 安装依赖

```bash
# 使用 npm
npm install

# 使用 pnpm（推荐）
pnpm install

# 使用 yarn
yarn install
```

### 启动开发服务器

```bash
# 使用 npm
npm run dev

# 使用 pnpm
pnpm dev

# 使用 yarn
yarn dev
```

启动成功后，打开浏览器访问：http://localhost:5173

### 构建生产环境

```bash
# 类型检查 + 构建
npm run build

# 仅构建（跳过类型检查）
npm run build-only
```

### 类型检查

```bash
npm run type-check
```

### 代码检查与格式化

```bash
# ESLint 检查并自动修复
npm run lint

# Prettier 格式化代码
npm run format
```

### 预览生产构建

```bash
npm run preview
```


## 🔧 配置说明

### Vite 配置

```typescript
// vite.config.ts
export default defineConfig({
  plugins: [
    vue(),
    AutoImport({
      resolvers: [ElementPlusResolver()]
    }),
    Components({
      resolvers: [ElementPlusResolver()]
    })
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  }
});
```

### TypeScript 配置

```json
// tsconfig.app.json
{
  "compilerOptions": {
    "resolveJsonModule": true,
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

