# 项目笔记

### 作用：辅助复习 和 面试用

### 笔记写什么

1. **业务背景（What）：** （有）

   - 这项目是给谁用的？（B 端后台？C 端电商？可视化大屏？）
   - 解决了什么核心痛点？
   - 有哪些核心功能模块？

2. **目录结构：** （有）

   - 扫一眼 src 下的目录结构，回忆当初是怎么分层的（api, components, hooks, views, utils）。

3. **目标：** 搞清楚数据在你的应用里是怎么流转的。不要看细枝末节的 UI 代码，重点看**数据流**。 --- 数据流不要记，只按顺序记实现步骤，按模块记，比如 header, dropDown,content 等等

   - 要是 header, dropDown,content**有一个复杂的功能**则在其下面记录怎么实现 (复杂与否你自问，内心觉得不难就不记)

4. #### 挖掘亮点与难点：在这个项目中你遇到的最大困难是什么？你怎么解决的？ （面试用）

   - 有无优化那些

### 笔记写时可以用 ai 帮你，完成如下面的 路由实现只写了第 1 和第 2 两步，其他都是 ai 看我第 1 和第 2 的过程写完全部

#### 笔记记什么，概况的重点

**目标：** 搞清楚数据在你的应用里是怎么流转的。不要看细枝末节的 UI 代码，重点看**数据流**。 --- 数据流不要记，只按顺序记实现步骤，按模块记，比如 header, dropDown,content 等等

- 要是 header, dropDown,content**有一个复杂的功能**则在其下面记录怎么实现 (复杂与否你自问，内心觉得不难就不记)
  - 比如下面的动态路由

# 项目核心：增删改查

# 目录结构：day01 有

- 补充：Component 是其他 view 可以用到的组件，views/main/c-cpns/ 这个文件下的组价在在 main 这个页面用到

# 一。修改样式的知识

- :globe () 当 第三方组件是在 <div id="app" 这个标签之外时用

- :deep () 有时可不用，当组件名是改第三方库的根组件时可以直接 .第三方的样式{修改样式}

- 但想修改第三方库的根组件之下的还是需要;deep()

# 二。vite 是 import.meta.glbol(),webpack 是 require.xx

# 三。之前路由弊端 和 动态路由的两种方案

### 弊端和核心思想

- 当前路由方案的弊端：

  - 所有路由都被注册，即使用户没有权限也能通过手动输入地址访问页面
  - 虽然菜单不可点击，但页面仍可被访问并可能显示部分内容
  - 后端验证不足时，用户可能看到不应访问的数据

- 动态路由的核心思想：

  - 根据用户权限动态添加路由，而非一次性注册所有路由
  - 无权限的路由不应出现在路由表中
  - 即使输入地址也不允许访问无权限页面

- 技术关键点：

  - 路由配置应从静态改为动态生成
  - 需要维护用户权限与路由的映射关系
  - 登录后根据权限动态添加可用路由
  - 使用 router.addRoute()方法实现动态添加

- 注意事项：

  - 需处理 404 页面的特殊情况
  - 路由元信息(meta)可用于存储权限标识
  - 动态添加的路由需要持久化处理
  - 要考虑路由刷新后的重新加载问题

- 动态路由定义：根据用户权限信息动态添加路由（而非一次性注册所有路由）
- 核心思想：登录接口中请求三个关键内容：

  - 1.token
  - 2.用户信息（包含角色信息 role 对象）
  - 3.菜单信息（userMenus）

### 方案一基于角色的动态路由管理

- 实现原理：

  - 前端先定义好角色-以及路由映射对象（如 superadmin、admin、service 等）
    - 看下面方案二怎么实现的，提示：方案二，拿到服务器返回的角色时，还要拿到角色所对应的权限表，而方案一拿到角色表直接就进行下一步了
  - 根据登录返回的 role 对象匹配对应路由配置
  - 将匹配的路由动态添加到 router.main.children 中

- 两种维护方式：

  - 前端维护：每次新增角色需修改代码并重新发布
  - 后端返回：后端组织完整 JSON（包含路由配置）

- 主要弊端：

  - 每新增角色都需增加 key/value 对
  - 路由配置维护成本高（特别是 component 动态导入部分）
  - 不适合频繁变更角色的系统

### 方案二：基于菜单的动态路由管理 （推荐）

- 实现原理：

  - 将 userMenus 菜单项映射为路由对象
    - 下面有对应的实现
  - 仅注册用户有权限的菜单对应路由
  - 无权限的菜单其对应路由不注册

- 优势：

  - 角色变更无需修改路由配置
  - 后端只需返回菜单结构，无需处理路由配置
  - 前端路由与菜单权限严格一致

- 推荐原因：

  - 避免角色方案中的频繁发布问题
  - 后端数据组织更简单（无需处理 component 等前端配置）
  - 系统扩展性更好（新增角色不影响前端代码）

- 典型场景：

  - 当访问未注册路由时显示"路径地址不正确"提示
  - 菜单与路由保持严格同步（有菜单才注册路由）

- 方案选择

  - 基于角色的方案：适合角色固定不变的系统
  - 基于菜单的方案（推荐）：适合需要灵活权限管理的系统

- 开发建议

  - 所有路由对象仍需预先定义
  - 动态注册逻辑放在菜单获取之后
  - 重点关注菜单项到路由对象的映射关系

#### 了解 codewhy 这个库

- 安装：npm install coderwhy -g

- 使用：coderwhy add3page_setup text -d src/views/text
  - add3page_setup
    - 3page 指的是 vue3
    - setup 是 setup 文件夹，否则就是 export default
  - text： 新文件夹名
  - -d 目的
  - src/views/text
    - 会创建 src/views/text/text.vue
    - 和 src/router/text.ts

# 四。方案二动态路由的实现

## 由于十分经典且是较难知识点，故详细介绍如何实现，而不是按模块以来快速跳过

### 1.拿到对应用户的权限表

- 发送网络请求，获取登录用户详细，然后通过用户 id 获取其权限表

  ```javascript
    actions: {
      async loginAccountAction(account: IAccount) {
        // 1.账号登录, 获取token等信息
        const loginResult = await accountLoginRequest(account);
        const id = loginResult.data.id;
        this.token = loginResult.data.token;
        localCache.setCache(LOGIN_TOKEN, this.token);
  
        // 2.获取登录用户信息
        const userInfoResult = await getUserInfoById(id);
        const userInfo = userInfoResult.data;
        this.userInfo = userInfo;
  
        //3.根据角色请求用户的权限
        const userMenusResult = await getUserMenusByRoleId(this.userInfo.role.id);
        const userMenus = userMenusResult.data;
        this.userMenus = userMenus;
  ```

  - 权限表即 userMenus 的结构
    - 这里面就有对应 url 和 name，以及对应 chidren 的 url 和 name

### 2.展示（略看只看数据流就行，因为是 UI 展示，不是数据流）

```javascript
<el-menu
        ......
      >
        <!-- 遍历整个菜单 -->
        <template v-for="item in userMenus" :key="item.id">
          <el-sub-menu :index="item.id + ''">
            <template #title> ---》 内部是插槽
              <!-- 字符串: el-icon-monitor => 组件 component动态组件 -->
              <el-icon>
                <component :is="item.icon.split('-icon-')[1]" />
              </el-icon>
              <span>{{ item.name }}</span>
            </template>

            <template v-for="subitem in item.children" :key="subitem.id">
              <el-menu-item :index="subitem.id + ''" @click="handleItemClick(subitem)">
                {{ subitem.name }}
              </el-menu-item>
            </template>
          </el-sub-menu>
        </template>
      </el-menu>
```

- 注意第三方 ui 组件的 index 属性，每个都要不一样，作用：选中

### 3. 将 userMenus 映射成真正的路由对象（核心：菜单 -> 路由）

- 前提：后端返回的 `userMenus` 只是“菜单/权限数据”（包含 `url/name/children...`），但**前端路由表需要 component 信息**（也就是对应页面组件的导入）。
- 你的项目做法是：

  - 每个页面先在本地写一个最小路由对象，放在 `src/router/main/**` 目录下
  - 登录后根据 `userMenus.children.url` 去匹配这些本地路由对象

- 例子：`src/router/main/system/user/user.ts`

```ts
export default {
  path: "/main/system/user",
  component: () => import("@/views/main/system/user/user.vue"),
};
```

- 接着在 `src/utils/map-menus.ts` 中，通过 `import.meta.glob` 一次性把本地路由加载进来：

```ts
function loadLocalRoutes() {
  const localRoutes: RouteRecordRaw[] = [];

  const files: Record<string, any> = import.meta.glob(
    "../router/main/**/*.ts",
    {
      eager: true,
    }
  );

  for (const key in files) {
    const module = files[key];
    localRoutes.push(module.default);
  }
  return localRoutes; // 拿到所有通过codewhy在本地写好的对应路由ts文件的路径
}
```

- 然后完成“菜单 -> 路由”的匹配（只把**有权限的路由**塞进路由表）：

```ts
export let firstMenu: any = null;
export function mapMenusToRoutes(userMenus: any[]) {
  const localRoutes = loadLocalRoutes();
  const routes: RouteRecordRaw[] = [];

  for (const menu of userMenus) {
    for (const submenu of menu.children) {
      const route = localRoutes.find((item) => item.path === submenu.url);
      if (route) {
        // 1. 给一级菜单补一个重定向(只需要添加一次)
        if (!routes.find((item) => item.path === menu.url)) {
          routes.push({ path: menu.url, redirect: route.path });
        }

        // 2. 添加二级菜单对应的真实路由
        routes.push(route);
      }

      // 记录第一个可访问菜单，给 /main 重定向用
      if (!firstMenu && route) firstMenu = submenu;
    }
  }

  return routes;
}
```

### 4. 登录成功后：动态添加路由（router.addRoute）

- 在 `src/store/login/login.ts` 里：请求到 `userMenus` 后，立刻把它映射成路由并注册。

```ts
// 重要动态的添加路由
const routes = mapMenusToRoutes(userMenus);
routes.forEach((route) => router.addRoute("main", route));

// 页面跳转 main
router.push("/main");
```

- 这里的关键点：

  - 必须先 `addRoute` 再 `router.push`，否则跳到动态页面时路由表里还没有对应记录，会进 404。

#### 问题：执行了第四步，但页面还是什么都没有

- 原因：父路由里面没配置 `name: 'main'`
- 你这里调用的是 `router.addRoute('main', route)`：意味着这些路由会被挂到名为 `main` 的父路由下面。**因此父路由通常需要配置 `name: 'main'`**（否则可能出现路由被加到顶层/或匹配不到父级的风险）。

### 5. 刷新页面后动态路由丢失：从缓存恢复并重新注册

- 问题本质：动态添加的路由只存在于运行时内存；浏览器刷新后，Vue 应用重启，路由表回到初始状态。
- 你的项目做法：

  - 登录时把 `token/userInfo/userMenus` 缓存到 `localCache`
  - 应用启动时从缓存里取出，再调用一次 `mapMenusToRoutes + addRoute`

- 具体代码：`src/store/login/login.ts`

```ts
loadLocalCacheAction() {
  const token = localCache.getCache(LOGIN_TOKEN)
  const userInfo = localCache.getCache('userInfo')
  const userMenus = localCache.getCache('userMenus')

  if (token && userInfo && userMenus) {
    this.token = token
    this.userInfo = userInfo
    this.userMenus = userMenus

    const permissions = mapMenusToPermissions(userMenus)
    this.permissions = permissions

    const routes = mapMenusToRoutes(userMenus)
    routes.forEach((route) => router.addRoute('main', route))
  }
}
```

- 触发时机：在 `src/store/index.ts` 注册 pinia 时就会自动执行（保证刷新后路由能尽早恢复）

```ts
function registerStore(app: App<Element>) {
  app.use(pinia);
  const loginStore = useLoginStore();
  loginStore.loadLocalCacheAction();
}
```

### 6. 导航守卫：未登录拦截 + /main 重定向到第一个菜单

- 在 `src/router/index.ts` 里，你使用 `beforeEach` 做了两件事：

  - 没 token 不允许进 `/main`
  - 进 `/main` 时自动跳到 `firstMenu.url`（也就是用户第一个有权限的页面）

```ts
router.beforeEach((to) => {
  const token = localCache.getCache(LOGIN_TOKEN);

  if (to.path == "/main" && !token) {
    return "/login";
  }

  if (to.path === "/main") {
    return firstMenu?.url;
  }
});
```

- 这里的 `firstMenu` 来自 `mapMenusToRoutes()` 的“首次匹配记录”，所以**必须保证启动时（缓存恢复）也会跑一次 mapMenusToRoutes**，否则刷新后 `/main` 可能不知道该重定向到哪。

### 7. 动态路由常见问题

- **[路径必须完全一致]** `submenu.url` 必须和本地路由 `route.path` 完全一致（包括前后 `/`），否则 `find` 匹配不到，导致该页面永远不会被注册。
- **[addRoute 的父级 name]** 如果用 `router.addRoute('main', route)`，父路由需要有 `name: 'main'`，否则容易出现路由层级不对。
- **[重定向的意义]** `routes.push({ path: menu.url, redirect: route.path })` 用来保证访问一级菜单路径时能自动落到它的第一个子页面。
- **[刷新恢复]** 刷新后必须重新 `addRoute`，否则直接访问动态页面会进 404。
- **[404 放最后]** 兜底路由 `/:pathMatch(.*)*` 必须放在 routes 最后，避免抢占匹配。



# 五.关于路由其他功能实现

###  1。菜单点击跳转

- 点击二级菜单：拿到 `subitem.url` 做 `router.push(url)`。

  - main-menu.vue

    ```javascript
         <el-menu
    		......
          >
            <!-- 遍历整个菜单 -->
            <template v-for="item in userMenus" :key="item.id">
              <el-sub-menu :index="item.id + ''">
                <template #title>
    				......
                </template>
                <template v-for="subitem in item.children" :key="subitem.id">
                  <el-menu-item :index="subitem.id + ''" @click="handleItemClick(subitem)">
                    {{ subitem.name }}
                  </el-menu-item>
                </template>
              </el-sub-menu>
            </template>
          </el-menu>
    
    const router = useRouter();
    function handleItemClick(item: any) {
      const url = item.url;
      router.push(url);
    }
    ```


###  2 默认高亮

默认选中（高亮）：根据当前 `route.path` 找到它对应的菜单项 id。

- main-menu.vue

  ```javascript
    <el-menu
      :default-active="defaultActive"
  	.....
    >

  const route = useRoute();
  const defaultActive = computed(() => {
    const pathMenu = mapPathToMenu(route.path, userMenus);
    return pathMenu.id + ''; // +""为了转字符串
  });
  ```

- map-menu.ts

  ```javascript
  /**
   * 根据路径去匹配需要显示的菜单
   * @param path 需要匹配的路径
   * @param userMenus 所有的菜单
   */
  export function mapPathToMenu(path: string, userMenus: any[]) {
    for (const menu of userMenus) {
      for (const submenu of menu.children) {
        if (submenu.url === path) {
          return submenu;
        }
      }
    }
  }
  ```

### 3。 面包屑（Breadcrumb）的实现

- 目标：根据当前路由 `route.path`，在 `userMenus` 里找到它对应的一级/二级菜单名称，拼出面包屑数组用于展示。

- 组件位置：`src/components/main-header/c-cpns/header-crumb.vue`

```ts
<el-breadcrumb separator-icon="CaretRight">
  <template v-for="item in breadcrumbs" :key="item.name">
    <el-breadcrumb-item :to="item.path"> // 有to的功能
      {{ item.name }}
    </el-breadcrumb-item>
  </template>
</el-breadcrumb>


const route = useRoute();
const userMenus = useLoginStore().userMenus;
const breadcrumbs = computed(() => {
  return mapPathToBreadcrumbs(route.path, userMenus);
});
```

- `breadcrumbs` 是一个数组，每一项是 `{ name, path }`，对应“一级菜单 / 二级菜单”。

- `src/utils/map-menus.ts` 

```ts
interface IBreadcrumb {
  name: string;
  path?: string;
}
export function mapPathToBreadcrumbs(path: string, userMenus: any[]) {
  const breadcrumb: IBreadcrumb[] = [];
  for (const menu of userMenus) {
    for (const submenu of menu.children) {
      if (submenu.url === path) {
        breadcrumb.push({ name: menu.name, path: menu.url });  // 和下面的push顺序不能改
        breadcrumb.push({ name: submenu.name, path: submenu.url });
      }
    }
  }
  return breadcrumb;
}
```

- 数据流总结：

  - 当前页面路径来自 `useRoute().path`
  - 用路径去匹配 `userMenus` 里的 `submenu.url`
  - 匹配成功就把“一级菜单 + 二级菜单” push 到数组
  - 组件拿到数组后渲染出面包屑，并且每一项都可以点击跳转



# 六。内容区域样式的完成

 搞清楚数据在你的应用里是怎么流转的。不要看细枝末节的 UI 代码，重点看**数据流**。 --- 数据流不要记，只按顺序记实现步骤，按模块记，比如 header, dropDown,content 等等

- 要是 header, dropDown,content**有一个复杂的功能**则在其下面记录怎么实现 (复杂与否你自问，内心觉得不难就不记)
  - 比如下面的动态路由

## 1.用户管理界面

- form表单

  - 难点是 :model="searchForm"

    ```javascript
      <el-form ref="formRef" :model="searchForm">
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item  prop="name">
                <el-input v-model="searchForm.name" placeholder="请输入查询的用户名" />
              </el-form-item>
            </el-col>
              
      const searchForm = reactive({
          name: '',
          realname: '',
          cellphone: '',
          enable: '',
          createAt: ''
    });
    ```

#### 解释：不理解原因：没烧开知识点v-model

## 知识点的烧开：v-model

 `v-model` 本质上就是 **`v-bind` + `v-on` 的语法糖**。

### 一。Vue2 vs Vue3 的区别（你可能见过）

### Vue2（旧）：

```
<MyComp v-model="msg" />
```

等价于：

```
<MyComp
  :value="msg"
  @input="msg = $event"
/>
```

### Vue3（现在）：

```
<MyComp v-model="msg" />
```

等价于：

```
<MyComp
  :modelValue="msg"
  @update:modelValue="msg = $event"
/>
```

### 结论

> **Vue3 引入 `modelValue`，是为了：
>  解决 Vue2 中 `v-model` 在组件上“只能绑定一个值、语义不清、扩展性差”的设计缺陷。**

### 

### 二。Vue2中 **所有组件都被迫使用 `value + input`** 问题

##### 1️⃣ `value` 语义不清

```
<el-switch v-model="enabled" />
```

那 `value` 到底是？

- 开关状态？
- 文本值？
- 是否选中？

 **`value` 这个名字太泛了**

------

#####  2️⃣ 一个组件只能有一个 v-model

比如你想写一个复杂组件：

```
<DateRangePicker
  v-model:start="startDate"
  v-model:end="endDate"
/>
```

🚫 Vue2 **做不到**

因为 Vue2：

- 只能认一个 `value`
- 只能认一个 `input`

------

#####  3️⃣ 和原生 input 的 input 事件语义混乱

`input` 事件在浏览器中本来就有含义
 Vue2 把它“借来”当成 v-model 事件，**语义污染**

#### 案例

##### 假设你写 3 个完全不同语义的组件

##### 1️⃣ 开关组件，2️⃣ 分页组件，3️⃣ 富文本组件

```
<Pagination v-model="currentPage" /><Switch v-model="enabled" />
<Pagination v-model="currentPage" />
<RichEditor v-model="content" />
```

##### 问题：在 Vue2 中，它们**内部都必须这样写**

```
props: {
  value: ...
},
methods: {
  onChange(val) {
    this.$emit('input', val)
  }
}
```

不管你是：

- 开关（本该叫 `checked`）
- 分页（本该叫 `page`）
- 富文本（本该叫 `content`）

👉 **一律只能叫 `value` + `input`**

📌 这就是“所有组件都被迫”的真正含义

------

##### 问题一：语义错位（最核心问题）

```
props: {
  value: Boolean // 对开关来说，value 是什么？
}
```

语义上你真正想表达的是：

```
props: {
  checked: Boolean
}
```

但 **为了 v-model，不得不改成 value**

------

##### 问题二：组件 API 不自然

```
<Switch :value="true" />
```

直觉上更合理的是：

```
<Switch :checked="true" />
```

但 Vue2 的 v-model 不允许你这么做。





### 三、Vue3 是怎么解决的？

#### 核心改动：**v-model 不再写死**

Vue3 定义了一个**默认规范**：

```
prop：modelValue
event：update:modelValue
```

所以：

```
<Switch v-model:checked="enabled" />
```

等价于：

```
<MyComp
  :checked="enabled"
  @update:checked="enabled = $event"
/>
```

------

####  好处 ：事件命名空间化，不污染原生事件

```
组件内部
props: {
  checked: Boolean
}
emit('update:checked', !checked)
```

这不是浏览器事件，而是 Vue 约定事件
 👉 **避免和 DOM input/change 冲突**

------

### 四、为什么还“保留了”Vue2 的写法？

为了**兼容老项目** 👇

Vue3 允许：

```
emits: ['input']
props: ['value']
```

但这是：

- ❌ 不推荐
- ❌ 仅用于迁移
- ❌ 新项目不要用

------

### 五、总结

> Vue2 的 v-model 在组件上是基于固定的 `value + input`，
>  只能支持单一模型，语义也不清晰。
>  Vue3 引入 `modelValue + update:modelValue`，
>  把 v-model 机制通用化、显式化，并支持多个 v-model，
>  同时避免与原生事件冲突，提高了可扩展性和可维护性。

------



## 解释  < el-form  :model="searchForm" >

### 一、先给结论（最重要）

#### model 和 v-model是两个东西，：model就是v-bind：model

> **因为 `<el-form>` 本身不是一个“被 v-model 控制的组件”，
>  而是一个“表单管理容器（Form Container）”。**

所以它用的是 **`model`（数据模型）**，而不是 **`modelValue`（单个模型值）**。

#### 1.定义了一个响应式对象

```
const searchForm = reactive({
  name: '',
  realname: '',
  cellphone: '',
  enable: '',
  createAt: ''
})
```

这是一个 **Vue 响应式数据对象**

------

#### 2. 你把它交给了 `<el-form>`

```
<el-form :model="searchForm">
```

此时：

- `el-form` **知道**：
  - 表单的数据源是 `searchForm`
  - 所有 `el-form-item` 里的字段，都会从这个对象里取值

------

#### 3.`el-input` 绑定了其中一个字段

```
<el-input v-model="searchForm.name" />
```

这一步做了三件事：

1. 输入框显示 `searchForm.name`
2. 输入时自动修改 `searchForm.name`
3. `el-form` 能**实时感知**数据变化

因为 `el-form` 的 `model` 指向的就是 `searchForm`

------

### 二、`:model` 与 `el-form-item` 的关系（非常重要）

标准写法应该是：

```
<el-form :model="searchForm">
  <el-form-item prop="name">
    <el-input v-model="searchForm.name" />
  </el-form-item>
</el-form>
```

#### 这里的匹配规则是：

```
prop="name"
   ↓
searchForm.name

const searchForm = reactive({
  name: '',
  realname: '',
  cellphone: '',
  enable: '',
  createAt: ''
})
```

 **prop 必须是 model 中的 key**

### 三、从“原理角度”一句话总结

> **`:model="searchForm"` 就是告诉 el-form：
>  “我这个表单所有字段的数据，都统一存在 searchForm 这个对象里”**

它让：

- `el-input` 的值
- `el-form-item` 的校验
- `el-form` 的重置、校验、提交

👉 **全部围绕同一个数据源运作**

#### 比喻

> `model` 是 el-form 的**数据仓库**
>  `v-model` 是单个输入框的**取货 / 存货通道**

### 四。**为什么 `<el-form>` 用的是 `model`，而不是 `value / modelValue / v-model`？**

#### 1️⃣ `v-model` 解决的是：**“一个值怎么双向绑定”**

典型对象：

- `el-input`
- `el-switch`
- `el-checkbox`

它们都有一个**核心值**：

```
input → 字符串
switch → Boolean
checkbox → Boolean
```

👉 所以用：

```
v-model / modelValue
```

------

#### 2️⃣ `<el-form>` 解决的是：**“一组字段怎么统一管理”**

`el-form` 的职责是：

- 管理 **一整个对象**
- 协调多个 `el-form-item`
- 提供校验 / 重置 / 提交能力

👉 它需要的是 **数据模型对象（Model）**

------

### 四、那 `model` 这个名字是什么意思？

### `model` ≠ `v-model`

在 `<el-form>` 中：

```
:model="searchForm"
```

含义是：

> **告诉 el-form：
>  “你要管理的这张表单，它的完整数据模型是 searchForm”**

###### 你可以理解成：

```
form = {
  数据源: searchForm,
  校验规则,
  校验方法,
  重置方法
}
```

------

### 五、`el-form` 为什么一定要“知道整个对象”？

因为它要做这些事 👇

#### 1️⃣ 校验（validate）

```
formRef.value.validate()
```

它内部要：

```
searchForm.name
searchForm.phone
searchForm.enable
```

👉 必须拿到 **完整对象**

------

#### 2️⃣ 重置（resetFields）

```
formRef.value.resetFields()
```

它要：

```
searchForm.xxx = 初始值
```

👉 这不是“一个值”，而是一堆字段

------

#### 3️⃣ 和 `el-form-item` 做字段映射

```
<el-form-item prop="name">
```

内部逻辑是：

```
searchForm['name']
```

📌 `prop` 的查找 **完全依赖 `model`**

你前面学到的是：

> **v-model = 单一状态的双向绑定**

而现在：

> **model = 多字段状态的统一数据源**

> ```
> el-input` 需要的是 **“值”** → 用 `v-model`
>  `el-form` 需要的是 **“模型”** → 用 `model
> ```

------

### 六。为什么名字偏偏叫 model，而不是 data / form / state？

因为这是 **MVC / MVVM 里的 Model**

```
Model（数据）
View（表单 UI）
Controller / ViewModel（校验、提交）
```

`el-form` 正是 **Model 的管理者**

------

### 七。终极总结

> `<el-form :model="xxx">` 中的 `model`，
>  不是 v-model 的简写，
>  而是“表单数据模型”的明确声明。
>
> 它用于管理一整个对象，
>  支撑字段映射、校验、重置等行为，
>  这在语义和职责上都不适合用 v-model。





## 解释<el-table ：:data="usersList" 的data属性

```javascript
 <el-table :data="usersList" border style="width: 100%">
        <el-table-column align="center" label="用户名" prop="name" width="150px" />
        <el-table-column align="center" label="真实姓名" prop="realname" width="150px" />
        <el-table-column align="center" label="手机号码" prop="cellphone" width="150px" />
 
userList是服务器返回的数据，其数据类型时IUser，一般不用定义直接any，这里测试
export interface IUser {
  id: number;
  name: string;
  realname: string;
  cellphone: number;
  enable: number;
  departmentId: number;
  roleId: number;
  createAt: string;
  updateAt: string;
}
```

- :data="usersList"给el-table绑定了userList数据，子组件的el-table-column就可以通过 prop="name" ，主要name必须和usersList里面的name一样，否则无效

