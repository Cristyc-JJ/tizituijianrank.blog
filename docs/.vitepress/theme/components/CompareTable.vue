<script setup lang="ts">
import { computed, ref } from 'vue';
import { brandsData, formatPrice, calcPerGb, handleBrandRegisterClick } from '../data/brands';

const selectedIds = ref<string[]>(['edgenode', 'jilianyun', 'guangnianti', 'sujie']);

function toggleBrand(id: string) {
  const idx = selectedIds.value.indexOf(id);
  if (idx >= 0) {
    if (selectedIds.value.length > 2) {
      selectedIds.value.splice(idx, 1);
    }
  } else if (selectedIds.value.length < 4) {
    selectedIds.value.push(id);
  }
}

const selectedBrands = computed(() =>
  brandsData.filter((b) => selectedIds.value.includes(b.id))
);

function getEntryPlanPerGb(id: string): string {
  const b = brandsData.find((x) => x.id === id);
  if (!b) return '待核实';
  const monthlyPlan = b.plans.find((p) => p.monthPrice !== null && p.trafficGB);
  if (!monthlyPlan) return '待核实';
  return calcPerGb(monthlyPlan.monthPrice, monthlyPlan.trafficGB);
}
</script>

<template>
  <div class="ttr-compare-wrap">
    <div class="ttr-compare-selector glass-surface">
      <div class="ttr-compare-hint">选择 2–4 家品牌进行横向对比（已选 {{ selectedIds.length }}/4）：</div>
      <div class="ttr-compare-chips">
        <button
          v-for="b in brandsData"
          :key="b.id"
          type="button"
          class="ttr-filter-btn"
          :class="{ active: selectedIds.includes(b.id) }"
          @click="toggleBrand(b.id)"
        >
          {{ b.name }}
        </button>
      </div>
    </div>

    <div class="ttr-table-scroll">
      <table class="ttr-table">
        <thead>
          <tr>
            <th>对比维度</th>
            <th v-for="b in selectedBrands" :key="b.id">
              <div style="display:flex;align-items:center;gap:8px;">
                <img :src="b.logo" :alt="b.name" width="24" height="24" style="border-radius:6px;object-fit:contain;" />
                <a :href="`/brands/${b.id}`">{{ b.name }}</a>
              </div>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>核验状态</strong></td>
            <td v-for="b in selectedBrands" :key="b.id">{{ b.verificationStatus }}</td>
          </tr>
          <tr>
            <td><strong>月付最低起价</strong></td>
            <td v-for="b in selectedBrands" :key="b.id">{{ formatPrice(b.startingMonthlyPrice) }}</td>
          </tr>
          <tr>
            <td><strong>年付最低起价</strong></td>
            <td v-for="b in selectedBrands" :key="b.id">{{ formatPrice(b.startingYearlyPrice) }}</td>
          </tr>
          <tr>
            <td><strong>入门月付每 GB 成本</strong></td>
            <td v-for="b in selectedBrands" :key="b.id">{{ getEntryPlanPerGb(b.id) }}</td>
          </tr>
          <tr>
            <td><strong>公开套餐数量</strong></td>
            <td v-for="b in selectedBrands" :key="b.id">{{ b.plansStatus }}</td>
          </tr>
          <tr>
            <td><strong>线路资料</strong></td>
            <td v-for="b in selectedBrands" :key="b.id">{{ b.lineType }}</td>
          </tr>
          <tr>
            <td><strong>流量倍率</strong></td>
            <td v-for="b in selectedBrands" :key="b.id">{{ b.trafficMultiplier }}</td>
          </tr>
          <tr>
            <td><strong>设备连接限制</strong></td>
            <td v-for="b in selectedBrands" :key="b.id">{{ b.deviceLimit }}</td>
          </tr>
          <tr>
            <td><strong>退款说明</strong></td>
            <td v-for="b in selectedBrands" :key="b.id">{{ b.refundPolicy }}</td>
          </tr>
          <tr>
            <td><strong>官网注册入口</strong></td>
            <td v-for="b in selectedBrands" :key="b.id">
              <a
                :href="b.registerUrl"
                target="_blank"
                rel="noopener noreferrer sponsored"
                @click="handleBrandRegisterClick(b, $event)"
                @auxclick="handleBrandRegisterClick(b, $event)"
              >前往查看</a>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.ttr-compare-selector {
  padding: 16px 18px;
  border-radius: var(--radius-card);
  margin-bottom: 18px;
}

.ttr-compare-hint {
  font-size: 13.5px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 10px;
}

.ttr-compare-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
</style>
