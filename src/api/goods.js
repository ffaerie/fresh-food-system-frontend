import request from '@/utils/request';

export function fetchGoodsList(params) {
  return request({
    url: '/goods',
    method: 'get',
    params
  });
}
