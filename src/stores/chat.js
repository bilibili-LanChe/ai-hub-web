import { defineStore } from 'pinia'
import { ref } from 'vue'
import { chatApi } from '@/api/chat'

export const useChatStore = defineStore('chat', () => {
  const conversations     = ref([])   // 侧边栏会话列表
  const currentId         = ref(null) // 当前激活的会话 ID
  const messages          = ref([])   // 当前会话的消息列表
  const loading           = ref(false)
  const streamingContent  = ref('')   // 流式输出中的临时内容

  // 加载会话列表
  async function loadConversations() {
    const res = await chatApi.getConversations()
    if (res.code === 200) conversations.value = res.data
  }

  // 切换会话，加载消息记录
  async function switchConversation(id) {
    currentId.value = id
    streamingContent.value = ''
    const res = await chatApi.getConversation(id)
    if (res.code === 200) {
      messages.value = res.data.messages || []
    }
  }

  // 删除会话
  async function deleteConversation(id) {
    await chatApi.deleteConversation(id)
    conversations.value = conversations.value.filter(c => c.id !== id)
    if (currentId.value === id) {
      currentId.value = null
      messages.value = []
    }
  }

  // 发送消息（流式）
  async function sendMessage(model, content) {
    if (loading.value) return

    // 立即渲染用户消息
    messages.value.push({ role: 'user', content })
    loading.value = true
    streamingContent.value = ''

    try {
      const response = await chatApi.chatStream({
        model,
        content,
        conversationId: currentId.value,
        stream: true
      })

      const reader = response.body.getReader()
      const decoder = new TextDecoder()

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        const text = decoder.decode(value)
        const lines = text.split('\n').filter(l => l.trim())

        for (const line of lines) {
          if (line === 'data: [DONE]') break
          if (line.startsWith('data: ')) {
            try {
              const json = JSON.parse(line.slice(6))
              if (json.content) streamingContent.value += json.content
            } catch {}
          }
        }
      }

      // 流结束，将完整内容加入消息列表
      if (streamingContent.value) {
        messages.value.push({ role: 'assistant', content: streamingContent.value })

        // 如果是新会话，刷新侧边栏
        if (!currentId.value) await loadConversations()
      }
    } finally {
      loading.value = false
      streamingContent.value = ''
    }
  }

  return {
    conversations, currentId, messages,
    loading, streamingContent,
    loadConversations, switchConversation, deleteConversation, sendMessage
  }
})
