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

## 🚢 项目部署

### 3.1. 服务器环境准备

#### 购买服务器

#### 安装 Nginx

**Nginx 作用：高性能的 Web 服务器和反向代理服务器**

主要功能：

1. **静态资源托管**：托管前端 Vue 项目的 `dist` 文件夹，向用户返回 `index.html`、CSS、JS 等静态文件
2. **反向代理**：将 API 请求转发到后端服务（如 Node.js、Spring Boot）
3. **负载均衡**：分发多个后端服务请求，提升并发性能
4. **HTTPS 配置**：通过 SSL 证书实现 HTTPS 访问



### 3.2. Jenkins 自动化部署环境搭建

#### 安装 Java 环境

Jenkins 需要 Java 运行环境：


#### 安装 Jenkins

**Jenkins 作用：自动化构建和持续集成/持续部署（CI/CD）工具**

主要功能：

1. **拉取代码**：从 GitHub、GitLab 等仓库获取最新代码
2. **自动构建**：执行 `npm install && npm run build` 等构建命令
3. **自动测试**：运行单元测试、集成测试
4. **自动部署**：将构建产物推送到服务器指定目录
5. **持续集成/持续部署**：`git push` 后自动触发构建和部署


访问 Jenkins：

- 打开浏览器访问：`http://your-server-ip:8080`
- 输入初始密码
- 安装推荐插件
- 创建管理员账号



### 3.3. Jenkins 自动化部署配置

#### 1. 安装必要的 Jenkins 插件

进入 Jenkins → **系统管理** → **插件管理** → **可选插件**，搜索并安装：

- **NodeJS Plugin**：提供 Node.js 环境
- **Git Plugin**：Git 版本控制
- **Publish Over SSH**：SSH 部署插件
- **Generic Webhook Trigger**：Webhook 触发器

#### 2. 配置 Node.js 环境

进入 Jenkins → **系统管理** → **全局工具配置** → **NodeJS**：

- 名称：`NodeJS-20`
- 安装目录：选择已安装的 Node.js 版本
- 或选择"自动安装"，选择版本 `20.19.0`

#### 3. 创建 Jenkins 任务

**3.1 新建任务**

- 点击"新建任务"
- 输入任务名称：`vueplustypescript-deploy`
- 选择"自由风格的软件项目"
- 点击"确定"

**3.2 配置源码管理**

- 选择 **Git**
- Repository URL：`https://github.com/your-username/vueplustypescript.git`
- Credentials：添加 GitHub 账号凭据（用户名 + Token）
- 分支：`*/main` 或 `*/master`

**3.3 配置构建环境**

- 勾选"Provide Node & npm bin/ folder to PATH"
- NodeJS 安装：选择 `NodeJS-20`

**3.4 配置构建步骤**

添加"执行 shell"构建步骤：

```bash
# 清理旧的构建产物
rm -rf dist

# 安装依赖
npm install

# 类型检查
npm run type-check

# 构建项目
npm run build

# 打包构建产物
tar -czf dist.tar.gz dist

# 传输到服务器（需配置 SSH）
scp dist.tar.gz root@your-server-ip:/var/www/vueplustypescript/

# 解压并部署
ssh root@your-server-ip << EOF
  cd /var/www/vueplustypescript
  tar -xzf dist.tar.gz
  rm -f dist.tar.gz
  sudo systemctl reload nginx
EOF
```

**3.5 配置 Webhook 触发器**

在 Jenkins 任务配置中：

- 构建触发器 → 勾选"Generic Webhook Trigger"
- Token：设置触发令牌（如 `vueplustypescript_token`）

在 GitHub 仓库中配置 Webhook：

- 进入仓库 → **Settings** → **Webhooks** → **Add webhook**
- Payload URL：`http://your-jenkins-url:8080/generic-webhook-trigger/invoke?token=vueplustypescript_token`
- Content type：`application/json`
- 触发事件：选择 `Just the push event`
- 点击"Add webhook"

---

### 3.4. 手动部署

如果不使用 Jenkins，可以手动部署：

#### 步骤 1：本地构建

```bash
# 安装依赖
npm install

# 类型检查
npm run type-check

# 构建项目
npm run build
```

#### 步骤 2：上传到服务器

使用 SCP 或 SFTP 工具上传 `dist` 文件夹：

```bash
# 使用 SCP
scp -r dist root@your-server-ip:/var/www/vueplustypescript/

# 或使用 rsync（推荐，支持增量传输）
rsync -avz --delete dist/ root@your-server-ip:/var/www/vueplustypescript/dist/
```

#### 步骤 3：配置 Nginx

参考 3.1 节的 Nginx 配置

#### 步骤 4：重启 Nginx

```bash
sudo systemctl reload nginx
```

---

### 3.5. 自动化部署流程总结

完整的自动化部署流程：

1. **本地开发**：开发人员在本地编写代码
2. **提交代码**：执行 `git push` 推送到 GitHub/GitLab
3. **触发 Webhook**：GitHub 自动通知 Jenkins
4. **Jenkins 拉取代码**：从仓库拉取最新代码
5. **自动构建**：执行 `npm install && npm run build`
6. **构建产物传输**：将 `dist` 文件夹上传到服务器
7. **Nginx 部署**：Nginx 托管静态文件
8. **用户访问**：用户通过域名访问最新版本

**流程图：**

```
本地开发 → git push → GitHub → Webhook → Jenkins
                                            ↓
                                     拉取代码 → 安装依赖
                                            ↓
                                        构建项目 → 上传服务器
                                            ↓
                                       Nginx 托管 → 用户访问
```

---

### 3.6. 常见问题

**Q1：Nginx 启动失败？**

```bash
# 检查配置文件语法
sudo nginx -t

# 查看错误日志
sudo tail -f /var/log/nginx/error.log

# 检查端口占用
sudo netstat -tlnp | grep :80
```

**Q2：Jenkins 构建失败？**

- 检查 Node.js 版本是否匹配
- 查看构建日志，定位错误信息
- 确保依赖安装成功

**Q3：部署后页面空白？**

- 检查 Nginx 配置中的 `root` 路径是否正确
- 检查 `dist/index.html` 文件是否存在
- 查看浏览器控制台错误信息

**Q4：API 请求失败？**

- 检查 Nginx 反向代理配置
- 确认后端服务是否正常运行
- 检查跨域配置
