# 额外知识：类似components.d.ts文件怎么来的

## 它是怎么生成的？

绝大多数情况下，它是 **由“组件自动导入”插件自动生成** 的

### 1) `unplugin-vue-components`（最常见）

- 用于自动按需注册组件（Element Plus、本地组件等）
- 一般在你的 `vite.config.ts` 里能看到类似：
  - **`Components({...})`**
  - **`ElementPlusResolver()`**

### 2) `unplugin-auto-import`

- 主要是自动导入 `ref`、`computed` 这类 API（不是组件）
- 它通常生成的是 `auto-imports.d.ts`
- 但有些项目也会把两者一起配好，所以你会同时看到多个 `.d.ts` 文件

# 一。高阶组件封装

### 1.1. PageContent（双重插槽）

- header

- propsList
  - 插槽 =》 作用域插槽 =》 完全的定制化  -----》 这里是双重插槽即插槽里面包含一个插槽
  
    ```vue
        <el-table :data="pageList" border style="width: 100%" v-bind="contentConfig.childrenTree">
            <template v-for="item in contentConfig.propsList" :key="item.prop">    
              </template>
              <template v-else-if="item.type === 'handler'"> ---不想再通过跳转判断来用什么组件，而是把组件交给父组件来决定
              </template>
              <template v-else-if="item.type === 'custom'">--》交给父组件，自己type只写个custom就行
                <el-table-column align="center" v-bind="item">
                  <template #default="scope"> // scope这个对象可以被下面的slot使用（v-bind="scope"）
                    <slot :name="item.slotName" :prop="item.prop" hName="why" v-bind="scope"></slot>
          			。。。。。。。
                      
     -----------------------------
      父组件
       <page-content
          :content-config="contentConfig"
        >
          <template #leader="scope">
              哈哈哈：{{ scope.row[scope.prop] }}
            </template>
        </page-content>                
    ```
  
    - {{ scope.row[scope.prop] }}
  
      - scope里面有 < slot :name="item.slotName"  :prop="item.prop"  hName="why"  v-bind="scope">比如prop
      - v-bind="scope"，对象语法对象--》 展开就是:scope="scope"，scope是个对象
  
      - 查看scope这个对象具体数据方法
  
        ```vue
          <template #leader="scope">
              哈哈哈：{{ scope.row[scope.prop] }}
              <button @click="console.log(scope)">点击</button> //{prop: 'leader', hName: 'why', ref_for: true, store: {…}, _self: {…}, …} 这里面还有row代理对象对象
            </template>
        ```

#### 使Proxy代理对象的具体数据变更好看的方法

- 通过{...scope.row}

```vue
  <template #leader="scope">
      哈哈哈：{{ scope.row[scope.prop] }}
      <button @click="console.log({...scope.row})">点击</button> //看到的就是完整可好看的数据：{id: 3670, name: '就会112', parentId: 3670, createAt: '2025-12-21T11:59:04.000Z', updateAt: '2025-12-22T03:51:48.000Z', …}
    </template>
```



- pageName

  ```javascript
  systemStore.postPageListAction(props.contentConfig.pageName, queryInfo);
  ```

  



### 1.2. PageModal

配置文件：

- pageName
- header
  - newTitle
  - editTitle
- formItems
  - el-form-item =》 el-input、el-date-picker、el-select和el-opton



某些select的options数据来自服务器，下面的option必须要拿到完整的菜单因为权限足够高，下面是简写，你回看源码的数据流时提醒一下（下面的option要拿到完整的菜单数据）

- modalConfig =》 mainStore =》 computed

  ```typescript
  const modalConfigRef = computed(() => {
    const departments = mainStore.entireDepartments.map((item) => {
      return { label: item.name, value: item.id };
    }); // 和filter一样返回一个新数组，但map返回的数组和原来数组里面元素个数相同，但filter不用
    modalConfig.formItems.forEach((item) => {
        item.options.push(...departments);
    });
    return modalConfig;
  });
  ```

  



#### 问题：v-model="formData[item.prop]"的formData[item.prop]有时是空值没影响吗

- 先拿简单的来看，如值不是动态的时候(先把问题简单化先，比如这里的值是动态，那就改为静态)

  ```vue
  <el-form :model="formData">
    <el-form-item label="用户名" prop="name">
      <el-input v-model="formData.name" placeholder="请输入用户名" />
    </el-form-item>
      
  const formData = reactive<any>({
    name: '',
    realname: '',
    password: '',
    cellphone: '',
    roleId: '',
    departmentId: ''
  });
  ```

- 那「空值」在表单里本来就很正常

  - 想想这些场景：

    - 新增用户：所有字段一开始都是空

    - 搜索表单：默认不填任何条件

    - 编辑表单：打开前再回填

 **空值是“状态”	，不是“错误”**

一、你现在的代码到底做了什么（关键）

你在 `setup` 里做了这一步 👇

```
const initialData: any = {};
for (const item of props.modalConfig.formItems) {
  initialData[item.prop] = item.initialValue ?? '';
}
const formData = reactive<any>(initialData);
```

这一步非常重要，解决了 90% 的坑：

- ✅ **提前给 `formData` 所有字段“占位”**
- ✅ 每个 `item.prop` 都已经存在
- ✅ 值为空字符串 `''`（或初始值）

所以当你写：

```
v-model="formData[item.prop]"
```

👉 **不是“不存在的属性”，只是“值为空”**

------

二、空值（`''` / `null`）为什么不会有问题？

1️⃣ 对 `el-select` 来说

```
<el-select v-model="formData[item.prop]" />
```

- 空值表示：**当前没有选中任何 option**

  

2️⃣ 对 `v-model` 来说

```
formData[item.prop] = $event
```

Vue 不在乎你原来是不是空：

- 有值 → 覆盖
- 没值 → 直接赋新值

📌 **响应式不会丢失**







### 1.3.页面hooks抽取

---- hooks在这里是抽取当前项目多个组件相同逻辑的代码，utils抽取的是其他项目也会用到的代码

- usePageContent

  ```typescript
  hooks/xx.ts
  import type PageContent from '@/xx/xxx.vue';-- hook里面要导入对应的组件，且注意不是type {PageContent}
  function usePageContent(接受传入的参数) {
    const contentRef = ref<InstanceType<typeof PageContent>>(); 
    ....
  }
  export default usePageContent;
                           
  ---------------------------
  xx.vue中使用
  import usePageModal from '@/hooks/xxxts';
  <page-content ref="contentRef">
  const { contentRef, handleQueryClick, handleResetClick } = usePageContent(传入的参数);                         
  ```
- usePageModal







# 二。页面的细节处理

### 注意： <el-table :data="pageList" 而不是<form :model="xxdata"

### 2.1. 菜单的页面

- 展示子菜单
  - row-key决定那颗树是否有
  
  - 注意<el-table :data="pageList"和和contentConfig.propsList的区别
  
    - pageList是展示详细的数据对象（服务器返回，通过store发送网络请求），而contentConfig.propsList这是标题那些固定的样式
  
    ```typescript
    config.ts
    const contentConfig = {
    	......
      propsList: [
        { label: '菜单名称', prop: 'name' },
        { label: '级别', prop: 'type' }, --- 注意没有type
        { type: 'handler', label: '操作', width: '150px' }
      ],
      childrenTree: {
        rowKey: 'id',
        treeProps: {
          children: 'children'
        }
      }
    };
    
    export default contentConfig;
    
    
    -----------------------------
      vue
      <el-table :data="pageList" border style="width: 100%" v-bind="contentConfig.childrenTree">
        <template v-for="item in contentConfig.propsList" :key="item.prop">
          <template v-if="item.type === 'timer'">
            .........
          <template v-else> // 没有type就会来这里
            <el-table-column align="center" v-bind="item" /> 
          </template>
    
    ```
  
    - <template v-for="item in contentConfig.propsList" 定好的标题那些
    - pageList里面有几条，那列表就有几条数据
      - 比如pageList:Array[4]有4条，那列表就只有4条，然后列表每个具体数据通过 { label: '菜单名称', prop: 'name' },中prop：name找到pageList中每一个数组对应数据如下方的name:系统总览
        - 
          pageList第一个数组:[Reactive，id:38，name:系统总览 ......]



### 2.2. PageModal自定义插槽







### 2.3. ELTree的展示

- 注意ELTree和上面带rowkeyd的<el-table区别

- 获取完整的菜单

  ```vue
  <el-tree
    :data="entireMenus"
    :props="{ children: 'children', label: 'name' }"  --- props里面的children和props为找到entireMenu具体的children和props值
     @check="handleElTreeCheck"
  />
  ```

- 创建角色时，携带选中的菜单（otherInfo），一起发送给服务器

  - 使用el-tree上面触发的方法@check="handleElTreeCheck"

    - 这个函数有有两个参数可以拿到权限所对应的值 --> 怎么知道，有结果推现象，因为你需要那官网肯定会给你

      ```typescript
      const otherInfo = ref({});
      function handleElTreeCheck(data1: any, data2: any) {
        const menuList = [...data2.checkedKeys, ...data2.halfCheckedKeys];
        console.log(data2.checkedKeys);
        otherInfo.value = { menuList };
      }
      ```

  - page-model.vue除非store的action来发送网络请求

    ```typescript
    // 3.点击了确定的逻辑
    function handleConfirmClick() {
      let infoData = formData;
      if (props.otherInfo) {
        infoData = { ...infoData, ...props.otherInfo };
      }
        systemStore.editPageDataAction(props.modalConfig.pageName, editData.value.id, infoData);
    }
    ```

    - 然后服务器会进一步处理




### 2.4. 编辑角色数据回显

---- 翻译人话：点击编译按钮，上传选中依旧保持选中,因为上次选中它不会在选中

- 先找哪里有保存上传选中，page-content.vue中

  ```vue
  <page-content
    @new-click="handleNewClick"
    @edit-click="handleEditClick" 这两个方法接受到page-content这个子组件的emit('editClick', itemData);
  />
  ```

  - 而itemData就有你想要的

- itemData是多层对象，怎么拿到各层id，mapMenuListTolds 这个回调函数

  ```typescript
  utils/xxx.ts
  export function mapMenuListToIds(menuList: any[]) {
    const ids: number[] = [];
    function recurseGetId(menus: any[]) {
      for (const item of menus) {
        if (item.children) {
          recurseGetId(item.children);
        } else {
          ids.push(item.id);
        }
      }
    }
    recurseGetId(menuList);
    return ids;
  }
  ```

  

- elTree.value?.setCheckKeys([])

  - elTree这个组件上面的方法，传入对应的数组，帮你选中

    ```typescript
    function newCallback() {
      nextTick(() => {
        treeRef.value?.setCheckedKeys([]);
      });
    }
    
    function editCallback(itemData: any) {
      nextTick(() => {
        const menuIds = mapMenuListToIds(itemData.menuList);
        treeRef.value?.setCheckedKeys(menuIds);
      });
    }
    ```

- 问题：但handleNewClick, handleEditClick封装了在了hooks.ts里面

  - 解决

    ```typescript
    role.vue
    const { modalRef, handleNewClick, handleEditClick } = usePageModal(newCallback, editCallback);
    
    
    -------------------------------------------
    hooks/.xxxx.ts
    function usePageModal(newCallback?: CallbackFnType, editCallback?: CallbackFnType) {
      const modalRef = ref<InstanceType<typeof PageModal>>();
      function handleNewClick() {
        modalRef.value?.setModalVisible();
        if (newCallback) newCallback();
      }
      function handleEditClick(itemData: any) {
        // 1.让modal显示出来
        modalRef.value?.setModalVisible(false, itemData);
        // 2.编辑的回调
        if (editCallback) editCallback(itemData);
      }
      return { modalRef, handleNewClick, handleEditClick };
    }
    ```

    



### 2.5.nextTick

- 渲染的过程（原理）
  1. pre：执行监听那些事件
  2. queue：队列任务
  3. post：声明周期那些
  4. 微任务比如then, 源码就是 xxx.then(里面放了微任务)
     - vue2一下是微任务一下又是宏任务
     - vue3则是微任务

- 使用场景

  - 上面为什么要使用到nextTick

    - 因为渲染了dom  ------- 当你下次要是数据没显示出来，有这个意识就行了

      ```typescript
      modalRef.value?.setModalVisible(false, itemData); 传入到组件内部，则悬浮弹窗显示，代码如下
      
      function setModalVisible(isNew: boolean = true, itemData?: any) {
        dialogVisible.value = true;
        。。。。
        }
      }
      ```

      - 然后等到悬浮窗显示完成再回调nextTick里面的函数

        ```typescript
        function editCallback(itemData: any) {
          nextTick(() => {
            const menuIds = mapMenuListToIds(itemData.menuList);
            treeRef.value?.setCheckedKeys(menuIds);
          });
        }
        ```

- 源码

  - https://github.com/vuejs/core/blob/main/packages/runtime-core/src/scheduler.ts

    ```typescript
    export function nextTick<T, R>(
      this: T,
      fn?: (this: T) => R | Promise<R>,
    ): Promise<void | R> {
      const p = currentFlushPromise || resolvedPromise
      return fn ? p.then(this ? fn.bind(this) : fn) : p -->只看这一段就行，this放在then里面，而then就是微任务
    }
    ```

    





