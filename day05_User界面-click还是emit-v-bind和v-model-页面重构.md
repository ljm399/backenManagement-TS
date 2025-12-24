# 后台管理：增删改查

# 一。用户

# User界面

### 1.1。content的整体布局



### 1.2. 获取user的数据展示





### 1.3. 作用域插槽实现自定义Table的Column

- enable
- createAt、updateAt
  - dayjs封装utc转换

```vue
    <div class="table">
      <el-table :data="usersList" border style="width: 100%">
		......
        <el-table-column align="center" label="手机号码" prop="cellphone" width="150px" />
        <el-table-column align="center" label="状态" prop="enable" width="100px">
          <!-- 作用域插槽 -->
          <template #default="scope">
            <el-button :type="scope.row.enable ? 'primary' : 'danger'" plain size="small">
              {{ scope.row.enable ? '启用' : '禁用' }}
            </el-button>
          </template>
        </el-table-column>
      <el-table-column align="center" label="创建时间" prop="createAt">
          <template #default="scope">
            {{ formatUTC(scope.row.createAt) }}
          </template>
        </el-table-column>
```

- utc格式的时间

  ```typescript
  import dayjs from 'dayjs';
  import utc from 'dayjs/plugin/utc';
  
  dayjs.extend(utc); //需要先继承
  
  export function formatUTC(utcString: string, format: string = 'YYYY/MM/DD HH:mm:ss') {
    const resultTime = dayjs.utc(utcString).utcOffset(8).format(format);
    return resultTime;
  }
  ```

  - .utcOffset(8): 如果输入在-16到16之间，会将您的输入理解为小时数而非分钟。





### 1.4. 分页pagination组件展示

```vue
      <el-pagination
        v-model:current-page="currentPage"
        v-model:page-size="pageSize"
      />
      
      和下面区别
    	<el-pagination
        :current-page="currentPage"
        :page-size="pageSize"
      />
```

#### `v-model` 「双向绑定」？

其实 Vue 内部只有：

- **单向数据流**
- **事件驱动更新**

所谓“双向”是因为：

```
数据 → 视图（v-bind）
视图 → 数据（v-on）
```

`v-model` 只是**把这两步合并成一个指令**





### 1.5. 页面改变、点击查询、重置 

- 页面改变算法

  -  const offset = (currentPage.value - 1) * size;

- 页面改变和点击查询

  - ```vue
          <el-pagination
            v-model:current-page="currentPage"
            v-model:page-size="pageSize"
            @size-change="handleSizeChange"
            @current-change="handleCurrentChange"
          /
    ```

    - 当换页或SizeChange执行了size-change和current-change

      - 对应的currentPage和pageSize其内部会改变

      - 同时发送的网络请求

        ```typescript
        function fetchUserListData(formData: any = {}) {
        
          // 发起请求
          systemStore.postUsersListAction(queryInfo); // 只需要发送，不需要接受，因为  <el-table :data="usersList" 其内部绑定了返回的数据（usersList）
        }
        ```

- 重置

  - ELement plus有对应方法

    ```typescript
    user-search.vue
    import { ElForm } from 'element-plus';
    const formRef = ref<InstanceType<typeof ElForm>>();
    function handleResetClick() {
      formRef.value?.resetFields();
      emit('resetClick', searchForm);
    }
    ```

    -  ElForm这个类型看官网或ctrl+点击看源码

      - 可以先设为any，把格式写好，然后鼠标悬浮看到类型补上就行了

    - 解释 emit('resetClick', searchForm); 为什么要传递出来给父组件

      - 因为父组件监听到这个时间触发还要干其他事

        ```typescript
        function handleResetClick() {
          contentRef.value?.fetchUserListData(); //比如这里还要跳跃其他子组件里面的方法
        }
        ```

### 知识补充：

#### 一。 父组件是直接使用click还是要子组件emit

1. 如果你只是想监听子组件**最外层容器**的原生点击事件（比如子组件就是一个封装好的 Button），**直接写 @click**（利用透传特性）。
2. 如果你需要监听子组件**内部某个特定元素**的点击，或者点击后需要**处理逻辑、传递参数**，必须用 **defineEmits**。

#### 二。什么时候用v-bind和v-model

##### 1.口诀

> **要不要让“子组件改父组件的数据”？**
>
> - **要** 👉 用 `v-model`
> - **不要** 👉 用 `v-bind`（`:`）

##### 2. 从“数据流方向”来理解（最核心）

-  `v-bind` —— 单向数据流（父 → 子）

```
:prop="data"
```

含义是：

> 父组件把数据**交给**子组件
>  子组件 **只能用，不能改**

- 典型场景

- 配置
- 状态展示
- 表单容器
- 只读数据

------

##### 3. `v-model` —— 受控的双向通信（父 ↔ 子）

```
v-model="data"
```

含义是：

> 子组件通过 emit，**请求父组件修改数据**

 注意：
 Vue 里**永远没有真正的双向绑定**，
 `v-model` 只是：

```
v-bind + v-on
```







### 1.6. 删除某一天数据

```javascript
export function deleteUserById(id: number) {
  return hyRequest.delete({
    url: `/users/${id}` // 不是params：id
  });
}
```





### 1.7. 新建用户的Modal

- user-modal.vue组件
- 布局组件
- 点击确认按钮，创建数据





### 1.8. 编辑用户的Modal

- 编辑的数据，进行回显
- 编辑操作网络请求

```vue
      <el-table :data="usersList" border style="width: 100%">
        <el-table-column align="center" label="用户名" prop="name" width="150px" />
		<el-table-column align="center" label="操作" width="150px">
          <template #default="scope">  //绑定组件内容的默认插槽，必须要加default，不然不知道你绑定那个插槽，scope接受插槽返回的数据
            <el-button
               ....
              @click="handleEditBtnClick(scope.row)" //使用插槽返回的数据，都在scope里面
            >
              编辑
            </el-button>
            <el-button
              v-if="isDelete"
               ......
              @click="handleDeleteBtnClick(scope.row.id)"
            >
              删除
            </el-button>
```

- 怎么打印插槽返回的数据scope呢
  - @click="handleEditBtnClick(scope)"把scope传递给js中然后输出就行



# 二。页面的重构

- 只笔记模块搭建顺序，要是模块中有比较好的知识点或困难点才笔记，你回看时看代码的数据流，ui不用看

### 2.1. User界面组件进行拷贝到搭建department的代码中

- 修改它的网络请求的部分
- store、service



### 2.2.组件进行配置

- page-search的配置(举例，其他配置都是类似)

  - department/config/search_config.ts

    ```
    const searchConfig = {
      formItems: [
        {
          type: 'input',
          prop: 'name',
          label: '部门名称',
          placeholder: '请输入查询的部门名称',
          initialValue: 'aaaa'
        },
        {
          type: 'input',
          prop: 'leader',
          label: '部门领导',
          placeholder: '请输入查询的领导名称'
        },
        {
          type: 'date-picker',
          prop: 'createAt',
          label: '创建时间'
        }
      ]
    };
    export default searchConfig;
    
    ```

  - 配置好search_config.ts，导入department.vue，像之前一样传递给子组件，子组件page-search也是封装过的

    ```typescript
    <page-search :search-config="searchConfig"></page-search>
    import searchConfig from './config/search_config.ts';   
    ```

  - page-search.vue拿到后动态使用

    ```typescript
    interface IProps {
      searchConfig: {
        labelWidth?: string;
        formItems: any[];
      };
    }
    const props = defineProps<IProps>();
    
       <el-form>
          <el-row :gutter="20">
            <template v-for="item in searchConfig.formItems" :key="item.prop">
              <el-col :span="8">
                <el-form-item :label="item.label" :prop="item.prop">
                  <!--              <component :is="`el-${item.type}`" v-bind></component>-->
                  <template v-if="item.type === 'input'">
                    <el-input v-model="searchForm[item.prop]" :placeholder="item.placeholder" />
                  </template>
                  <template v-if="item.type === 'date-picker'">
                    <el-date-picker
                      v-model="searchForm[item.prop]"
                    />
                  </template>
                  <template v-if="item.type === 'select'">
    					。。。。
    ```

    - 上面el-form里面代码解释
      - searchForm[item.prop]
        - 不是searchForm.item.prop,点是静态属性访问，[]是动态的，可以放item.prop
      - 不使用component这个动态组件，而是v-if="item.type === 'input'"是什么组件
        - 因为form的组件就几种，所以用后者方便
        - 而且使用component后，往其身上添加属性如下面的placeholder比较困难，而v-if="item.type === 'input'"就比较容易，因为其标签上本来就有该属性
          - < el-input v-model="searchForm[item.prop]" :placeholder="item.placeholder" />

### defineProps 中 TypeScript和JavaScript的使用的区别

```typescript
interface IProps {
  searchConfig: {
    labelWidth?: string;
    formItems: any[];
  };
}
const props = defineProps<IProps>(); 而不是像JavaScript一样 defineProps({IProps：{type：xx，....}})
```

- 使用时

  ```vue
  <h3 class="title">{{searchConfig.labelWidth }}</h3>没有props
  <el-table v-bind="searchConfig">
      
  但
  <script>
  	console.log(props.searchConfig.xx) ---> 这里要有props
  </script>
  ```

  - v-bind="searchConfig"使用了v-bind的对象语法
    - 展开就是v-bind=“{ labelWidth?: string;formItems: any[];}”





### 2.3. 使用上面重构的代码快速搭建角色role界面





## 额外知识补充

### 一。当eslint和prettier冲突

- 让prettier去适配eslint，因为生产时是以prettier去检查代码有无问题

### 二。当有类型问题，是你代码出了问题

- 解决，看其祖先代码对类型声明有无问题









