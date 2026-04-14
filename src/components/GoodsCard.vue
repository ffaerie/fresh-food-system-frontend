<template>
  <el-card class="goods-card" shadow="hover">
    <div class="goods-card__img-wrap">
      <img :src="cover" :alt="goods.name" class="goods-card__img" loading="lazy" />
    </div>
    <div class="goods-card__body">
      <h3 class="goods-card__name" :title="goods.name">{{ goods.name }}</h3>
      <p class="goods-card__meta">{{ goods.category }}</p>
      <p class="goods-card__price">¥{{ Number(goods.price).toFixed(2) }}</p>
      <p class="goods-card__stock">库存 {{ goods.stock }} 件</p>
      <el-button
        type="primary"
        size="small"
        icon="el-icon-shopping-cart-full"
        :disabled="goods.stock <= 0"
        @click="onAdd"
      >
        {{ goods.stock <= 0 ? '已售罄' : '加入购物车' }}
      </el-button>
    </div>
  </el-card>
</template>

<script>
export default {
  name: 'GoodsCard',
  props: {
    goods: {
      type: Object,
      required: true
    }
  },
  computed: {
    cover() {
      return this.goods.image || this.goods.imgUrl || '';
    }
  },
  methods: {
    onAdd() {
      if (this.goods.stock <= 0) return;
      this.$emit('add', this.goods);
    }
  }
};
</script>

<style scoped lang="scss">
.goods-card {
  width: 100%;
  max-width: 260px;
  margin: 0 auto;
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid #e8edf5;
  box-shadow: 0 8px 22px rgba(15, 23, 42, 0.08);
  transition: transform 0.24s ease, box-shadow 0.24s ease;
}

.goods-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 14px 30px rgba(15, 23, 42, 0.14);
}

.goods-card__img-wrap {
  height: 160px;
  overflow: hidden;
  border-radius: 6px;
  background: #f0f2f5;
}

.goods-card__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.25s ease;
}

.goods-card:hover .goods-card__img {
  transform: scale(1.04);
}

.goods-card__body {
  padding-top: 12px;
}

.goods-card__name {
  margin: 0 0 6px;
  font-size: 15px;
  font-weight: 600;
  color: #202124;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.goods-card__meta {
  margin: 0 0 8px;
  font-size: 12px;
  color: #80868b;
}

.goods-card__price {
  margin: 0 0 6px;
  font-size: 18px;
  font-weight: 700;
  color: #c62828;
}

.goods-card__stock {
  margin: 0 0 12px;
  font-size: 12px;
  color: #5f6368;
}
</style>
