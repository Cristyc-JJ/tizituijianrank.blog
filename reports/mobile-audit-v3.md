# V3.0 多视口与移动端渲染审计报告

- **测试工具**：`chrome-devtools` MCP + `vitepress preview`（`http://localhost:4173`）
- **实测视口**：`1440×900`、`1024×844`、`768×844`、`500×844`（Chrome 最小窗口宽度）
- **核心排版实测数据**：
  - `1440px` 桌面端：主内容列宽 `765px`、右侧目录栏 `260px`、侧栏推广卡片正常显示、字号调节按钮（3 档）正常渲染、`overflow: false`。
  - `1024px` 平板端：`<1280px` 自动隐藏 `.ttr-promo-sidebar`，避免三栏挤压截断、`overflow: false`。
  - `768px` / `500px` 移动端：抽屉式导航与响应式网格正常折叠、`overflow: false`。
  - 控制台报错：0 条。
