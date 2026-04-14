<template>
  <div class="login-container">
    <transition name="intro-fade">
      <div v-if="showIntro" class="intro-overlay" aria-live="polite" aria-label="登录成功，正在进入系统">
        <div class="intro-particles" aria-hidden="true">
          <span
            v-for="n in 14"
            :key="n"
            class="intro-particle"
            :style="particleStyle(n)"
          ></span>
        </div>
        <div class="intro-panel">
          <div class="intro-logo">鲜</div>
          <h3 class="intro-title">{{ introTitle }}</h3>
          <p class="intro-subtitle">{{ introSubtitle }}</p>
          <div class="intro-loading">
            <span class="intro-loading__bar"></span>
          </div>
        </div>
      </div>
    </transition>

    <el-card class="login-card" shadow="hover">
      <h2 class="login-title">社区生鲜配送系统</h2>
      <el-form
        ref="loginForm"
        :model="loginForm"
        :rules="loginRules"
        label-width="80px"
        class="login-form"
        @submit.native.prevent="handleLogin"
      >
        <el-form-item label="账号" prop="username">
          <el-input
            v-model="loginForm.username"
            placeholder="请输入账号"
            autocomplete="username"
            @keyup.enter.native="handleLogin"
          ></el-input>
        </el-form-item>
        <el-form-item label="密码" prop="password">
          <el-input
            type="password"
            v-model="loginForm.password"
            placeholder="请输入密码"
            autocomplete="current-password"
            show-password
            @keyup.enter.native="handleLogin"
          ></el-input>
        </el-form-item>
        <el-form-item>
          <el-button
            class="login-btn"
            type="primary"
            :loading="submitting"
            @click="handleLogin"
            style="width: 100%;"
          >
            登录
          </el-button>
        </el-form-item>
        <div class="login-tips">
          测试账号：<br>
          普通用户：user / 123456<br>
          管理员：admin / admin123
        </div>
      </el-form>
    </el-card>
  </div>
</template>

<script>
export default {
  name: 'Login',
  data() {
    return {
      submitting: false,
      showIntro: false,
      introTimer: null,
      loginForm: {
        username: '',
        password: ''
      },
      loginRules: {
        username: [{ required: true, message: '请输入账号', trigger: 'blur' }],
        password: [{ required: true, message: '请输入密码', trigger: 'blur' }]
      }
    };
  },
  computed: {
    introTitle() {
      const role = this.$store?.state?.userInfo?.role;
      return role === 'admin' ? '欢迎回来，管理员' : '欢迎回来';
    },
    introSubtitle() {
      const role = this.$store?.state?.userInfo?.role;
      return role === 'admin'
        ? '正在进入管理工作台'
        : '正在进入社区生鲜配送系统';
    }
  },
  methods: {
    particleStyle(n) {
      const left = (n * 7.1) % 100;
      const size = 5 + (n % 4) * 2;
      const delay = (n % 6) * 0.22;
      const duration = 3.2 + (n % 5) * 0.55;
      return {
        left: `${left}%`,
        width: `${size}px`,
        height: `${size}px`,
        animationDelay: `${delay}s`,
        animationDuration: `${duration}s`
      };
    },
    async handleLogin() {
      if (this.submitting) return;
      try {
        // 表单校验
        await this.$refs.loginForm.validate();
        this.submitting = true;
        // 调用登录接口
        const res = await this.$store.dispatch('login', this.loginForm);
        if (res.code === 200) {
          const redirect = this.$route.query.redirect;
          const target =
            typeof redirect === 'string' && redirect.startsWith('/') ? redirect : '/home';
          this.showIntro = true;
          this.introTimer = window.setTimeout(() => {
            this.$router.replace(target);
          }, 1200);
        } else {
          this.submitting = false;
          this.$message.error(res.msg);
        }
      } catch (error) {
        this.submitting = false;
        this.$message.error('请填写账号和密码');
      }
    }
  },
  beforeDestroy() {
    if (this.introTimer) {
      clearTimeout(this.introTimer);
      this.introTimer = null;
    }
  }
};
</script>

<style scoped lang="scss">
.login-container {
  min-height: 100vh;
  min-height: 100dvh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 16px;
  padding-bottom: calc(16px + env(safe-area-inset-bottom, 0px));
  position: relative;
  overflow: hidden;
  background: radial-gradient(circle at 15% 15%, #dbeafe 0%, transparent 34%),
    radial-gradient(circle at 85% 18%, #dcfce7 0%, transparent 32%),
    linear-gradient(160deg, #eff6ff 0%, #f8fafc 48%, #eef2ff 100%);
}

.login-container::before {
  content: '';
  position: absolute;
  width: 280px;
  height: 280px;
  border-radius: 999px;
  right: -70px;
  bottom: -90px;
  background: rgba(37, 99, 235, 0.12);
  filter: blur(2px);
}

.intro-overlay {
  position: fixed;
  inset: 0;
  z-index: 20;
  display: flex;
  align-items: center;
  justify-content: center;
  background: radial-gradient(circle at 20% 20%, rgba(59, 130, 246, 0.22), transparent 40%),
    linear-gradient(160deg, #091225 0%, #10233f 55%, #1d4ed8 100%);
}

.intro-particles {
  position: absolute;
  inset: 0;
  overflow: hidden;
}

.intro-particle {
  position: absolute;
  bottom: -20px;
  border-radius: 999px;
  background: rgba(186, 230, 253, 0.62);
  box-shadow: 0 0 12px rgba(147, 197, 253, 0.6);
  animation-name: particle-rise;
  animation-timing-function: ease-in-out;
  animation-iteration-count: infinite;
}

.intro-panel {
  width: min(92vw, 360px);
  padding: 28px 24px;
  border-radius: 16px;
  border: 1px solid rgba(219, 234, 254, 0.25);
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(8px);
  text-align: center;
  color: #eff6ff;
  box-shadow: 0 18px 42px rgba(2, 6, 23, 0.4);
  animation: panel-pop 0.45s ease-out both;
}

.intro-logo {
  width: 58px;
  height: 58px;
  margin: 0 auto 12px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;
  font-weight: 700;
  background: linear-gradient(135deg, #22c55e, #3b82f6);
  animation: logo-pulse 1.1s ease-in-out infinite alternate;
}

.intro-title {
  margin: 0 0 6px;
  font-size: 22px;
  letter-spacing: 0.02em;
}

.intro-subtitle {
  margin: 0 0 18px;
  font-size: 13px;
  color: rgba(239, 246, 255, 0.8);
}

.intro-loading {
  height: 6px;
  border-radius: 999px;
  background: rgba(239, 246, 255, 0.2);
  overflow: hidden;
}

.intro-loading__bar {
  display: block;
  width: 100%;
  height: 100%;
  transform-origin: left center;
  background: linear-gradient(90deg, #22c55e, #3b82f6);
  animation: intro-progress 1.15s ease-out forwards;
}

.intro-fade-enter-active,
.intro-fade-leave-active {
  transition: opacity 0.25s ease;
}

.intro-fade-enter,
.intro-fade-leave-to {
  opacity: 0;
}

@keyframes intro-progress {
  from {
    transform: scaleX(0);
  }
  to {
    transform: scaleX(1);
  }
}

@keyframes particle-rise {
  0% {
    transform: translateY(0) translateX(0);
    opacity: 0;
  }
  20% {
    opacity: 1;
  }
  100% {
    transform: translateY(-112vh) translateX(14px);
    opacity: 0;
  }
}

@keyframes logo-pulse {
  from {
    transform: scale(1);
    box-shadow: 0 0 0 rgba(59, 130, 246, 0.2);
  }
  to {
    transform: scale(1.06);
    box-shadow: 0 10px 18px rgba(59, 130, 246, 0.35);
  }
}

@keyframes panel-pop {
  from {
    opacity: 0;
    transform: translateY(10px) scale(0.96);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.login-card {
  width: 100%;
  max-width: 420px;
  padding: 24px;
  border: none;
  border-radius: 14px;
  box-shadow: 0 14px 36px rgba(26, 35, 50, 0.12) !important;
  position: relative;
  z-index: 1;
}
@media (min-width: 480px) {
  .login-card {
    padding: 32px;
  }
}
.login-title {
  text-align: center;
  margin-bottom: 24px;
  color: #1a2332;
  font-size: 24px;
  font-weight: 600;
  letter-spacing: 0.02em;
}
.login-form {
  margin-top: 8px;
}

.login-btn {
  height: 40px;
  border: none;
  background: linear-gradient(135deg, #1a73e8, #46a5ff);
}

.login-btn:hover,
.login-btn:focus {
  background: linear-gradient(135deg, #1767cc, #3d94e4);
}
.login-tips {
  margin-top: 15px;
  font-size: 12px;
  color: #8b96a5;
  line-height: 1.6;
}
</style>