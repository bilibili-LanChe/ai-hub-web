<template>
  <div class="flex h-screen bg-[#111111] overflow-hidden">

    <!-- 侧边栏 -->
    <Sidebar />

    <!-- 主区域 -->
    <div class="flex flex-col flex-1 min-w-0">

      <!-- ===== 顶部模型信息栏 ===== -->
      <div class="flex items-center gap-3 px-6 py-3.5 border-b border-[#1e1e1e] shrink-0">
        <!-- 模型彩色 logo -->
        <div class="w-9 h-9 rounded-full flex items-center justify-center
                    text-[12px] font-bold text-white shrink-0"
          :style="{ background: currentProvider?.color || '#7c6af7' }">
          {{ providerInitial(currentProvider?.id) }}
        </div>
        <div>
          <div class="text-[15px] font-semibold text-white leading-tight">{{ currentModelName }}</div>
          <div class="text-[12px] text-[#555] leading-tight mt-0.5">
            由 {{ currentProvider?.provider || '–' }} 提供支持
          </div>
        </div>
        <div class="flex-1" />
        <!-- 三点菜单 -->
        <button class="w-8 h-8 flex items-center justify-center rounded-lg
                       text-[#555] hover:text-[#aaa] hover:bg-[#1a1a1a] transition-colors">
          <n-icon size="20"><EllipsisHorizontalOutline /></n-icon>
        </button>
      </div>

      <!-- ===== 空状态 ===== -->
      <div v-if="!chatStore.currentId && chatStore.messages.length === 0"
        class="flex-1 flex flex-col items-center justify-center text-center px-8">
        <div class="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5 text-2xl"
          :style="{ background: (currentProvider?.color || '#7c6af7') + '20',
                    border: '1px solid ' + (currentProvider?.color || '#7c6af7') + '35' }">
          ✦
        </div>
        <h2 class="text-xl font-bold text-white mb-2">{{ currentModelName }}</h2>
        <p class="text-[#555] text-[13px] mb-8 max-w-sm">
          由 {{ currentProvider?.provider || 'AI' }} 提供支持，选择下方提示开始对话
        </p>
        <div class="grid grid-cols-2 gap-3 max-w-md">
          <button v-for="prompt in quickPrompts" :key="prompt.text"
            @click="usePrompt(prompt.text)"
            class="text-left p-3.5 rounded-xl bg-[#1a1a1a] border border-[#252525]
                   hover:border-[#333] hover:bg-[#1f1f1f] transition-all duration-200">
            <div class="text-lg mb-1">{{ prompt.icon }}</div>
            <div class="text-[12.5px] text-[#888] hover:text-[#bbb]">{{ prompt.text }}</div>
          </button>
        </div>
      </div>

      <!-- ===== 消息区域 ===== -->
      <div v-else ref="messageContainer"
        class="flex-1 overflow-y-auto py-6">
        <div class="max-w-3xl mx-auto">
          <MessageItem v-for="(msg, i) in chatStore.messages" :key="i" :message="msg" />
          <MessageItem v-if="chatStore.streamingContent"
            :message="{ role: 'assistant', content: chatStore.streamingContent }"
            :streaming="true" />
          <!-- 等待点 -->
          <div v-if="chatStore.loading && !chatStore.streamingContent"
            class="flex items-start gap-3 mb-6 px-2">
            <div class="w-9 h-9 rounded-full bg-[#222] border border-[#333]
                        flex items-center justify-center text-sm shrink-0">✦</div>
            <div class="flex gap-1.5 items-center mt-3">
              <span v-for="i in 3" :key="i"
                :style="{ animationDelay: `${i * 0.15}s` }"
                class="w-2 h-2 bg-primary/60 rounded-full animate-bounce" />
            </div>
          </div>
        </div>
      </div>

      <!-- ===== 输入框 ===== -->
      <ChatInput />

    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, nextTick, onMounted } from 'vue'
import { EllipsisHorizontalOutline } from '@vicons/ionicons5'
import Sidebar     from '@/components/layout/Sidebar.vue'
import MessageItem from '@/components/chat/MessageItem.vue'
import ChatInput   from '@/components/chat/ChatInput.vue'
import { useChatStore } from '@/stores/chat'
import { findProvider, findModel } from '@/config/providers'

const chatStore        = useChatStore()
const messageContainer = ref(null)

onMounted(() => chatStore.loadConversations())

const currentProvider  = computed(() => findProvider(chatStore.selectedModel))
const currentModelName = computed(() => findModel(chatStore.selectedModel)?.name || chatStore.selectedModel)

watch(
  [() => chatStore.messages.length, () => chatStore.streamingContent],
  () => nextTick(() => {
    if (messageContainer.value)
      messageContainer.value.scrollTop = messageContainer.value.scrollHeight
  })
)

const quickPrompts = [
  { icon: '💡', text: '帮我写一段 Python 爬虫代码' },
  { icon: '✍️', text: '帮我润色这段文字' },
  { icon: '🔍', text: '解释一下量子计算的原理' },
  { icon: '🎨', text: '给我一些网页设计灵感' },
]

function usePrompt(text) {
  chatStore.sendMessage(chatStore.selectedModel, text)
}

function providerInitial(id) {
  const map = { openai: 'G', anthropic: 'C', deepseek: 'D', bytedance: '豆', google: 'G' }
  return map[id] || '✦'
}
</script>
