<template>
  <div class="min-h-screen flex items-center justify-center bg-dark-bg">
    <!-- 背景光晕装饰 -->
    <div class="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96
                bg-primary/10 rounded-full blur-3xl pointer-events-none" />

    <div class="relative z-10 w-full max-w-md px-6">
      <!-- Logo -->
      <div class="text-center mb-8">
        <div class="inline-flex items-center justify-center w-16 h-16
                    bg-primary/20 rounded-2xl mb-4 border border-primary/30">
          <span class="text-3xl">✦</span>
        </div>
        <h1 class="text-3xl font-bold text-white tracking-tight">AI Hub</h1>
        <p class="text-slate-400 mt-2 text-sm">多模型 AI 聊天平台</p>
      </div>

      <!-- 卡片 -->
      <div class="bg-dark-card border border-dark-border rounded-2xl p-8 shadow-2xl">
        <!-- Tab 切换 -->
        <div class="flex rounded-xl bg-dark-bg p-1 mb-6">
          <button v-for="tab in tabs" :key="tab.key"
            @click="activeTab = tab.key"
            :class="['flex-1 py-2 text-sm font-medium rounded-lg transition-all duration-200',
                     activeTab === tab.key
                       ? 'bg-primary text-white shadow-lg shadow-primary/25'
                       : 'text-slate-400 hover:text-white']">
            {{ tab.label }}
          </button>
        </div>

        <!-- 登录表单 -->
        <n-form v-if="activeTab === 'login'" :model="loginForm" @keyup.enter="handleLogin">
          <n-form-item>
            <n-input v-model:value="loginForm.username" placeholder="用户名"
              size="large" :input-props="{ autocomplete: 'username' }"
              class="rounded-xl" />
          </n-form-item>
          <n-form-item>
            <n-input v-model:value="loginForm.password" type="password"
              placeholder="密码" size="large" show-password-on="click"
              :input-props="{ autocomplete: 'current-password' }" />
          </n-form-item>
          <n-button type="primary" size="large" block :loading="submitting"
            @click="handleLogin" class="rounded-xl mt-2">
            登录
          </n-button>
        </n-form>

        <!-- 注册表单 -->
        <n-form v-else :model="registerForm" @keyup.enter="handleRegister">
          <n-form-item>
            <n-input v-model:value="registerForm.username" placeholder="用户名（3-20位）"
              size="large" />
          </n-form-item>
          <n-form-item>
            <n-input v-model:value="registerForm.password" type="password"
              placeholder="密码（6-32位）" size="large" show-password-on="click" />
          </n-form-item>
          <n-form-item>
            <n-input v-model:value="registerForm.email" placeholder="邮箱（可选）"
              size="large" />
          </n-form-item>
          <n-button type="primary" size="large" block :loading="submitting"
            @click="handleRegister" class="rounded-xl mt-2">
            注册
          </n-button>
        </n-form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useMessage } from 'naive-ui'
import { authApi } from '@/api/auth'
import { useAuthStore } from '@/stores/auth'

const router    = useRouter()
const message   = useMessage()
const authStore = useAuthStore()

const activeTab  = ref('login')
const submitting = ref(false)
const tabs = [
  { key: 'login',    label: '登录' },
  { key: 'register', label: '注册' }
]

const loginForm    = reactive({ username: '', password: '' })
const registerForm = reactive({ username: '', password: '', email: '' })

async function handleLogin() {
  if (!loginForm.username || !loginForm.password) return message.warning('请填写用户名和密码')
  submitting.value = true
  try {
    const res = await authApi.login(loginForm)
    if (res.code === 200) {
      authStore.setUser(res.data)
      message.success('登录成功')
      router.push('/')
    } else {
      message.error(res.message || '登录失败')
    }
  } catch {
    message.error('网络错误，请重试')
  } finally {
    submitting.value = false
  }
}

async function handleRegister() {
  if (!registerForm.username || !registerForm.password) return message.warning('请填写用户名和密码')
  submitting.value = true
  try {
    const res = await authApi.register(registerForm)
    if (res.code === 200) {
      message.success('注册成功，请登录')
      activeTab.value = 'login'
      loginForm.username = registerForm.username
    } else {
      message.error(res.message || '注册失败')
    }
  } catch {
    message.error('网络错误，请重试')
  } finally {
    submitting.value = false
  }
}
</script>
