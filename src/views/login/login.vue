<template>
  <div class="login">
    <login-panel></login-panel>
  </div>
</template>
<script setup lang="ts">
import LoginPanel from './c-cpns/login-panel.vue';
</script>

<style scoped lang="less">
.login {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: url('@/assets/img/login-bg.svg') no-repeat;
}
</style>
