<template>
  <el-menu
    :mode="horizontal ? 'horizontal' : 'vertical'"
    :router="true"
    :default-active="activePath"
    :collapse="false"
    background-color="#1a2332"
    text-color="#e8eaed"
    active-text-color="#7cb342"
    :class="['main-menu', { 'main-menu--horizontal': horizontal }]"
    @select="handleSelect"
  >
    <el-menu-item index="/home">
      <i class="el-icon-menu"></i>
      <span>首页</span>
    </el-menu-item>
    <el-menu-item index="/cart">
      <i class="el-icon-shopping-cart"></i>
      <span>购物车</span>
      <el-badge v-if="cartCount > 0" :value="cartCount" class="main-menu__badge" />
    </el-menu-item>
    <el-menu-item index="/order">
      <i class="el-icon-s-order"></i>
      <span>提交订单</span>
    </el-menu-item>
    <el-menu-item v-if="isAdmin" index="/admin">
      <i class="el-icon-s-tools"></i>
      <span>管理后台</span>
    </el-menu-item>
  </el-menu>
</template>

<script>
import { mapGetters, mapState } from 'vuex';

/** 主导航组件（支持横向和纵向布局） */
export default {
  name: 'MainMenu',
  props: {
    horizontal: {
      type: Boolean,
      default: true
    }
  },
  computed: {
    ...mapState(['userInfo']),
    ...mapGetters(['cartTotalCount', 'currentRole']),
    activePath() {
      return this.$route.path;
    },
    cartCount() {
      return this.cartTotalCount;
    },
    isAdmin() {
      return this.currentRole === 'admin';
    }
  },
  methods: {
    handleSelect() {
      this.$emit('navigate');
    }
  }
};
</script>

<style scoped lang="scss">
.main-menu--horizontal {
  max-width: 1200px;
  margin: 0 auto;
  border: none !important;
}

.main-menu.el-menu--horizontal {
  border-bottom: none !important;
}

.main-menu:not(.main-menu--horizontal) {
  border-right: none;
}

.main-menu :deep(.el-menu-item) {
  transition: background-color 0.2s ease, color 0.2s ease;
}

.main-menu :deep(.el-menu-item.is-active) {
  background: rgba(37, 99, 235, 0.18) !important;
  color: #dbeafe !important;
  font-weight: 600;
}

.main-menu__badge {
  margin-left: 6px;
  vertical-align: middle;
}
</style>
