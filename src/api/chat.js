import request from './request'
import { useAuthStore } from '@/stores/auth'

export const chatApi = {
  // 获取会话列表
  getConversations: () => request.get('/conversations'),

  // 获取会话详情（含消息）
  getConversation: id => request.get(`/conversations/${id}`),

  // 删除会话
  deleteConversation: id => request.delete(`/conversations/${id}`),

  // 普通对话
  chat: data => request.post('/chat', data),

  // 流式对话：返回原生 fetch，方便读取 SSE
  chatStream(data) {
    const auth = useAuthStore()
    return fetch('/api/chat/stream', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${auth.token}`
      },
      body: JSON.stringify(data)
    })
  }
}
