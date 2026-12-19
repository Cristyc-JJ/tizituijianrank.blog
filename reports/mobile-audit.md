# 移动端与多视口浏览器验收报告

- **验收工具**：`chrome-devtools` MCP + `vitepress preview` (`http://localhost:4173`)
- **测试视口**：`1440×900`（桌面端）、`500×844`（Chrome 最小窗口宽度 / 移动端断点 `<768px`）
- **控制台报错**：0 条 JavaScript 运行时报错
- **横向溢出检查**：
  - 首页 `/`：`overflow: false`
  - 排行榜 `/ranking/`：`overflow: false`，12 家品牌图标全部加载完成（`brokenImgs: []`）
  - 品牌档案 `/brands/edgenode`：`overflow: false`，10 档套餐表格正常横向滚动
  - 对比工具 `/compare/`：`overflow: false`，12 个品牌选择芯片与对比表格正常渲染
- **响应式断点**：`responsive.css` 已针对 `≤1024px`、`≤768px`、`≤390px` 进行网格折叠、按钮全宽与动画降级适配，并支持 `prefers-reduced-motion`。
