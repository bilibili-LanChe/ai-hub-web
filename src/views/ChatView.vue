<template>
  <div class="flex h-screen bg-dark-bg overflow-hidden">

    <!-- 侧边栏 -->
    <Sidebar @new-chat="handleNewChat" />

    <!-- 主区域 -->
    <div class="flex flex-col flex-1 min-w-0">

      <!-- 空状态：未选择会话 -->
      <div v-if="!chatStore.currentId && chatStore.messages.length === 0"
        class="flex-1 flex flex-col items-center justify-center text-center px-8">
        <!-- 背景光晕 -->
        <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                    w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />
        <div class="relative z-10">
          <div class="w-20 h-20 bg-primary/15 rounded-3xl flex items-center justify-center
                      border border-primary/25 mx-auto mb-6 shadow-lg shadow-primary/10">
            <span class="text-4xl">✦</span>
          </div>
          <h2 class="text-2xl font-bold text-white mb-3">你好，我是 AI Hub</h2>
          <p class="text-slate-400 text-sm mb-8 max-w-sm">
            集成 GPT-4o、DeepSeek、豆包等多款顶尖大模型，选择下方模型开始对话
          </p>
          <!-- 快捷提示词 -->
          <div class="grid grid-cols-2 gap-3 max-w-md">
            <button v-for="prompt in quickPrompts" :key="prompt.text"
              @click="usePrompt(prompt.text)"
              class="text-left p-3 rounded-xl bg-dark-card border border-dark-border
                     hover:border-primary/50 hover:bg-dark-hover transition-all duration-200 group">
              <div class="text-lg mb-1">{{ prompt.icon }}</div>
              <div class="text-xs text-slate-300 group-hover:text-white transition-colors">
                {{ prompt.text }}
              </div>
            </button>
          </div>
        </div>
      </div>

      <!-- 消息区域 -->
      <div v-else ref="messageContainer"
        class="flex-1 overflow-y-auto px-4 py-6 space-y-2">
        <div class="max-w-3xl mx-auto">
          <!-- 历史消息 -->
          <MessageItem v-for="(msg, i) in chatStore.messages" :key="i" :message="msg" />
          <!-- 流式输出中的消息 -->
          <MessageItem v-if="chatStore.streamingContent"
            :message="{ role: 'assistant', content: chatStore.streamingContent }"
            :streaming="true" />
          <!-- 加载占位 -->
          <div v-if="chatStore.loading && !chatStore.streamingContent"
            class="flex gap-3 mb-6">
            <div class="w-8 h-8 rounded-full bg-dark-card border border-dark-border
                        flex items-center justify-center text-sm">✦</div>
            <div class="bg-dark-card border border-dark-border rounded-2xl rounded-tl-sm
                        px-4 py-3 flex gap-1.5 items-center">
              <span v-for="i in 3" :key="i"
                :style="{ animationDelay: `${i * 0.15}s` }"
                class="w-2 h-2 bg-primary/60 rounded-full animate-bounce" />
            </div>
          </div>
        </div>
      </div>

      <!-- 输入框 -->
      <ChatInput />
    </div>
  </div>
</template>

<script setup>
import { ref, watch, nextTick, onMounted } from 'vue'
import Sidebar     from '@/components/layout/Sidebar.vue'
import MessageItem from '@/components/chat/MessageItem.vue'
import ChatInput   from '@/components/chat/ChatInput.vue'
import { useChatStore } from '@/stores/chat'

const chatStore        = useChatStore()
const messageContainer = ref(null)

onMounted(() => chatStore.loadConversations())

// 消息更新时自动滚到底部
watch(
  [() => chatStore.messages.length, () => chatStore.streamingContent],
  () => nextTick(() => {
    if (messageContainer.value)
      messageContainer.value.scrollTop = messageContainer.value.scrollHeight
  })
)

function handleNewChat() {
  chatStore.currentId = null
  chatStore.messages  = []
}

// 快捷提示词
const quickPrompts = [
  { icon: '💡', text: '帮我写一段 Python 爬虫代码' },
  { icon: '✍️', text: '帮我润色这段文字' },
  { icon: '🔍', text: '解释一下量子计算的原理' },
  { icon: '🎨', text: '给我一些网页设计灵感' },
]

function usePrompt(text) {
  chatStore.sendMessage('deepseek-chat', text)
}
</script>
