<script setup>
import { ref, computed, onMounted } from 'vue'
import doc3 from '../../../data/doc3.json'
import { annotateHtml } from '../acronyms.js'

const selectedId = ref('2.1') // 'ALL' or '2.1'..'2.10'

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

function cleanVi(s) {
  return (s || '').replace(/\s*\(To be identified\)/gi, '').trim()
}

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
  <div data-vpha-vue>
    <div class="vpha-toolbar" style="flex-direction:column; align-items:stretch;">
      <span style="font-size:13.5px; font-weight:700;">Chọn vị trí:</span>
      <div class="vpha-pill-row">
        <button class="vpha-pill" :class="{ active: selectedId === 'ALL' }" @click="selectedId = 'ALL'">Tất cả (10 vị trí)</button>
        <button v-for="j in doc3.jds" :key="j.id" class="vpha-pill"
                :class="{ active: selectedId === j.id }" @click="selectedId = j.id">
          {{ shortLabels[j.id] || j.id }}
        </button>
      </div>
    </div>

    <div v-for="jd in visibleJds" :key="jd.id" style="margin-bottom:24px;">
      <h3 style="margin-bottom:8px;">{{ jd.title_vi }}</h3>
      <div class="vpha-table-wrap">
        <table class="vpha-table">
          <thead>
            <tr>
              <th style="width:200px;">Mục</th>
              <th>Nội dung chi tiết</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="f in jd.fields" :key="f.label_vi">
              <td><strong>{{ f.label_vi }}</strong></td>
              <td style="white-space:pre-line; line-height:1.58;" v-html="annotateHtml(cleanVi(f.vi))"></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
