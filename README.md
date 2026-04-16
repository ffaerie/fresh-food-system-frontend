# Fresh Food System Frontend

基于 Vue2 的社区生鲜配送前端项目，覆盖登录鉴权、商品浏览、购物车、下单及管理员订单管理等核心业务流程。  
项目重点展示了前端工程化、响应式适配、组件化开发与交互体验优化能力。

## Online Demo

- 线上预览: [https://fresh-food-system-frontend.vercel.app](https://fresh-food-system-frontend.vercel.app)
- GitHub: [https://github.com/ffaerie/fresh-food-system-frontend.git](https://github.com/ffaerie/fresh-food-system-frontend.git)

## Test Accounts

- 普通用户：`user / 123456`
- 管理员：`admin / admin123`

## Tech Stack

- Vue 2.7
- Vue Router
- Vuex
- Element UI
- Axios
- Mock.js
- Webpack (Vue CLI)
- SCSS

## Core Features

- 登录鉴权与角色权限路由（普通用户 / 管理员）
- 商品分类筛选、关键词搜索、防抖处理
- 购物车管理（数量修改、删除、总价计算）
- 下单流程与管理员订单管理页面
- 响应式布局（移动端抽屉导航、表格横向滚动）
- 登录成功开场动画 + 页面过渡动画

## Optimization Highlights

- Axios 请求层封装（统一拦截器、Token 注入、错误处理）
- Mock 数据与生产兜底数据机制，降低后端依赖
- Element UI 按需引入，减少不必要资源体积
- Webpack splitChunks 拆包优化，提升加载效率
- Vuex 持久化（登录态、购物车、订单数据本地存储）
- 通用组件抽象（导航、流程步骤、滚动表格）

## Project Structure

```bash
src
├─ api                 # 接口模块（auth / goods / order）
├─ components          # 通用与业务组件
├─ constants           # 常量与兜底数据
├─ mock                # 本地模拟接口
├─ router              # 路由与权限守卫
├─ store               # Vuex 状态管理
├─ utils               # 工具函数（request / debounce）
└─ views               # 页面（Login / Home / Cart / Order / Admin）

## Local Development

```bash
npm install
npm run serve
