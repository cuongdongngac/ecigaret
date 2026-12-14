<script setup>
import { ref, computed } from 'vue'
import budget from '../../../data/budget.json'
import { annotateHtml } from '../acronyms.js'

const query = ref('')
const selectedGroup = ref('ALL')
const selectedQuarter = ref('ALL') // 'ALL' | 0..5
const currency = ref('USD')
const fx = budget.fx_rate

const qNames = ['Q1 (04–06/27)', 'Q2 (07–09/27)', 'Q3 (10–12/27)', 'Q4 (01–03/28)', 'Q5 (04–06/28)', 'Q6 (07–09/28)']

function fmt(usd) {
  if (!usd || Math.abs(usd) < 0.5) return '-'
  if (currency.value === 'USD') return usd.toLocaleString('en-US')
  return ((usd * fx) / 1_000_000).toFixed(1)
}

const filteredGroups = computed(() => {
  const q = query.value.trim().toLowerCase()
  const qIdx = selectedQuarter.value === 'ALL' ? null : Number(selectedQuarter.value)
  return budget.groups
    .filter(g => selectedGroup.value === 'ALL' || g.code === selectedGroup.value)
    .map(g => {
      const items = g.items.filter(it => {
        const matchText = !q ||
          it.code.toLowerCase().includes(q) ||
          it.name.toLowerCase().includes(q) ||
          (it.note || '').toLowerCase().includes(q) ||
          g.name.toLowerCase().includes(q)
        const matchQ = qIdx === null || it.quarters[qIdx] > 0
        return matchText && matchQ
      })
      const subtotal = items.reduce((s, x) => s + (qIdx === null ? x.total : x.quarters[qIdx]), 0)
      return { ...g, items, filteredTotal: subtotal }
    })
    .filter(g => g.items.length > 0)
})

const totalMatchedUsd = computed(() =>
  filteredGroups.value.reduce((s, g) => s + g.filteredTotal, 0)
)
const totalMatchedItems = computed(() =>
  filteredGroups.value.reduce((s, g) => s + g.items.length, 0)
)
</script>

<template>
  <div data-vpha-vue>
    <div class="vpha-toolbar">
      <input v-model="query" class="vpha-input" type="search" placeholder="Tìm nhanh hạng mục (VD: NAS, LMS, Apify, Hội thảo, CME, Đồng Tháp...)" />
      <select v-model="selectedGroup" class="vpha-select">
        <option value="ALL">Tất cả nhóm (A – J)</option>
        <option v-for="g in budget.groups" :key="g.code" :value="g.code">{{ g.code }}. {{ g.name }}</option>
      </select>
      <select v-model="selectedQuarter" class="vpha-select">
        <option value="ALL">Cả 6 quý (T1–T18)</option>
        <option v-for="(qn, idx) in qNames" :key="idx" :value="idx">Chỉ hiện mục chi trong {{ qn }}</option>
      </select>
      <div class="vpha-pill-row">
        <button class="vpha-pill" :class="{ active: currency === 'USD' }" @click="currency = 'USD'">USD</button>
        <button class="vpha-pill" :class="{ active: currency === 'VND' }" @click="currency = 'VND'">Triệu VNĐ</button>
      </div>
    </div>

    <div style="display:flex; flex-wrap:wrap; gap:12px; align-items:center; margin-bottom:10px; font-size:13.5px;">
      <span>Đang hiển thị <strong>{{ totalMatchedItems }}</strong> hạng mục</span>
      <span class="vpha-badge vpha-badge-gold">
        Tổng theo bộ lọc: {{ currency === 'USD' ? totalMatchedUsd.toLocaleString('en-US') + ' USD' : ((totalMatchedUsd * fx) / 1_000_000).toFixed(1) + ' triệu VNĐ' }}
      </span>
      <button v-if="query || selectedGroup !== 'ALL' || selectedQuarter !== 'ALL'"
              class="vpha-pill" @click="query = ''; selectedGroup = 'ALL'; selectedQuarter = 'ALL'">
        Đặt lại bộ lọc
      </button>
    </div>

    <div class="vpha-table-wrap">
      <table class="vpha-table">
        <thead>
          <tr>
            <th class="vpha-center">STT</th>
            <th style="min-width:250px;">Hạng mục chi</th>
            <th class="vpha-center">ĐVT</th>
            <th class="vpha-num">SL</th>
            <th class="vpha-num">Đơn giá</th>
            <th class="vpha-num">Thành tiền ({{ currency === 'USD' ? 'USD' : 'trđ' }})</th>
            <th class="vpha-num">Q1</th>
            <th class="vpha-num">Q2</th>
            <th class="vpha-num">Q3</th>
            <th class="vpha-num">Q4</th>
            <th class="vpha-num">Q5</th>
            <th class="vpha-num">Q6</th>
            <th style="min-width:190px;">Ghi chú / giả định</th>
          </tr>
        </thead>
        <tbody>
          <template v-for="g in filteredGroups" :key="g.code">
            <tr class="group-row">
              <td class="vpha-center">{{ g.code }}</td>
              <td colspan="4">{{ g.name }}</td>
              <td class="vpha-num">{{ fmt(g.total) }}</td>
              <td v-for="(qv, qi) in g.quarters" :key="qi" class="vpha-num">{{ fmt(qv) }}</td>
              <td></td>
            </tr>
            <tr v-for="it in g.items" :key="it.code">
              <td class="vpha-center"><strong>{{ it.code }}</strong></td>
              <td v-html="annotateHtml(it.name)"></td>
              <td class="vpha-center">{{ it.unit }}</td>
              <td class="vpha-num">{{ it.qty.toFixed(1) }}</td>
              <td class="vpha-num">{{ it.unit_price.toLocaleString('en-US') }}</td>
              <td class="vpha-num"><strong>{{ fmt(it.total) }}</strong></td>
              <td v-for="(qv, qi) in it.quarters" :key="qi" class="vpha-num"
                  :style="selectedQuarter !== 'ALL' && Number(selectedQuarter) === qi ? 'background:var(--vpha-gold-bg); font-weight:700;' : ''">
                {{ fmt(qv) }}
              </td>
              <td style="font-size:12px; color:var(--vp-c-text-2);" v-html="annotateHtml(it.note)"></td>
            </tr>
          </template>
          <tr v-if="selectedGroup === 'ALL' && selectedQuarter === 'ALL' && !query" class="group-row">
            <td></td>
            <td colspan="4">I. Tổng chi phí trực tiếp</td>
            <td class="vpha-num">{{ fmt(budget.direct_usd) }}</td>
            <td class="vpha-num">{{ fmt(20084) }}</td>
            <td class="vpha-num">{{ fmt(16644) }}</td>
            <td class="vpha-num">{{ fmt(15903) }}</td>
            <td class="vpha-num">{{ fmt(18553) }}</td>
            <td class="vpha-num">{{ fmt(19603) }}</td>
            <td class="vpha-num">{{ fmt(27353) }}</td>
            <td>II. Chi phí gián tiếp: 0%</td>
          </tr>
          <tr v-if="selectedGroup === 'ALL' && selectedQuarter === 'ALL' && !query">
            <td></td>
            <td colspan="4"><strong>III. Dự phòng (1,57% chi phí trực tiếp — cân đối mức trần)</strong></td>
            <td class="vpha-num"><strong>{{ fmt(budget.contingency_usd) }}</strong></td>
            <td class="vpha-num">{{ fmt(316) }}</td>
            <td class="vpha-num">{{ fmt(262) }}</td>
            <td class="vpha-num">{{ fmt(250) }}</td>
            <td class="vpha-num">{{ fmt(292) }}</td>
            <td class="vpha-num">{{ fmt(309) }}</td>
            <td class="vpha-num">{{ fmt(431) }}</td>
            <td>Tính tự động để tổng đúng 120.000 USD</td>
          </tr>
          <tr v-if="selectedGroup === 'ALL' && selectedQuarter === 'ALL' && !query" class="total-row">
            <td></td>
            <td colspan="4">TỔNG NGÂN SÁCH (I + II + III)</td>
            <td class="vpha-num">{{ fmt(budget.total_usd) }}</td>
            <td v-for="(qv, qi) in budget.quarterly_totals" :key="qi" class="vpha-num">{{ fmt(qv) }}</td>
            <td>3.120 triệu VNĐ (tỷ giá 26.000)</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
