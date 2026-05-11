<template>
  <div class="px-6 pb-5 pt-3">
    <!-- 输入框容器：圆角大框 -->
    <div class="flex items-end gap-3 bg-[#1a1a1a] border border-[#2a2a2a]
                rounded-2xl px-4 py-3.5 hover:border-[#333] transition-colors">

      <!-- 左：附件 + 图片图标 -->
      <div class="flex items-center gap-0.5 shrink-0 mb-0.5">
        <button class="w-8 h-8 flex items-center justify-center rounded-lg
                       text-[#555] hover:text-[#999] hover:bg-[#252525] transition-colors">
          <n-icon size="17"><AttachOutline /></n-icon>
        </button>
        <button class="w-8 h-8 flex items-center justify-center rounded-lg
                       text-[#555] hover:text-[#999] hover:bg-[#252525] transition-colors">
          <n-icon size="17"><ImageOutline /></n-icon>
        </button>
      </div>

      <!-- 中：文本输入 -->
      <textarea
        ref="textareaRef"
        v-model="inputText"
        :placeholder="`发送消息给 ${currentModelName}...`"
        :disabled="chatStore.loading"
        rows="1"
        @keydown="handleKeydown"
        @input="autoResize"
        class="flex-1 bg-transparent resize-none outline-none text-[14px]
               text-[#ddd] placeholder-[#444] leading-relaxed
               min-h-[24px] max-h-[160px] py-0"
      />

      <!-- 右：语音 + 发送 -->
      <div class="flex items-center gap-2 shrink-0 mb-0.5">
        <button class="w-8 h-8 flex items-center justify-center rounded-lg
                       text-[#555] hover:text-[#999] hover:bg-[#252525] transition-colors">
          <n-icon size="17"><MicOutline /></n-icon>
        </button>
        <!-- 发送按钮：有内容时紫色，否则深灰 -->
        <button
          @click="handleSend"
          :disabled="!inputText.trim() || chatStore.loading"
          :class="['w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200',
                   inputText.trim() && !chatStore.loading
                     ? 'bg-primary hover:bg-primary/85 text-white shadow-lg shadow-primary/25'
                     : 'bg-[#252525] text-[#555] cursor-not-allowed']">
          <n-icon size="15"><ArrowUpOutline /></n-icon>
        </button>
      </div>
    </div>

    <!-- 底部免责说明 -->
    <p class="text-center text-[11.5px] text-[#3a3a3a] mt-2.5">
      AI 可能会犯错，请核实重要信息。
    </p>
  </div>
</template>

<script setup>
import { ref, computed, nextTick } from 'vue'
import { AttachOutline, ImageOutline, MicOutline, ArrowUpOutline } from '@vicons/ionicons5'
import { useChatStore } from '@/stores/chat'
import { findModel } from '@/config/providers'

const chatStore   = useChatStore()
const inputText   = ref('')
const textareaRef = ref(null)

const currentModelName = computed(() => {
  const m = findModel(chatStore.selectedModel)
  return m ? m.name : chatStore.selectedModel
})

async function handleSend() {
  const text = inputText.value.trim()
  if (!text || chatStore.loading) return
  inputText.value = ''
  await nextTick()
  resetResize()
  await chatStore.sendMessage(chatStore.selectedModel, text)
}

function handleKeydown(e) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault()
    handleSend()
  }
}

function autoResize() {
  const el = textareaRef.value
  if (!el) return
  el.style.height = 'auto'
  el.style.height = Math.min(el.scrollHeight, 160) + 'px'
}

function resetResize() {
  const el = textareaRef.value
  if (el) el.style.height = 'auto'
}
</script>
