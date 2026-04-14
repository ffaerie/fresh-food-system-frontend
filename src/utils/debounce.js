/**
 * 防抖：用于搜索输入等高频事件，减轻渲染与过滤开销。
 * @param {Function} fn
 * @param {number} wait ms
 */
export function debounce(fn, wait = 300) {
  let t;
  return function debounced(...args) {
    clearTimeout(t);
    t = setTimeout(() => {
      fn.apply(this, args);
    }, wait);
  };
}
