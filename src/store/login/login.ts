import { defineStore } from 'pinia';
import { accountLoginRequest, getUserInfoById, getUserMenusByRoleId } from '@/service/login/login.ts';
import { localCache } from '@/utils/cache';
import { mapMenusToPermissions, mapMenusToRoutes } from '@/utils/map-menus';
import router from '@/router';
import { LOGIN_TOKEN } from '@/global/constabts';
import type { RouteRecordRaw } from 'vue-router';
import useMainStore from '@/store/main/main.ts';
import type { IAccount } from '@/types';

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
      // console.log(userMenus);
      this.userMenus = userMenus;

      // 4.进行本地缓存
      localCache.setCache('userInfo', userInfo);
      localCache.setCache('userMenus', userMenus);

      // 5.请求所有roles/department/
      const mainStore = useMainStore();
      mainStore.fetchEntireDataAction();

      // 重要: 获取登录用户的所有按钮的权限
      const permissions = mapMenusToPermissions(userMenus);
      this.permissions = permissions;

      //重要动态的添加路由
      const routes = mapMenusToRoutes(userMenus);
      routes.forEach((route) => router.addRoute('main', route));

      // 5.页面跳转main页面
      router.push('/main');
    },
    loadLocalCacheAction() {
      // 1.用户进行刷新默认加载数据
      const token = localCache.getCache(LOGIN_TOKEN);
      const userInfo = localCache.getCache('userInfo');
      const userMenus = localCache.getCache('userMenus');
      if (token && userInfo && userMenus) {
        this.token = token;
        this.userInfo = userInfo;
        this.userMenus = userMenus;

        // 5.请求所有roles/department/
        const mainStore = useMainStore();
        mainStore.fetchEntireDataAction();

        // 2.获取按钮的权限
        const permissions = mapMenusToPermissions(userMenus);
        this.permissions = permissions;

        //动态添加路由
        const routes = mapMenusToRoutes(userMenus);
        routes.forEach((route) => router.addRoute('main', route));
      }
    }
  }
});

// Needed for typing
export default useLoginStore;
