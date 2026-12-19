# 梯子推荐榜 V2.0 全站升级执行日志

- **项目**：`tizituijianrank.blog`（梯子推荐榜）
- **升级启动时间**：2026-12-19

## 已调用与核验的 Skills / 工具

1. `bing-blog-seo`：用于静态构建抓取检查（`scripts/check.mjs`）、Markdown 查重（`scripts/overlap.mjs`）与 Bing/IndexNow 规范核对。
2. `seo-audit`：用于技术 SEO、On-Page Title/Description/H1 规范、内容深度与 E-E-A-T 核查。
3. `schema`：用于确认 Schema.org JSON-LD 类型适用性（使用 `Organization`、`WebSite`、`BreadcrumbList`、`Article`、`ItemList`，不误用已退役的 FAQ/HowTo 富结果承诺）。
4. `chrome-devtools` MCP：用于桌面端与移动端浏览器渲染、控制台报错与横向溢出实测验收。

## V2.0 执行阶段记录

- **阶段 1**：完成全站资产扫描与缺口识别，输出 `reports/site-inventory.md`。
- **阶段 2**：构建 `data/rankings.json` 与 `ContextualRanking.vue`，升级 `EdgeNodePromotion.vue` 五模式推广系统。
- **阶段 3**：实现 `CostCalculator.vue`、`BrandTimeline.vue`、`TroubleshootingFlow.vue`、`ReadingProgress.vue`、`BackToTop.vue`，达成不同栏目视觉差异化。
- **阶段 4**：扩建 `/budget/`、`/high-speed/`、`/stable/`、`/updates/`、`/annual/` 栏目，扩充深度文章内容并全量嵌入独立主题榜单。
- **阶段 5**：升级全站 `keyword-map.json`、生成 RSS `feed.xml`、更新 `sitemap.xml` 与 `IndexNow`。
- **阶段 6**：执行 `overlap.mjs`、`check.mjs`、全站爬虫审计与 `chrome-devtools` 浏览器验收。
