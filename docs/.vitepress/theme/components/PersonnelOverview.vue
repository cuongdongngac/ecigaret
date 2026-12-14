<script setup>
import doc3 from '../../../data/doc3.json'
import { annotateHtml } from '../acronyms.js'

function cleanVi(s) {
  return (s || '').replace(/\s*\(To be identified\)/gi, '').trim()
}
</script>

<template>
  <div class="vpha-table-wrap" data-vpha-vue>
    <table class="vpha-table">
      <thead>
        <tr>
          <th class="vpha-center">TT</th>
          <th>Vị trí</th>
          <th>Người đảm nhận</th>
          <th>Thời lượng</th>
          <th class="vpha-num">Kinh phí (USD)</th>
          <th class="vpha-center">Mô tả công việc</th>
        </tr>
      </thead>
      <tbody>
        <template v-for="(p, idx) in doc3.personnel" :key="p.no">
          <tr v-if="idx === 0 || doc3.personnel[idx - 1].group !== p.group" class="group-row">
            <td colspan="6">{{ p.group }}</td>
          </tr>
          <tr>
            <td class="vpha-center"><strong>{{ p.no }}</strong></td>
            <td><strong v-html="annotateHtml(p.title_vi)"></strong></td>
            <td v-html="annotateHtml(cleanVi(p.name_vi))"></td>
            <td>{{ p.effort_vi }}</td>
            <td class="vpha-num"><strong>{{ p.budget }}</strong></td>
            <td class="vpha-center">
              <a :href="`/nhan-su/mo-ta-cong-viec?role=2.${p.no}`" class="vpha-badge">Xem 2.{{ p.no }}</a>
            </td>
          </tr>
        </template>
        <tr class="total-row">
          <td colspan="4">Tổng nhân sự (A + B) theo ngân sách; C là phụ cấp (mục C ngân sách)</td>
          <td class="vpha-num">56,390<br /><span style="font-weight:600; font-size:12px;">+ 10,100 (C)</span></td>
          <td></td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
