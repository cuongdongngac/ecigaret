<script setup>
import { ref, computed } from 'vue'
import acronyms from '../../../data/acronyms.json'

const query = ref('')
const groupFilter = ref('EN_ALL') // 'EN_ALL' | 'ALL' | 'tech' | 'roles' | 'health' | 'vi'

const enCount = acronyms.filter(item => item.group !== 'vi').length

const tabs = [
  { id: 'EN_ALL', label: `Tất cả chữ tiếng Anh (${enCount} mục)` },
  { id: 'tech', label: 'Công nghệ & Hạ tầng' },
  { id: 'roles', label: 'Mã vị trí (PL, LPR, PLCT...)' },
  { id: 'health', label: 'Y tế công cộng & Tổ chức' },
  { id: 'vi', label: 'Chữ viết tắt Tiếng Việt' },
  { id: 'ALL', label: 'Hiện toàn bộ (Anh + Việt)' },
]

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  return acronyms.filter(item => {
    const matchGroup =
      groupFilter.value === 'ALL' ||
      (groupFilter.value === 'EN_ALL' && item.group !== 'vi') ||
      item.group === groupFilter.value
    const matchQ = !q ||
      item.abbr.toLowerCase().includes(q) ||
      item.full.toLowerCase().includes(q) ||
      item.meaning.toLowerCase().includes(q)
    return matchGroup && matchQ
  })
})
</script>

<template>
  <div data-vpha-vue>
    <div class="vpha-toolbar" style="flex-direction:column; align-items:stretch;">
      <input v-model="query" class="vpha-input" type="search"
             placeholder="Gõ nhanh chữ viết tắt bất kỳ (VD: H5P, PLCT, LPR, FTTH, SHA256, RAID1, ITS, TAPS, TTĐT...)" />
      <div class="vpha-pill-row">
        <button v-for="t in tabs" :key="t.id" class="vpha-pill"
                :class="{ active: groupFilter === t.id }" @click="groupFilter = t.id">
          {{ t.label }}
        </button>
      </div>
    </div>

    <div style="margin-bottom:10px; font-size:13.5px; color:var(--vp-c-text-2);">
      Hiển thị <strong>{{ filtered.length }}</strong> thuật ngữ / chữ viết tắt.
    </div>

    <div class="vpha-table-wrap">
      <table class="vpha-table" style="font-size:14px;">
        <thead>
          <tr>
            <th style="width:155px;">Chữ viết tắt</th>
            <th style="width:300px;">Nguyên văn đầy đủ</th>
            <th>Ý nghĩa ngắn gọn trong dự án</th>
          </tr>
        </thead>
        <tbody>
          <template v-for="(item, idx) in filtered" :key="item.group + '-' + item.abbr">
            <tr v-if="idx === 0 || filtered[idx - 1].groupLabel !== item.groupLabel" class="group-row">
              <td colspan="3">{{ item.groupLabel }}</td>
            </tr>
            <tr>
              <td><span class="vpha-badge" style="font-size:13px;">{{ item.abbr }}</span></td>
              <td style="font-weight:600;">{{ item.full }}</td>
              <td style="line-height:1.58;">{{ item.meaning }}</td>
            </tr>
          </template>
        </tbody>
      </table>
    </div>
  </div>
</template>
