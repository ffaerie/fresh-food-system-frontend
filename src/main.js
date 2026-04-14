import Vue from 'vue';
import App from './App.vue';
import router from './router';
import store from './store';
import {
  Badge,
  Button,
  Card,
  Dialog,
  Drawer,
  Empty,
  Form,
  FormItem,
  Input,
  InputNumber,
  Loading,
  Menu,
  MenuItem,
  Option,
  Radio,
  RadioGroup,
  Select,
  Table,
  TableColumn,
  Message,
  MessageBox
} from 'element-ui';

if (process.env.NODE_ENV === 'development') {
  require('./mock');
}

Vue.config.productionTip = false;
Vue.use(Badge);
Vue.use(Button);
Vue.use(Card);
Vue.use(Dialog);
Vue.use(Drawer);
Vue.use(Empty);
Vue.use(Form);
Vue.use(FormItem);
Vue.use(Input);
Vue.use(InputNumber);
Vue.use(Menu);
Vue.use(MenuItem);
Vue.use(Option);
Vue.use(Radio);
Vue.use(RadioGroup);
Vue.use(Select);
Vue.use(Table);
Vue.use(TableColumn);
Vue.use(Loading.directive);

Vue.prototype.$loading = Loading.service;
Vue.prototype.$message = Message;
Vue.prototype.$confirm = MessageBox.confirm;
Vue.prototype.$alert = MessageBox.alert;

Vue.config.errorHandler = (err, vm, info) => {
  // 统一错误日志入口
  console.error('[VueError]', info, err, vm);
  if (process.env.NODE_ENV !== 'production') {
    Message.error('页面发生异常，请查看控制台日志');
  }
};

new Vue({
  router,
  store,
  render: h => h(App),
  created() {
    this.$store.dispatch('fetchGoodsList');
  }
}).$mount('#app');
