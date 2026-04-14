<template>
  <el-table-row>
    <el-table-column prop="name" label="商品名称" width="200"></el-table-column>
    <el-table-column prop="category" label="分类" width="100"></el-table-column>
    <el-table-column prop="price" label="单价(元)" width="100">
      <template slot-scope="scope">
        ¥{{ scope.row.price.toFixed(2) }}
      </template>
    </el-table-column>
    <el-table-column label="数量" width="150">
      <template slot-scope="scope">
        <el-input-number
          v-model="scope.row.quantity"
          :min="1"
          :max="scope.row.stock"
          @change="handleQuantityChange(scope.row.id, scope.row.quantity)"
          size="mini"
        ></el-input-number>
      </template>
    </el-table-column>
    <el-table-column label="小计(元)" width="100">
      <template slot-scope="scope">
        ¥{{ (scope.row.price * scope.row.quantity).toFixed(2) }}
      </template>
    </el-table-column>
    <el-table-column label="操作" width="100">
      <template slot-scope="scope">
        <el-button
          type="text"
          icon="el-icon-delete"
          @click="handleDelete(scope.row.id)"
          style="color: #e64340;"
        >
          删除
        </el-button>
      </template>
    </el-table-column>
  </el-table-row>
</template>

<script>
export default {
  name: 'CartItem',
  methods: {
    // 修改数量
    handleQuantityChange(id, quantity) {
      this.$store.commit('UPDATE_CART_QUANTITY', { id, quantity });
    },
    // 删除商品
    handleDelete(id) {
      this.$confirm('确定要删除该商品吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.$store.commit('REMOVE_FROM_CART', id);
        this.$message.success('删除成功！');
      }).catch(() => {
        this.$message.info('已取消删除');
      });
    }
  }
};
</script>