<template>
  <div class="order-page">
    <CheckoutSteps :current="2" />

    <div v-if="cartList.length === 0" class="order-page__empty">
      <el-empty description="购物车为空，无法提交订单" />
      <el-button type="primary" @click="$router.push('/home')">去选购</el-button>
    </div>

    <div v-else class="order-page__content">
      <el-card shadow="never" class="order-page__card">
        <div slot="header" class="order-page__card-title">收货信息</div>
        <el-form
          ref="orderFormRef"
          :model="orderForm"
          :rules="orderRules"
          :label-width="formLabelWidth"
          :label-position="labelPosition"
        >
          <el-form-item label="收货人" prop="receiver">
            <el-input v-model="orderForm.receiver" placeholder="姓名" maxlength="20" show-word-limit />
          </el-form-item>
          <el-form-item label="手机号" prop="phone">
            <el-input
              v-model="orderForm.phone"
              placeholder="11 位手机号"
              maxlength="11"
              inputmode="numeric"
              autocomplete="tel"
            />
          </el-form-item>
          <el-form-item label="收货地址" prop="address">
            <el-input
              v-model="orderForm.address"
              type="textarea"
              :rows="3"
              placeholder="省市区 + 详细地址"
              maxlength="120"
              show-word-limit
            />
          </el-form-item>
          <el-form-item class="order-page__pay-item" label="支付方式" prop="payType">
            <el-radio-group v-model="orderForm.payType" class="order-page__pay">
              <el-radio label="wechat">微信支付</el-radio>
              <el-radio label="alipay">支付宝</el-radio>
              <el-radio label="cash">货到付款</el-radio>
            </el-radio-group>
          </el-form-item>
        </el-form>
      </el-card>

      <el-card shadow="never" class="order-page__card">
        <div slot="header" class="order-page__card-title">商品清单</div>
        <ScrollTable aria-label="订单商品明细">
          <el-table :data="cartList" border size="small" class="order-page__table">
            <el-table-column prop="name" label="商品名称" min-width="120" />
            <el-table-column prop="quantity" label="数量" width="72" />
            <el-table-column prop="price" label="单价(元)" width="96" />
            <el-table-column label="小计(元)" width="100">
              <template slot-scope="scope">
                ¥{{ (scope.row.price * scope.row.quantity).toFixed(2) }}
              </template>
            </el-table-column>
          </el-table>
        </ScrollTable>
        <p class="order-page__amount">订单金额：<strong>¥{{ cartTotalPrice }}</strong></p>
      </el-card>

      <div class="order-page__actions">
        <el-button type="primary" :loading="submitting" @click="submitOrder">提交订单</el-button>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapState } from 'vuex';
import CheckoutSteps from '@/components/common/CheckoutSteps.vue';
import ScrollTable from '@/components/common/ScrollTable.vue';

const NARROW_MAX = 640;

export default {
  name: 'Order',
  components: { CheckoutSteps, ScrollTable },
  data() {
    const phoneRule = (rule, value, callback) => {
      if (!value) {
        callback(new Error('请输入手机号'));
        return;
      }
      if (!/^1[3-9]\d{9}$/.test(value)) {
        callback(new Error('请输入正确的手机号'));
        return;
      }
      callback();
    };
    return {
      narrow: typeof window !== 'undefined' && window.innerWidth < NARROW_MAX,
      submitting: false,
      orderForm: {
        receiver: '',
        phone: '',
        address: '',
        payType: 'wechat'
      },
      orderRules: {
        receiver: [{ required: true, message: '请填写收货人', trigger: 'blur' }],
        phone: [{ validator: phoneRule, trigger: 'blur' }],
        address: [{ required: true, message: '请填写收货地址', trigger: 'blur' }],
        payType: [{ required: true, message: '请选择支付方式', trigger: 'change' }]
      }
    };
  },
  computed: {
    ...mapState(['cartList']),
    ...mapGetters(['cartTotalPrice']),
    labelPosition() {
      return this.narrow ? 'top' : 'right';
    },
    formLabelWidth() {
      return this.narrow ? '100px' : '88px';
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
    async submitOrder() {
      try {
        await this.$refs.orderFormRef.validate();
      } catch {
        return;
      }
      this.submitting = true;
      try {
        const res = await this.$store.dispatch('submitOrder', { ...this.orderForm });
        if (res.code === 200) {
          this.$message.success(res.msg || '订单提交成功');
          const target = this.$store.state.userInfo?.role === 'admin' ? '/admin' : '/home';
          this.$router.push(target);
        }
      } catch (e) {
        this.$message.error((e && e.message) || '提交失败，请稍后重试');
      } finally {
        this.submitting = false;
      }
    }
  }
};
</script>

<style scoped lang="scss">
.order-page__empty {
  text-align: center;
  padding: 48px 16px;
  background: #fff;
  border-radius: 8px;
}

.order-page__content {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.order-page__card {
  border-radius: 8px;
  border: none;
  box-shadow: 0 8px 28px rgba(26, 35, 50, 0.08);
}

.order-page__card-title {
  font-weight: 600;
  color: #202124;
}

.order-page__table {
  min-width: 520px;
}

.order-page__pay {
  display: inline-flex;
  flex-wrap: nowrap;
  align-items: center;
  gap: 18px;
  min-height: 32px;
}

.order-page__pay :deep(.el-radio) {
  margin-right: 0;
  display: inline-flex;
  align-items: center;
  height: 32px;
}

.order-page__pay :deep(.el-radio__label) {
  line-height: 1;
}

.order-page__pay-item :deep(.el-form-item__content) {
  display: flex;
  align-items: center;
  min-height: 40px;
}

.order-page__amount {
  margin: 16px 0 0;
  text-align: right;
  font-size: 15px;
  color: #5f6368;

  strong {
    color: #c62828;
    font-size: 20px;
  }
}

.order-page__actions {
  text-align: right;
}

@media (max-width: 480px) {
  .order-page__pay {
    flex-wrap: wrap;
    gap: 8px 14px;
  }

  .order-page__actions {
    text-align: stretch;

    .el-button {
      width: 100%;
    }
  }
}
</style>
