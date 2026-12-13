<script setup>
import { ref, computed } from 'vue'
import doc3 from '../../../data/doc3.json'

const query = ref('')
const roleFilter = ref('ALL')
const roleMode = ref('ANY') // 'ANY' | 'LEAD'
const catFilter = ref('ALL')
const lang = ref('VI')

const roles = [
  { code: 'PL', name: 'Trưởng dự án' },
  { code: 'IT', name: 'Trưởng nhóm IT' },
  { code: 'BIT', name: 'IT dự phòng' },
  { code: 'DA', name: 'Phân tích dữ liệu' },
  { code: 'ACC', name: 'Kế toán – HC' },
  { code: 'LPR', name: 'NCV chính tỉnh' },
  { code: 'PLCT', name: 'Phụ trách TT&ĐT' },
  { code: 'CT', name: 'Nhóm trường' },
  { code: 'COM', name: 'Nhóm xã' },
  { code: 'CLB', name: 'CLB sinh viên' },
]

const categories = computed(() => {
  const seen = []
  for (const t of doc3.tasks) {
    if (!seen.includes(t.category_vi)) seen.push(t.category_vi)
  }
  return seen
})

function hasRoleCode(str, code) {
  const re = new RegExp(`\\b${code}\\b`, 'i')
  return re.test(str || '')
}

const filteredTasks = computed(() => {
  const q = query.value.trim().toLowerCase()
  return doc3.tasks.filter(t => {
    const matchCat = catFilter.value === 'ALL' || t.category_vi === catFilter.value
    const matchRole = roleFilter.value === 'ALL' || (
      roleMode.value === 'LEAD'
        ? hasRoleCode(t.lead, roleFilter.value)
        : (hasRoleCode(t.lead, roleFilter.value) || hasRoleCode(t.support, roleFilter.value))
    )
    const matchQ = !q ||
      t.code.toLowerCase().includes(q) ||
      t.task_vi.toLowerCase().includes(q) ||
      t.task_en.toLowerCase().includes(q) ||
      t.output_vi.toLowerCase().includes(q) ||
      t.timing_vi.toLowerCase().includes(q)
    return matchCat && matchRole && matchQ
  })
})
</script>

<template>
  <div>
    <div class="vpha-toolbar" style="flex-direction:column; align-items:stretch;">
      <div style="display:flex; flex-wrap:wrap; gap:10px; align-items:center;">
        <input v-model="query" class="vpha-input" type="search" placeholder="Tìm nhiệm vụ (VD: CME, NAS, VADP, MOU, T12, hội thảo...)" />
        <select v-model="catFilter" class="vpha-select">
          <option value="ALL">Tất cả nhóm mục tiêu</option>
          <option v-for="c in categories" :key="c" :value="c">{{ c }}</option>
        </select>
        <div class="vpha-pill-row">
          <button class="vpha-pill" :class="{ active: lang === 'VI' }" @click="lang = 'VI'">Tiếng Việt</button>
          <button class="vpha-pill" :class="{ active: lang === 'BI' }" @click="lang = 'BI'">Song ngữ</button>
        </div>
      </div>

      <div style="display:flex; flex-wrap:wrap; gap:8px; align-items:center;">
        <span style="font-size:12.5px; font-weight:700; color:var(--vp-c-text-2);">Lọc theo vai trò:</span>
        <div class="vpha-pill-row">
          <button class="vpha-pill" :class="{ active: roleFilter === 'ALL' }" @click="roleFilter = 'ALL'">Tất cả</button>
          <button v-for="r in roles" :key="r.code" class="vpha-pill"
                  :class="{ active: roleFilter === r.code }" @click="roleFilter = r.code" :title="r.name">
            {{ r.code }} · {{ r.name }}
          </button>
        </div>
      </div>

      <div v-if="roleFilter !== 'ALL'" style="display:flex; gap:10px; align-items:center; font-size:13px;">
        <span>Chế độ lọc vai trò <strong>{{ roleFilter }}</strong>:</span>
        <button class="vpha-pill" :class="{ active: roleMode === 'ANY' }" @click="roleMode = 'ANY'">Chủ trì + Phối hợp</button>
        <button class="vpha-pill" :class="{ active: roleMode === 'LEAD' }" @click="roleMode = 'LEAD'">Chỉ việc Chủ trì</button>
      </div>
    </div>

    <div style="margin-bottom:10px; font-size:13.5px;">
      Đang hiển thị <strong>{{ filteredTasks.length }}</strong> / {{ doc3.tasks.length }} nhiệm vụ dự án.
    </div>

    <div class="vpha-table-wrap">
      <table class="vpha-table">
        <thead>
          <tr>
            <th class="vpha-center" style="width:65px;">Mã</th>
            <th>Nhiệm vụ</th>
            <th>Sản phẩm phải có</th>
            <th style="width:115px;">Thời gian</th>
            <th class="vpha-center" style="width:80px;">Chủ trì</th>
            <th style="width:140px;">Phối hợp</th>
          </tr>
        </thead>
        <tbody>
          <template v-for="(t, idx) in filteredTasks" :key="t.code">
            <tr v-if="idx === 0 || filteredTasks[idx - 1].category_vi !== t.category_vi" class="group-row">
              <td colspan="6">
                {{ t.category_vi }}
                <span v-if="lang === 'BI'" class="vpha-en" style="margin-left:8px; font-weight:400;">{{ t.category_en }}</span>
              </td>
            </tr>
            <tr>
              <td class="vpha-center"><strong>{{ t.code }}</strong></td>
              <td>
                <div>{{ t.task_vi }}</div>
                <div v-if="lang === 'BI'" class="vpha-en">{{ t.task_en }}</div>
              </td>
              <td>
                <div>{{ t.output_vi }}</div>
                <div v-if="lang === 'BI'" class="vpha-en">{{ t.output_en }}</div>
              </td>
              <td style="white-space:nowrap;">
                <strong>{{ t.timing_vi }}</strong>
                <div v-if="lang === 'BI'" class="vpha-en">{{ t.timing_en }}</div>
              </td>
              <td class="vpha-center"><span class="vpha-badge">{{ t.lead }}</span></td>
              <td style="font-size:12.5px;">{{ t.support }}</td>
            </tr>
          </template>
        </tbody>
      </table>
    </div>
  </div>
</template>
