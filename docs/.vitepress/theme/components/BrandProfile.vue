<script setup lang="ts">
import { computed } from 'vue';
import { getBrandById, formatPrice, calcPerGb, handleBrandRegisterClick } from '../data/brands';

const props = defineProps<{
  brandId: string;
}>();

const brand = computed(() => getBrandById(props.brandId));
</script>

<template>
  <div v-if="brand" class="ttr-profile">
    <header class="ttr-profile-head glass-hero">
      <div class="ttr-profile-top">
        <div class="ttr-brand-logo-box ttr-profile-logo">
          <img :src="brand.logo" :alt="`${brand.name} 图标`" width="64" height="64" />
        </div>
        <div class="ttr-profile-titles">
          <div class="ttr-profile-badges">
            <span class="ttr-badge ttr-badge-blue">档案编号 #{{ String(brand.rank).padStart(2, '0') }}</span>
            <span v-if="brand.featured" class="ttr-badge ttr-badge-blue">本站唯一主推</span>
            <span class="ttr-badge" :class="brand.plans.length ? 'ttr-badge-mint' : 'ttr-badge-amber'">
              {{ brand.verificationStatus }}
            </span>
          </div>
          <h1>{{ brand.name }}<span v-if="brand.englishName">（{{ brand.englishName }}）</span>品牌档案</h1>
          <p class="ttr-profile-pos">{{ brand.positioning }}</p>
        </div>
        <div class="ttr-profile-cta">
          <a
            :href="brand.registerUrl"
            target="_blank"
            rel="noopener noreferrer sponsored"
            class="ttr-btn-primary"
            @click="handleBrandRegisterClick(brand, $event)"
            @auxclick="handleBrandRegisterClick(brand, $event)"
          >
            前往官方注册入口
          </a>
          <span class="ttr-promo-disclosure">资料核验日期：{{ brand.verifiedAt }}</span>
        </div>
      </div>
      <p class="ttr-profile-summary">{{ brand.summary }}</p>
    </header>

    <section class="ttr-section">
      <h2>核心档案参数</h2>
      <div class="ttr-kv-grid">
        <div class="ttr-kv-item">
          <div class="ttr-kv-label">官方面板入口</div>
          <div class="ttr-kv-value">{{ brand.panelUrl }}</div>
        </div>
        <div class="ttr-kv-item">
          <div class="ttr-kv-label">官网参考域名</div>
          <div class="ttr-kv-value">{{ brand.officialSiteUrl }}</div>
        </div>
        <div class="ttr-kv-item">
          <div class="ttr-kv-label">线路资料</div>
          <div class="ttr-kv-value">{{ brand.lineType }}</div>
        </div>
        <div class="ttr-kv-item">
          <div class="ttr-kv-label">节点地区</div>
          <div class="ttr-kv-value">{{ brand.regions }}</div>
        </div>
        <div class="ttr-kv-item">
          <div class="ttr-kv-label">流量倍率</div>
          <div class="ttr-kv-value">{{ brand.trafficMultiplier }}</div>
        </div>
        <div class="ttr-kv-item">
          <div class="ttr-kv-label">设备连接限制</div>
          <div class="ttr-kv-value">{{ brand.deviceLimit }}</div>
        </div>
        <div class="ttr-kv-item">
          <div class="ttr-kv-label">客户端支持</div>
          <div class="ttr-kv-value">{{ brand.clients }}</div>
        </div>
        <div class="ttr-kv-item">
          <div class="ttr-kv-label">退款与售后说明</div>
          <div class="ttr-kv-value">{{ brand.refundPolicy }} / {{ brand.supportInfo }}</div>
        </div>
      </div>
    </section>

    <section class="ttr-section">
      <h2>公开套餐数据（{{ brand.plansStatus }}）</h2>
      <div v-if="brand.plans.length" class="ttr-table-scroll">
        <table class="ttr-table">
          <thead>
            <tr>
              <th>套餐名称</th>
              <th>流量配额</th>
              <th>月付</th>
              <th>季付</th>
              <th>年付</th>
              <th>一次性</th>
              <th>月付每 GB 成本</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(p, i) in brand.plans" :key="i">
              <td><strong>{{ p.name }}</strong></td>
              <td>{{ p.trafficGB ? `${p.trafficGB} GB` : '待核实' }}</td>
              <td>{{ formatPrice(p.monthPrice) }}</td>
              <td>{{ formatPrice(p.quarterPrice) }}</td>
              <td>{{ formatPrice(p.yearPrice) }}</td>
              <td>{{ formatPrice(p.onetimePrice) }}</td>
              <td>{{ calcPerGb(p.monthPrice, p.trafficGB) }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div v-else class="glass-card" style="padding: 18px 20px;">
        <p style="margin:0; color: var(--text-secondary);">
          当前该品牌的公开访客接口未直接返回套餐价格列表，状态为：<strong>{{ brand.plansStatus }}</strong>。请通过上方官方入口注册或登录后在面板内核对最新价格与流量规则。
        </p>
      </div>
    </section>

    <section class="ttr-section ttr-grid-2">
      <div class="glass-card" style="padding: 20px;">
        <h3 style="margin-top:0;">已确认优势</h3>
        <ul>
          <li v-for="(item, i) in brand.pros" :key="i">{{ item }}</li>
        </ul>
      </div>
      <div class="glass-card" style="padding: 20px;">
        <h3 style="margin-top:0;">局限与待核实项</h3>
        <ul>
          <li v-for="(item, i) in brand.cons" :key="i">{{ item }}</li>
        </ul>
      </div>
    </section>

    <section class="ttr-section ttr-grid-2">
      <div class="glass-card" style="padding: 20px;">
        <h3 style="margin-top:0;">适合人群</h3>
        <p style="margin:0;">{{ brand.bestFor }}</p>
      </div>
      <div class="glass-card" style="padding: 20px;">
        <h3 style="margin-top:0;">不适合人群</h3>
        <p style="margin:0;">{{ brand.notFor }}</p>
      </div>
    </section>

    <section class="ttr-section glass-surface" style="padding: 18px 20px; border-radius: 18px;">
      <strong>资料来源与核验记录</strong>
      <ul style="margin: 8px 0 0;">
        <li v-for="(src, i) in brand.sources" :key="i">{{ src }}</li>
      </ul>
      <p style="margin: 8px 0 0; font-size: 13px; color: var(--text-muted);">
        图标资产类型：{{ brand.logoType === 'official' ? '官方公开图标' : '统一文字标识（未发现官方图形 Logo）' }} · 最近核验：{{ brand.verifiedAt }}
      </p>
    </section>
  </div>
</template>

<style scoped>
.ttr-profile-head {
  padding: 28px;
  margin-bottom: 28px;
}

.ttr-profile-top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 18px;
}

.ttr-profile-logo {
  width: 72px;
  height: 72px;
}

.ttr-profile-titles {
  flex: 1 1 300px;
}

.ttr-profile-titles h1 {
  margin: 8px 0 6px !important;
  font-size: 26px !important;
}

.ttr-profile-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.ttr-profile-pos {
  margin: 0;
  font-size: 14px;
  color: var(--text-secondary);
}

.ttr-profile-cta {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 6px;
}

.ttr-profile-summary {
  margin: 18px 0 0;
  font-size: 15px;
  line-height: 1.75;
  color: var(--text-primary);
}

@media (max-width: 768px) {
  .ttr-profile-head {
    padding: 20px;
  }
  .ttr-profile-cta {
    align-items: flex-start;
    width: 100%;
  }
}
</style>
