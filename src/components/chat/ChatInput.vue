<template>
  <div class="border-t border-dark-border bg-dark-bg p-4">
    <!-- 模型选择 -->
    <div class="flex items-center gap-2 mb-3">
      <n-select v-model:value="selectedModel" :options="modelOptions"
        size="small" style="width: 180px"
        :consistent-menu-width="false" />
      <span class="text-xs text-slate-500">按 Enter 发送，Shift+Enter 换行</span>
    </div>

    <!-- 输入区域 -->
    <div class="flex gap-2 items-end">
      <n-input
        v-model:value="inputText"
        type="textarea"
        :autosize="{ minRows: 1, maxRows: 6 }"
        placeholder="输入消息..."
        :disabled="chatStore.loading"
        @keydown="handleKeydown"
        class="flex-1 rounded-xl text-sm"
      />
      <n-button
        type="primary"
        :loading="chatStore.loading"
        :disabled="!inputText.trim()"
        @click="handleSend"
        class="h-10 w-10 rounded-xl shrink-0"
        circle>
        <template #icon>
          <n-icon><SendOutline /></n-icon>
        </template>
      </n-button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { SendOutline } from '@vicons/ionicons5'
import { useChatStore } from '@/stores/chat'

const chatStore    = useChatStore()
const inputText    = ref('')
const selectedModel = ref('deepseek-chat')

const modelOptions = [
  { label: 'DeepSeek Chat',   value: 'deepseek-chat' },
  { label: 'DeepSeek R1',     value: 'deepseek-r1' },
  { label: 'GPT-4o',          value: 'gpt-4o' },
  { label: 'GPT-4o Mini',     value: 'gpt-4o-mini' },
  { label: '豆包 Pro',         value: 'doubao-pro' },
]

async function handleSend() {
  const text = inputText.value.trim()
  if (!text || chatStore.loading) return
  inputText.value = ''
  await chatStore.sendMessage(selectedModel.value, text)
}

// Enter 发送，Shift+Enter 换行
function handleKeydown(e) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault()
    handleSend()
  }
}
</script>
