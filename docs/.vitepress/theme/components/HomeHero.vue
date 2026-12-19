<script setup lang="ts">
import EdgeNodePromotion from './EdgeNodePromotion.vue';
import RankingList from './RankingList.vue';
import CompareTable from './CompareTable.vue';
import SearchDialog from './SearchDialog.vue';
import FAQList from './FAQList.vue';

const quickTags = [
  { label: '2026 梯子推荐', href: '/recommend/2026' },
  { label: '2027 梯子推荐', href: '/recommend/2027' },
  { label: '高速梯子', href: '/recommend/high-speed' },
  { label: '稳定梯子', href: '/recommend/stable' },
  { label: '好用的梯子', href: '/recommend/reliable' },
  { label: '便宜梯子', href: '/recommend/budget' },
  { label: '性价比梯子', href: '/recommend/value' },
  { label: '机场排行榜', href: '/ranking/' }
];

const scenarios = [
  { title: '高速梯子专区', desc: '梳理影响连接速率的专线架构、本地带宽与节点倍率因素。', href: '/high-speed/', tag: '速度参考' },
  { title: '稳定梯子专区', desc: '从晚高峰丢包、线路冗余与运营持续性评估稳定性。', href: '/stable/', tag: '稳定性' },
  { title: '便宜梯子专区', desc: '整理低预算月付小包、年付入门档位与单价计算器。', href: '/budget/', tag: '低预算' },
  { title: '性价比梯子推荐', desc: '结合单 GB 成本、流量倍率与付款周期做理性对比。', href: '/recommend/value', tag: '成本分析' },
  { title: '新手梯子推荐', desc: '购前检查清单、客户端选择与常见踩坑提醒。', href: '/recommend/beginner', tag: '新手向导' },
  { title: '长期使用参考', desc: '月付试水与年付锁定之间的风险权衡与售后条款。', href: '/recommend/long-term', tag: '长期参考' },
  { title: '品牌更新日志', desc: '按时间线追踪 12 家品牌入口、套餐与协议核验动态。', href: '/updates/', tag: '动态时间线' },
  { title: '年度总结专区', desc: '2026 年度行业复盘与 2027 跨年选购观察。', href: '/annual/', tag: '年度总结' }
];

const clients = [
  { name: 'Clash Verge Rev', platform: 'Windows / macOS / Linux', href: '/clients/clash-verge-rev' },
  { name: 'Mihomo 内核', platform: '跨平台规则内核', href: '/clients/mihomo' },
  { name: 'Shadowrocket', platform: 'iOS / iPadOS', href: '/clients/shadowrocket' },
  { name: 'Stash', platform: 'iOS / macOS', href: '/clients/stash' },
  { name: 'v2rayN', platform: 'Windows / Linux', href: '/clients/v2rayn' },
  { name: 'sing-box', platform: '全平台通用核心', href: '/clients/sing-box' },
  { name: 'Surge', platform: 'macOS / iOS', href: '/clients/surge' },
  { name: 'Quantumult X', platform: 'iOS / iPadOS', href: '/clients/quantumult-x' },
  { name: 'OpenClash', platform: 'OpenWrt 路由器', href: '/clients/openclash' },
  { name: 'Clash for Windows 说明', platform: '历史版本风险提示', href: '/clients/clash-for-windows' }
];

const aiGuides = [
  { title: 'ChatGPT 网络连接问题排查', desc: '地区识别、出口 IP 与常见风控错误码处理思路。', href: '/ai/chatgpt' },
  { title: 'Gemini 访问受限原因分析', desc: '账号地区、IP 归属与客户端分流规则检查。', href: '/ai/gemini' },
  { title: 'Claude 连接异常网络排查', desc: 'DNS 泄漏、TLS 握手与节点地区匹配方法。', href: '/ai/claude' },
  { title: 'Codex 与开发工具代理配置', desc: '命令行终端代理、环境变量与 TUN 模式对比。', href: '/ai/codex' }
];

const knowledgeTopics = [
  { title: 'VPN 与机场订阅的区别', href: '/knowledge/vpn-vs-airport' },
  { title: '直连、中转、BGP、IEPL 与 IPLC', href: '/knowledge/line-types' },
  { title: '延迟、抖动与丢包的关系', href: '/knowledge/latency-jitter-loss' },
  { title: 'DNS 解析与网页打开速度', href: '/knowledge/dns-explained' },
  { title: 'IPv4 与 IPv6 代理影响', href: '/knowledge/ipv4-vs-ipv6' },
  { title: 'TCP、TLS 与 QUIC 协议基础', href: '/knowledge/protocols' },
  { title: 'MTU 不匹配与分片问题', href: '/knowledge/mtu-explained' },
  { title: '住宅 IP 与机房 IP 区别', href: '/knowledge/residential-vs-datacenter-ip' }
];

const troubleshootingTopics = [
  { title: '所有节点显示超时怎么办？', href: '/troubleshooting/all-timeout' },
  { title: '连接成功但网页无法打开', href: '/troubleshooting/connected-no-internet' },
  { title: '订阅更新失败或节点未变化', href: '/troubleshooting/subscription-failed' },
  { title: 'DNS 泄漏与解析异常检测', href: '/troubleshooting/dns-leak' },
  { title: '晚高峰连接缓慢排查步骤', href: '/troubleshooting/peak-hour-slow' },
  { title: 'TUN 虚拟网卡启动失败处理', href: '/troubleshooting/tun-issues' }
];

const latestArticles = [
  { title: '2026 梯子推荐：年度主流机场与梯子服务整理', date: '2026-12-19', cat: '年度推荐', href: '/recommend/2026' },
  { title: '2027 梯子推荐：新年度品牌选择与套餐核对指南', date: '2026-12-19', cat: '年度推荐', href: '/recommend/2027' },
  { title: '直连、中转、BGP、IEPL 和 IPLC 有什么区别？', date: '2026-12-19', cat: '网络科普', href: '/knowledge/line-types' },
  { title: '机场每 GB 成本与流量倍率怎么算？', date: '2026-12-19', cat: '选购指南', href: '/guide/cost-per-gb' },
  { title: 'Clash Verge Rev 完整安装与订阅导入指南', date: '2026-12-19', cat: '客户端', href: '/clients/clash-verge-rev' },
  { title: 'ChatGPT 网络连接失败与地区识别排查', date: '2026-12-19', cat: 'AI 指南', href: '/ai/chatgpt' }
];

const homeFaqs = [
  {
    q: '梯子推荐榜和普通测速博客有什么区别？',
    a: '梯子推荐榜坚持只展示可公开核验的品牌入口、官网公开套餐数据与明确标注核验日期的档案。凡未在公开接口或官方说明中核实到的线路、延迟、在线率或 AI 解锁信息，均统一标注「待核实」，不编造主观跑分。'
  },
  {
    q: '机场订阅服务和传统 VPN 产品是一样的吗？',
    a: '不完全相同。传统 VPN 通常在系统网络层建立加密隧道并接管全部流量；而机场服务通常提供基于 Shadowsocks、VMess、VLESS、Trojan 或 Hysteria 等协议的订阅链接，配合 Clash Verge Rev、Shadowrocket、sing-box 等第三方客户端按规则分流。'
  },
  {
    q: '为什么部分品牌在对比表中显示「套餐待核实」？',
    a: '部分机场品牌仅在登录后的面板内展示具体套餐价格与流量规则，未向访客公开套餐接口。为避免引用未经核实的二手报价或过期信息，本站统一保留其官方核验入口并标注待核实。'
  },
  {
    q: '新手第一次购买梯子服务应该选月付还是年付？',
    a: '建议先从低门槛月付体验套餐或小额流量包开始，确认本地宽带运营商在晚高峰的实际连接表现、客户端兼容性以及面板工单响应后，再考虑季付或年付方案。'
  }
];
</script>

<template>
  <div class="ttr-home-wrap ttr-page-enter">
    <!-- 01 Hero 首屏 -->
    <section class="glass-hero ttr-hero-block">
      <div class="ttr-hero-eyebrow">
        <span class="ttr-badge ttr-badge-blue">中文机场与梯子服务推荐平台</span>
        <span class="ttr-badge ttr-badge-mint">2026-12-19 数据核验</span>
      </div>
      <h1 class="ttr-hero-h1">
        2026-2027 梯子推荐榜：高速、稳定、好用与高性价比机场品牌全面对比
      </h1>
      <p class="ttr-hero-sub">
        持续整理主流机场与梯子服务的套餐价格、流量规则、线路资料、客户端支持与品牌信息，通过年度推荐、品牌评测和实用指南，帮助用户了解不同服务的特点，找到适合自己预算和使用场景的选择。
      </p>
      <div class="ttr-hero-cta">
        <a href="#ranking-board" class="ttr-btn-primary">查看梯子推荐榜</a>
        <a href="/brands/" class="ttr-btn-secondary">浏览机场品牌库</a>
        <a href="/compare/" class="ttr-btn-secondary">套餐横向对比</a>
      </div>
      <div class="ttr-hero-stats">
        <div class="ttr-stat-pill"><strong>12 家</strong><span>品牌独立档案</span></div>
        <div class="ttr-stat-pill"><strong>真实核验</strong><span>公开套餐与入口</span></div>
        <div class="ttr-stat-pill"><strong>规则梳理</strong><span>倍率与每 GB 成本</span></div>
        <div class="ttr-stat-pill"><strong>全平台</strong><span>客户端与排障教程</span></div>
      </div>
    </section>

    <!-- 02 快速推荐导航 -->
    <section class="ttr-section">
      <div class="ttr-quick-pills">
        <a v-for="t in quickTags" :key="t.href" :href="t.href" class="glass-pill">
          {{ t.label }} →
        </a>
      </div>
    </section>

    <!-- 站内快速搜索 -->
    <section class="ttr-section">
      <div class="ttr-section-header">
        <div>
          <h2 class="ttr-section-title">站内品牌与指南直达搜索</h2>
          <p class="ttr-section-subtitle">快速检索 12 家机场品牌档案、客户端配置教程、AI 网络指南与故障排查方案。</p>
        </div>
      </div>
      <SearchDialog />
    </section>

    <!-- 03 边缘节点重点推荐 -->
    <section class="ttr-section">
      <div class="ttr-section-header">
        <div>
          <h2 class="ttr-section-title">边缘节点 · 本站重点推荐</h2>
          <p class="ttr-section-subtitle">公开套餐接口透明度高，已核验 10 档月付、年付及永久不限时流量方案（商业推广入口）。</p>
        </div>
      </div>
      <EdgeNodePromotion variant="banner" />
    </section>

    <!-- 04 梯子推荐榜 -->
    <section id="ranking-board" class="ttr-section">
      <div class="ttr-section-header">
        <div>
          <h2 class="ttr-section-title">2026-2027 梯子推荐榜（12 家机场品牌档案总览）</h2>
          <p class="ttr-section-subtitle">支持按公开套餐核验状态、低门槛月付及永久不限时流量包筛选，点击可查看每家独立档案。</p>
        </div>
        <a href="/ranking/" class="ttr-btn-secondary">查看全部独立榜单 →</a>
      </div>
      <RankingList />
    </section>

    <!-- 05 多场景推荐专区 -->
    <section class="ttr-section">
      <div class="ttr-section-header">
        <div>
          <h2 class="ttr-section-title">多场景梯子推荐专区</h2>
          <p class="ttr-section-subtitle">按预算、使用周期、网络稳定性需求与新手门槛划分独立专题。</p>
        </div>
      </div>
      <div class="ttr-grid-4">
        <a v-for="s in scenarios" :key="s.href" :href="s.href" class="glass-card ttr-hub-card">
          <span class="ttr-badge ttr-badge-blue">{{ s.tag }}</span>
          <h3>{{ s.title }}</h3>
          <p>{{ s.desc }}</p>
        </a>
      </div>
    </section>

    <!-- 06 品牌对比工具 -->
    <section class="ttr-section">
      <div class="ttr-section-header">
        <div>
          <h2 class="ttr-section-title">机场品牌套餐交互对比工具</h2>
          <p class="ttr-section-subtitle">自由勾选 2–4 家品牌，实时对照月付/年付起价、入门每 GB 成本与核验状态。</p>
        </div>
        <a href="/compare/" class="ttr-btn-secondary">打开完整对比页 →</a>
      </div>
      <CompareTable />
    </section>

    <!-- 07 客户端教程中心 -->
    <section class="ttr-section">
      <div class="ttr-section-header">
        <div>
          <h2 class="ttr-section-title">客户端下载说明与配置教程中心</h2>
          <p class="ttr-section-subtitle">覆盖 Windows、macOS、iOS、Android 与 OpenWrt 路由器的主流代理客户端。</p>
        </div>
        <a href="/clients/" class="ttr-btn-secondary">全部客户端 →</a>
      </div>
      <div class="ttr-grid-4">
        <a v-for="c in clients" :key="c.href" :href="c.href" class="glass-card ttr-mini-card">
          <div class="ttr-mini-title">{{ c.name }}</div>
          <div class="ttr-mini-sub">{{ c.platform }}</div>
        </a>
      </div>
    </section>

    <!-- 08 AI 网络指南 & 09 网络知识百科 & 10 故障排查 -->
    <section class="ttr-section ttr-grid-3">
      <div class="glass-card ttr-col-panel">
        <div class="ttr-col-head">
          <h3>AI 网络使用指南</h3>
          <a href="/ai/">全部 →</a>
        </div>
        <ul class="ttr-clean-list">
          <li v-for="a in aiGuides" :key="a.href">
            <a :href="a.href"><strong>{{ a.title }}</strong></a>
            <span>{{ a.desc }}</span>
          </li>
        </ul>
      </div>

      <div class="glass-card ttr-col-panel">
        <div class="ttr-col-head">
          <h3>网络知识百科</h3>
          <a href="/knowledge/">全部 →</a>
        </div>
        <ul class="ttr-clean-list">
          <li v-for="k in knowledgeTopics" :key="k.href">
            <a :href="k.href">{{ k.title }}</a>
          </li>
        </ul>
      </div>

      <div class="glass-card ttr-col-panel">
        <div class="ttr-col-head">
          <h3>故障排查中心</h3>
          <a href="/troubleshooting/">全部 →</a>
        </div>
        <ul class="ttr-clean-list">
          <li v-for="t in troubleshootingTopics" :key="t.href">
            <a :href="t.href">{{ t.title }}</a>
          </li>
        </ul>
      </div>
    </section>

    <!-- 11 最新文章 -->
    <section class="ttr-section">
      <div class="ttr-section-header">
        <div>
          <h2 class="ttr-section-title">最新更新专栏与深度指南</h2>
          <p class="ttr-section-subtitle">所有文章均标注实际更新时间，坚持先给结论、再讲原理与排查步骤。</p>
        </div>
      </div>
      <div class="ttr-grid-3">
        <a v-for="art in latestArticles" :key="art.href" :href="art.href" class="glass-card ttr-hub-card">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span class="ttr-badge ttr-badge-blue">{{ art.cat }}</span>
            <span style="font-size:12px;color:var(--text-muted);">{{ art.date }}</span>
          </div>
          <h3>{{ art.title }}</h3>
        </a>
      </div>
    </section>

    <!-- 12 FAQ -->
    <section class="ttr-section">
      <div class="ttr-section-header">
        <div>
          <h2 class="ttr-section-title">常见问题解答（FAQ）</h2>
          <p class="ttr-section-subtitle">关于梯子推荐标准、品牌核验逻辑与选购注意事项的高频问题。</p>
        </div>
        <a href="/faq/" class="ttr-btn-secondary">完整 FAQ 问题库 →</a>
      </div>
      <FAQList :items="homeFaqs" />
    </section>

    <!-- 13 首页结构化导航页脚补充 -->
    <section class="ttr-section glass-surface ttr-site-footer-card">
      <div class="ttr-grid-4">
        <div>
          <h4>梯子推荐榜</h4>
          <p style="font-size:13px;color:var(--text-secondary);line-height:1.65;">
            独立中文机场与梯子推荐资料库（tizituijianrank.blog），专注套餐规则透明度、品牌核验与网络科普。
          </p>
        </div>
        <div>
          <h4>核心推荐与榜单</h4>
          <ul class="ttr-footer-links">
            <li><a href="/recommend/2026">2026 梯子推荐</a></li>
            <li><a href="/recommend/2027">2027 梯子推荐</a></li>
            <li><a href="/ranking/">综合推荐榜</a></li>
            <li><a href="/brands/">12 家品牌档案库</a></li>
            <li><a href="/compare/">套餐横向对比</a></li>
          </ul>
        </div>
        <div>
          <h4>客户端与科普</h4>
          <ul class="ttr-footer-links">
            <li><a href="/clients/clash-verge-rev">Clash Verge Rev 教程</a></li>
            <li><a href="/clients/shadowrocket">Shadowrocket 教程</a></li>
            <li><a href="/ai/chatgpt">ChatGPT 网络排查</a></li>
            <li><a href="/knowledge/line-types">IEPL/IPLC 线路科普</a></li>
            <li><a href="/troubleshooting/all-timeout">节点超时排查</a></li>
          </ul>
        </div>
        <div>
          <h4>站点规范与动态</h4>
          <ul class="ttr-footer-links">
            <li><a href="/updates/">品牌更新日志</a></li>
            <li><a href="/annual/">年度总结专区</a></li>
            <li><a href="/about/">关于我们与评测准则</a></li>
            <li><a href="/about/privacy">隐私政策</a></li>
            <li><a href="/about/disclaimer">使用说明与推广披露</a></li>
            <li><a href="/about/changelog">全站更新记录</a></li>
          </ul>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.ttr-hero-block {
  padding: 40px 36px;
}

.ttr-hero-eyebrow {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 16px;
}

.ttr-hero-h1 {
  margin: 0 0 16px;
  font-size: 36px;
  line-height: 1.28;
  letter-spacing: -0.025em;
  color: var(--text-primary);
  max-width: 920px;
}

.ttr-hero-sub {
  margin: 0 0 24px;
  font-size: 16px;
  line-height: 1.75;
  color: var(--text-secondary);
  max-width: 820px;
}

.ttr-hero-cta {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 28px;
}

.ttr-hero-stats {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
}

.ttr-stat-pill {
  padding: 12px 16px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.78);
  border: 1px solid rgba(255, 255, 255, 0.9);
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.ttr-stat-pill strong {
  font-size: 16px;
  color: var(--text-primary);
}

.ttr-stat-pill span {
  font-size: 12.5px;
  color: var(--text-secondary);
}

.ttr-quick-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.ttr-hub-card {
  padding: 20px;
  text-decoration: none;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ttr-hub-card h3 {
  margin: 0;
  font-size: 16.5px;
  color: var(--text-primary);
}

.ttr-hub-card p {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.6;
  color: var(--text-secondary);
}

.ttr-mini-card {
  padding: 16px 18px;
  text-decoration: none;
  border-radius: var(--radius-brand);
}

.ttr-mini-title {
  font-size: 15px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 4px;
}

.ttr-mini-sub {
  font-size: 12.5px;
  color: var(--text-secondary);
}

.ttr-col-panel {
  padding: 22px;
}

.ttr-col-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 14px;
}

.ttr-col-head h3 {
  margin: 0;
  font-size: 17px;
  color: var(--text-primary);
}

.ttr-col-head a {
  font-size: 13px;
  color: var(--accent-blue);
  text-decoration: none;
}

.ttr-clean-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 11px;
}

.ttr-clean-list li {
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: 13.5px;
}

.ttr-clean-list a {
  color: var(--text-primary);
  text-decoration: none;
}

.ttr-clean-list a:hover {
  color: var(--accent-blue);
}

.ttr-clean-list span {
  font-size: 12px;
  color: var(--text-secondary);
}

.ttr-site-footer-card {
  padding: 28px;
  border-radius: var(--radius-card);
}

.ttr-site-footer-card h4 {
  margin: 0 0 12px;
  font-size: 15px;
  color: var(--text-primary);
}

.ttr-footer-links {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 13.5px;
}

.ttr-footer-links a {
  color: var(--text-secondary);
  text-decoration: none;
}

.ttr-footer-links a:hover {
  color: var(--accent-blue);
}

@media (max-width: 768px) {
  .ttr-hero-block {
    padding: 24px 20px;
  }
  .ttr-hero-h1 {
    font-size: 26px;
  }
  .ttr-hero-stats {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
