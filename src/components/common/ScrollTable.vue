<template>
  <div class="scroll-table" role="region" :aria-label="ariaLabel">
    <div class="scroll-table__inner">
      <slot />
    </div>
  </div>
</template>

<script>
/** 表格横向滚动容器 */
export default {
  name: 'ScrollTable',
  props: {
    ariaLabel: {
      type: String,
      default: '可横向滚动的数据表格'
    }
  }
};
</script>

<style scoped lang="scss">
.scroll-table {
  width: 100%;
  -webkit-overflow-scrolling: touch;
}

.scroll-table__inner {
  overflow-x: auto;
  overflow-y: visible;
  max-width: 100%;
}
</style>
