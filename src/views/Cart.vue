<template>
  <div class="cart">
    <CheckoutSteps :current="1" />

    <template v-if="cartList.length > 0">
      <ScrollTable aria-label="购物车商品列表">
        <el-table :data="cartList" border stripe class="cart__table">
          <el-table-column prop="name" label="商品名称" min-width="150" />
          <el-table-column prop="category" label="分类" width="88" />
          <el-table-column prop="price" label="单价(元)" width="100" />
          <el-table-column label="数量" width="140">
            <template slot-scope="scope">
              <el-input-number
                v-model="scope.row.quantity"
                :min="1"
                :max="scope.row.stock"
                size="small"
                @change="updateCartQuantity(scope.row)"
              />
            </template>
          </el-table-column>
          <el-table-column label="小计(元)" width="110">
            <template slot-scope="scope">
              ¥{{ (scope.row.price * scope.row.quantity).toFixed(2) }}
            </template>
          </el-table-column>
          <el-table-column label="操作" width="100" align="center">
            <template slot-scope="scope">
              <el-button type="text" @click="removeFromCart(scope.row.id)">删除</el-button>
            </template>
          </el-table-column>
        </el-table>
      </ScrollTable>

      <div class="cart__footer">
        <span class="cart__total">合计：<em>¥{{ cartTotalPrice }}</em></span>
        <el-button type="primary" @click="$router.push('/order')">去结算</el-button>
      </div>
    </template>

    <div v-else class="cart__empty">
      <el-empty description="购物车还是空的，去首页逛逛吧" />
      <el-button type="primary" @click="$router.push('/home')">去选购</el-button>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapState } from 'vuex';
import CheckoutSteps from '@/components/common/CheckoutSteps.vue';
import ScrollTable from '@/components/common/ScrollTable.vue';

export default {
  name: 'Cart',
  components: { CheckoutSteps, ScrollTable },
  computed: {
    ...mapState(['cartList']),
    ...mapGetters(['cartTotalPrice'])
  },
  methods: {
    updateCartQuantity(goods) {
      this.$store.commit('UPDATE_CART_QUANTITY', {
        id: goods.id,
        quantity: goods.quantity
      });
    },
    removeFromCart(goodsId) {
      this.$confirm('确定从购物车中移除该商品？', '提示', { type: 'warning' })
        .then(() => {
          this.$store.commit('REMOVE_FROM_CART', goodsId);
          this.$message.success('已移除');
        })
        .catch(() => {});
    }
  }
};
</script>

<style scoped lang="scss">
.cart__table {
  background: #fff;
  border-radius: 8px;
  min-width: 640px;
}

.cart__footer {
  margin-top: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
}

.cart__total {
  font-size: 16px;
  color: #202124;

  em {
    font-style: normal;
    font-weight: 700;
    color: #c62828;
    font-size: 20px;
  }
}

.cart__empty {
  text-align: center;
  padding: 48px 16px;
  background: #fff;
  border-radius: 8px;
}
</style>
