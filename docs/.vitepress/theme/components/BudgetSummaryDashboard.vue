<script setup>
import { ref } from 'vue'
import budget from '../../../data/budget.json'
import { annotateHtml } from '../acronyms.js'

const currency = ref('USD') // 'USD' | 'VND'
const fx = budget.fx_rate

const qLabels = [
  { q: 'Q1', m: '04–06/27' },
  { q: 'Q2', m: '07–09/27' },
  { q: 'Q3', m: '10–12/27' },
  { q: 'Q4', m: '01–03/28' },
  { q: 'Q5', m: '04–06/28' },
  { q: 'Q6', m: '07–09/28' },
]

const maxQ = Math.max(...budget.quarterly_totals)
const maxGroup = Math.max(...budget.summary.filter(r => !r.is_total).map(r => r.total_usd))

function fmtMoney(usd) {
  if (!usd || Math.abs(usd) < 0.5) return '-'
  if (currency.value === 'USD') return usd.toLocaleString('en-US')
  return Math.round((usd * fx) / 1_000_000).toLocaleString('en-US')
}

function fmtMoneyLabel(usd) {
  if (currency.value === 'USD') return '$' + usd.toLocaleString('en-US')
  return Math.round((usd * fx) / 1_000_000).toLocaleString('en-US') + ' trđ'
}
</script>

<template>
  <div data-vpha-vue>
    <div class="vpha-kpi-grid">
      <div class="vpha-kpi-card">
        <div class="vpha-kpi-label">Tổng ngân sách (Trần)</div>
        <div class="vpha-kpi-value">{{ currency === 'USD' ? '120,000 USD' : '3,120 trđ' }}</div>
        <div class="vpha-kpi-sub">Chi phí trực tiếp: {{ fmtMoneyLabel(budget.direct_usd) }} · Dự phòng: {{ fmtMoneyLabel(budget.contingency_usd) }}</div>
      </div>
      <div class="vpha-kpi-card">
        <div class="vpha-kpi-label">Tỷ trọng Nhân sự (A + B)</div>
        <div class="vpha-kpi-value">47.0%</div>
        <div class="vpha-kpi-sub">{{ fmtMoneyLabel(56390) }} (Trung ương 22.2% · Tỉnh 24.8%)</div>
      </div>
      <div class="vpha-kpi-card">
        <div class="vpha-kpi-label">Chi phí gián tiếp</div>
        <div class="vpha-kpi-value">0.0%</div>
        <div class="vpha-kpi-sub">Không tính; chi phí văn phòng đã đưa vào trực tiếp</div>
      </div>
      <div class="vpha-kpi-card">
        <div class="vpha-kpi-label">Khoản giữ lại cuối kỳ</div>
        <div class="vpha-kpi-value">10.0%</div>
        <div class="vpha-kpi-sub">{{ fmtMoneyLabel(12000) }} thanh toán sau nghiệm thu cuối (T18)</div>
      </div>
    </div>

    <div class="vpha-toolbar">
      <span style="font-size:13.5px; font-weight:700;">Đơn vị hiển thị:</span>
      <div class="vpha-pill-row">
        <button class="vpha-pill" :class="{ active: currency === 'USD' }" @click="currency = 'USD'">USD ($)</button>
        <button class="vpha-pill" :class="{ active: currency === 'VND' }" @click="currency = 'VND'">Triệu VNĐ (tỷ giá 26.000)</button>
      </div>
    </div>

    <h3>Phân bổ dòng tiền theo 6 quý ({{ currency === 'USD' ? 'USD' : 'Triệu VNĐ' }})</h3>
    <div class="vpha-q-chart">
      <div v-for="(val, idx) in budget.quarterly_totals" :key="idx" class="vpha-q-col">
        <div class="vpha-q-val">{{ fmtMoney(val) }}</div>
        <div class="vpha-q-bar" :style="{ height: Math.max(18, Math.round((val / maxQ) * 115)) + 'px' }"></div>
        <div class="vpha-q-lbl">
          <strong>{{ qLabels[idx].q }}</strong> ({{ budget.quarterly_shares[idx] }}%)<br />
          {{ qLabels[idx].m }}
        </div>
      </div>
    </div>

    <h3>Tỷ trọng theo nhóm mục chi</h3>
    <div class="vpha-card">
      <div v-for="r in budget.summary.filter(x => !x.is_total && x.total_usd > 0)" :key="r.name"
           style="display:grid; grid-template-columns: 240px 1fr 115px; gap:12px; align-items:center; margin-bottom:9px; font-size:13px;">
        <div style="font-weight:600; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" :title="r.name">
          <span v-if="r.code" class="vpha-badge" style="margin-right:6px;">{{ r.code }}</span>{{ r.name }}
        </div>
        <div class="vpha-bar-track">
          <div class="vpha-bar-fill" :style="{ width: Math.round((r.total_usd / maxGroup) * 100) + '%' }"></div>
        </div>
        <div class="vpha-num"><strong>{{ fmtMoney(r.total_usd) }}</strong> ({{ r.share_pct }}%)</div>
      </div>
    </div>

    <h3>Bảng tổng hợp ngân sách theo nhóm mục chi &amp; quý ({{ currency === 'USD' ? 'USD' : 'Triệu VNĐ' }})</h3>
    <div class="vpha-table-wrap">
      <table class="vpha-table">
        <thead>
          <tr>
            <th class="vpha-center">Mã</th>
            <th>Nhóm mục chi</th>
            <th class="vpha-num">Tổng ({{ currency === 'USD' ? 'USD' : 'trđ' }})</th>
            <th class="vpha-num">Tỷ trọng</th>
            <th class="vpha-num">Q1</th>
            <th class="vpha-num">Q2</th>
            <th class="vpha-num">Q3</th>
            <th class="vpha-num">Q4</th>
            <th class="vpha-num">Q5</th>
            <th class="vpha-num">Q6</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="r in budget.summary" :key="r.name" :class="{ 'total-row': r.is_total }">
            <td class="vpha-center"><strong>{{ r.code }}</strong></td>
            <td v-html="annotateHtml(r.name)"></td>
            <td class="vpha-num"><strong>{{ fmtMoney(r.total_usd) }}</strong></td>
            <td class="vpha-num">{{ r.share_pct.toFixed(1) }}%</td>
            <td v-for="(qv, qi) in r.quarters" :key="qi" class="vpha-num">{{ fmtMoney(qv) }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
