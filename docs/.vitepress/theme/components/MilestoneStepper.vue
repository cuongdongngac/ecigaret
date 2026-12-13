<script setup>
import { ref, computed } from 'vue'
import doc3 from '../../../data/doc3.json'

const filterTag = ref('ALL')
const lang = ref('VI')

function getTags(m) {
  const tags = []
  const txt = m.vi.toLowerCase()
  if (txt.includes('giải ngân')) tags.push('Giải ngân')
  if (txt.includes('họp khởi động') || txt.includes('họp liên tịch') || txt.includes('họp tổng kết')) tags.push('Họp liên tịch')
  if (txt.includes('vòng phân tích')) tags.push('Vòng phân tích')
  if (txt.includes('cme') || txt.includes('tập huấn') || txt.includes('module')) tags.push('Đào tạo & CME')
  if (txt.includes('xã') || txt.includes('trạm y tế')) tags.push('Thí điểm xã')
  return tags
}

const enriched = computed(() =>
  doc3.milestones.map(m => ({ ...m, tags: getTags(m) }))
)

const filtered = computed(() =>
  filterTag.value === 'ALL'
    ? enriched.value
    : enriched.value.filter(m => m.tags.includes(filterTag.value))
)

const allTags = ['ALL', 'Giải ngân', 'Họp liên tịch', 'Vòng phân tích', 'Đào tạo & CME', 'Thí điểm xã']
</script>

<template>
  <div>
    <div class="vpha-toolbar">
      <div class="vpha-pill-row">
        <button v-for="tg in allTags" :key="tg" class="vpha-pill"
                :class="{ active: filterTag === tg }" @click="filterTag = tg">
          {{ tg === 'ALL' ? 'Tất cả 14 mốc' : tg }}
        </button>
      </div>
      <div class="vpha-pill-row" style="margin-left:auto;">
        <button class="vpha-pill" :class="{ active: lang === 'VI' }" @click="lang = 'VI'">Tiếng Việt</button>
        <button class="vpha-pill" :class="{ active: lang === 'BI' }" @click="lang = 'BI'">Song ngữ</button>
      </div>
    </div>

    <div style="display:flex; flex-direction:column; gap:10px;">
      <div v-for="m in filtered" :key="m.month" class="vpha-card"
           :style="m.tags.includes('Giải ngân') ? 'border-left: 4px solid var(--vpha-gold-border); margin-bottom:0;' : 'border-left: 4px solid var(--vp-c-brand-1); margin-bottom:0;'">
        <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px; margin-bottom:6px;">
          <strong style="font-size:15px; color:var(--vp-c-brand-1);">{{ m.month }}</strong>
          <div style="display:flex; flex-wrap:wrap; gap:6px;">
            <span v-for="tg in m.tags" :key="tg" class="vpha-badge"
                  :class="{ 'vpha-badge-gold': tg === 'Giải ngân' }">{{ tg }}</span>
            <span v-if="m.month.includes('T4 (07/2027)')" class="vpha-badge" style="background:#fed7d7; color:#9b2c2c;">
              Luật sửa đổi có hiệu lực 01/07/2027
            </span>
          </div>
        </div>
        <div style="font-size:14px; line-height:1.55;">{{ m.vi }}</div>
        <div v-if="lang === 'BI'" class="vpha-en" style="margin-top:4px;">{{ m.en }}</div>
      </div>
    </div>
  </div>
</template>
