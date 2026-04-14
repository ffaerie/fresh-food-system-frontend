<template>
  <div class="admin">
    <el-card shadow="never" class="admin__card">
      <div slot="header" class="admin__title">订单管理</div>

      <template v-if="orderList.length > 0">
        <ScrollTable aria-label="订单列表">
          <el-table :data="orderList" border stripe class="admin__table">
            <el-table-column prop="id" label="订单号" min-width="160" />
            <el-table-column prop="receiver" label="收货人" width="96" />
            <el-table-column prop="phone" label="手机号" width="120" />
            <el-table-column prop="totalPrice" label="金额(元)" width="108">
              <template slot-scope="scope">¥{{ scope.row.totalPrice }}</template>
            </el-table-column>
            <el-table-column prop="payType" label="支付方式" width="108">
              <template slot-scope="scope">{{ payLabel(scope.row.payType) }}</template>
            </el-table-column>
            <el-table-column prop="createTime" label="下单时间" min-width="168" />
            <el-table-column label="操作" width="200" fixed="right">
              <template slot-scope="scope">
                <el-button type="text" @click="viewOrderDetail(scope.row)">详情</el-button>
                <el-button type="text" class="admin__danger" @click="cancelOrder(scope.row.id)">
                  取消订单
                </el-button>
              </template>
            </el-table-column>
          </el-table>
        </ScrollTable>
      </template>

      <el-empty v-else description="暂无订单，用户下单后将在此展示" />
    </el-card>

    <el-dialog
      title="订单详情"
      :visible.sync="dialogVisible"
      :width="dialogWidth"
      :close-on-click-modal="false"
      custom-class="admin__dialog"
      @closed="currentOrder = null"
    >
      <div v-if="currentOrder" class="admin__detail">
        <p><strong>订单号</strong> {{ currentOrder.id }}</p>
        <p><strong>下单时间</strong> {{ currentOrder.createTime }}</p>
        <p><strong>收货人</strong> {{ currentOrder.receiver }}</p>
        <p><strong>手机号</strong> {{ currentOrder.phone }}</p>
        <p><strong>地址</strong> {{ currentOrder.address }}</p>
        <p><strong>支付方式</strong> {{ payLabel(currentOrder.payType) }}</p>
        <p><strong>总金额</strong> ¥{{ currentOrder.totalPrice }}</p>
        <h4 class="admin__detail-heading">商品清单</h4>
        <ScrollTable aria-label="订单商品明细">
          <el-table :data="currentOrder.goods" border size="small" class="admin__detail-table">
            <el-table-column prop="name" label="商品" min-width="100" />
            <el-table-column prop="category" label="分类" width="80" />
            <el-table-column prop="price" label="单价" width="88" />
            <el-table-column prop="quantity" label="数量" width="72" />
            <el-table-column label="小计" width="96">
              <template slot-scope="scope">
                ¥{{ (scope.row.price * scope.row.quantity).toFixed(2) }}
              </template>
            </el-table-column>
          </el-table>
        </ScrollTable>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { mapState } from 'vuex';
import ScrollTable from '@/components/common/ScrollTable.vue';

const NARROW_MAX = 640;

export default {
  name: 'Admin',
  components: { ScrollTable },
  data() {
    return {
      dialogVisible: false,
      currentOrder: null,
      narrow: typeof window !== 'undefined' && window.innerWidth < NARROW_MAX
    };
  },
  computed: {
    ...mapState(['orderList']),
    dialogWidth() {
      return this.narrow ? '94%' : '640px';
    }
  },
  mounted() {
    this.onResize = () => {
      this.narrow = window.innerWidth < NARROW_MAX;
    };
    window.addEventListener('resize', this.onResize, { passive: true });
  },
  beforeDestroy() {
    window.removeEventListener('resize', this.onResize);
  },
  methods: {
    payLabel(type) {
      const map = { wechat: '微信支付', alipay: '支付宝', cash: '货到付款' };
      return map[type] || type || '—';
    },
    viewOrderDetail(order) {
      this.currentOrder = order;
      this.dialogVisible = true;
    },
    cancelOrder(orderId) {
      this.$confirm('确定取消该订单？', '提示', {
        type: 'warning',
        confirmButtonText: '取消订单',
        cancelButtonText: '保留'
      })
        .then(() => {
          this.$store.commit('REMOVE_ORDER', orderId);
          this.$message.success('已取消订单');
        })
        .catch(() => {});
    }
  }
};
</script>

<style scoped lang="scss">
.admin__card {
  border-radius: 8px;
}

.admin__title {
  font-size: 17px;
  font-weight: 600;
  color: #202124;
}

.admin__table {
  min-width: 880px;
}

.admin__danger {
  color: #c62828 !important;
}

.admin__detail {
  line-height: 1.9;
  font-size: 14px;
  color: #3c4043;

  p {
    margin: 0 0 6px;
  }
}

.admin__detail-heading {
  margin: 16px 0 10px;
  font-size: 14px;
  color: #202124;
}

.admin__detail-table {
  min-width: 480px;
}
</style>
