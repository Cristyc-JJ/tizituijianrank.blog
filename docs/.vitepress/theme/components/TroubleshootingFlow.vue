<script setup lang="ts">
import { ref } from 'vue';

const symptoms = [
  {
    id: 'timeout',
    label: '所有节点显示超时',
    steps: ['核对系统日期与时间（误差需小于 60 秒）', '登录面板确认流量未耗尽或未过期', '手动更新一次订阅链接', '检查是否同时开启了冲突 VPN'],
    href: '/troubleshooting/all-timeout'
  },
  {
    id: 'no-net',
    label: '连上但网页打不开',
    steps: ['确认开启了「系统代理」或「TUN 模式」', '检查浏览器扩展（如 SwitchyOmega）是否设为系统代理', '切换 Rule 与 Global 模式对比排查', '尝试更换地区节点'],
    href: '/troubleshooting/connected-no-internet'
  },
  {
    id: 'sub-fail',
    label: '订阅更新失败',
    steps: ['关闭“通过代理更新”后切手机热点尝试直连更新', '登录线路检测页核对最新订阅 URL', '去掉粘贴链接前后的多余空格'],
    href: '/troubleshooting/subscription-failed'
  },
  {
    id: 'ai-block',
    label: 'ChatGPT/Gemini 提示地区不可用',
    steps: ['避开香港节点，切至新加坡、日本或美国节点', '确保认证与主站域名走同一出口', '使用浏览器无痕窗口并清理旧 Cookie', '检查 DNS 与 IPv6 泄漏'],
    href: '/ai/chatgpt'
  },
  {
    id: 'tun',
    label: 'TUN 模式无法启动',
    steps: ['在 Clash Verge Rev 安装「服务模式（Service Mode）」', '以管理员身份重启一次客户端', '关闭其他冲突的虚拟机或企业 VPN 网卡'],
    href: '/troubleshooting/tun-issues'
  }
];

const activeId = ref<string>('timeout');
</script>

<template>
  <section class="ttr-flow glass-surface" aria-label="交互式故障诊断流程">
    <div class="ttr-filter-bar">
      <button
        v-for="s in symptoms"
        :key="s.id"
        type="button"
        class="ttr-filter-btn"
        :class="{ active: activeId === s.id }"
        @click="activeId = s.id"
      >
        {{ s.label }}
      </button>
    </div>

    <div
      v-for="s in symptoms.filter(x => x.id === activeId)"
      :key="s.id"
      class="ttr-flow-card glass-card"
    >
      <h3 style="margin-top:0;">诊断步骤：{{ s.label }}</h3>
      <ol class="ttr-flow-steps">
        <li v-for="(step, idx) in s.steps" :key="idx">{{ step }}</li>
      </ol>
      <a :href="s.href" class="ttr-btn-secondary">查看完整图文排障指南 →</a>
    </div>
  </section>
</template>

<style scoped>
.ttr-flow {
  padding: 20px;
  border-radius: var(--radius-card);
  margin: 22px 0;
}

.ttr-flow-card {
  padding: 20px;
}

.ttr-flow-steps {
  margin: 12px 0 16px;
  padding-left: 20px;
  line-height: 1.8;
}
</style>
