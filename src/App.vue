<template>
  <div id="app">
    <transition name="page-fade" mode="out-in">
      <router-view />
    </transition>
  </div>
</template>

<script>
export default {
  name: 'App'
};
</script>

<style>
:root {
  --ff-page-bg: linear-gradient(180deg, #f3f7fb 0%, #eef3f8 52%, #f5f8fc 100%);
  --ff-text: #202124;
  --ff-muted: #5f6368;
  --ff-primary: #2563eb;
  --ff-accent: #22c55e;
  --ff-danger: #c62828;
  --ff-radius: 12px;
  --ff-header-h: 52px;
  --ff-nav-h: 48px;
  --ff-page-max: 1200px;
  --ff-safe-bottom: env(safe-area-inset-bottom, 0px);
  --ff-card-shadow: 0 10px 30px rgba(15, 23, 42, 0.08);
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  -webkit-text-size-adjust: 100%;
  text-size-adjust: 100%;
}

#app {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial,
    'PingFang SC', 'Microsoft YaHei', sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: var(--ff-text);
  background: var(--ff-page-bg);
  min-height: 100vh;
  padding-bottom: var(--ff-safe-bottom);
}

.el-button--primary {
  background: linear-gradient(135deg, #2563eb, #3b82f6);
  border: none !important;
  box-shadow: 0 6px 18px rgba(37, 99, 235, 0.28);
  transition: transform 0.18s ease, box-shadow 0.18s ease;
}

.el-button--primary:hover,
.el-button--primary:focus {
  transform: translateY(-1px);
  box-shadow: 0 10px 22px rgba(37, 99, 235, 0.34);
}

.page-fade-enter-active,
.page-fade-leave-active {
  transition: opacity 0.28s ease, transform 0.28s ease;
}

.page-fade-enter {
  opacity: 0;
  transform: translateY(8px);
}

.page-fade-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}
</style>
