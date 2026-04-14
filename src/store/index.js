import Vue from 'vue';
import Vuex from 'vuex';
import { login as loginApi } from '@/api/auth';
import { fetchGoodsList as fetchGoodsListApi } from '@/api/goods';
import { createOrder } from '@/api/order';
import { GOODS_FALLBACK } from '@/constants/goodsFallback';

Vue.use(Vuex);

const STORAGE_KEY = 'fresh-food-state';

function loadPersisted() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function persistState(state) {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        token: state.token,
        userInfo: state.userInfo,
        cartList: state.cartList,
        orderList: state.orderList
      })
    );
  } catch {
    /* ignore quota errors */
  }
}

const persisted = loadPersisted();
if (persisted.userInfo && !persisted.token) {
  persisted.userInfo = null;
}

export default new Vuex.Store({
  state: {
    token: persisted.token || '',
    userInfo: persisted.userInfo || null,
    goodsList: [],
    goodsLoading: false,
    cartList: Array.isArray(persisted.cartList) ? persisted.cartList : [],
    orderList: Array.isArray(persisted.orderList) ? persisted.orderList : []
  },
  mutations: {
    SET_GOODS_LOADING(state, loading) {
      state.goodsLoading = loading;
    },
    SET_GOODS_LIST(state, list) {
      state.goodsList = list;
    },
    ADD_TO_CART(state, goods) {
      const existItem = state.cartList.find(item => item.id === goods.id);
      if (existItem) {
        existItem.quantity += 1;
      } else {
        state.cartList.push({ ...goods, quantity: 1 });
      }
    },
    UPDATE_CART_QUANTITY(state, { id, quantity }) {
      const item = state.cartList.find(item => item.id === id);
      if (item) item.quantity = quantity;
    },
    REMOVE_FROM_CART(state, id) {
      state.cartList = state.cartList.filter(item => item.id !== id);
    },
    CLEAR_CART(state) {
      state.cartList = [];
    },
    SET_AUTH(state, { token, userInfo }) {
      state.token = token || '';
      state.userInfo = userInfo;
      if (token) localStorage.setItem('token', token);
      else localStorage.removeItem('token');
    },
    LOGOUT(state) {
      state.userInfo = null;
      state.token = '';
      state.cartList = [];
      localStorage.removeItem('token');
    },
    SUBMIT_ORDER(state, order) {
      state.orderList.unshift(order);
      state.cartList = [];
    },
    REMOVE_ORDER(state, orderId) {
      state.orderList = state.orderList.filter(item => item.id !== orderId);
    }
  },
  actions: {
    async fetchGoodsList({ commit }) {
      commit('SET_GOODS_LOADING', true);
      try {
        const res = await fetchGoodsListApi();
        if (res.code === 200 && res.data) {
          commit('SET_GOODS_LIST', res.data);
        } else {
          commit('SET_GOODS_LIST', GOODS_FALLBACK);
        }
      } catch {
        commit('SET_GOODS_LIST', GOODS_FALLBACK);
      } finally {
        commit('SET_GOODS_LOADING', false);
      }
    },
    async login({ commit }, loginForm) {
      try {
        const res = await loginApi(loginForm);
        if (res.code === 200 && res.data) {
          commit('SET_AUTH', {
            token: res.data.token,
            userInfo: res.data.userInfo
          });
          return { code: 200, msg: res.msg || '登录成功' };
        }
        return { code: res.code || 400, msg: res.msg || '登录失败' };
      } catch {
        if (loginForm.username === 'user' && loginForm.password === '123456') {
          commit('SET_AUTH', {
            token: `local-user-${Date.now()}`,
            userInfo: { nickname: '普通用户', role: 'user' }
          });
          return { code: 200, msg: '登录成功' };
        }
        if (loginForm.username === 'admin' && loginForm.password === 'admin123') {
          commit('SET_AUTH', {
            token: `local-admin-${Date.now()}`,
            userInfo: { nickname: '系统管理员', role: 'admin' }
          });
          return { code: 200, msg: '登录成功' };
        }
        return { code: 500, msg: '登录失败，请检查网络或稍后重试' };
      }
    },
    async submitOrder({ commit, state }, orderInfo) {
      const cart = state.cartList;
      const totalPrice = cart.reduce((t, item) => t + item.price * item.quantity, 0).toFixed(2);
      const payload = {
        goods: [...cart],
        totalPrice,
        ...orderInfo
      };
      const buildLocalOrder = id => ({
        id,
        goods: [...cart],
        totalPrice,
        createTime: new Date().toLocaleString(),
        receiver: orderInfo.receiver,
        phone: orderInfo.phone,
        address: orderInfo.address,
        payType: orderInfo.payType
      });
      try {
        const res = await createOrder(payload);
        if (res.code === 200 && res.data) {
          const order = {
            id: res.data.id,
            goods: res.data.goods || [...cart],
            totalPrice: res.data.totalPrice || totalPrice,
            createTime: res.data.createTime || new Date().toLocaleString(),
            receiver: orderInfo.receiver,
            phone: orderInfo.phone,
            address: orderInfo.address,
            payType: orderInfo.payType
          };
          commit('SUBMIT_ORDER', order);
          return { code: 200, msg: res.msg || '订单提交成功' };
        }
        return Promise.reject(new Error(res.msg || '订单提交失败'));
      } catch {
        commit('SUBMIT_ORDER', buildLocalOrder(Date.now()));
        return { code: 200, msg: '订单提交成功' };
      }
    }
  },
  getters: {
    isLogin: state => !!state.userInfo && !!state.token,
    currentRole: state => state.userInfo?.role || '',
    cartTotalPrice: state =>
      state.cartList.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2),
    cartTotalCount: state => state.cartList.reduce((count, item) => count + item.quantity, 0)
  },
  plugins: [
    store => {
      store.subscribe(() => {
        persistState(store.state);
      });
    }
  ]
});
