# 一。ELement-plus集成

### 怎么导入

#### 看官网：https://element-plus.org/zh-CN/guide/quickstart

### 1.1. 全局引入

- mian.ts

```javascript
import ElementPlus from 'element-plus';
import 'element-plus/dist/index.css';
const app = createApp(App);
app.use(ElementPlus);
```





### 1.2. 按需引入

- vite插件配置

- 会自动生成两个文件
  - auto-imports.d.ts
  - components.d.ts
  - 作用：给导入的组件声明

- 注意

  - 当组件需要用到script

    - 如

      ```javascript
      <script lang="ts" setup>
      import { ref } from 'vue'
      import { ElMessageBox } from 'element-plus'
      
      const dialogVisible = ref(false)
      ```

    - 则还有赋值script里面的内容









# 二。搭建登录页面

### 2.1. 背景的搭建

- w和h为 100vw/vh
- 不要为百分比，因为百分比是相对父元素，而其宽度未设置w和h为100%，故内容又子元素决定
  - 所以你要是想当前元素宽高占满屏幕
  - 用百分比则 先把html设好100%，然后body，然后一层层向下直到当前元素
    - 太麻烦

  - 解决：直接当前元素 w和h为 100vw/vh






### 2.2.登录界面Panel

#### 2.2.1. 整体界面的搭建

- 标题
- tabs
- 记住密码、忘记链接（组件）
- 立刻登录（组件）
- 密码框input 

  ```javascript
  <el-input v-model="account.password" show-password />
   ------- show-password在官网没有，记住有这个属性
  ```

  - 教训：下个可以问ai或网速某个第三方库有无什么功能如这个show-password
    - 就不用自己封装了



### 2.2.2. tabs搭建过程

- label的插槽使用
- 内容显示

  ```vue
    <el-tabs type="border-card" stretch v-model="activeName">
      <!-- 1.账号登录的Pane -->
      <el-tab-pane name="account">
        <template #label>
          <div class="label">
            <el-icon><UserFilled /></el-icon>
            <span class="text">帐号登录</span>
          </div>
        </template>
        <pane-account ref="accountRef" />
      </el-tab-pane>
  ```

  



### 知识补充：import type {} 和 不加type 区别

### 1. **明确语义**

- 清楚表明 `App` 只用作类型注解，不是运行时的值
- 提高代码可读性，一眼看出这是类型导入

### 2. **编译优化**

- 编译成 JavaScript 后，这个导入会被**完全移除**
- 减小最终打包体积

### 3. **避免副作用**

- 确保不会因为类型导入而触发模块的副作用代码
- 避免潜在的循环依赖问题



### 问题：编译器问题：当出现红线，但运行依旧可以

- 解决：重启编译器，因为有缓存





#### 2.2.3. 账户登录form

- ElForm、ElFormItem、EInput
- 绑定属性



#### 2.2.4.form的校验规则

- input失去焦点，当内容不符合时会报错

```javascript
<el-form :rules="accountRules" >
    <el-form-item label="帐号" prop="name">
        .....
-------------------------------
import type { FormRules, ElForm } from 'element-plus';
const accountRules: FormRules = {  ---- FormRule官网有表示，直接导入
  name: [
    { required: true, message: '请输入帐号', trigger: 'blur' },
    {
      min: 3,
      max: 10,
      trigger: 'blur',
      pattern: /^[a-z0-9]{6,20}$/,
      message: '帐号只能为6-20位字母和数字'
    }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, max: 15, message: '长度在 6 到 15 个字符', trigger: 'blur' }
  ]
};
```

- FormRules这些都是看官网知道他是这个属性，有表明
  - 为什么不是泛型<>而是直接：FormRules，因为这个规则是不变的



#### 2.2.5.点击立即登录问题

#### 问题无论上面的rule检验有无通过，他都会发送网络请求

- 解决

  - 第三方库有对应方法

    ```javascript
    官网案例
    <el-button type="primary" @click="submitForm(ruleFormRef)">
    -----------------------
    const submitForm = (formEl: FormInstance | undefined) => {
      if (!formEl) return
      formEl.validate((valid) => {
        if (valid) {
          console.log('submit!')
        } else {
          console.log('error submit!')
        }
      })
    }
    ```

- 问题：第三库的方法都是在第三库组件内触发的，而这里是外部组件的按钮点击登录执行

  - 解决

    - 父组件发生点击，执行子组件的函数

      ```vue
      <pane-account ref="accountRef" />
      ....
      <el-button  @click="handleLoginBtnClick"> 立即登录 </el-button>
      
      ....
      import PaneAccount from './pane-account.vue';
      
      const accountRef = ref<InstanceType<typeof PaneAccount>>();
      --- 解释，每个组件如同一个类，引入就是创建实例，当你要使用其类型，不能直接PaneAccount，因为这是实例而不是类型，InstanceType<typeof PaneAccount>就可以解决
      --- 使用类型作用：accountRef.value?.输入这个是会有提示显示loginAction
      
      function handleLoginBtnClick() {
        if (activeName.value === 'account') {
          // 1.获取子组件的实例
          accountRef.value?.loginAction(isRemPwd.value);
          //2.调用方法
        } else {
          console.log('用户在进行手机登录');
        }
      }
      ```

      

      - 子组件

        ```vue
        <el-form :rules="accountRules" ref="formRef">
        
        ----------------
        function loginAction(isRemPwd: boolean) {
          formRef.value?.validate(async (valid) => {
            if (valid) {
         		通过验证
            } else {
              ElMessage.error('请你输入正确的帐号和密码');
            }
          });
        }
        defineExpose({ ---- 要把属性或方法暴露出，父组件才可以使用或调用
          loginAction
        });
        ```

        


### 问题第三方库的 ElMessage，loading等反馈组件没效果

-  原因：对应样式可能没导入，因为你选择按需导入，要是全部一起导入就没这个问题

  - 之前那个按需自动导入，只导入html，不导入js和css

-  解决按需导入问题

  - 方式一：在node_modules找到对应的组件如loading的css样式，然后导入

  - 方式二：使用插件

    - 官网有

      - npm i unplugin-element-plus -D

        ```javascript
        // vite.config.ts
        import ElementPlus from 'unplugin-element-plus/vite'
        
        export default {
          plugins: [
            ElementPlus({
              // options
            }),
          ],
        }
        ```

        

      



### 2.3.登录的操作

#### 2.3.1. form通过验证

- formRef.validate（回调）
- 上面有： [ctrl+点击](# 2.2.5.点击立即登录问题)





#### 2.3.2.登录接口的调用

- post

- data：{name，password}

  ```javascript
  export function accountLoginRequest(account: IAccount) {
    return hyRequest.post({
      url: '/login',
      data: account  ------ params才是拼接到url后面再发送，这里不能用，安全问题
    });
  }
  ```

- 文件位置启发：如下面一一对应，解构清晰
  - services	
    - login  ---》而不是放在一个module里面，和
    - main
  - store
    - login
      - 
  - views
    - login



#### 2.3.3.将登录操作store中

- 登录的信息保存到store是内存，刷新就会消失
- 所以要保存到SessionStorage或localStorage



#### 2.3.4.IAccount类型的定义

```javascript
export interface IAccount {
  name: string;
  password: string;
}
```

- 问题：这个IAcoount多次都在用，保存到哪里
  - 方式一：源头
    - 起源是那保存在那，一般是组件点击启动
  - 方式二：src/types/login 保存
    - 则多次直接引用即可





### 2.4.postman的使用

- 设置环境变量，则baseurl就不用设置路径了
- {{BASE_URL}}/login 
- 发送要带token的数据时
  - 点击Authorization
  - 里面有Auth Type 这个由服务器决定






### 2.5.token缓存和cache封装

#### cache封装：因为有localStorage和sessionStorage

- 记住storage的类型是Storage

```javascript
enum CacheType {
  Local,
  Session,
}
class Cache {
  storage: Storage;
  constructor(type: CacheType) {
    this.storage = type === CacheType.Local ? localStorage : sessionStorage;
  }
  setCache(key: string, value: any) {
    if (value) {
      this.storage.setItem(key, JSON.stringify(value));
    }
  }
  getCache(key: string) {
    const value = this.storage.getItem(key);
    if (value) {
      return JSON.parse(value);
    }
  }
  removeCache(key: string) {
    this.storage.removeItem(key);
  }

  clear() {
    this.storage.clear();
  }
}
const localCache = new Cache(CacheType.Local);
const sessionCache = new Cache(CacheType.Session);
export { localCache, sessionCache };
```

#### 2. JSON.Stringify和JSON.parse作用

- **JSON.stringify()**：把 **对象 → JSON 字符串**

- **JSON.parse()**：把 **JSON 字符串 → 对象**

- 使用场景
  -  localStorage 只能存**字符串**，要是对象，提取出来是{obj，obj}
  - 故存储是字符串，提取要parse解析



#### 3.使用枚举

```javascript
emum Direction {
	LEFT,  
	right = 100， // 可以设置默认值
    down = 'down',
    foo = 1 << 2 // 位运算符，即0000 0001 想左移动2为 得到4
}

// 使用一
function turnDT（direction： Direction）{ ---- 问题解决：调用turnDT（Direction.LEFT)，传入的类型不用全符合Direction
	switch（direction）{
		case Direction.LEFT :  ---注意这里是大写D， 而不是小写d
			clg
			break
        case Direction.right：
        	clg
        	break
	}
}
```



### 2.6.使用常量储存token，防止写错

- src/glbal
  - constabts
    - export const LOGIN_TOKEN = 'login/token';
      - 'login/token'不用管是什么，而且保存里面的值是自定义的，只不过这个常用

