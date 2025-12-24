# 一。项目的介绍

### 1.1. 后台管理系统的定位和核心

- 大前端包括
  - 手表界面，ai人工智能界面
  - 移动端，pc端
  - ios，鸿蒙开放

- 前端 想修改服务器返回的数据
  - 不是直接修改后端服务器里面数据库
  - 而是可以在后台管理系统里面增删改查
- 核心
  - 增删改查



### 1.2. 后台管理系统项目功能介绍

- 使用的技术栈 比如 ui搭建是ElementPlus





### 1.3. 创建项目-npm init vue @lastest

- 去官网看是什么 
  - https://vuejs.org/guide/quick-start.html
- 比如这是
  - npm create vue@latest





### 1.4.解析目录结构每个文件作用

- vite是 vue.config.ts => webpack

  - vue cli是webpack.config.ts => webpack

- .vscode

  - 里面有推荐你安装的插件

  



### 1.5.tsconfig文件的作用和解析

- tsconfig.config.json可以让使用者修改，然后会合并到tsconfig.json
  - 但tsconfig.json 不用修改
- 要是没有tsconfig.config.json，则支持在tsconfig.json直接修改



- import App from './App.vue' 必须先声明，否则'./App.vue'报错

  - env.d.ts里面声明

    ```javascript
    /// <reference types="vite/client" /> ---ctrl+点击可以看到其他已声明的模块，如.less
    
    // 声明模块 '*.vue'
    declare module '*.vue' {
      import type { DefineComponent } from 'vue'
      const component: DefineComponent
      export default component
    }
    ```

    



# 二。项目代码规范配置

### 2.1. editorconfig文件

- 不用安装库，只安装对应插件

**作用范围**：跨编辑器的基础代码风格

- 控制最基础的编辑器行为（缩进、换行符、字符编码等）
- 所有支持 EditorConfig 的编辑器都能识别（VS Code、WebStorm、Sublime 等）
- **实时生效**：在你打字时就生效

- 典型配置

  ```javascript
  # 这是根配置文件，不再往上查找
  root = true
  
  # 对所有文件生效
  [*]
  charset = utf-8                      # UTF-8 编码
  indent_style = space                 # 使用空格缩进
  indent_size = 2                      # 2 个空格
  end_of_line = lf                     # Linux 换行符  -- a/nb/n这时lf， a/r/nb/r/n 这时crlf占用内存多且兼容差
  insert_final_newline = true          # 文件末尾添加空行 -- prettier里面可能会替换，所以在prettier里面加上这个属性就行
  trim_trailing_whitespace = true      # 删除行尾空格
  
  # Markdown 文件特殊处理
  [*.md]
  trim_trailing_whitespace = false     # 保留行尾空格（Markdown 需要）
  ```
  
  - 团队其他人只要项目中有EditorConfig，对应配置就生效，而下面两个安装后对应依赖和插件才生效

### 2.2. prettier配置

- 安装 
  - 一般推荐在vue搭建时就按照对应配置直接安装， 下面的eslint一样，否则自己安装的东西有点多
  - 自己安装
    - 官网 ：pnpm add --save-dev --save-exact prettier
  - 保存文件时自动格式化代码（需配置） --- 无论自己安装还是推荐的第一种安装方式都需要配置
    - 安装插件：搜prettier就行
  
    - 设置中搜 Default Formatter -》 设为 prettier
  
    - 搜Formatter on save，钩选上Editor: Format On Save
    - 设置好上面，ctrl+s就可以生效
  

**作用范围**：代码的自动格式化

- **只管格式**：括号位置、引号类型、行宽、逗号等

- 支持多种语言：JS/TS/Vue/CSS/HTML/JSON 等

- **不检查代码质量** ： 即不检查类型，代码出错不报错提醒

- 典型配置

  ```javascript
  先生成文件 .prettierrc.json
  {
    "semi": true, //是否在语句末尾添加分号
    "singleQuote": true, //是否使用单引号
    "printWidth": 120, //每行代码的字符数  ---- 小于120导致问题：Vue ESLint 的某些规则可能与 Prettier 的多行格式化方式产生冲突
    "tabWidth": 2, //缩进空格数
    "trailingComma": "none" //是否在对象或数组最后一个元素后面添加逗号
  }
  ```

  



### 2.3. eslint配置，一般和prettier搭配使用

- 安装

  - 项目搭建时自行创建

  - 自己安装

    ```javascript
    安装包(但存取eslint是找不到的，还有去vue，react，js官网找对应的安装库，所以很麻烦，建议创建项目让其自动安装)
    但要是非得自己安装，可以更加下面的安装库名字取网上找，然后安装最新的版本
    "@eslint/js": "^9.17.0",
    "eslint": "^9.17.0",
    "eslint-config-prettier": "^10.1.8",
    "eslint-plugin-prettier": "^5.2.1",
    "eslint-plugin-vue": "^9.31.0",
    "typescript-eslint": "^8.18.2",
        
    这些安装包的作用，为eslint.config.js的配置准备
    ```

    - eslint.config.js

      ```javascript
      import js from '@eslint/js';
      import pluginVue from 'eslint-plugin-vue';
      import tseslint from 'typescript-eslint';
      import prettierConfig from 'eslint-config-prettier';
      import prettierPlugin from 'eslint-plugin-prettier';
      
      export default [
        // 基础推荐配置
        js.configs.recommended,
      ----- 作用
          启用 ESLint 官方的 JavaScript 基础规则
          检测常见错误：未定义变量、重复声明、无效语法等
      
          
        // TypeScript 推荐配置
        ...tseslint.configs.recommended,
      ---- 作用 
      	    启用 TypeScript 专用规则
              检查类型使用、TypeScript 语法等，但你是纯js就可以不用安装和配置这个东西
      
          
        // Vue 3 推荐配置 ， 要是react也有对应的库和配置
        ...pluginVue.configs['flat/recommended'],
      ---- 作用
      	 	启用 Vue 3 最佳实践规则  
              检查组件、模板、Props、自定义事件等
      ----- 其他解释
              flat/ = 扁平配置格式（ESLint 9+ 新标准）
              无 flat/ = 旧式配置格式（将被废弃）
      		'flat/recommended'当你当你安装 eslint-plugin-vue时，这些配置就已经包含在包里了。
      
           
        // 配置 TypeScript 解析器选项
        {
          files: ['**/*.vue', '**/*.ts', '**/*.tsx'],
          languageOptions: {
            parserOptions: {
              parser: tseslint.parser,
              ecmaVersion: 'latest',
              sourceType: 'module'
            }
          }
        },
      ---- 作用： 要是纯js可以不用这个配置
      		告诉 ESLint 如何解析 TypeScript 代码
                  files: 指定哪些文件使用这个解析器
                  parser: 使用 TypeScript 解析器
                  ecmaVersion: 支持最新 JavaScript 语法（ES2024+）
                  sourceType: 'module': 代码使用 ES 模块（import/export）
      
      
        // 自定义规则
        {
          plugins: {
            prettier: prettierPlugin
      ---- 注册 Prettier 插件，让 ESLint 能使用 prettier/prettier 规则,即代码不是prettier格式要求就会报错
          },
          rules: {
            // Prettier 规则（格式错误显示为 ESLint 错误）
            'prettier/prettier': 'error', --- 使用注册后的prettier
      
              
            // TypeScript 规则
            '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
            '@typescript-eslint/no-explicit-any': 'warn',     
      ---- 作用 
                no-unused-vars: 检测未使用的变量（以 _ 开头的除外）
                no-explicit-any: 警告使用 any 类型_
      
           
            // Vue 规则
            'vue/multi-word-component-names': 'off', // 允许单词组件名
            'vue/no-unused-vars': 'warn',
      ----- 作用
                multi-word-component-names: 'off': 允许单词组件名（如 App.vue）
                no-unused-vars: 检查 Vue 模板中未使用的变量
      
                
            // 通用规则
            // 生产环境禁止 console 和 debugger，开发环境允许
            'no-console': process.env.NODE_ENV === 'production' ? 'error' : 'off',
            'no-debugger': process.env.NODE_ENV === 'production' ? 'error' : 'off'
          }
        },
      
            
        // Prettier 配置（必须放最后，关闭冲突规则）
        prettierConfig,
      ---- 作用
               关闭所有与 Prettier 冲突的 ESLint 格式规则
               避免 ESLint 和 Prettier 对格式的要求冲突
      
        // 忽略文件
        {
          ignores: ['dist/', 'node_modules/', '*.config.js', '*.config.ts']
        }
      ---- 告诉 ESLint 不检查这些文件/目录，要是没有则删除后 ESLint 会检查所有文件（包括 node_modules），严重影响性能
      ];
      
      ```

      - ##### **规则级别说明**：rules中的 'prettier/prettier': 'error',的‘error’

        | 级别             | 说明     | 效果                   |
        | :--------------- | :------- | :--------------------- |
        | `'off'` 或 `0`   | 关闭规则 | 不检查                 |
        | `'warn'` 或 `1`  | 警告     | 黄色波浪线，不阻止构建 |
        | `'error'` 或 `2` | 错误     | 红色波浪线，阻止构建   |

- **作用范围**：代码质量 + 风格检查

- **主要管代码质量**：未使用的变量、潜在错误、最佳实践等
- 格式那些建议交给 Prettier
- 支持自动修复部分问题
- 可以自定义规则即 rules: 





### 2.4.上面三者关系

| 特性             | EditorConfig                               | Prettier                                      | ESLint                           |
| :--------------- | :----------------------------------------- | :-------------------------------------------- | :------------------------------- |
| **作用时机**     | 打字时                                     | 保存/手动                                     | 保存/构建时                      |
| **主要功能**     | 基础编辑器设置（编码，空格缩进是2个space） | 代码格式化（除编码，Editorconfg有，这个也有） | 代码质量检查（变量名，类型检查） |
| **典型配置**     | 缩进、编码、换行符                         | 引号、分号、行宽                              | 变量使用、语法规则               |
| **是否自动修复** | 实时                                       | 是                                            | 部分可以                         |



### 2.5.优先级

- VS Code 用户设置 (最低优先级)
      ↓
  EditorConfig (中等优先级)
      ↓  
  Prettier (最高优先级，如果启用)



# 三。项目代码规范构建

### 3.1. 目录结构的创建

- assets
- base-ui
- Components
- hooks
- router
- service
- store
- utils
- views



### 3.2.css样式的重置

- npm install normalize.css

- npm install less -D

- assets

  - css

    - common.less

    - reset.less

    - index.less

      ```javascript
      @import 'reset.less';
      @import 'common.less';
      ```

    - main.ts

      ```javascript
      import 'normalize.css';
      import './assets/css/index.less';
      ```

      


### 3.3.vue-router路由

- 配置快键键网站

  - https://snippet-generator.app/?description=&tabtrigger=&snippet=&mode=vscode

    ```vue
    <template>
      <div class="${1:home}">
        <h2>${1:home}</h2>
      </div>
    </template>
    
    <script setup></script>
    
    <style scoped lang="less">
    .${1:home} {
      color: red;
    }
    </style>
    
    ```

    

- npm install vue-router

- router

  - index.ts

    ```javascript
    import { createRouter, createWebHashHistory } from 'vue-router';
    const router = createRouter({
      history: createWebHashHistory(),
      routes: [
        {
          path: '/',
          redirect: '/login'
        },
        {
          path: '/login',
          name: 'login',
          component: () => import('../views/login/login.vue')
        },
        {
          path: '/main',
          name: 'main',
          component: () => import('../views/main/main.vue')
        },
        {
          path: '/:pathMatch(.*)*',
          component: () => import('../views/noFound/noFound.vue')
        }
      ]
    });
    export default router;
    
    ```

  - main.ts

    ```javascript
    .....
    import router from './router';
    createApp(App).use(router).mount('#app');
    ```

    



### 3.4.pinia状态管理

- store

  - index.ts

    ```javascript
    import { createPinia } from 'pinia';
    const pinia = createPinia();
    export default pinia;
    ```

  - counter.ts

    ```javascript
    import { defineStore } from 'pinia';
    
    const useCounterStore = defineStore('counter', {
      state: () => ({
        count: 0
      }),
      getters: {
        doubleCount: (state) => state.count * 2
      },
      actions: {
        increment(newCount: number) {
          this.count = newCount;
        }
      }
    });
    
    export default useCounterStore;
    ```

- main.ts

  ```javascript
  import pinia from './store/index';
  createApp(App).use(router).use(pinia).mount('#app');
  ```

  





### 3.5.axios网络请求

- npm install axios

- service

  - 把axios的二次封装放在这个文件下

- 使用

  ```javascript
  <script setup lang="ts">
  import { HYRequest1 } from '../../service';
  HYRequest1.request({
    url: '/home/multidata'
  }).then((res) => {
    console.log(res);
  });
  </script>
  ```

  



### 3.6.区分开发和生产环境

- 开发所使用的服务器（开发环境） 和 发行后的所使用的的服务器（生产环境） 是不同

- 问题： 那发送网络请求怎么区分开发和生产环境呢

  ```javascript
  // 方式一：手动切换
  // const BASE_URL = 'http://mjlcode.dev.com:8080'
  // const BASE_URL = 'http://mjlcode.prod.com:8080'
  
  // 方式二：使用import.meta.env
  console.log(import.meta.env.DEV); // 是否为生成环境
  console.log(import.meta.env.PROD); // 是否为生成环境
  console.log(import.meta.env.SSR); // 是否为服务端渲染
  let BASE_URL: string;
  if (import.meta.env.DEV) {
    console.log('当前是开发环境');
    BASE_URL = 'http://mjlcode.dev.com:8080';
  } else {
    console.log('当前是生产环境');
    BASE_URL = 'http://mjlcode.prod.com:8080';
  }
  ```

  - 方式三：

    - 通过创建.env文件直接创建变量

      - .env  --- 什么时候都会执行

        ```javascript
        VITE_E=mjlcode
        ```

      - .env.development ---- 只在开发环境中才执行这个文件，并且里面的值会替换.env

        ```javascript
        VITE_E=dev
        ```

      - .env.production ------- 只在开发环境中才执行这个文件，并且里面的值会替换.env

        ```javascript
        VITE_E=pro
        ```

        - 问题：怎么检查时开放环境
        - pnpm run build
        - pnpm run preview
          - 然后本地会开启一个服务

      - service

        - config

          - index.ts

            ```javascript
            console.log(import.meta.env);  ---- 这个对象里面有VITE_E这个属性和值
            ```

            - VITE_E 自定义的，不是固定值



- 补充要是.env 或 .env.xx 后面加个.local 则在那个模式下会被git忽略
