<template>
  <div class="user">
    <user-search @query-click="handleQueryClick" @reset-click="handleResetClick"></user-search>
    <user-content
      ref="contentRef"
      @new-click="handleNewBtnClick"
      @edit-click="handleEditClick"
    ></user-content>
    <user-modal ref="modalRef"></user-modal>
  </div>
</template>
<script lang="ts" setup>
import UserSearch from './c-cpns/user-search.vue'
import UserContent from './c-cpns/user-content.vue'
import UserModal from './c-cpns/user-modal.vue'
import { ref } from 'vue'

// 对content组件的操作
const contentRef = ref<InstanceType<typeof UserContent>>()

function handleQueryClick(formData: any) {
  console.log(formData, 'formData')
  contentRef.value?.fetchUserListData(formData)
}

function handleResetClick() {
  contentRef.value?.fetchUserListData()
}

//对modal的操作
const modalRef = ref<InstanceType<typeof UserModal>>()

function handleNewBtnClick() {
  modalRef.value?.setModalVisible()
}

function handleEditClick(itemData: any) {
  console.log(itemData, 'itemData')
  modalRef.value?.setModalVisible(false, itemData)
}
</script>

<style lang="less" scoped>
.user {
  overflow: hidden;
  border-radius: 8px;
}
</style>
