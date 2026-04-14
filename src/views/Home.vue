<template>
  <div class="home">
    <CheckoutSteps :current="0" />

    <section class="home__toolbar" aria-label="商品筛选">
      <el-select v-model="selectedCategory" placeholder="分类" clearable class="home__select">
        <el-option label="全部" value="" />
        <el-option label="蔬菜" value="蔬菜" />
        <el-option label="水果" value="水果" />
        <el-option label="肉类" value="肉类" />
        <el-option label="水产" value="水产" />
        <el-option label="蛋奶" value="蛋奶" />
        <el-option label="粮油" value="粮油" />
        <el-option label="零食" value="零食" />
      </el-select>
      <el-input
        v-model="searchKeyword"
        placeholder="搜索商品名称"
        clearable
        class="home__search"
        suffix-icon="el-icon-search"
        aria-label="搜索商品"
        @keyup.enter.native="applySearchImmediate"
        @clear="applySearchImmediate"
      />
      <el-button type="primary" @click="applySearchImmediate">搜索</el-button>
      <el-button @click="resetFilter">重置</el-button>
    </section>

    <div v-loading="goodsLoading" class="home__grid" element-loading-text="加载商品中…">
      <GoodsCard
        v-for="goods in filteredGoodsList"
        :key="goods.id"
        :goods="goods"
        @add="addToCart"
      />
    </div>

    <el-empty v-if="!goodsLoading && filteredGoodsList.length === 0" description="暂无符合条件的商品" />
  </div>
</template>

<script>
import { mapState } from 'vuex';
import GoodsCard from '@/components/GoodsCard.vue';
import CheckoutSteps from '@/components/common/CheckoutSteps.vue';
import { debounce } from '@/utils/debounce';

export default {
  name: 'Home',
  components: { GoodsCard, CheckoutSteps },
  data() {
    return {
      selectedCategory: '',
      searchKeyword: '',
      appliedKeyword: ''
    };
  },
  computed: {
    ...mapState(['goodsList', 'goodsLoading']),
    filteredGoodsList() {
      let list = this.goodsList || [];
      if (this.selectedCategory) {
        list = list.filter(item => item.category === this.selectedCategory);
      }
      if (this.appliedKeyword) {
        list = list.filter(item => item.name.includes(this.appliedKeyword));
      }
      return list;
    }
  },
  watch: {
    searchKeyword() {
      this.scheduleApplySearch();
    }
  },
  created() {
    this.scheduleApplySearch = debounce(() => {
      this.appliedKeyword = (this.searchKeyword || '').trim();
    }, 320);
  },
  methods: {
    applySearchImmediate() {
      this.appliedKeyword = (this.searchKeyword || '').trim();
      this.$message.info(this.appliedKeyword ? '已按关键词筛选' : '显示全部商品');
    },
    addToCart(goods) {
      if (goods.stock <= 0) {
        this.$message.warning('该商品库存不足');
        return;
      }
      this.$store.commit('ADD_TO_CART', goods);
      this.$message.success(`「${goods.name}」已加入购物车`);
    },
    resetFilter() {
      this.selectedCategory = '';
      this.searchKeyword = '';
      this.appliedKeyword = '';
      this.$message.info('已重置筛选');
    }
  }
};
</script>

<style scoped lang="scss">
.home__toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  padding: 14px;
  margin-bottom: 16px;
  background: rgba(255, 255, 255, 0.94);
  border-radius: 12px;
  border: 1px solid #e8edf3;
  box-shadow: 0 8px 22px rgba(26, 35, 50, 0.07);
}

.home__select {
  width: 140px;
  flex: 0 0 auto;
}

.home__search {
  width: 220px;
  flex: 1 1 160px;
  min-width: 0;
}

@media (max-width: 480px) {
  .home__select {
    width: 100%;
  }

  .home__search {
    width: 100%;
    flex: 1 1 100%;
  }
}

.home__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(156px, 1fr));
  gap: 16px;
  align-items: stretch;
  min-height: 200px;
  padding: 4px 2px;
}

@media (min-width: 768px) {
  .home__grid {
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 20px;
  }
}
</style>
