# 全站资产现状盘点（V2.0 升级前基线）

- **扫描时间**：2026-12-19
- **Markdown 源文件总量**：81
- **品牌档案页面数量**：12（全部已填充真实官方 .webp Logo 与公开参考资料）
- **现有栏目数量**：13
- **缺失 Title / Description / H1 / 断链 / 孤立页**：均为 0（V1.0 基线已验证）

## 各栏目文章分布

| 栏目路径 | 页面数量 |
| --- | --- |
| /about/ | 4 |
| /ai/ | 5 |
| /brands/ | 13 |
| /clients/ | 11 |
| /compare/ | 1 |
| /faq/ | 1 |
| /guide/ | 6 |
| home | 1 |
| /knowledge/ | 9 |
| /ranking/ | 9 |
| /recommend/ | 10 |
| /reviews/ | 4 |
| /troubleshooting/ | 7 |

## V2.0 升级重点缺口识别

1. **推荐文章内嵌独立主题排行榜**：当前 `/recommend/*` 文章尚未嵌入主题对应的 `ContextualRanking.vue` 独立榜单。
2. **边缘节点全站五模式推广**：`EdgeNodePromotion.vue` 尚缺 `ranking` 与 `sidebar` 模式及侧边栏自动注入。
3. **栏目扩建与模板差异化**：需新增 `/budget/`、`/high-speed/`、`/stable/`、`/updates/`、`/annual/` 五大独立栏目，并补充 `CostCalculator.vue`、`BrandTimeline.vue`、`TroubleshootingFlow.vue`、`ReadingProgress.vue` 与 `BackToTop.vue`。
4. **RSS 订阅源（feed.xml）**：需在构建流程中自动生成全站 RSS 2.0 订阅源。
5. **重点文章正文深度**：部分推荐与百科文章有效中文字符需进一步扩充至 5000+ / 4000+ 标准。
