<template>
  <div class="flex flex-col h-full bg-dark-sidebar border-r border-dark-border w-64 shrink-0">

    <!-- 顶部 Logo + 新建按钮 -->
    <div class="p-4 border-b border-dark-border">
      <div class="flex items-center gap-2 mb-4">
        <div class="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center border border-primary/30">
          <span class="text-sm">✦</span>
        </div>
        <span class="font-bold text-white tracking-wide">AI Hub</span>
      </div>
      <button @click="emit('newChat')"
        class="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl
               border border-dark-border text-slate-300 text-sm
               hover:bg-dark-hover hover:border-primary/50 hover:text-white
               transition-all duration-200 group">
        <n-icon size="16" class="group-hover:text-primary transition-colors">
          <AddOutline />
        </n-icon>
        新建对话
      </button>
    </div>

    <!-- 会话列表 -->
    <div class="flex-1 overflow-y-auto p-2 space-y-1">
      <div v-if="chatStore.conversations.length === 0"
        class="text-center text-slate-500 text-sm mt-8 px-4">
        暂无对话记录
      </div>

      <div v-for="conv in chatStore.conversations" :key="conv.id"
        @click="chatStore.switchConversation(conv.id)"
        :class="['group flex items-center gap-2 px-3 py-2.5 rounded-xl cursor-pointer transition-all duration-200',
                 chatStore.currentId === conv.id
                   ? 'bg-primary/20 border border-primary/40 text-white'
                   : 'text-slate-400 hover:bg-dark-hover hover:text-white border border-transparent']">
        <!-- 会话图标 -->
        <n-icon size="14" class="shrink-0 opacity-60">
          <ChatbubbleOutline />
        </n-icon>
        <!-- 会话标题 -->
        <span class="flex-1 text-sm truncate">{{ conv.title }}</span>
        <!-- 删除按钮，hover 时显示 -->
        <n-icon size="14"
          @click.stop="handleDelete(conv.id)"
          class="shrink-0 opacity-0 group-hover:opacity-60 hover:!opacity-100
                 hover:text-red-400 transition-all">
          <TrashOutline />
        </n-icon>
      </div>
    </div>

    <!-- 底部用户信息 -->
    <div class="p-4 border-t border-dark-border">
      <div class="flex items-center gap-3">
        <div class="w-8 h-8 bg-gradient-to-br from-primary to-purple-500
                    rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0">
          {{ authStore.username.charAt(0).toUpperCase() }}
        </div>
        <span class="flex-1 text-sm text-slate-300 truncate">{{ authStore.username }}</span>
        <n-icon size="16" class="text-slate-500 hover:text-red-400 cursor-pointer transition-colors"
          @click="handleLogout">
          <LogOutOutline />
        </n-icon>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useMessage } from 'naive-ui'
import { AddOutline, ChatbubbleOutline, TrashOutline, LogOutOutline } from '@vicons/ionicons5'
import { useChatStore } from '@/stores/chat'
import { useAuthStore } from '@/stores/auth'
import { useRouter } from 'vue-router'

const emit      = defineEmits(['newChat'])
const chatStore = useChatStore()
const authStore = useAuthStore()
const router    = useRouter()
const message   = useMessage()

async function handleDelete(id) {
  await chatStore.deleteConversation(id)
  message.success('已删除')
}

function handleLogout() {
  authStore.logout()
  router.push('/login')
}
</script>
