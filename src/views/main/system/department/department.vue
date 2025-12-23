<template>
  <div class="department">
    <page-search
      :search-config="searchConfig"
      @query-click="handleQueryClick"
      @reset-click="handleResetClick"
    ></page-search>
    <page-content
      ref="contentRef"
      :content-config="contentConfig"
      @new-click="handleNewClick"
      @edit-click="handleEditClick"
    >
      <template #leader="scope">
        哈哈哈：{{ scope.row[scope.prop] }}
        <button @click="console.log({ ...scope.row })">点击</button>
      </template>
      <template #parent="scope"> 哈哈哈：{{ scope.row[scope.prop] }}</template>
    </page-content>
    <page-modal ref="modalRef" :modal-config="modalConfigRef" />
  </div>
</template>

<script lang="ts" name="department" setup>
import PageSearch from '@/components/page-search/page-search.vue';
import PageContent from '@/components/page-content/page-content.vue';
import PageModal from '@/components/page-modal/page-modal.vue';
import { ref, computed } from 'vue';

import searchConfig from './config/search_config.ts';
import contentConfig from './config/content.config.ts';
import modalConfig from './config/modal.config';
import useMainStore from '@/store/main/main.ts';
import usePageContent from '@/hooks/usePageContent.ts';
import usePageModal from '@/hooks/usePageModal.ts';

// 对modalConfig进行操作
const modalConfigRef = computed(() => {
  const mainStore = useMainStore();
  const departments = mainStore.entireDepartments.map((item) => {
    return { label: item.name, value: item.id };
  });
  modalConfig.formItems.forEach((item) => {
    if (item.prop === 'parentId') {
      item.options.push(...departments);
    }
  });

  return modalConfig;
});

// setup相同的逻辑的抽取: hooks
// 点击search, content的操作
const { contentRef, handleQueryClick, handleResetClick } = usePageContent();

// 点击content, modal的操作

const { modalRef, handleNewClick, handleEditClick } = usePageModal();
</script>

<style scoped>
.department {
}
</style>
