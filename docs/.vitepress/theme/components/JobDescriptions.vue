<script setup>
import { ref, computed, onMounted } from 'vue'
import doc3 from '../../../data/doc3.json'

const selectedId = ref('2.1') // 'ALL' or '2.1'..'2.10'
const lang = ref('VI') // 'VI' | 'BI' | 'EN'

onMounted(() => {
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search)
    const r = params.get('role')
    if (r && doc3.jds.some(j => j.id === r)) {
      selectedId.value = r
    }
  }
})

const visibleJds = computed(() =>
  selectedId.value === 'ALL' ? doc3.jds : doc3.jds.filter(j => j.id === selectedId.value)
)

const shortLabels = {
  '2.1': '2.1 Trưởng dự án (PL)',
  '2.2': '2.2 Trưởng nhóm IT',
  '2.3': '2.3 IT dự phòng',
  '2.4': '2.4 Phân tích dữ liệu (DA)',
  '2.5': '2.5 Kế toán – HC (ACC)',
  '2.6': '2.6 NCV chính tỉnh (LPR)',
  '2.7': '2.7 Phụ trách TT&ĐT (PLCT)',
  '2.8': '2.8 Nhóm trường (CT)',
  '2.9': '2.9 Nhóm xã (COM)',
  '2.10': '2.10 Sinh viên CLB',
}
</script>

<template>
  <div>
    <div class="vpha-toolbar" style="flex-direction:column; align-items:stretch;">
      <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:10px;">
        <span style="font-size:13.5px; font-weight:700;">Chọn vị trí cần xem khi thảo luận:</span>
        <div class="vpha-pill-row">
          <button class="vpha-pill" :class="{ active: lang === 'VI' }" @click="lang = 'VI'">Tiếng Việt</button>
          <button class="vpha-pill" :class="{ active: lang === 'BI' }" @click="lang = 'BI'">Song ngữ</button>
          <button class="vpha-pill" :class="{ active: lang === 'EN' }" @click="lang = 'EN'">English</button>
        </div>
      </div>
      <div class="vpha-pill-row">
        <button class="vpha-pill" :class="{ active: selectedId === 'ALL' }" @click="selectedId = 'ALL'">Xem tất cả (10 vị trí)</button>
        <button v-for="j in doc3.jds" :key="j.id" class="vpha-pill"
                :class="{ active: selectedId === j.id }" @click="selectedId = j.id">
          {{ shortLabels[j.id] || j.id }}
        </button>
      </div>
    </div>

    <div v-for="jd in visibleJds" :key="jd.id" style="margin-bottom:24px;">
      <h3 style="margin-bottom:4px;">{{ jd.title_vi }}</h3>
      <div v-if="lang !== 'VI'" class="vpha-en" style="margin-bottom:10px; font-size:14px;">{{ jd.title_en }}</div>

      <div class="vpha-table-wrap">
        <table class="vpha-table">
          <thead>
            <tr>
              <th style="width:190px;">Mục / Item</th>
              <th v-if="lang !== 'EN'">Tiếng Việt</th>
              <th v-if="lang !== 'VI'">English</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="f in jd.fields" :key="f.label_vi">
              <td>
                <strong>{{ f.label_vi }}</strong>
                <div v-if="lang !== 'VI'" class="vpha-en">{{ f.label_en }}</div>
              </td>
              <td v-if="lang !== 'EN'" style="white-space:pre-line; line-height:1.55;">{{ f.vi }}</td>
              <td v-if="lang !== 'VI'" style="white-space:pre-line; line-height:1.55;" :class="{ 'vpha-en': lang === 'BI' }">{{ f.en }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
