<script setup>
import { ref, onMounted, onBeforeUnmount, watch, nextTick } from 'vue'
import { useRoute } from 'vitepress'
import { ACRONYM_MAP, ACRONYM_REGEX } from '../acronyms.js'

const route = useRoute()

const visible = ref(false)
const currentKey = ref('')
const currentInfo = ref({ full: '', meaning: '' })
const pos = ref({ top: 0, left: 0 })
const pinnedByClick = ref(false)

let activeTarget = null
let hideTimer = null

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

function positionTooltip(target) {
  const rect = target.getBoundingClientRect()
  const tipW = Math.min(340, window.innerWidth - 24)
  const estH = 110
  let left = rect.left + rect.width / 2 - tipW / 2
  left = Math.max(12, Math.min(left, window.innerWidth - tipW - 12))
  let top = rect.top - estH - 10
  if (top < 12) {
    top = rect.bottom + 10
  }
  pos.value = { top: Math.round(top), left: Math.round(left) }
}

function showFor(target, clicked = false) {
  const key = target?.dataset?.acr
  if (!key || !ACRONYM_MAP[key]) return
  if (hideTimer) { clearTimeout(hideTimer); hideTimer = null }
  activeTarget = target
  currentKey.value = key
  currentInfo.value = ACRONYM_MAP[key]
  pinnedByClick.value = clicked
  positionTooltip(target)
  visible.value = true
}

function scheduleHide() {
  if (pinnedByClick.value) return
  if (hideTimer) clearTimeout(hideTimer)
  hideTimer = setTimeout(() => {
    visible.value = false
    activeTarget = null
  }, 140)
}

function onMouseOver(e) {
  const abbr = e.target?.closest?.('abbr.vpha-abbr')
  if (abbr) {
    showFor(abbr, false)
  }
}

function onMouseOut(e) {
  const abbr = e.target?.closest?.('abbr.vpha-abbr')
  if (abbr) {
    scheduleHide()
  }
}

function onFocusIn(e) {
  const abbr = e.target?.closest?.('abbr.vpha-abbr')
  if (abbr) {
    showFor(abbr, false)
  }
}

function onFocusOut(e) {
  const abbr = e.target?.closest?.('abbr.vpha-abbr')
  if (abbr) {
    scheduleHide()
  }
}

function onClick(e) {
  const abbr = e.target?.closest?.('abbr.vpha-abbr')
  if (abbr) {
    if (visible.value && activeTarget === abbr && pinnedByClick.value) {
      visible.value = false
      pinnedByClick.value = false
      activeTarget = null
    } else {
      showFor(abbr, true)
    }
    return
  }
  if (!e.target?.closest?.('.vpha-tooltip-box')) {
    visible.value = false
    pinnedByClick.value = false
    activeTarget = null
  }
}

function onScrollOrResize() {
  if (visible.value) {
    visible.value = false
    pinnedByClick.value = false
    activeTarget = null
  }
}

onMounted(() => {
  nextTick(decorateStaticDoc)
  document.addEventListener('mouseover', onMouseOver)
  document.addEventListener('mouseout', onMouseOut)
  document.addEventListener('focusin', onFocusIn)
  document.addEventListener('focusout', onFocusOut)
  document.addEventListener('click', onClick)
  window.addEventListener('scroll', onScrollOrResize, { passive: true })
  window.addEventListener('resize', onScrollOrResize, { passive: true })
})

onBeforeUnmount(() => {
  document.removeEventListener('mouseover', onMouseOver)
  document.removeEventListener('mouseout', onMouseOut)
  document.removeEventListener('focusin', onFocusIn)
  document.removeEventListener('focusout', onFocusOut)
  document.removeEventListener('click', onClick)
  window.removeEventListener('scroll', onScrollOrResize)
  window.removeEventListener('resize', onScrollOrResize)
})

watch(() => route.path, () => {
  visible.value = false
  pinnedByClick.value = false
  activeTarget = null
  nextTick(() => setTimeout(decorateStaticDoc, 60))
})
</script>

<template>
  <Teleport to="body">
    <div
      v-if="visible"
      class="vpha-tooltip-box"
      role="tooltip"
      :style="{ top: pos.top + 'px', left: pos.left + 'px' }"
      @mouseenter="hideTimer && clearTimeout(hideTimer)"
      @mouseleave="scheduleHide"
    >
      <div class="vpha-tooltip-head">
        <span class="vpha-tooltip-code">{{ currentKey }}</span>
        <span class="vpha-tooltip-full">{{ currentInfo.full }}</span>
      </div>
      <div class="vpha-tooltip-body">{{ currentInfo.meaning }}</div>
    </div>
  </Teleport>
</template>
