<template>
  <div class="content">
    <div class="header">
      <h3 class="title">用户列表</h3>
      <el-button v-if="isCreate" type="primary" @click="handleNewUserBtnClick">新建用户</el-button>
    </div>
    <div class="table">
      <el-table :data="usersList" border style="width: 100%">
        <el-table-column align="center" type="selection" width="60px" />
        <el-table-column align="center" label="序号" type="index" width="60px" />

        <el-table-column align="center" label="用户名" prop="name" width="150px" />
        <el-table-column align="center" label="真实姓名" prop="realname" width="150px" />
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
        <el-table-column align="center" label="更新时间" prop="updateAt">
          <template #default="scope">
            {{ formatUTC(scope.row.updateAt) }}
          </template>
        </el-table-column>
        <el-table-column align="center" label="操作" width="150px">
          <template #default="scope">
            <el-button
              v-if="isUpdate"
              icon="Edit"
              size="small"
              text
              type="primary"
              @click="handleEditBtnClick(scope.row)"
            >
              编辑
            </el-button>
            <el-button
              v-if="isDelete"
              icon="Delete"
              size="small"
              text
              type="danger"
              @click="handleDeleteBtnClick(scope.row.id)"
            >
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
    <div class="pagination">
      <el-pagination
        v-model:current-page="currentPage"
        v-model:page-size="pageSize"
        :page-sizes="[5, 20, 30]"
        :total="usersTotalCount"
        layout="total, sizes, prev, pager, next, jumper"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
      />
    </div>
  </div>
</template>
<script lang="ts" setup>
import { storeToRefs } from 'pinia';
import { ref } from 'vue';
import { formatUTC } from '@/utils/format.ts';
import useSystemStore from '@/store/main/system/system.ts'; // 1.发起action,请求usersList的数据
import usePermissions from '@/hooks/usePermissions';

//定义事件
const emit = defineEmits(['newClick', 'editClick']);

// 用户的权限判断
const isCreate = usePermissions('users:create');
const isDelete = usePermissions('users:delete');
const isUpdate = usePermissions('users:delete');
const isQuery = usePermissions('users:query');

// 1.发起action,请求usersList的数据
const systemStore = useSystemStore();
const currentPage = ref(1);
const pageSize = ref(20);
fetchUserListData();

// 2.获取usersList的数据
const { usersList, usersTotalCount } = storeToRefs(systemStore);

// 3.页码相关的逻辑
function handleSizeChange() {
  fetchUserListData();
}

function handleCurrentChange() {
  fetchUserListData();
}

// 4.网络请求
function fetchUserListData(formData: any = {}) {
  if (!isQuery) return;
  // 1.获取offset/size
  const size = pageSize.value;
  const offset = (currentPage.value - 1) * size;
  const pageInfo = {
    offset,
    size
  };

  const queryInfo = { ...pageInfo, ...formData };
  // console.log(queryInfo, 'queryInfo');

  // 发起请求
  systemStore.postUsersListAction(queryInfo);
}

// 5.删除
function handleDeleteBtnClick(id: number) {
  // console.log('点击了删除按钮');
  systemStore.deleteUserByIdAction(id);
}

// 6.新建用户的操作
function handleNewUserBtnClick() {
  // console.log('点击了新建用户按钮');
  emit('newClick');
}

function handleEditBtnClick(itemData: any) {
  // console.log('点击了编辑按钮', itemData)
  emit('editClick', itemData);
}

defineExpose({ fetchUserListData });
</script>
<style lang="less" scoped>
.content {
  margin-top: 20px;
  padding: 20px;
  background-color: #fff;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 10px;

  .title {
    font-size: 22px;
  }
}

.table {
  :deep(.el-table__cell) {
    padding: 12px 0;
  }

  .el-button {
    margin-left: 0;
    padding: 5px 8px;
  }
}

.pagination {
  display: flex;
  justify-content: flex-end;
  margin-top: 10px;
}
</style>
