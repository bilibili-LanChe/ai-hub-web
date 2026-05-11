<template>
  <!-- 侧边栏宽 270px，纯深灰背景 -->
  <div class="flex flex-col h-full bg-[#111111] border-r border-[#1e1e1e] shrink-0 select-none"
    style="width: 270px;">

    <!-- ===== 厂商 / 模型 / 会话三级列表 ===== -->
    <div class="flex-1 overflow-y-auto py-3 space-y-1
                scrollbar-thin scrollbar-thumb-[#2a2a2a] scrollbar-track-transparent">

      <div v-for="provider in providers" :key="provider.id">

        <!-- 厂商行：高 48px -->
        <div
          @click="toggleProvider(provider.id)"
          class="flex items-center gap-3 px-4 py-3 cursor-pointer
                 hover:bg-[#1a1a1a] transition-colors duration-150">
          <!-- 厂商彩色圆形 logo，32px -->
          <div class="w-8 h-8 rounded-full flex items-center justify-center
                      shrink-0 text-[11px] font-bold text-white"
            :style="{ background: provider.color }">
            {{ providerInitial(provider.id) }}
          </div>
          <span class="flex-1 text-[15px] font-semibold text-[#e8e8e8]">{{ provider.name }}</span>
          <n-icon size="14"
            :class="['text-[#555] transition-transform duration-200',
                     expandedProviders.has(provider.id) ? 'rotate-90' : '']">
            <ChevronForwardOutline />
          </n-icon>
        </div>

        <!-- 厂商展开：模型列表 -->
        <div v-if="expandedProviders.has(provider.id)">
          <div v-for="model in provider.models" :key="model.id">

            <!-- 模型行：高 44px，有独立卡片背景 -->
            <div
              @click="toggleModel(model.id)"
              class="flex items-center gap-3 mx-3 px-3 py-2.5 rounded-xl cursor-pointer
                     bg-[#191919] border border-[#232323] mb-1.5
                     hover:bg-[#1f1f1f] hover:border-[#2e2e2e] transition-all duration-150">
              <!-- 模型彩色小图标 -->
              <div class="w-6 h-6 rounded-lg flex items-center justify-center
                          shrink-0 text-[11px] font-bold"
                :style="{ background: provider.color + '22', color: provider.color }">
                ✦
              </div>
              <span class="flex-1 text-[13px] font-medium text-[#ccc]">{{ model.name }}</span>
              <n-icon size="12"
                :class="['text-[#555] transition-transform duration-200',
                         expandedModels.has(model.id) ? 'rotate-90' : '']">
                <ChevronForwardOutline />
              </n-icon>
            </div>

            <!-- 模型展开：历史会话 + 新建对话 -->
            <div v-if="expandedModels.has(model.id)" class="mx-3 mb-2">

              <!-- 历史会话 -->
              <div
                v-for="conv in convsByModel(model.id)" :key="conv.id"
                @click="handleSwitchConv(conv.id)"
                :class="['group/conv flex items-center gap-2.5 px-3 py-2 rounded-xl cursor-pointer mb-0.5 transition-all duration-150',
                         chatStore.currentId === conv.id
                           ? 'bg-teal/15 border border-teal/30'
                           : 'hover:bg-[#1a1a1a] border border-transparent']">
                <n-icon size="12"
                  :class="['shrink-0', chatStore.currentId === conv.id ? 'text-teal' : 'text-[#555]']">
                  <ChatbubbleOutline />
                </n-icon>
                <span :class="['flex-1 text-[12.5px] truncate',
                               chatStore.currentId === conv.id ? 'text-teal' : 'text-[#888]']">
                  {{ conv.title }}
                </span>
                <n-icon size="11"
                  @click.stop="handleDelete(conv.id)"
                  class="shrink-0 opacity-0 group-hover/conv:opacity-60
                         hover:!opacity-100 hover:text-red-400 transition-all text-[#555]">
                  <TrashOutline />
                </n-icon>
              </div>

              <!-- + 新建对话 -->
              <div
                @click="handleNewChat(model.id)"
                class="flex items-center gap-2.5 px-3 py-1.5 rounded-xl cursor-pointer
                       text-[#555] hover:text-[#888] hover:bg-[#1a1a1a] transition-all duration-150">
                <n-icon size="12"><AddOutline /></n-icon>
                <span class="text-[12px]">新建对话</span>
              </div>

            </div>
          </div>
        </div>

        <!-- 厂商间分隔 -->
        <div class="mx-4 border-b border-[#1e1e1e] my-1" />

      </div>
    </div>

    <!-- ===== 底部功能链接 ===== -->
    <div class="border-t border-[#1e1e1e] px-2 py-2">
      <div class="flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer
                  text-[#888] hover:bg-[#1a1a1a] hover:text-[#bbb] transition-all duration-150">
        <n-icon size="16"><PricetagOutline /></n-icon>
        <span class="text-[13px]">模型定价</span>
      </div>
      <div class="flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer
                  text-[#888] hover:bg-[#1a1a1a] hover:text-[#bbb] transition-all duration-150">
        <n-icon size="16"><CardOutline /></n-icon>
        <span class="text-[13px]">充值中心</span>
      </div>
    </div>

    <!-- ===== 用户信息 ===== -->
    <div class="border-t border-[#1e1e1e] px-4 py-3">
      <div class="flex items-center gap-3">
        <!-- 头像 -->
        <div class="w-9 h-9 rounded-full bg-gradient-to-br from-primary to-purple-500
                    flex items-center justify-center text-white text-sm font-bold shrink-0">
          {{ authStore.username.charAt(0).toUpperCase() }}
        </div>
        <div class="flex-1 min-w-0">
          <div class="text-[13px] font-semibold text-[#ddd] truncate">{{ authStore.username }}</div>
          <div class="text-[11px] text-[#555] truncate">{{ authStore.email || 'pro@example.com' }}</div>
        </div>
        <n-icon size="16"
          class="text-[#555] hover:text-red-400 cursor-pointer transition-colors shrink-0"
          @click="handleLogout">
          <LogOutOutline />
        </n-icon>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useMessage } from 'naive-ui'
import {
  AddOutline, ChatbubbleOutline, TrashOutline, LogOutOutline,
  ChevronForwardOutline, PricetagOutline, CardOutline
} from '@vicons/ionicons5'
import { useChatStore } from '@/stores/chat'
import { useAuthStore } from '@/stores/auth'
import { useRouter } from 'vue-router'
import { providers } from '@/config/providers'

const chatStore = useChatStore()
const authStore = useAuthStore()
const router    = useRouter()
const message   = useMessage()

// 默认展开 openai + deepseek；默认展开 gpt-4o + deepseek-chat
const expandedProviders = ref(new Set(['openai', 'deepseek']))
const expandedModels    = ref(new Set(['gpt-4o', 'deepseek-chat']))

function toggleProvider(id) {
  const s = new Set(expandedProviders.value)
  s.has(id) ? s.delete(id) : s.add(id)
  expandedProviders.value = s
}

function toggleModel(id) {
  const s = new Set(expandedModels.value)
  s.has(id) ? s.delete(id) : s.add(id)
  expandedModels.value = s
}

function convsByModel(modelId) {
  return chatStore.conversationsByModel[modelId] || []
}

function handleNewChat(modelId) {
  chatStore.selectModel(modelId)
}

async function handleSwitchConv(id) {
  await chatStore.switchConversation(id)
}

async function handleDelete(id) {
  await chatStore.deleteConversation(id)
  message.success('已删除')
}

function handleLogout() {
  authStore.logout()
  router.push('/login')
}

function providerInitial(id) {
  const map = { openai: 'G', anthropic: 'C', deepseek: 'D', bytedance: '豆', google: 'G' }
  return map[id] || '?'
}
</script>
