<template>
  <!-- AI 消息：左对齐 -->
  <div v-if="!isUser" class="flex items-start gap-3 mb-6 px-2">
    <div class="w-9 h-9 rounded-full bg-[#222] border border-[#333] flex items-center justify-center text-[15px] shrink-0 mt-0.5">
      ✦
    </div>
    <div class="flex-1 min-w-0">
      <div :class="aiCardClass">
        <div class="markdown-body" v-html="renderedContent" />
      </div>
      <span v-if="timestamp" class="ml-1 mt-1.5 block text-[11px] text-[#555]">{{ timestamp }}</span>
    </div>
  </div>

  <!-- 用户消息：右对齐 -->
  <div v-else class="flex items-end justify-end gap-3 mb-6 px-2">
    <div class="flex flex-col items-end">
      <div class="bg-[#5b4ef8] text-white rounded-2xl rounded-br-sm px-5 py-3.5 text-[14px] leading-relaxed whitespace-pre-wrap break-words max-w-[75%]">
        {{ message.content }}
      </div>
      <span v-if="timestamp" class="mr-1 mt-1.5 text-[11px] text-[#555]">{{ timestamp }}</span>
    </div>
    <div class="w-9 h-9 rounded-full bg-gradient-to-br from-primary to-purple-500 flex items-center justify-center text-white text-sm font-bold shrink-0">
      {{ authStore.username.charAt(0).toUpperCase() }}
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { marked } from 'marked'
import hljs from 'highlight.js'
import 'highlight.js/styles/github-dark.css'
import { useAuthStore } from '@/stores/auth'

const props = defineProps({
  message:   { type: Object,  required: true },
  streaming: { type: Boolean, default: false },
})

const authStore = useAuthStore()
const isUser    = computed(() => props.message.role === 'user')

const aiCardClass = computed(() => {
  const base = 'bg-[#1c1c1c] border border-[#272727] rounded-2xl rounded-tl-sm px-5 py-4 text-[14px] leading-relaxed text-[#ddd] max-w-[85%]'
  return props.streaming ? base + ' cursor-blink' : base
})

const timestamp = computed(() => {
  const t = props.message.createdAt
  if (!t) return null
  return new Date(t).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
})

marked.setOptions({
  highlight: (code, lang) => {
    const language = hljs.getLanguage(lang) ? lang : 'plaintext'
    return hljs.highlight(code, { language }).value
  },
  langPrefix: 'hljs language-',
  breaks: true,
})

const renderedContent = computed(() => {
  if (!props.message.content) return ''
  return marked.parse(props.message.content)
})
</script>
