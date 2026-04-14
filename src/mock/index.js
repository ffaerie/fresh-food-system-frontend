import Mock from 'mockjs';
import { GOODS_FALLBACK } from '@/constants/goodsFallback';

Mock.mock(/\/api\/goods/, 'get', {
  code: 200,
  data: GOODS_FALLBACK
});

Mock.mock(/\/api\/auth\/login/, 'post', options => {
  const body = JSON.parse(options.body || '{}');
  const { username, password } = body;
  if (username === 'user' && password === '123456') {
    return {
      code: 200,
      msg: '登录成功',
      data: {
        token: 'mock-token-user-' + Date.now(),
        userInfo: { nickname: '普通用户', role: 'user' }
      }
    };
  }
  if (username === 'admin' && password === 'admin123') {
    return {
      code: 200,
      msg: '登录成功',
      data: {
        token: 'mock-token-admin-' + Date.now(),
        userInfo: { nickname: '系统管理员', role: 'admin' }
      }
    };
  }
  return { code: 400, msg: '账号或密码错误' };
});

Mock.mock(/\/api\/auth\/logout/, 'post', {
  code: 200,
  msg: 'ok'
});

Mock.mock(/\/api\/orders/, 'post', options => {
  const body = JSON.parse(options.body || '{}');
  const id = Date.now();
  return {
    code: 200,
    msg: '订单提交成功',
    data: {
      id,
      createTime: new Date().toLocaleString(),
      ...body
    }
  };
});
