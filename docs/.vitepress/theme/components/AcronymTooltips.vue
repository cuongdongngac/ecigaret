<script setup>
import { ref, onMounted, onBeforeUnmount, watch, nextTick } from 'vue'
import { useRoute } from 'vitepress'
import { ACRONYM_MAP, ACRONYM_REGEX } from '../acronyms.js'

const route = useRoute()

const visible = ref(false)
const positioned = ref(false)
const currentKey = ref('')
const currentInfo = ref({ full: '', meaning: '' })
const pos = ref({ top: 0, left: 0 })
const pinnedByClick = ref(false)
const tooltipRef = ref(null)

let activeTarget = null
let showTimer = null
let hideTimer = null

const HOVER_OPEN_DELAY = 350
const HOVER_CLOSE_DELAY = 200

const SKIP_TAGS = new Set([
  'H1', 'H2', 'H3', 'H4', 'H5', 'H6',
  'A', 'BUTTON', 'INPUT', 'SELECT', 'TEXTAREA',
  'CODE', 'PRE', 'SCRIPT', 'STYLE', 'ABBR', 'SVG'
])

function decorateStaticDoc() {
  if (typeof window === 'undefined') return
  // Skip glossary page itself
  if (route.path.includes('chu-viet-tat')) return
  const docEl = document.querySelector('.vp-doc')
  if (!docEl) return

  const walker = document.createTreeWalker(docEl, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT
      let p = node.parentElement
      while (p && p !== docEl) {
        if (SKIP_TAGS.has(p.tagName)) return NodeFilter.FILTER_REJECT
        if (p.hasAttribute('data-vpha-vue')) return NodeFilter.FILTER_REJECT
        if (p.classList && p.classList.contains('vpha-no-abbr')) return NodeFilter.FILTER_REJECT
        p = p.parentElement
      }
      ACRONYM_REGEX.lastIndex = 0
      return ACRONYM_REGEX.test(node.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT
    }
  })

  const nodes = []
  let n
  while ((n = walker.nextNode())) nodes.push(n)

  for (const textNode of nodes) {
    const text = textNode.nodeValue
    ACRONYM_REGEX.lastIndex = 0
    let lastIdx = 0
    let m
    const frag = document.createDocumentFragment()
    let matched = false
    while ((m = ACRONYM_REGEX.exec(text)) !== null) {
      matched = true
      if (m.index > lastIdx) {
        frag.appendChild(document.createTextNode(text.slice(lastIdx, m.index)))
      }
      const abbr = document.createElement('abbr')
      abbr.className = 'vpha-abbr'
      abbr.tabIndex = 0
      abbr.dataset.acr = m[1]
      abbr.textContent = m[1]
      frag.appendChild(abbr)
      lastIdx = m.index + m[0].length
    }
    if (matched) {
      if (lastIdx < text.length) {
        frag.appendChild(document.createTextNode(text.slice(lastIdx)))
      }
      textNode.parentNode?.replaceChild(frag, textNode)
    }
  }
}

function clearTimers() {
  if (showTimer) { clearTimeout(showTimer); showTimer = null }
  if (hideTimer) { clearTimeout(hideTimer); hideTimer = null }
}

function closeTooltip() {
  clearTimers()
  visible.value = false
  positioned.value = false
  pinnedByClick.value = false
  activeTarget = null
}

function positionTooltip(target) {
  if (!target || !tooltipRef.value) return
  const rect = target.getBoundingClientRect()
  const tipW = tooltipRef.value.offsetWidth || Math.min(340, window.innerWidth - 24)
  const tipH = tooltipRef.value.offsetHeight || 120
  const gap = 12

  let left = rect.left + rect.width / 2 - tipW / 2
  left = Math.max(12, Math.min(left, window.innerWidth - tipW - 12))

  // Prefer placing cleanly ABOVE with real measured height; if not enough space, place BELOW
  let top = rect.top - tipH - gap
  if (top < 12) {
    top = rect.bottom + gap
  }
  // Final clamp so it stays within viewport
  if (top + tipH > window.innerHeight - 12) {
    top = Math.max(12, window.innerHeight - tipH - 12)
  }

  pos.value = { top: Math.round(top), left: Math.round(left) }
  positioned.value = true
}

function showFor(target, clicked = false) {
  const key = target?.dataset?.acr
  if (!key || !ACRONYM_MAP[key]) return
  clearTimers()
  activeTarget = target
  currentKey.value = key
  currentInfo.value = ACRONYM_MAP[key]
  pinnedByClick.value = clicked
  positioned.value = false
  visible.value = true
  nextTick(() => {
    positionTooltip(target)
  })
}

function scheduleHide() {
  if (pinnedByClick.value) return
  if (showTimer) { clearTimeout(showTimer); showTimer = null }
  if (hideTimer) clearTimeout(hideTimer)
  hideTimer = setTimeout(() => {
    visible.value = false
    positioned.value = false
    activeTarget = null
  }, HOVER_CLOSE_DELAY)
}

function onMouseOver(e) {
  if (pinnedByClick.value) return
  const abbr = e.target?.closest?.('abbr.vpha-abbr')
  if (!abbr) return
  if (visible.value && activeTarget === abbr) {
    if (hideTimer) { clearTimeout(hideTimer); hideTimer = null }
    return
  }
  if (showTimer) clearTimeout(showTimer)
  showTimer = setTimeout(() => {
    showFor(abbr, false)
  }, HOVER_OPEN_DELAY)
}

function onMouseOut(e) {
  if (pinnedByClick.value) return
  const abbr = e.target?.closest?.('abbr.vpha-abbr')
  if (!abbr) return
  if (e.relatedTarget && abbr.contains(e.relatedTarget)) return
  if (showTimer) { clearTimeout(showTimer); showTimer = null }
  if (visible.value && activeTarget === abbr) {
    scheduleHide()
  }
}

function onFocusIn(e) {
  const abbr = e.target?.closest?.('abbr.vpha-abbr')
  if (abbr && abbr.matches(':focus-visible')) {
    showFor(abbr, false)
  }
}

function onFocusOut(e) {
  if (pinnedByClick.value) return
  const abbr = e.target?.closest?.('abbr.vpha-abbr')
  if (abbr) {
    scheduleHide()
  }
}

function onClick(e) {
  const abbr = e.target?.closest?.('abbr.vpha-abbr')
  if (abbr) {
    if (visible.value && activeTarget === abbr) {
      if (pinnedByClick.value) {
        closeTooltip()
      } else {
        clearTimers()
        pinnedByClick.value = true
      }
    } else {
      showFor(abbr, true)
    }
    return
  }
  if (!e.target?.closest?.('.vpha-tooltip-box')) {
    closeTooltip()
  }
}

function onKeyDown(e) {
  if (e.key === 'Escape' && visible.value) {
    closeTooltip()
  }
}

function onScrollOrResize() {
  if (visible.value) {
    closeTooltip()
  }
}

onMounted(() => {
  nextTick(decorateStaticDoc)
  document.addEventListener('mouseover', onMouseOver)
  document.addEventListener('mouseout', onMouseOut)
  document.addEventListener('focusin', onFocusIn)
  document.addEventListener('focusout', onFocusOut)
  document.addEventListener('click', onClick)
  document.addEventListener('keydown', onKeyDown)
  window.addEventListener('scroll', onScrollOrResize, { passive: true })
  window.addEventListener('resize', onScrollOrResize, { passive: true })
})

onBeforeUnmount(() => {
  clearTimers()
  document.removeEventListener('mouseover', onMouseOver)
  document.removeEventListener('mouseout', onMouseOut)
  document.removeEventListener('focusin', onFocusIn)
  document.removeEventListener('focusout', onFocusOut)
  document.removeEventListener('click', onClick)
  document.removeEventListener('keydown', onKeyDown)
  window.removeEventListener('scroll', onScrollOrResize)
  window.removeEventListener('resize', onScrollOrResize)
})

watch(() => route.path, () => {
  closeTooltip()
  nextTick(() => setTimeout(decorateStaticDoc, 60))
})
</script>

<template>
  <Teleport to="body">
    <div
      v-if="visible"
      ref="tooltipRef"
      class="vpha-tooltip-box"
      :class="{ 'is-pinned': pinnedByClick }"
      role="tooltip"
      :style="{
        top: pos.top + 'px',
        left: pos.left + 'px',
        opacity: positioned ? 1 : 0
      }"
    >
      <div class="vpha-tooltip-head">
        <span class="vpha-tooltip-code">{{ currentKey }}</span>
        <span class="vpha-tooltip-full">{{ currentInfo.full }}</span>
        <button
          v-if="pinnedByClick"
          type="button"
          class="vpha-tooltip-close"
          aria-label="Đóng"
          @click.stop="closeTooltip"
        >×</button>
      </div>
      <div class="vpha-tooltip-body">{{ currentInfo.meaning }}</div>
    </div>
  </Teleport>
</template>
