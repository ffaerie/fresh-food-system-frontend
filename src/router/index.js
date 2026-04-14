import Vue from 'vue';
import Router from 'vue-router';
import { Message } from 'element-ui';
import store from '@/store';

Vue.use(Router);

const Login = () => import(/* webpackChunkName: "login" */ '@/views/Login.vue');
const AppLayout = () => import(/* webpackChunkName: "layout" */ '@/components/AppLayout.vue');
const Home = () => import(/* webpackChunkName: "home" */ '@/views/Home.vue');
const Cart = () => import(/* webpackChunkName: "cart" */ '@/views/Cart.vue');
const Order = () => import(/* webpackChunkName: "order" */ '@/views/Order.vue');
const Admin = () => import(/* webpackChunkName: "admin" */ '@/views/Admin.vue');

const router = new Router({
  mode: 'hash',
  routes: [
    {
      path: '/login',
      name: 'Login',
      component: Login,
      meta: { title: '登录 · 社区生鲜配送' }
    },
    {
      path: '/',
      component: AppLayout,
      redirect: '/home',
      children: [
        {
          path: 'home',
          name: 'Home',
          component: Home,
          meta: { title: '首页 · 社区生鲜配送', requireAuth: true }
        },
        {
          path: 'cart',
          name: 'Cart',
          component: Cart,
          meta: { title: '购物车 · 社区生鲜配送', requireAuth: true }
        },
        {
          path: 'order',
          name: 'Order',
          component: Order,
          meta: { title: '提交订单 · 社区生鲜配送', requireAuth: true }
        },
        {
          path: 'admin',
          name: 'Admin',
          component: Admin,
          meta: { title: '管理后台 · 社区生鲜配送', requireAuth: true, requireAdmin: true }
        }
      ]
    },
    {
      path: '*',
      redirect: '/login'
    }
  ]
});

router.beforeEach((to, from, next) => {
  document.title = to.meta.title || '社区生鲜配送系统';

  const isLogin = store.getters.isLogin;
  const role = store.getters.currentRole;

  if (to.path === '/login') {
    if (isLogin) {
      next('/home');
    } else {
      next();
    }
    return;
  }

  if (to.matched.some(r => r.meta.requireAuth)) {
    if (!isLogin) {
      Message.info('请先登录');
      next({ path: '/login', query: { redirect: to.path } });
      return;
    }
    if (to.meta.requireAdmin && role !== 'admin') {
      Message.warning('无管理员权限');
      next('/home');
      return;
    }
  }

  next();
});

export default router;
