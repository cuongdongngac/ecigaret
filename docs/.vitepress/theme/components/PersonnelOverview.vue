<script setup>
import { ref } from 'vue'
import doc3 from '../../../data/doc3.json'

const lang = ref('VI') // 'VI' | 'BI' | 'EN'
</script>

<template>
  <div>
    <div class="vpha-toolbar">
      <span style="font-size:13.5px; font-weight:700;">Ngôn ngữ hiển thị:</span>
      <div class="vpha-pill-row">
        <button class="vpha-pill" :class="{ active: lang === 'VI' }" @click="lang = 'VI'">Tiếng Việt (gọn để họp)</button>
        <button class="vpha-pill" :class="{ active: lang === 'BI' }" @click="lang = 'BI'">Song ngữ Việt – Anh</button>
        <button class="vpha-pill" :class="{ active: lang === 'EN' }" @click="lang = 'EN'">English (gửi CTFK)</button>
      </div>
    </div>

    <div class="vpha-table-wrap">
      <table class="vpha-table">
        <thead>
          <tr>
            <th class="vpha-center">TT</th>
            <th>Vị trí</th>
            <th>Người đảm nhận</th>
            <th>Thời lượng</th>
            <th class="vpha-num">Kinh phí (USD)</th>
            <th class="vpha-center">Chi tiết JD</th>
          </tr>
        </thead>
        <tbody>
          <template v-for="(p, idx) in doc3.personnel" :key="p.no">
            <tr v-if="idx === 0 || doc3.personnel[idx - 1].group !== p.group" class="group-row">
              <td colspan="6">{{ p.group }}</td>
            </tr>
            <tr>
              <td class="vpha-center"><strong>{{ p.no }}</strong></td>
              <td>
                <div v-if="lang !== 'EN'"><strong>{{ p.title_vi }}</strong></div>
                <div v-if="lang === 'BI'" class="vpha-en">{{ p.title_en }}</div>
                <div v-if="lang === 'EN'"><strong>{{ p.title_en }}</strong></div>
              </td>
              <td>
                <div v-if="lang !== 'EN'">{{ p.name_vi }}</div>
                <div v-if="lang === 'BI'" class="vpha-en">{{ p.name_en }}</div>
                <div v-if="lang === 'EN'">{{ p.name_en }}</div>
              </td>
              <td>
                <div v-if="lang !== 'EN'">{{ p.effort_vi }}</div>
                <div v-if="lang === 'BI'" class="vpha-en">{{ p.effort_en }}</div>
                <div v-if="lang === 'EN'">{{ p.effort_en }}</div>
              </td>
              <td class="vpha-num"><strong>{{ p.budget }}</strong></td>
              <td class="vpha-center">
                <a :href="`/nhan-su/mo-ta-cong-viec?role=2.${p.no}`" class="vpha-badge">Xem JD 2.{{ p.no }}</a>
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
  </div>
</template>
