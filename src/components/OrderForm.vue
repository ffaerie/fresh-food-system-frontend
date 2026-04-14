<template>
  <el-form
    ref="orderForm"
    :model="orderForm"
    :rules="orderRules"
    label-width="80px"
    class="order-form"
  >
    <el-form-item label="收货人" prop="username">
      <el-input v-model="orderForm.username" placeholder="请输入收货人姓名"></el-input>
    </el-form-item>
    <el-form-item label="手机号" prop="phone">
      <el-input v-model="orderForm.phone" placeholder="请输入手机号"></el-input>
    </el-form-item>
    <el-form-item label="配送地址" prop="address">
      <el-input
        type="textarea"
        v-model="orderForm.address"
        placeholder="请输入详细配送地址"
        rows="3"
      ></el-input>
    </el-form-item>
    <el-form-item label="配送时间" prop="deliveryTime">
      <el-date-picker
        v-model="orderForm.deliveryTime"
        type="datetime"
        placeholder="选择配送时间"
        format="yyyy-MM-dd HH:mm"
        value-format="yyyy-MM-dd HH:mm"
        :disabled-date="disabledDate"
      ></el-date-picker>
    </el-form-item>
    <el-form-item label="备注">
      <el-input
        type="textarea"
        v-model="orderForm.remark"
        placeholder="请输入备注（选填）"
        rows="2"
      ></el-input>
    </el-form-item>
    <el-form-item>
      <el-button type="primary" @click="submitOrder">提交订单</el-button>
      <el-button @click="resetForm">重置</el-button>
    </el-form-item>
  </el-form>
</template>

<script>
export default {
  name: 'OrderForm',
  data() {
    // 手机号校验规则
    const validatePhone = (rule, value, callback) => {
      const reg = /^1[3-9]\d{9}$/;
      if (!value) {
        callback(new Error('请输入手机号'));
      } else if (!reg.test(value)) {
        callback(new Error('请输入正确的手机号'));
      } else {
        callback();
      }
    };
    return {
      orderForm: {
        username: '',
        phone: '',
        address: '',
        deliveryTime: '',
        remark: ''
      },
      orderRules: {
        username: [
          { required: true, message: '请输入收货人姓名', trigger: 'blur' }
        ],
        phone: [
          { validator: validatePhone, trigger: 'blur' }
        ],
        address: [
          { required: true, message: '请输入配送地址', trigger: 'blur' }
        ],
        deliveryTime: [
          { required: true, message: '请选择配送时间', trigger: 'change' }
        ]
      }
    };
  },
  methods: {
    // 禁用过去的日期
    disabledDate(time) {
      return time.getTime() < Date.now() - 8.64e7;
    },
    // 重置表单
    resetForm() {
      this.$refs.orderForm.resetFields();
    },
    // 提交订单
    async submitOrder() {
      try {
        // 表单校验
        await this.$refs.orderForm.validate();
        // 获取购物车数据和总金额
        const cartList = this.$store.state.cartList;
        const totalPrice = this.$store.getters.cartTotalPrice;
        if (cartList.length === 0) {
          this.$message.warning('购物车为空，无法提交订单！');
          return;
        }
        // 构造订单数据
        const orderData = {
          ...this.orderForm,
          goodsList: cartList.map(item => ({
            id: item.id,
            name: item.name,
            quantity: item.quantity,
            price: item.price
          })),
          totalPrice
        };
        // 调用vuex的action提交订单
        const orderId = await this.$store.dispatch('submitOrder', orderData);
        if (orderId) {
          this.$message.success(`订单提交成功！订单号：${orderId}`);
          // 跳转到首页
          this.$router.push('/');
        } else {
          this.$message.error('订单提交失败，请重试！');
        }
      } catch (error) {
        console.error('表单校验失败：', error);
        this.$message.error('请完善订单信息！');
      }
    }
  }
};
</script>

<style scoped lang="scss">
.order-form {
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}
</style>