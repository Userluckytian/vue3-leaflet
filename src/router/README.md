# 路由架构说明

## 目录结构

| 文件 | 职责 |
|---|---|
| `route.ts` | 纯数据：定义 `dynamicRoutes`、`staticRoutes`、`notFoundAndNoPower` 三套路由数组 |
| `index.ts` | 核心：创建 router 实例，只注册 staticRoutes；`beforeEach` 守卫中根据 `isRequestRoutes` 决定走哪个分支；提供 `formatFlatteningRoutes`（多级→一维）和 `formatTwoStageRoutes`（一维→二级）两个工具函数 |
| `frontEnd.ts` | 前端控制：从本地 `dynamicRoutes` 读取路由，按用户 roles 过滤，再 `router.addRoute()` 注入 |
| `backEnd.ts` | 后端控制：从 API 接口拿路由数据，用 `import.meta.glob` 把后端返回的 component 字符串转成真正的组件函数，替换 `dynamicRoutes[0].children`，再 `router.addRoute()` 注入 |

## 路由加载流程

### 静态路由（启动时注册）

`createRouter` 时只注册 `notFoundAndNoPower` + `staticRoutes`：

- `staticRoutes`：登录页、可视化大屏等全屏页面
- `notFoundAndNoPower`：404、401 页面

### 动态路由（登录后注入）

`dynamicRoutes` **不在** `createRouter` 时注册，而是在路由守卫 `beforeEach` 中通过 `router.addRoute()` 动态添加。

## beforeEach 路由守卫逻辑

```
token 无 → 跳登录页
token 有 + 路由已初始化(routesList.length > 0) → 直接 next()
token 有 + 路由未初始化(routesList.length === 0) → 
  isRequestRoutes ? initBackEndControlRoutes() : initFrontEndControlRoutes()
  然后 next({ path: to.path, query: to.query })  // 重新触发导航
```

## 前端控制模式（frontEnd.ts）

1. `initFrontEndControlRoutes()` → 初始化
2. `useUserInfo().setUserInfos()` → 获取用户信息（含 roles）
3. `setAddRoute()` → 遍历 `setFilterRouteEnd()` 的结果，逐个调用 `router.addRoute(route)`
4. `setFilterRouteEnd()` 的处理链：
   - `dynamicRoutes` → `formatFlatteningRoutes()`（多级嵌套打平为一维）
   - → `formatTwoStageRoutes()`（一维压回二级，支持 keep-alive）
   - → `setFilterRoute()`（按用户 roles 过滤权限）
5. `setFilterMenuAndCacheTagsViewRoutes()` → 设置菜单和 tagsView 缓存

## 后端控制模式（backEnd.ts）

1. `initBackEndControlRoutes()` → 初始化
2. `useUserInfo().setUserInfos()` → 获取用户信息
3. `getBackEndControlRoutes()` → 请求后端路由菜单接口
4. `backEndComponent()` → 将后端返回的 component 字符串通过 `import.meta.glob` 转成真正的组件函数
5. 替换 `dynamicRoutes[0].children`
6. `setAddRoute()` → `router.addRoute()` 注入
7. `setFilterMenuAndCacheTagsViewRoutes()` → 设置菜单和 tagsView 缓存

## 依赖的 Pinia Stores

| Store | 用途 |
|---|---|
| `useRoutesList` | 存储路由列表，`beforeEach` 用 `routesList.length` 判断是否已初始化路由 |
| `useKeepALiveNames` | 存储 keep-alive 缓存列表 |
| `useTagsViewRoutes` | 存储 tagsView 标签页路由 |
| `useUserInfo` | 用户信息，核心是 `userInfos.roles` 做权限过滤 |
| `useRequestOldRoutes` | 仅后端模式用，存接口原始路由 |
| `useThemeConfig` | 读取 `isRequestRoutes` 配置，决定前端/后端控制模式 |

## 关键配置

`isRequestRoutes`（在 `useThemeConfig` 中）：
- `false`：前端控制路由，走 `frontEnd.ts`
- `true`：后端控制路由，走 `backEnd.ts`

## FAQ

### 页面刷新后路由会丢失吗？

**会丢失，但会自动恢复。**

Pinia 状态存在内存中，页面刷新后清空，`router.addRoute()` 添加的动态路由也会消失。但 `beforeEach` 守卫会处理这个问题：

1. 页面刷新 → Pinia 清空 → `routesList.length === 0`
2. 用户访问任何页面 → 触发 `beforeEach`
3. 发现 `routesList.length === 0` → 重新执行 `initFrontEndControlRoutes()`
4. 重新 `router.addRoute()` 注入动态路由
5. `next({ path: to.path })` 重新导航到目标页

关键前提：**Token 持久化了**（存在 `SessionStorage` / `LocalStorage`），所以刷新后 token 还在，初始化流程能正常执行。

### 为什么不把 Pinia 路由数据在前端的session中持久化？

没必要，当前方案更优：

- 不需要额外做 Pinia 持久化（省去序列化/反序列化的复杂度）
- 不需要担心持久化的路由数据和实际代码不同步（比如部署后 `dynamicRoutes` 改了，本地缓存的还是旧的）
- 逻辑简单，永远以当前代码/接口的数据为准
- 每次刷新只多跑一次初始化（拿用户信息 + 过滤路由 + addRoute），代价很小
