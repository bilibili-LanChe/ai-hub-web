<template>
  <div :class="['flex gap-3 mb-6', isUser ? 'flex-row-reverse' : 'flex-row']">

    <!-- 头像 -->
    <div :class="['w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-sm font-bold',
                  isUser
                    ? 'bg-gradient-to-br from-primary to-purple-500 text-white'
                    : 'bg-dark-card border border-dark-border text-slate-300']">
      {{ isUser ? authStore.username.charAt(0).toUpperCase() : '✦' }}
    </div>

    <!-- 气泡 -->
    <div :class="['max-w-[75%] rounded-2xl px-4 py-3 text-sm leading-relaxed',
                  isUser
                    ? 'bg-primary text-white rounded-tr-sm'
                    : 'bg-dark-card border border-dark-border text-slate-200 rounded-tl-sm',
                  streaming && !isUser ? 'cursor-blink' : '']">
      <!-- 用户消息：纯文本 -->
      <div v-if="isUser" class="whitespace-pre-wrap break-words">{{ message.content }}</div>
      <!-- AI 消息：渲染 Markdown -->
      <div v-else class="markdown-body" v-html="renderedContent" />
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
  message:   { type: Object, required: true },
  streaming: { type: Boolean, default: false }
})

const authStore = useAuthStore()
const isUser    = computed(() => props.message.role === 'user')

// 配置 marked：启用代码高亮
marked.setOptions({
  highlight: (code, lang) => {
    const language = hljs.getLanguage(lang) ? lang : 'plaintext'
    return hljs.highlight(code, { language }).value
  },
  langPrefix: 'hljs language-',
  breaks: true
})

const renderedContent = computed(() => {
  if (!props.message.content) return ''
  return marked.parse(props.message.content)
})
</script>
