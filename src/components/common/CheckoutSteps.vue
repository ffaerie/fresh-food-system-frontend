<template>
  <ol class="checkout-steps" :aria-label="ariaLabel">
    <li
      v-for="(label, index) in steps"
      :key="index + '-' + label"
      class="checkout-steps__item"
      :class="{
        'is-done': index < currentIndex,
        'is-current': index === currentIndex,
        'is-todo': index > currentIndex
      }"
    >
      <span class="checkout-steps__dot" aria-hidden="true">{{ index + 1 }}</span>
      <span class="checkout-steps__label">{{ label }}</span>
    </li>
  </ol>
</template>

<script>
/** 下单流程步骤条组件 */
export default {
  name: 'CheckoutSteps',
  props: {
    /** 当前步骤，从 0 开始 */
    current: {
      type: Number,
      default: 0
    },
    steps: {
      type: Array,
      default: () => ['选购商品', '购物车', '确认订单', '支付/完成']
    },
    ariaLabel: {
      type: String,
      default: '下单流程进度'
    }
  },
  computed: {
    currentIndex() {
      const max = this.steps.length - 1;
      return Math.min(Math.max(this.current, 0), max);
    }
  }
};
</script>

<style scoped lang="scss">
.checkout-steps {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px 12px;
  margin: 0 0 20px;
  padding: 14px 16px;
  list-style: none;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);
}

.checkout-steps__item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: #80868b;
  flex: 1 1 120px;
  min-width: 0;
}

.checkout-steps__dot {
  flex-shrink: 0;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 600;
  background: #e8eaed;
  color: #5f6368;
}

.checkout-steps__label {
  line-height: 1.3;
  word-break: keep-all;
}

.is-done .checkout-steps__dot {
  background: #c8e6c9;
  color: #2e7d32;
}

.is-current .checkout-steps__dot {
  background: #7cb342;
  color: #fff;
  box-shadow: 0 0 0 2px rgba(124, 179, 66, 0.35);
}

.is-current .checkout-steps__label {
  color: #202124;
  font-weight: 600;
}

@media (max-width: 600px) {
  .checkout-steps {
    flex-direction: column;
  }

  .checkout-steps__item {
    flex: none;
    width: 100%;
  }
}
</style>
