<template>
  <div class="pane-account">
    <el-form :rules="accountRules" :model="account" label-width="60px" size="large" status-icon ref="formRef">
      <el-form-item label="帐号" prop="name">
        <el-input v-model="account.name" />
      </el-form-item>
      <el-form-item label="密码" prop="password">
        <el-input v-model="account.password" show-password />
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue';
import type { FormRules, ElForm } from 'element-plus';
import { ElMessage } from 'element-plus';
import { accountLoginRequest } from '@/service/login/login';
import useLoginStore from '@/store/login/login';
import type { IAccount } from '@/types';
import { localCache } from '@/utils/cache';

const CACHE_NAME = 'name';
const CACHE_PASSWORD = 'password';

const account = reactive<IAccount>({
  name: localCache.getCache('name') ?? '',
  password: localCache.getCache('password') ?? ''
});

// 2.定义校验规则
const accountRules: FormRules = {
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

// 3.执行帐号的登录逻辑
const formRef = ref<InstanceType<typeof ElForm>>();
const loginStore = useLoginStore();
function loginAction(isRemPwd: boolean) {
  formRef.value?.validate(async (valid) => {
    if (valid) {
      console.log('校验成功');
      // 1.获取帐号和密码
      const name = account.name;
      const password = account.password;

      // 2.执行登录逻辑
      loginStore.loginAccountAction({ name, password }).then(() => {
        // 3.判断是否记住密码
        if (isRemPwd) {
          localCache.setCache(CACHE_NAME, name);
          localCache.setCache(CACHE_PASSWORD, password);
        } else {
          localCache.removeCache(CACHE_NAME);
          localCache.removeCache(CACHE_PASSWORD);
        }
      });
    } else {
      console.log('校验失败');
      ElMessage.error('请你输入正确的帐号和密码');
    }
  });
}

defineExpose({
  loginAction
});
</script>

<style lang="less" scoped>
.pane-account {
  color: red;
}
</style>
