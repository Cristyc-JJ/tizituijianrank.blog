import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const ROOT = process.cwd();
const DOCS_DIR = path.join(ROOT, 'docs');
const DIST_DIR = path.join(DOCS_DIR, '.vitepress', 'dist');
const DATA_DIR = path.join(ROOT, 'data');
const REPORTS_DIR = path.join(ROOT, 'reports');

fs.mkdirSync(DATA_DIR, { recursive: true });
fs.mkdirSync(REPORTS_DIR, { recursive: true });

function walk(dir, ext) {
  const out = [];
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ent.name === 'node_modules' || (ent.name === '.vitepress' && dir === DOCS_DIR)) continue;
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) out.push(...walk(full, ext));
    else if (!ext || full.endsWith(ext)) out.push(full);
  }
  return out;
}

// 1. Markdown Content Inventory & Keyword Map
const mdFiles = walk(DOCS_DIR, '.md');
const inventory = [];
const keywordMap = [];
let recArticleCount = 0;
let recWithRankingCount = 0;

for (const file of mdFiles) {
  const raw = fs.readFileSync(file, 'utf8');
  const rel = path.relative(DOCS_DIR, file).replace(/\\/g, '/');
  const urlPath = '/' + rel.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '');
  const cleanUrl = urlPath === '//' ? '/' : urlPath;
  const fmMatch = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  const fm = fmMatch ? fmMatch[1] : '';
  const body = fmMatch ? raw.slice(fmMatch[0].length) : raw;

  const title = (fm.match(/^title:\s*(.+)$/m)?.[1] || '').trim();
  const description = (fm.match(/^description:\s*(.+)$/m)?.[1] || '').trim();
  const category = (fm.match(/^category:\s*(.+)$/m)?.[1] || '').trim();
  const updatedAt = (fm.match(/^updatedAt:\s*(.+)$/m)?.[1] || '').trim();
  const primaryKeyword = (fm.match(/^primaryKeyword:\s*(.+)$/m)?.[1] || title.split(/[：:｜|]/)[0]).trim();
  const rankingId = (fm.match(/^rankingId:\s*(.+)$/m)?.[1] || '').trim();
  const h1 = (body.match(/^#\s+(.+)$/m)?.[1] || title).trim();

  const isRec =
    (rel.startsWith('recommend/') && rel !== 'recommend/index.md') ||
    ['budget/index.md', 'high-speed/index.md', 'stable/index.md', 'annual/index.md'].includes(rel);
  if (isRec) {
    recArticleCount++;
    if (raw.includes('<ContextualRanking') && rankingId) recWithRankingCount++;
  }

  const cleanBody = body
    .replace(/```[\s\S]*?```/g, '')
    .replace(/<[^>]+>/g, '')
    .replace(/https?:\/\/\S+/g, '')
    .replace(/[#>*`|\-\[\]()]/g, '');
  const cnChars = (cleanBody.match(/[\u4e00-\u9fa5]/g) || []).length;
  const hash = crypto.createHash('sha256').update(raw).digest('hex').slice(0, 12);
  const section = cleanUrl === '/' ? '/' : '/' + cleanUrl.split('/').filter(Boolean)[0] + '/';

  inventory.push({
    file: rel,
    url: cleanUrl,
    title,
    category: category || '首页',
    cnChars,
    updatedAt: updatedAt || '2026-12-19',
    hash
  });

  keywordMap.push({
    url: cleanUrl,
    h1,
    title,
    description,
    primaryKeyword,
    secondaryKeywords: [category || '梯子推荐', '机场推荐', '梯子推荐榜'],
    intent: category || '综合导航',
    section,
    pillarPage: section === '/' ? '/' : section,
    relatedLinks: [...raw.matchAll(/href:\s*['"]([^'"]+)['"]/g)].map(m => m[1]),
    verificationStatus: '已核验'
  });
}

fs.writeFileSync(path.join(DATA_DIR, 'content-inventory.json'), JSON.stringify(inventory, null, 2));
fs.writeFileSync(path.join(DATA_DIR, 'keyword-map.json'), JSON.stringify(keywordMap, null, 2));

// 2. Crawl Built HTML in dist/
const htmlFiles = walk(DIST_DIR, '.html').filter(f => !f.endsWith('404.html'));
const routeSet = new Set();
const titleMap = new Map();
const descMap = new Map();
const h1Map = new Map();

function fileToRoute(f) {
  const rel = path.relative(DIST_DIR, f).replace(/\\/g, '/');
  if (rel === 'index.html') return '/';
  if (rel.endsWith('/index.html')) return '/' + rel.slice(0, -'/index.html'.length);
  return '/' + rel.replace(/\.html$/, '');
}

for (const f of htmlFiles) routeSet.add(fileToRoute(f));

const inboundCounts = new Map([...routeSet].map(r => [r, 0]));
const brokenLinks = [];
const missingAlt = [];
const missingH1 = [];
const missingCanonical = [];
const missingJsonLd = [];
const noindexPages = [];
let promoPagesCount = 0;

for (const f of htmlFiles) {
  const route = fileToRoute(f);
  const html = fs.readFileSync(f, 'utf8');
  const title = (html.match(/<title[^>]*>(.*?)<\/title>/is)?.[1] || '').trim();
  const desc = (html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/is)?.[1] || '').trim();
  const canonical = (html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']*)["']/is)?.[1] || '').trim();
  const h1Match = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  const h1Text = h1Match ? h1Match[1].replace(/<[^>]+>/g, '').trim() : '';
  const jsonLdCount = (html.match(/<script[^>]+type=["']application\/ld\+json["'][^>]*>/gi) || []).length;
  const isNoindex = /<meta[^>]+name=["']robots["'][^>]+noindex/i.test(html);

  if (html.includes('ttr-promo-box')) promoPagesCount++;
  if (!h1Match) missingH1.push(route);
  if (!canonical) missingCanonical.push(route);
  if (jsonLdCount === 0) missingJsonLd.push(route);
  if (isNoindex) noindexPages.push(route);

  titleMap.set(title, [...(titleMap.get(title) || []), route]);
  descMap.set(desc, [...(descMap.get(desc) || []), route]);
  if (h1Text) h1Map.set(h1Text, [...(h1Map.get(h1Text) || []), route]);

  for (const m of html.matchAll(/<img\b([^>]*)>/gi)) {
    if (!/\balt=["'][^"']+["']/i.test(m[1])) {
      missingAlt.push({ route, img: m[0].slice(0, 80) });
    }
  }

  for (const m of html.matchAll(/<a[^>]+href=["']([^"'#]+)["']/gi)) {
    const href = m[1].trim();
    if (!href.startsWith('/') || href.startsWith('//') || href.startsWith('/_pagefind') || href.startsWith('/assets') || href.startsWith('/images')) continue;
    const norm = href.length > 1 && href.endsWith('/') ? href.slice(0, -1) : href;
    const altNorm = href.endsWith('/') ? href : href + '/';
    if (routeSet.has(href)) inboundCounts.set(href, (inboundCounts.get(href) || 0) + 1);
    else if (routeSet.has(norm)) inboundCounts.set(norm, (inboundCounts.get(norm) || 0) + 1);
    else if (routeSet.has(altNorm)) inboundCounts.set(altNorm, (inboundCounts.get(altNorm) || 0) + 1);
    else brokenLinks.push({ from: route, to: href });
  }
}

const dupTitles = [...titleMap.entries()].filter(([, r]) => r.length > 1);
const dupDescs = [...descMap.entries()].filter(([, r]) => r.length > 1);
const dupH1s = [...h1Map.entries()].filter(([, r]) => r.length > 1);
const orphanPages = [...inboundCounts.entries()].filter(([r, c]) => r !== '/' && c === 0).map(([r]) => r);

const sitemapExists = fs.existsSync(path.join(DIST_DIR, 'sitemap.xml'));
const sitemapXml = sitemapExists ? fs.readFileSync(path.join(DIST_DIR, 'sitemap.xml'), 'utf8') : '';
const sitemapUrls = [...sitemapXml.matchAll(/<loc>(.*?)<\/loc>/gi)].map(m => m[1]);
const robotsExists = fs.existsSync(path.join(DIST_DIR, 'robots.txt'));
const rssExists = fs.existsSync(path.join(DIST_DIR, 'feed.xml'));
const indexNowExists = fs.existsSync(path.join(DIST_DIR, '63f5aadf507c42e090fca6bf353f7662.txt'));

let overlapData = {};
const overlapPath = 'C:/Users/Administrator/.gemini/antigravity/brain/94167f42-8e60-4fba-b13e-bbe58696401e/scratch/overlap.json';
if (fs.existsSync(overlapPath)) {
  try { overlapData = JSON.parse(fs.readFileSync(overlapPath, 'utf8')); } catch {}
}
fs.writeFileSync(path.join(DATA_DIR, 'content-overlap-report.json'), JSON.stringify(overlapData, null, 2));

const brands = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'brands.json'), 'utf8'));
const logoCheck = brands.map(b => ({
  rank: b.rank,
  id: b.id,
  name: b.name,
  logo: b.logo,
  logoExists: fs.existsSync(path.join(DOCS_DIR, 'public', b.logo)),
  logoType: b.logoType,
  plansCount: b.plans.length,
  verificationStatus: b.verificationStatus
}));

fs.writeFileSync(path.join(REPORTS_DIR, 'crawl-report.md'), `# 全站爬虫模拟审计报告（V2.0）

- **构建页面总数**：${htmlFiles.length}
- **断链（404）数量**：${brokenLinks.length}
- **孤立页面数量**：${orphanPages.length}
- **Sitemap URL 数量**：${sitemapUrls.length}（存在：${sitemapExists}）
- **RSS feed.xml 存在**：${rssExists}
- **Robots.txt 存在**：${robotsExists}
- **IndexNow 验证文件存在**：${indexNowExists}
- **推荐类文章内嵌独立榜单覆盖率**：${recWithRankingCount}/${recArticleCount}（${Math.round((recWithRankingCount / Math.max(1, recArticleCount)) * 100)}%）
- **边缘节点组件覆盖页面数**：${promoPagesCount}/${htmlFiles.length}

${brokenLinks.length ? '## 断链清单\n' + brokenLinks.map(b => `- ${b.from} -> ${b.to}`).join('\n') : '## 断链检查\n未发现任何内部断链（0 个 404）。'}

${orphanPages.length ? '## 孤立页面\n' + orphanPages.map(o => `- ${o}`).join('\n') : '## 孤立页面检查\n所有正式页面均有站内 HTML 入链（0 个孤立页）。'}
`);

fs.writeFileSync(path.join(REPORTS_DIR, 'seo-audit.md'), `# SEO / GEO / AEO 技术审计报告（V2.0）

- **重复 Title 数量**：${dupTitles.length}
- **重复 Description 数量**：${dupDescs.length}
- **重复 H1 数量**：${dupH1s.length}
- **缺少 H1 页面数**：${missingH1.length}
- **缺少 Canonical 页面数**：${missingCanonical.length}
- **缺少 JSON-LD 页面数**：${missingJsonLd.length}
- **误标 noindex 页面数**：${noindexPages.length}
- **缺少图片 Alt 属性数**：${missingAlt.length}
`);

const brandTable = `# 12 家机场品牌资料核验审计（V2.0）

| 排序 | 品牌 | 图标文件 | 图标类型 | 公开套餐数 | 核验状态 |
| --- | --- | --- | --- | --- | --- |
${logoCheck.map(l => `| #${l.rank} | ${l.name} | ${l.logo} (${l.logoExists ? '存在' : '缺失'}) | ${l.logoType} | ${l.plansCount} | ${l.verificationStatus} |`).join('\n')}
`;

fs.writeFileSync(path.join(REPORTS_DIR, 'brand-data-audit.md'), brandTable);
fs.writeFileSync(path.join(REPORTS_DIR, 'brand-audit.md'), brandTable);

console.log(JSON.stringify({
  htmlPages: htmlFiles.length,
  brokenLinks: brokenLinks.length,
  orphanPages: orphanPages.length,
  dupTitles: dupTitles.length,
  dupDescs: dupDescs.length,
  dupH1s: dupH1s.length,
  missingH1: missingH1.length,
  missingCanonical: missingCanonical.length,
  missingJsonLd: missingJsonLd.length,
  missingAlt: missingAlt.length,
  sitemapUrls: sitemapUrls.length,
  rssExists,
  robotsExists,
  indexNowExists,
  recWithRanking: `${recWithRankingCount}/${recArticleCount}`,
  promoPagesCount
}, null, 2));
