# 额外知识补充：vite.config.与 tsconfig.json

- **vite.config.ts/json**：配置 **Vite 工程构建**相关的功能（路径别名、代理、插件、打包优化）。 ---构建层
- **tsconfig.json**：配置 **TypeScript 编译规则**（类型检查方式、路径别名、编译目标、编译范围）。---编译层

它们完全不是同一层的东西：
 **Vite 负责构建项目，TS 负责类型系统。**

# 一。登录页面的功能

### 1.1. 导航守卫

```javascript
router.beforeEach((to)=> {
	//只有登录成功（token），才能真正进入到main页面
	const token = locakCache.getCache(LOGIN_TOKEN)
	if(to.path.startswith("/main") && !token) {
		return '/login'
	}
})
```





### 1.2.记住密码功能

- 记住密码后，从main返回，账号和密码都有，以及记住密码是选中

- 则要有记录三个变量

  - 账号和密码变量最好是常量，以防打错

    ```javascript
    const CACHE_NAME = 'name';
    const CACHE_PASSWORD = 'password';
    ```

  - 记录变量

    ```javascript
    const isRemPwd = ref<boolean>(localCache.getCache('isRemPwd') ?? false);
    watch(isRemPwd, (newValue) => {
      localCache.setCache('isRemPwd', newValue);
    });
    isRemPwd通过 点击按钮 触发 accountRef.value?.loginAction(isRemPwd.value);
    
    // 3.判断是否记住密码
    fuction loginAction（isRemPwd: boolean）{
        if (isRemPwd) {
          localCache.setCache(CACHE_NAME, name);
          localCache.setCache(CACHE_PASSWORD, password);
        } else {
          localCache.removeCache(CACHE_NAME);
          localCache.removeCache(CACHE_PASSWORD);
        }
    }
    ```

    

  



### 问题：const isRemPwd = ref< boolean >(localCache.getCache('isRemPwd') ?? false);解释

- ref< boolean >() 是给 ref 函数传递泛型参数，指定响应式数据的类型

- ctrl+点击进入ref

  ```javascript
  export declare function ref<T>(value: T): [T] extends [Ref] ? IfAny<T, Ref<T>, T> : Ref<UnwrapRef<T>, UnwrapRef<T> | T>;
  
  ----------- 以下了解 ------------------
  -- 简化理解
  function ref<T>(value: T): 
    T 是 Ref ? T 本身 : Ref<解包后的T>
        
  // 例子 1: 对象
  const user = ref({ name: 'Alice' });
  // T = { name: string }
  // 返回: Ref<{ name: string }>
  
  // 例子 2: 传入已经是 ref 的值
  const count1 = ref(0);
  const count2 = ref(count1);
  // T = Ref<number>
  // Ref<number> 是 Ref
  // 返回: Ref<number> (不会嵌套成 Ref<Ref<number>>)
  ```

- 

```javascript
// ✅ 正确 - 使用泛型
const isRemPwd = ref<boolean>(false);
console.log(isRemPwd.value); // false
isRemPwd.value = true; // 修改值

// ❌ 错误 - 类型不匹配
const isRemPwd: boolean = ref(false); 
// TypeScript 错误: Type 'Ref<boolean>' is not assignable to type 'boolean'

// ✅ 正确 - 显式类型注解
const isRemPwd: Ref<boolean> = ref(false);
console.log(isRemPwd.value); // false
```









### 1.3.main权限管理

- RBAC: role based access control
  - 基于角色访问控制（权限管理）
    - 老板有老板权限
    - 经理有其权限
  - 而不是 按用户来分配权限，那太麻烦了
- 后台数据库设计表（了解）
  - 角色表
  - 用户表 
  -  关系表 
  - 权限表
  - 通过用户表 知道 角色表  
    - 角色表 通过关系表 权限表的权限


- 本地已有信息
  - 1.登录信息：id、name、token
  - 2.角色
    - 获取用户角色
      - 通过用户id获取用户的详细信息
  - 3.什么权限
    - 根据角色获取权限



### 1.4.请求用户信息

- 用户的角色

- store

  - login

    ```javascript
    const useLoginStore = defineStore('login', {
      //如何 制定state类型
      state: (): ILoginState => ({
        token: '',
        userInfo: {},
      }),
      actions: {
        async loginAccountAction(account: IAccount) {
          // 2.获取登录用户信息
          const userInfoResult = await getUserInfoById(id);
          const userInfo = userInfoResult.data;
          this.userInfo = userInfo;
    ```

    

- services

  - login

    ```javascript
    export function getUserInfoById(id: number) {
      return hyRequest.get({
        url: `/users/${id} `,
        headers: {
          Authorization: `Bearer ${localCache.getCache(LOGIN_TOKEN)}`   ----- Bearer是服务器决定，在公司看对应文档就行
        }
      });
    }
    ```

  - 问题：之后获取角色表，权限表都需要token，那每个都有加个请求头里面放token太麻烦

    - 解决：axios封装有拦截---- 请求拦截时统一加上

    - services/index.ts

      ```javascript
      const hyRequest = new HYRequest({
        baseURL: BASE_URL,
        timeout: TIME_OUT,
        interceptors: {
          requestSuccessFn: (config) => {
            // 携带token的拦截
            const token = localCache.getCache(LOGIN_TOKEN);
            if (config.headers && token) {
              config.headers!.Authorization = `Bearer ${token}`;  ----- Bearer是服务器决定，在公司看对应文档就行
            }
            return config;
          }
        }
      });
      ```

      - service/login

        ```javascript
        export function getUserInfoById(id: number) {
          return hyRequest.get({
            url: `/users/${id} `  ---- 不用header就可以了
          });
        }
        ```

      - 以下关于HYRequest中拦截器的实现可以不看

        ```javascript
        class HYRequest {
          instance: AxiosInstance;
        
          // request实例 => axios的实例
          constructor(config: HYRequestConfig) {
            this.instance = axios.create(config);
        
            // 每个instance实例都添加拦截器
            this.instance.interceptors.request.use(
              (config) => {
                return config;
              },
              (err) => {
                return err;
              }
            );
            this.instance.interceptors.response.use(
              (res) => {
                return res.data;
              },
              (err) => {
                return err;
              }
            );
        
            // 针对特定的hyRequest实例添加拦截器
            this.instance.interceptors.request.use(config.interceptors?.requestSuccessFn, config.interceptors?.requestFailureFn);
            this.instance.interceptors.response.use(config.interceptors?.responseSuccessFn, config.interceptors?.responseFailureFn);
          }
        ......
        ```

        




### 问题：store里面的const useLoginStore = defineStore('login', {state,getters:{}.. }   怎么在使用state有提示

- 方式一：使用泛型

  ```javascript
  const useLoginStore = defineStore<string,>('login', {state,getters.....actions... }
  类比
  interface IA {
    b: IB;
    c: IC;
  }
  interface IB {
      .....
  }
  interface IC {
      .....
  }
  function a(a: string, { b, c }: IA) {
    console.log(a, b, c);
  }
  缺点：defineStore里面每个参数如类比中的a，b，c都要类型写好,而你只是想在使用state有提示
  ```

- 方式二：自己声明

  ```javascript
  interface ILoginState {
    token: string;
    userInfo: any;
    userMenus: any;
    permissions: string[];
  }
  
  const useLoginStore = defineStore('login', {
    //如何 制定state类型
    state: (): ILoginState => ({
      token: '',
      userInfo: {},
      userMenus: [],
      permissions: []
    }),
  ```

  

### 1.5.根据角色id获取菜单信息

#### 问题：放回到数据要不要给里面每个数据标好什么类型，方便之后使用

- 不需要，直接any或[]/{},因为放回的数据是否复制

  ```javascript
  const useLoginStore = defineStore('login', {
    //如何 制定state类型
    state: (): ILoginState => ({
      token: '',
      userInfo: {}, ---- 直接空
      userMenus: [], ----直接空
      permissions: [] ----直接空，当鼠标放在userMenusResult，是any
    }),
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

- 要是非要 （不推荐）

  - 则先去浏览器搜索 json to TS
  - 把拿到的数据全部复制粘贴到那个官网，那个官网会自动生成 interface {里面标好了各个数据类型}

### 1.6.userInfo、userMenus进行本地缓存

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

      // 4.进行本地缓存
      localCache.setCache('userInfo', userInfo);
      localCache.setCache('userMenus', userMenus);

      // 5.请求所有roles/department/
      const mainStore = useMainStore();
      mainStore.fetchEntireDataAction();
```







# 二。首页的界面搭建

## 思路：先把静态页面布局好，在动态；

### 2.1. 整体的布局ElContainer

- ELement UI  叫 layout container



### 2.2.侧边栏的菜单Menu

#### 2.2.1. 分析ELMenu每一个组件的作用

### 第三库源码理解方法方法：

1. 先创建一个text.vue，注意要到router里面注册

   ```javascript
       {
         path: '/text',
         component: () => import('../text.vue')
       },
   ```

2. 源码赋值粘贴

3. 分析方式，源码截图，和效果图一一对照来分析

4. 注意：到自己编译器(方便删除），和代码运行后效果对比，知道各个的作用





#### 2.2.2. 手动的搭建整个菜单结构

#### 2.2.3. 根据userMenus动态遍历

```vue
        <template v-for="item in userMenus" :key="item.id">
          <el-sub-menu :index="item.id + ''">
				......
            <template v-for="subitem in item.children" :key="subitem.id">
              <el-menu-item :index="subitem.id + ''" @click="handleItemClick(subitem)">
              </el-menu-item>
            </template>
          </el-sub-menu>
        </template>
```

- 按上面方法对第三方库的理解知道 index 的作用
  - 就是标识符，当你点击才展开以及选中





#### 2.2.4.图标动态：动态组件

```vue
    <template #title>
      <!-- 字符串: el-icon-monitor => 组件 component动态组件 -->
      <el-icon>
        <component :is="item.icon.split('-icon-')[1]" />
      </el-icon>
      <span>{{ item.name }}</span>
    </template>
```

- 利用上面对第三方库的理解，知道图标放在el-icon里面
- ​	<component :is=“  / >  动态组件知识



### 2.3.Main的头部Header展示

- 面包屑（breadCrumb） 第三库组件名

#### 2.3.1.menu-icon的图标点击

- 动态的icon，使用 Component动态组件

  ```vue
    <el-icon size="28px">
      <component :is="isFold ? 'Expand' : 'Fold'" />
    </el-icon>
  ```

- 切换aside的宽度（动画）

- 切换menu的折叠效果

  - isFold记录展开还是收缩

  - 通过emit传出

  - 父组件接收isFold这个变量

    ```javascript
    父组件
    <MainHeader @foldChange="handleCurrentChange"></MainHeader>
    //处理main-header中折叠的变化
    const isFold = ref(false);
    function handleCurrentChange(flag: boolean) {
      isFold.value = flag;
    }
    
    子组件
    // 0.内部自定义事件
    const emit = defineEmits(['foldChange']);
    
    // 1.记录状态
    const isFold = ref(false);
    
    function handleMenuIconClick() {
      // 1.内部改变状态
      isFold.value = !isFold.value;
    
      // 2.将事件和状态传递给父组件
      emit('foldChange', isFold.value);
    }
    ```

    



#### 2.3.2.个人信息的展示

- 退出登录
- 样式的调整

```vue
 <div class="info">
      <el-dropdown>
		。。。
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item @click="handleExitClick">
              <el-icon>
                <CircleClose />
              </el-icon>
              <span>退出系统</span>
            </el-dropdown-item>
            <el-dropdown-item divided>
				.....
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>


.info {
  :global(.el-dropdown-menu__item) {
    line-height: 36px !important;
    padding: 6px 22px;
  }
}
```

- 当样式不满意时，先去对应第三方库看有无样式，比如divided这个属性即分割线的样式

- :globe () 当 第三方组件是在 <div id="app" 这个标签之外时用

  - 即f12,检查

    ```
    <div id='app'></div>
    <div id="el-popper-container-9357"></div>
    这两个并列，而不是在app标签里面，所以用：globe
    ```

- 当在app标签里面
  - 当组件名是第三方库的根组件时可以直接 .第三方的样式{修改样式}，:deep () 可用也可不用，
    - 但想修改第三方库的根组件之下的还是需要;deep()

### 2.4.注册所有的路由，页面跳转

- 静态路由的核心问题
  - 权限穿透：即使菜单不显示，只要路由已注册就可访问
  - 安全假象：表面通过菜单控制权限，实际路由完全暴露
  - 代码耦合：权限变更需要同时修改菜单配置和路由注册

- 动态的菜单进行权限管理
  - 根据用户权限动态注册路由，而非一次性注册全部
  - 两种方案
    - 方案1（推荐）：根据用户菜单动态生成路由配置
    - 方案2（有缺陷）：后端返回权限路由表，前端动态注册

- 但是所有的路由都是被注册进去









