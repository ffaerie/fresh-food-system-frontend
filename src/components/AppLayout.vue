<template>
  <div class="app-layout">
    <header class="app-layout__header">
      <div class="app-layout__header-left">
        <el-button
          v-show="isMobile"
          class="app-layout__menu-btn"
          type="text"
          icon="el-icon-menu"
          aria-label="打开导航菜单"
          @click="drawerVisible = true"
        />
        <div class="app-layout__brand">社区生鲜配送</div>
      </div>
      <div class="app-layout__user">
        <span v-if="userInfo" class="app-layout__welcome">
          您好，{{ userInfo.nickname }}
          <span class="app-layout__role">（{{ roleLabel }}）</span>
        </span>
        <el-button v-if="userInfo" type="text" class="app-layout__logout" @click="handleLogout">
          退出登录
        </el-button>
      </div>
    </header>

    <nav v-show="!isMobile" class="app-layout__nav" aria-label="主导航">
      <main-menu horizontal @navigate="onNavSelect" />
    </nav>

    <el-drawer
      title="导航"
      :visible.sync="drawerVisible"
      direction="ltr"
      :size="drawerWidth"
      :with-header="true"
      append-to-body
      custom-class="app-layout__drawer"
    >
      <main-menu :horizontal="false" @navigate="closeDrawer" />
    </el-drawer>

    <main id="main-content" class="app-layout__main" tabindex="-1">
      <router-view />
    </main>
  </div>
</template>

<script>
import { mapGetters, mapState } from 'vuex';
import MainMenu from '@/components/MainMenu.vue';

const MQ = '(max-width: 767px)';

export default {
  name: 'AppLayout',
  components: { MainMenu },
  data() {
    return {
      drawerVisible: false,
      isMobile: false
    };
  },
  computed: {
    ...mapState(['userInfo']),
    ...mapGetters(['currentRole']),
    roleLabel() {
      return this.currentRole === 'admin' ? '管理员' : '用户';
    },
    drawerWidth() {
      return this.isMobile ? '78%' : '320px';
    }
  },
  mounted() {
    this.media = window.matchMedia(MQ);
    this.updateMobile();
    if (this.media.addEventListener) {
      this.media.addEventListener('change', this.updateMobile);
    } else {
      this.media.addListener(this.updateMobile);
    }
  },
  beforeDestroy() {
    if (this.media) {
      if (this.media.removeEventListener) {
        this.media.removeEventListener('change', this.updateMobile);
      } else {
        this.media.removeListener(this.updateMobile);
      }
    }
  },
  methods: {
    updateMobile() {
      this.isMobile = this.media.matches;
      if (!this.isMobile) this.drawerVisible = false;
    },
    closeDrawer() {
      this.drawerVisible = false;
    },
    onNavSelect() {
      /* horizontal menu no-op */
    },
    handleLogout() {
      this.$confirm('确定要退出登录吗？', '提示', { type: 'warning' })
        .then(() => {
          this.$store.commit('LOGOUT');
          this.$router.replace('/login');
          this.$message.success('已退出登录');
        })
        .catch(() => {});
    }
  }
};
</script>

<style scoped lang="scss">
.app-layout {
  min-height: 100vh;
  background: var(--ff-page-bg, #f4f6f8);
}

.app-layout__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 16px 0 8px;
  height: var(--ff-header-h, 52px);
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: saturate(170%) blur(8px);
  border-bottom: 1px solid #e4e8ec;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.05);
}

.app-layout__header-left {
  display: flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
}

.app-layout__menu-btn {
  font-size: 22px !important;
  color: #1a2332 !important;
  padding: 8px !important;
}

.app-layout__brand {
  font-size: clamp(16px, 4vw, 18px);
  font-weight: 600;
  color: #142033;
  letter-spacing: 0.02em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.app-layout__user {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: #5f6368;
  flex-shrink: 0;
}

.app-layout__welcome {
  display: none;
}

@media (min-width: 480px) {
  .app-layout__welcome {
    display: inline;
  }

  .app-layout__user {
    font-size: 13px;
    gap: 12px;
  }
}

.app-layout__role {
  color: #7cb342;
  font-weight: 500;
}

.app-layout__logout {
  color: #1a73e8 !important;
  font-weight: 600;
}

.app-layout__nav {
  background: linear-gradient(90deg, #131d2b, #1c2d44);
  box-shadow: 0 2px 8px rgba(14, 25, 44, 0.2);
}

.app-layout__main {
  max-width: var(--ff-page-max, 1200px);
  margin: 0 auto;
  padding: 18px 12px calc(32px + env(safe-area-inset-bottom, 0px));
}

@media (min-width: 768px) {
  .app-layout__header {
    padding: 0 24px;
  }

  .app-layout__main {
    padding: 20px 16px 48px;
  }
}
</style>

<style lang="scss">
/* 抽屉内菜单：非 scoped，作用于子组件根节点 */
.app-layout__drawer .el-drawer__body {
  padding: 0;
  overflow-y: auto;
}
</style>
