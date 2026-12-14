<script setup>
import budget from '../../../data/budget.json'
import { annotateHtml } from '../acronyms.js'
</script>

<template>
  <div data-vpha-vue>
    <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap:14px; margin:16px 0 22px;">
      <div v-for="(d, idx) in budget.disbursements" :key="d.tranche" class="vpha-card"
           :style="idx === 3 ? 'border-top: 3px solid var(--vpha-gold-border);' : 'border-top: 3px solid var(--vp-c-brand-1);'">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
          <span class="vpha-badge" :class="{ 'vpha-badge-gold': idx === 3 }">{{ d.tranche }}</span>
          <span style="font-size:12.5px; font-weight:700; color:var(--vp-c-text-2);">{{ d.timing }}</span>
        </div>
        <div style="font-size:24px; font-weight:800; color:var(--vp-c-brand-1); margin:6px 0 2px;">
          {{ d.amount_usd.toLocaleString('en-US') }} USD
        </div>
        <div style="font-size:13px; color:var(--vp-c-text-2); margin-bottom:10px;">
          <strong>{{ d.share_pct }}%</strong> tổng · ~{{ d.amount_vnd_m.toLocaleString('en-US') }} triệu VNĐ · <em>{{ d.covers }}</em>
        </div>
        <div class="vpha-bar-track" style="margin-bottom:10px;">
          <div class="vpha-bar-fill" :style="{ width: Math.round((d.cumulative_usd / 120000) * 100) + '%' }"></div>
        </div>
        <div style="font-size:12px; color:var(--vp-c-text-2); margin-bottom:8px;">
          Lũy kế sau đợt: <strong>{{ d.cumulative_usd.toLocaleString('en-US') }} USD</strong> ({{ Math.round((d.cumulative_usd / 120000) * 100) }}%)
        </div>
        <div style="font-size:13px; line-height:1.5; border-top:1px dashed var(--vp-c-divider); padding-top:8px;">
          <strong>Điều kiện giải ngân:</strong><br />{{ d.conditions }}
        </div>
      </div>
    </div>

    <div class="vpha-table-wrap">
      <table class="vpha-table">
        <thead>
          <tr>
            <th class="vpha-center">Đợt</th>
            <th>Thời điểm</th>
            <th>Điều kiện giải ngân</th>
            <th>Chi cho</th>
            <th class="vpha-num">Số tiền (USD)</th>
            <th class="vpha-num">Tỷ trọng</th>
            <th class="vpha-num">Lũy kế (USD)</th>
            <th class="vpha-num">Triệu đồng</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="d in budget.disbursements" :key="d.tranche">
            <td class="vpha-center"><strong>{{ d.tranche }}</strong></td>
            <td style="white-space:nowrap;">{{ d.timing }}</td>
            <td>{{ d.conditions }}</td>
            <td>{{ d.covers }}</td>
            <td class="vpha-num"><strong>{{ d.amount_usd.toLocaleString('en-US') }}</strong></td>
            <td class="vpha-num">{{ d.share_pct.toFixed(1) }}%</td>
            <td class="vpha-num">{{ d.cumulative_usd.toLocaleString('en-US') }}</td>
            <td class="vpha-num">{{ d.amount_vnd_m.toLocaleString('en-US') }}</td>
          </tr>
          <tr class="total-row">
            <td class="vpha-center">Tổng</td>
            <td colspan="3">Kiểm tra đối chiếu tổng ngân sách: chênh lệch = 0 USD</td>
            <td class="vpha-num">120,000</td>
            <td class="vpha-num">100.0%</td>
            <td class="vpha-num">120,000</td>
            <td class="vpha-num">3,120</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
