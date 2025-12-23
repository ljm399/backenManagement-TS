<template>
  <div class="menu">
    <page-content
      ref="contentRef"
      :content-config="contentConfig"
      @new-click="handleNewClick"
      @edit-click="handleEditClick"
    >
    </page-content>
  </div>
</template>

<script lang="ts" name="menu" setup>
import PageContent from '@/components/page-content/page-content.vue';
import contentConfig from './config/content.config.ts';
import usePageContent from '@/hooks/usePageContent.ts';
import usePageModal from '@/hooks/usePageModal.ts';

// setup相同的逻辑的抽取: hooks
// 点击search, content的操作
const { contentRef, handleQueryClick, handleResetClick } = usePageContent();

// 点击content, modal的操作

const { modalRef, handleNewClick, handleEditClick } = usePageModal();
</script>

<style scoped>
.menu {
}
</style>
