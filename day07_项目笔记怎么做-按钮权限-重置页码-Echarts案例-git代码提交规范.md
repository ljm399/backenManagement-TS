# 时刻提醒自己 UI，数据流不用记，直接各模块的顺序，要是该模块有个问题可以记下，方便下次自己看数据流

# 一。按钮权限

- 只有对增删改查这个四个权限按钮的控制，没有设置其他权限也不需要

### 1.1.从之前 login 中根据角色请求用户的权限中 获取所有的 userMenu

- userMenu 里有所有权限的数据

### 1.2. 把 userMenus 的 permissions 映射出来 （专业术语）

- 映射说人话：就是服务器的数据通过你写的方法变成你想要的格式（层次架构思想，源数据多层，你就写多层方法，之后源数据有变动，只在那个方法修改就行，而不是找到每一个文件中修改）

- utils/map-menus.ts 里面放映射相关函数

  ```typescript
  /**
   * 从菜单映射到按钮的权限
   * @param menuList 菜单的列表
   * @returns 权限的数组(字符串数组)
   */
  export function mapMenusToPermissions(menuList: any[]) {
    const permissions: string[] = [];
    function recurseGetPermission(menus: any[]) {
      // 注意参数不能和上面的menuList一样，否则递归出问题
      for (const item of menus) {
        if (item.type === 3) {
          permissions.push(item.permission);
        } else {
          recurseGetPermission(item.children ?? []);
        }
      }
    }
    // 本质就是递归
    recurseGetPermission(menuList);
  
    return permissions;
  }
  ```

  - 只看
    - /** \* @param menuList .... --> 这样的注释怎么写出来： 写好/** 会有提示，然后回车就行
    - item.children ?? [] 必须要有
      - 否则当 item.children 为 null，则 const item of null 会报错，但 const item of []不会，只会退出执行下一循环

#### 问题：刷新后 permissions 值没了

- 原因：Pinia 的 state 里，并且**只在内存中**保存；页面刷新/重载会丢是正常的。

  - 而且 把 userMenus 的 permissions 映射出来 只在登录时点击登录按钮才会执行，登录后就不会执行了（因为没登录按钮给你点击）

- 解决：每次页面加载就重新加载

  - 那个 store 写好相关函数如 loadLocalCacheAction

  - 然后知道相关知识点： store 要在 createApp 里面注册，刷新时 createApp 也会重新加载

    - store/main.ts

      ```typescript
      import { createPinia } from "pinia";
      import type { App } from "vue";
      import useLoginStore from "@/store/login/login.ts";
      const pinia = createPinia();
      function registerStore(app: App<Element>) {
        app.use(pinia);
        const loginStore = useLoginStore();
        loginStore.loadLocalCacheAction(); // 刷新代码
      }
      export default registerStore;
      ```

    - src/main.ts

      ```typescript
      .........
      import store from './store'; //导入可以修改名字，如这里面registerStore改为了store，只是为了下面更好看
      const app = createApp(App);
      app.use(icons);
      app.use(store); // app.use其内部当页面刷新会调用store（registerStore）这个方法
      app.use(router);
      app.mount('#app');
      ```

### 1.3.在组件中按钮权限的判断逻辑

```typescript
const isCreate = usePermissions(`${props.contentConfig.pageName}:create`);
const isDelete = usePermissions(`${props.contentConfig.pageName}:delete`);
const isUpdate = usePermissions(`${props.contentConfig.pageName}:update`);
const isQuery = usePermissions(`${props.contentConfig.pageName}:query`);

然后再改组件对应按钮添加个判断，如
<el-button v-if="isDelete">删除
```

- usePermissions 方法：作用判断 permissions 里面有无`${props.contentConfig.pageName}:query`

```typescript
import useLoginStore from "@/store/login/login";
function usePermissions(permissionID: string) {
  const loginStore = useLoginStore();
  const { permissions } = loginStore;
  return !!permissions.find((item) => item.includes(permissionID));
}
export default usePermissions;
```

- 只看
  - find 返回一个字符串或数组，但你要的是 boolean
  - 方式 1： Boolean（permissions.find((item) => item.includes(permissionID))）
  - 方式 2：就是 ！！

### 层次架构思想：上面有

# 问题 windsurf 有奇怪的声音

- shift+ctrl+p 会找到声音一项，关了就行

# 二。新建、编辑、删除重置 currentPage

- 因为新建，编辑，删除都在 page-content，所以操作在该页面

- 可以使用的方法

  - 兄弟之间通信，依赖父组件作为中介：使用 defineEmints、emit()、 和 defineProps

    - 父组件要使用子组件的方法，才是 defineExpose

  - 事件总线

    - 不推荐，因为你一个文件夹传出，其他文件夹传入后难以找到哪里传出

  - 这里使用 pinia 里面的方法:$onAction

    ```typescript
    import useSystemStore from "@/store/main/system/system";
    systemStore.$onAction(({ name, after }) => {
      after(() => {
        if (
          name === "deletePageByIdAction" ||
          name === "editPageDataAction" ||
          name === "newPageDataAction"
        ) {
          currentPage.value = 1;
        }
      });
    });
    ```

    - 作用当你调用 useSystemStore 里面的 Action，无论那个就会回调传入的函数

    - after 要 action 里面的 promise 状态是 fulling 才执行 after 传入里面函数 --- 注意$onAction 传入了两个函数

      - async、await 要是要其返回失败值，使用 try 和 catch
      - xx.then() 这个不用直接通过.catch 就可以拿到

    - 官网解释 onAction

      ```typescript
      const unsubscribe = someStore.$onAction(
        ({
          name, // action 名称
          store, // store 实例，类似 `someStore`
          args, // 传递给 action 的参数数组
          after, // 在 action 返回或解决后的钩子
          onError, // action 抛出或拒绝的钩子
        }) => {
      ```

# 三。数据统计 dashboard 页面

- 布局不用你写 flex 布局那些，第三方 UI 如 ELement plus 有，对应标签是 layout

  - 列的基本单位为 1，最多 24 个，最少 0 个。如下面相关代码是 :span="6"（amountList 看了数据只有 3 条）

  - 使用：响应式核心:lg="6" :md="8" :sm="12" :span="6" :xs="24"

    - amountList 看了源数据只有三条，在决定 lg="6" :md="8" :sm="12" :xs="24"里面的值是什么

    ```vue
    <el-row :gutter="10">// gutter作用如同gap，也可以设置justify那些，看官网
          <template v-for="item in amountList" :key="item.amount">
            <el-col :lg="6" :md="8" :sm="12" :span="6" :xs="24">
              <count-card v-bind="item" />
            </el-col>
          </template>
        </el-row>
    ```

### 3.1.顶部数字的卡片展示

- 发现几个卡片内容相同，封装组件放在 c-cpns

  - 为什么不放在 Components 里面，因为对应组件只在一个页面里面使用

- 封装的组件先静态布局（那些值全写成静态），然后再改为动态

- 注意：你想要的东西，ELement plus 都有

  - 如悬浮对应的图标，会有提示框

    ```vue
    <el-tooltip :content="tips" effect="dark" placement="top">
        <el-icon>
          <Warning />
        </el-icon>
      </el-tooltip>
    ```

### TypeScript 中使用 defineProps 怎么设置默认值

- 通过 withDefaults

```typescript
interface IProps {
  amount?: string;
  title?: string;
}
const props = withDefaults(defineProps<IProps>(), {
  title: "商品总销量",
  tips: "所有的商品总销量",
});
```

#### countUp.js ------- 是数字动态展示

- 使用，过个眼熟就行，不行就看官网

```typescript
<span ref="count1Ref">{{ number1 }}</span>;

// 创建CountUp的实例对象
const count1Ref = ref<HTMLElement>(); // 注意countUp要的是ref，不是class
// 参数一: 执行动画的元素
// 参数二: 数字增加 10000
const countOption = {
  // 配置选项
  prefix: props.amount === "saleroom" ? "¥" : "",
};
onMounted(() => {
  // 使用onMounted是因为要在挂载时才调用
  const countup1 = new CountUp(count1Ref.value!, props.number1, countOption);
  countup1.start();
});
```

### 3.2. Echarts 图标的展示

- 注意：卡片里面具体的布局 ELement 里面也有

  - 比如

    - 父组件

    ```vue
    <chart-card>
      <pie-echart :pie-data="showGoodsCategoryCount" /> //是下面的子组件的插槽
    </chart-card>
    ```

    - chart-card 子组件

      ```vue
      <div class="chart-card">
          <el-card class="box-card" :header="header">//可以设置标题
            <slot>默认的内容</slot>
          </el-card>
        </div>
      ```

- 网络请求后对返回的数据映射为自己想要的格式

  ```typescript
  const showGoodsCategoryCount = computed(() => {
    //computed返回的数据具有响应式，当服务器的数据改变则界面也改
    return goodsCategoryCount.value.map((item) => ({
      name: item.name,
      value: item.goodsCount,
    }));
  });
  ```

###

### 对各种图形的封装思想（一般用于 Echarts）

- components/page-echarts

  - data 文件夹

  - src

    - bar.echart.vue
    - line-echart.vue
    - base-echarts
      - 其他的 echarts 如 bar-echarts 都通过组件传递把 options 导入到 base-echarts 中

  - types

  - utils

  - index.ts ---》作用：导出，方便使用时导入

    ```typescript
    import BaseEchart from "./src/base-echart.vue";
    import PieEchart from "./src/pie-echart.vue";
    import LineEchart from "./src/line-echart.vue";
    import RoseEchart from "./src/rose-echart.vue";
    import BarEchart from "./src/bar-echart.vue";
    import MapEchart from "./src/map-echart.vue";
    export { PieEchart, LineEchart, RoseEchart, BarEchart, MapEchart };
    export default BaseEchart;
    ```

    - 导入时,一条搞定

      ```typescript
      import { PieEchart, LineEchart, R... }, BaseEchart from @/C../page-echarts
      ```

- base-echart

- 各种图形

  - pie-echart
    - option =》 computed
  - rose-echart

  - liene-echart

  - bar-echart

    - 和 line-echart 由于有 x 轴，所使用的数据有不同，故要映射

      ```typescript
      const showGoodsCategoryFavor = computed(() => {
        const labels = goodsCategoryFavor.value.map((item) => item.name); // 映射
        const values = goodsCategoryFavor.value.map((item) => item.goodsFavor);
        return { labels, values };
      });
      ```

      ```typescript
      使用
      xAxis: {
        data: props.labels,
      ```

  - map-echart

    - map 地图展示，echarts 里面也有

    - 比上面多了几个 echarts 额外步骤，比如注册那些

    - 里面有个 convertData 方法，作用也是映射

      - 将服务器返回的地址以及另一个有所有城市经纬度的对象遍历，拿到想要的对象（里面 key 是城市，值是经纬度）

- dashboard 中获取数据
  - service
  - store
  - page

### echart 挂载时的问题

```typescript
const echartRef = ref<HTMLElement>(); // 同样是式ref而不是class，TypeScript和JavaScript都是这样
onMounted(() => {
  // 1.初始化echarts实例
  const echartInstance = echarts.init(echartRef.value!, "light", {
    renderer: "canvas",
  });

  // 2.第一次进行setOption
  // watchEffect监听option变化, 重新执行
  watchEffect(() => echartInstance.setOption(props.option));

  // 3.监听window缩放
  window.addEventListener("resize", () => {
    //响应式布局
    echartInstance.resize();
  });
});
```

### 所用到的 Echarts 类型

```typescript
import type { EChartsOption } from 'echarts';
const option = computed<EChartsOption>(() => {
```

# 四。 Git 的代码提交规范

### 1.Husky 工具作用：

- 通过 git hooks 在提交阶段强制执行代码规范
  可触发 pre-commit、commit-msg、pre-push 等钩子

- 安装配置：

1. 使用命令 npx husky-init && npm install 自动配置
2. 会在项目中创建.husky 目录，包含 pre-commit 等钩子文件
   - 注意要在里面的 pre-commit 里面改 npm run text 为 pnpm run lint
   - 看完下面记得把pnpm run lint 改为 npm exec lint-staged
     - exec是运行package除script对象之外的命令，run是运行script中的命令

- 效果: 在 git commit 时自动运行 npm run lint 进行代码校验

### 2. Commitizen 工具

- 作用: 帮助编写规范的 commit message

- 安装步骤：

1. npm install commitizen -D

2. 安装并初始化j即对应的适配器：npx commitizen init cz-conventional-changelog --save-dev --save-exact

3. 配置 package.json

   ```typescript
   "script":[....],
   "config": {
       "commitizen": {
         "path": "cz-conventional-changelog"
       }
     }
   ```

#### 1）使用 npx cz 提交代码

- 提交步骤:
  - 选择 type（更新类型）
    填写 scope（影响范围）
    编写简短描述
    提供详细描述
    确认是否有重大更改
    确认是否影响 open issue

- ESLint 检测: 提交时会自动运行 ESLint 检查，如发现未使用的变量(ref)会给出警告。
  处理警告: 可以注释掉未使用的代码或变量来消除警告。
  强制规范: 通过 husky 可以配置 pre-commit 钩子，在提交前强制进行代码规范检查。

#### 2）优势：代码提交风格

规范重要性：统一风格的 git commit 可以快速定位每次提交内容，方便版本控制

常见提交类型：

feat：新增特性(feature)
fix：修复 bug
docs：修改文档(documentation)
style：代码格式修改(white-space,formatting 等)
refactor：代码重构
perf：性能优化(performance)
test：测试相关
build：构建系统或外部依赖变更
ci：持续集成配置变更
chore：构建流程或辅助工具变更
revert：代码回退











### 3.Commitlint 强制校验

- 安装依赖：npm i @commitlint/config-conventional @commitlint/cli -D

- 配置文件：创建 commitlint.config.js

  ```typescript
  export default {
    extends: ['@commitlint/config-conventional']
  };
  ```

- 效果：当使用 git commit 直接提交不规范信息时会报错，强制使用 npx cz 规范提交

### 4.简化命令配置

脚本配置：在 package.json 的 scripts 中添加：
使用方式：通过 npm run commit 替代 npx cz，更易记忆和使用

```
"commit": "cz",
```





### 5.lint-staged 怎么安装和使用（配合 Husky）

#### 1）lint-staged 的作用

让 pre-commit 只检查本次 git add 的文件，而不是全项目；提交体验更快。但这属于“优化”，不影响老师笔记里的基础流程。

好处：提交更快、避免全项目扫描。

#### 2）安装

pnpm：pnpm add -D lint-staged
npm：npm i -D lint-staged

#### 3）配置（package.json）

典型做法：在 package.json 增加 lint-staged 配置，并增加脚本。

```typescript
"script":[
    这里不用配置lint-staged：xxxx,因为使用的是pnpm exec lint-staged 而不是pnpm run lint-staged
]
"lint-staged": {
    "*.{js,vue,ts,tsx}": ["eslint --fix", "prettier --write"]
  },
```

说明：

eslint --fix 会自动修复部分问题
prettier --write 会自动格式化

#### 4）配置 Husky 的 pre-commit

把原来 .husky/pre-commit 里跑全量的 lint（ pnpm run lint）改成 pnpm exec lint-staged 或 npx lint-staged。

#### 5）使用流程（最常用）

1. 修改代码
2. git add .（或 git add 某些文件）
3. git commit

提交时会自动触发：

lint-staged 只检查暂存区文件
如果检查/格式化失败，会阻止提交

#### 6）常见问题

##### 1.`lint` 和 `lint-staged` 冲突吗？

不冲突，它们只是**用途不同**：

- **`lint`（eslint 全量检查）**

  

  - 你写的是：`eslint . ...`
  - 作用：检查整个项目（或当前目录下所有匹配文件）
  - 适合：手动跑、CI 跑、提交前“强制全量保证干净”的团队

  

- **`lint-staged`（只检查暂存区文件）**

  

  - 作用：只对 `git add` 之后的文件跑 `eslint --fix` / `prettier --write`
  - 适合：提交前加速（最常见做法）



##### 2。pre-commit 应该跑哪个？（二选一最常见）

你现在 .husky/pre-commit 是：

```
pnpm run lint
```

##### 推荐方案 A（更快，常用）

把 pre-commit 改成只跑 `lint-staged`：

- **优点**：提交更快（只检查本次改动）
- **缺点**：可能存在“未改动文件里”的历史问题不会被发现（CI 里再全量兜底即可）

##### 方案 B（更严格，但慢）

保留 pre-commit 跑全量 `lint`：

- **优点**：提交进仓库前就保证全项目都过
- **缺点**：项目大了会很慢

你现在笔记里写的“把 pre-commit 从 `pnpm run lint` 改为 `pnpm exec lint-staged`”，**就是在选方案 A**，并不矛盾



##### 3）那有了 pnpm exec lint-staged，那package的script中的lint是不是可以删除

可以删，但**不建议删**。

- **你现在** 

  pre-commit 已经用 `pnpm exec lint-staged` 了

  所以提交时确实不再依赖 

  ```
  pnpm run lint
  ```

  ，删掉也不影响提交钩子。

- **但保留 `lint` 很有用**（建议留着）

  - **手动全量检查**：比如你想一次性扫全项目时用 `pnpm run lint`
  - **CI/部署前检查**：很多团队会在 CI 里跑全量 `lint`，避免漏网之鱼



##### 4) lint-staged关于Package的配置

```typescript
"scripts": {
  "lint-staged": "lint-staged" // 不用配置，因为上面是 `pnpm exec lint-staged`而不是pnpm run lint-staged，但后者 也行但多一层脚本转发。
},
"lint-staged": { //需要配置
  "*.{js,vue,ts,tsx}": ["eslint --fix", "prettier --write"]
}
```



#### 
