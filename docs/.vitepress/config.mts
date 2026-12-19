import { defineConfig } from 'vitepress';
import fs from 'node:fs';
import path from 'node:path';

const SITE_URL = 'https://tizituijianrank.blog';
const SITE_NAME = '梯子推荐榜';

export default defineConfig({
  lang: 'zh-CN',
  title: SITE_NAME,
  titleTemplate: ':title | 梯子推荐榜',
  description: '2026-2027 中文梯子推荐、机场排行榜、12 家机场品牌资料档案、套餐对比与客户端网络科普平台',
  cleanUrls: true,
  appearance: false,
  lastUpdated: true,

  sitemap: {
    hostname: SITE_URL
  },

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['link', { rel: 'alternate', type: 'application/rss+xml', title: '梯子推荐榜 RSS', href: `${SITE_URL}/feed.xml` }],
    ['meta', { name: 'theme-color', content: '#5B8DEF' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: SITE_NAME }],
    ['meta', { property: 'og:locale', content: 'zh_CN' }]
  ],

  transformHead({ pageData }) {
    const relPath = pageData.relativePath
      .replace(/(^|\/)index\.md$/, '$1')
      .replace(/\.md$/, '');
    const canonicalPath = relPath === '' ? '/' : `/${relPath}`;
    const canonicalUrl = `${SITE_URL}${canonicalPath}`;
    const title = pageData.title || SITE_NAME;
    const description =
      pageData.description ||
      '2026-2027 中文梯子推荐、机场排行榜、12 家机场品牌资料档案、套餐对比与客户端网络科普平台';

    const headTags: any[] = [
      ['link', { rel: 'canonical', href: canonicalUrl }],
      ['meta', { name: 'robots', content: 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1' }],
      ['meta', { property: 'og:title', content: title }],
      ['meta', { property: 'og:description', content: description }],
      ['meta', { property: 'og:url', content: canonicalUrl }]
    ];

    const schemas: Record<string, any>[] = [];

    if (canonicalPath === '/') {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: SITE_NAME,
        url: SITE_URL,
        logo: `${SITE_URL}/images/logo.svg`
      });
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: SITE_NAME,
        url: SITE_URL,
        inLanguage: 'zh-CN'
      });
    } else {
      const segments = canonicalPath.split('/').filter(Boolean);
      const itemListElement = [
        { '@type': 'ListItem', position: 1, name: '首页', item: `${SITE_URL}/` },
        ...segments.map((seg, idx) => ({
          '@type': 'ListItem',
          position: idx + 2,
          name: idx === segments.length - 1 ? title : seg,
          item: `${SITE_URL}/${segments.slice(0, idx + 1).join('/')}`
        }))
      ];
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement
      });

      if (canonicalPath.startsWith('/ranking')) {
        schemas.push({
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: title,
          description,
          url: canonicalUrl
        });
      } else {
        schemas.push({
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: title,
          description,
          url: canonicalUrl,
          dateModified: pageData.frontmatter?.updatedAt || '2026-12-19',
          publisher: {
            '@type': 'Organization',
            name: SITE_NAME,
            url: SITE_URL
          }
        });
      }
    }

    for (const schema of schemas) {
      headTags.push(['script', { type: 'application/ld+json' }, JSON.stringify(schema)]);
    }

    return headTags;
  },

  themeConfig: {
    logo: { src: '/images/logo.svg', alt: '梯子推荐榜' },
    siteTitle: SITE_NAME,
    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '搜索', buttonAriaLabel: '搜索全站内容' },
          modal: {
            noResultsText: '未找到相关内容',
            resetButtonTitle: '清除搜索条件',
            footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' }
          }
        }
      }
    },
    outline: {
      level: [2, 3],
      label: '本页目录'
    },
    docFooter: {
      prev: '上一篇',
      next: '下一篇'
    },
    lastUpdated: {
      text: '最近更新'
    },
    nav: [
      { text: '首页', link: '/' },
      {
        text: '梯子推荐',
        items: [
          { text: '梯子推荐中心', link: '/recommend/' },
          { text: '2026 梯子推荐', link: '/recommend/2026' },
          { text: '2027 梯子推荐', link: '/recommend/2027' },
          { text: '便宜梯子专区', link: '/budget/' },
          { text: '高速梯子专区', link: '/high-speed/' },
          { text: '稳定梯子专区', link: '/stable/' },
          { text: '好用的梯子', link: '/recommend/reliable' },
          { text: '性价比梯子', link: '/recommend/value' },
          { text: '新手梯子推荐', link: '/recommend/beginner' },
          { text: '长期使用参考', link: '/recommend/long-term' }
        ]
      },
      {
        text: '梯子排行榜',
        items: [
          { text: '综合推荐榜', link: '/ranking/' },
          { text: '2026 年度榜', link: '/ranking/2026' },
          { text: '2027 年度榜', link: '/ranking/2027' },
          { text: '高速参考榜', link: '/ranking/high-speed' },
          { text: '稳定性参考榜', link: '/ranking/stable' },
          { text: '性价比排行榜', link: '/ranking/value' },
          { text: '便宜梯子榜', link: '/ranking/budget' },
          { text: '新手梯子榜', link: '/ranking/beginner' },
          { text: '机场品牌榜', link: '/ranking/airport' }
        ]
      },
      {
        text: '机场与对比',
        items: [
          { text: '全部 12 家机场品牌', link: '/brands/' },
          { text: '重点推荐：边缘节点', link: '/brands/edgenode' },
          { text: '品牌深度评测专栏', link: '/reviews/' },
          { text: '套餐横向对比工具', link: '/compare/' }
        ]
      },
      {
        text: '选购指南',
        items: [
          { text: '新手如何选梯子', link: '/guide/' },
          { text: '每 GB 成本与流量倍率', link: '/guide/cost-per-gb' },
          { text: '月付和年付的区别', link: '/guide/monthly-vs-yearly' },
          { text: '不限时流量套餐指南', link: '/guide/onetime-traffic' },
          { text: '购买前核对清单与退款', link: '/guide/checklist' }
        ]
      },
      {
        text: '客户端与 AI',
        items: [
          { text: '客户端教程中心', link: '/clients/' },
          { text: 'Clash Verge Rev', link: '/clients/clash-verge-rev' },
          { text: 'Shadowrocket 小火箭', link: '/clients/shadowrocket' },
          { text: 'Mihomo / sing-box', link: '/clients/mihomo' },
          { text: 'AI 网络使用指南', link: '/ai/' },
          { text: 'ChatGPT / Gemini / Claude', link: '/ai/chatgpt' }
        ]
      },
      {
        text: '科普与动态',
        items: [
          { text: '网络科普学院', link: '/knowledge/' },
          { text: 'IEPL / IPLC / BGP 线路', link: '/knowledge/line-types' },
          { text: '故障排查中心', link: '/troubleshooting/' },
          { text: '节点全部超时排查', link: '/troubleshooting/all-timeout' },
          { text: '品牌更新日志', link: '/updates/' },
          { text: '年度总结专区', link: '/annual/' },
          { text: 'FAQ 问题中心', link: '/faq/' }
        ]
      }
    ],
    sidebar: {
      '/recommend/': [
        {
          text: '梯子推荐专题',
          items: [
            { text: '专题总览', link: '/recommend/' },
            { text: '2026 梯子推荐', link: '/recommend/2026' },
            { text: '2027 梯子推荐', link: '/recommend/2027' },
            { text: '高速梯子推荐', link: '/recommend/high-speed' },
            { text: '稳定梯子推荐', link: '/recommend/stable' },
            { text: '好用的梯子', link: '/recommend/reliable' },
            { text: '便宜梯子推荐', link: '/recommend/budget' },
            { text: '性价比梯子推荐', link: '/recommend/value' },
            { text: '新手梯子推荐', link: '/recommend/beginner' },
            { text: '长期使用参考', link: '/recommend/long-term' }
          ]
        }
      ],
      '/ranking/': [
        {
          text: '梯子排行榜体系',
          items: [
            { text: '综合推荐榜', link: '/ranking/' },
            { text: '2026 年度榜', link: '/ranking/2026' },
            { text: '2027 年度榜', link: '/ranking/2027' },
            { text: '高速参考榜', link: '/ranking/high-speed' },
            { text: '稳定性参考榜', link: '/ranking/stable' },
            { text: '性价比排行榜', link: '/ranking/value' },
            { text: '便宜梯子榜', link: '/ranking/budget' },
            { text: '新手梯子榜', link: '/ranking/beginner' },
            { text: '机场品牌榜', link: '/ranking/airport' }
          ]
        }
      ],
      '/brands/': [
        {
          text: '12 家机场品牌档案',
          items: [
            { text: '全部品牌总览', link: '/brands/' },
            { text: '01. 边缘节点（唯一主推）', link: '/brands/edgenode' },
            { text: '02. 极连云', link: '/brands/jilianyun' },
            { text: '03. 光年梯', link: '/brands/guangnianti' },
            { text: '04. 速界', link: '/brands/sujie' },
            { text: '05. 快狸', link: '/brands/kuaili' },
            { text: '06. 可信云', link: '/brands/kexinyun' },
            { text: '07. 云界线', link: '/brands/yunjiexian' },
            { text: '08. 大佬云', link: '/brands/dalaoyun' },
            { text: '09. 环球梯', link: '/brands/huanqiuti' },
            { text: '10. 闪电鼠', link: '/brands/shandianshu' },
            { text: '11. 榴莲云', link: '/brands/liulianyun' },
            { text: '12. 神行加速', link: '/brands/shenxing' }
          ]
        }
      ],
      '/reviews/': [
        {
          text: '品牌评测与分析',
          items: [
            { text: '评测专栏总览', link: '/reviews/' },
            { text: '边缘节点深度资料评测', link: '/reviews/edgenode-review' },
            { text: '可信云套餐结构评测', link: '/reviews/kexinyun-review' },
            { text: '快狸与速界入门对比评测', link: '/reviews/kuaili-sujie-review' }
          ]
        }
      ],
      '/guide/': [
        {
          text: '选购指南',
          items: [
            { text: '新手如何选梯子', link: '/guide/' },
            { text: '每 GB 成本与流量倍率', link: '/guide/cost-per-gb' },
            { text: '月付和年付的区别', link: '/guide/monthly-vs-yearly' },
            { text: '不限时流量套餐指南', link: '/guide/onetime-traffic' },
            { text: '购买前核对清单与退款', link: '/guide/checklist' },
            { text: '如何判断资料是否过期', link: '/guide/verify-info' }
          ]
        }
      ],
      '/clients/': [
        {
          text: '客户端下载与教程',
          items: [
            { text: '客户端中心', link: '/clients/' },
            { text: 'Clash Verge Rev', link: '/clients/clash-verge-rev' },
            { text: 'Clash for Windows 说明', link: '/clients/clash-for-windows' },
            { text: 'Mihomo 内核', link: '/clients/mihomo' },
            { text: 'Shadowrocket 小火箭', link: '/clients/shadowrocket' },
            { text: 'Stash 客户端', link: '/clients/stash' },
            { text: 'v2rayN 教程', link: '/clients/v2rayn' },
            { text: 'sing-box 基础', link: '/clients/sing-box' },
            { text: 'Surge 指南', link: '/clients/surge' },
            { text: 'Quantumult X', link: '/clients/quantumult-x' },
            { text: 'OpenClash 路由器', link: '/clients/openclash' }
          ]
        }
      ],
      '/ai/': [
        {
          text: 'AI 网络使用指南',
          items: [
            { text: 'AI 网络总览与地区识别', link: '/ai/' },
            { text: 'ChatGPT 网络排查', link: '/ai/chatgpt' },
            { text: 'Gemini 访问受限排查', link: '/ai/gemini' },
            { text: 'Claude 连接异常排查', link: '/ai/claude' },
            { text: 'Codex 与终端代理配置', link: '/ai/codex' }
          ]
        }
      ],
      '/knowledge/': [
        {
          text: '网络科普百科',
          items: [
            { text: '知识百科总览', link: '/knowledge/' },
            { text: 'VPN 与机场的区别', link: '/knowledge/vpn-vs-airport' },
            { text: '直连、中转、BGP、IEPL、IPLC', link: '/knowledge/line-types' },
            { text: '延迟、抖动与丢包', link: '/knowledge/latency-jitter-loss' },
            { text: 'DNS 解析与打开速度', link: '/knowledge/dns-explained' },
            { text: 'IPv4 与 IPv6 影响', link: '/knowledge/ipv4-vs-ipv6' },
            { text: 'TCP、TLS 与 QUIC 协议', link: '/knowledge/protocols' },
            { text: 'MTU 不匹配与分片', link: '/knowledge/mtu-explained' },
            { text: '住宅 IP 与机房 IP 区别', link: '/knowledge/residential-vs-datacenter-ip' }
          ]
        }
      ],
      '/troubleshooting/': [
        {
          text: '故障排查中心',
          items: [
            { text: '排障总览与自检顺序', link: '/troubleshooting/' },
            { text: '节点全部超时排查', link: '/troubleshooting/all-timeout' },
            { text: '连接成功但无法联网', link: '/troubleshooting/connected-no-internet' },
            { text: '订阅更新失败处理', link: '/troubleshooting/subscription-failed' },
            { text: 'DNS 泄漏与解析异常', link: '/troubleshooting/dns-leak' },
            { text: '晚高峰连接缓慢排查', link: '/troubleshooting/peak-hour-slow' },
            { text: 'TUN 虚拟网卡问题', link: '/troubleshooting/tun-issues' }
          ]
        }
      ]
    },
    footer: {
      message: '梯子推荐榜 · 独立机场品牌资料核验与网络科普平台（商业推广入口已明确标识）',
      copyright: '© 2026 tizituijianrank.blog'
    }
  },

  async buildEnd(siteConfig) {
    const items = [
      { title: '2026 梯子推荐：年度主流机场与梯子服务整理', url: `${SITE_URL}/recommend/2026`, desc: '基于 12 家机场品牌公开接口核验的 2026 年度梯子推荐指南。', date: 'Thu, 19 Dec 2026 06:00:00 +0000' },
      { title: '2027 梯子推荐：新年度品牌选择与套餐核对指南', url: `${SITE_URL}/recommend/2027`, desc: '面向 2027 年协议演进与跨年续费的梯子选购指南。', date: 'Thu, 19 Dec 2026 06:00:00 +0000' },
      { title: '边缘节点（EdgeNova）深度资料评测', url: `${SITE_URL}/reviews/edgenode-review`, desc: '全线 IPLC 专线、10 档公开套餐与 x1 倍率深度评测。', date: 'Thu, 19 Dec 2026 06:00:00 +0000' },
      { title: '便宜梯子专区：低预算月付小包与成本测算', url: `${SITE_URL}/budget/`, desc: '低门槛月付小包与交互式单 GB 成本计算器。', date: 'Thu, 19 Dec 2026 06:00:00 +0000' },
      { title: '高速梯子专区：IPLC/IEPL 专线架构参考', url: `${SITE_URL}/high-speed/`, desc: '全线 IPLC 与企业级 IEPL 专线资料榜。', date: 'Thu, 19 Dec 2026 06:00:00 +0000' },
      { title: '稳定梯子专区：多入口冗余与长连接参考', url: `${SITE_URL}/stable/`, desc: '双入口冗余与晚高峰稳定性评估参考。', date: 'Thu, 19 Dec 2026 06:00:00 +0000' },
      { title: '品牌更新日志与行业动态时间线', url: `${SITE_URL}/updates/`, desc: '12 家品牌域名入口、套餐与协议核验时间线。', date: 'Thu, 19 Dec 2026 06:00:00 +0000' },
      { title: '年度总结专区：2026 复盘与 2027 选购观察', url: `${SITE_URL}/annual/`, desc: '2026 年度机场行业复盘与 2027 跨年选购观察。', date: 'Thu, 19 Dec 2026 06:00:00 +0000' }
    ];
    const rss = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${SITE_NAME}</title>
    <link>${SITE_URL}/</link>
    <description>2026-2027 中文梯子推荐、机场排行榜、12 家品牌资料档案与网络科普平台</description>
    <language>zh-CN</language>
    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml" />
${items.map(i => `    <item>
      <title><![CDATA[${i.title}]]></title>
      <link>${i.url}</link>
      <guid>${i.url}</guid>
      <pubDate>${i.date}</pubDate>
      <description><![CDATA[${i.desc}]]></description>
    </item>`).join('\n')}
  </channel>
</rss>\n`;
    fs.writeFileSync(path.join(siteConfig.outDir, 'feed.xml'), rss, 'utf8');
  }
});
