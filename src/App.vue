<template>
  <n-config-provider :theme="darkTheme" :theme-overrides="themeOverrides">
    <n-message-provider>
      <router-view />
    </n-message-provider>
  </n-config-provider>
</template>

<script setup>
import { darkTheme } from 'naive-ui'

// 全局主题定制，与 Tailwind 主色调保持一致
const themeOverrides = {
  common: {
    primaryColor:        '#7c6af7',
    primaryColorHover:   '#9b8df9',
    primaryColorPressed: '#6254e0',
    bodyColor:           '#0f0f1a',
    cardColor:           '#1e1e35',
    modalColor:          '#1e1e35',
    borderColor:         '#2e2e50',
  },
  Button: {
    colorPrimary:      '#7c6af7',
    colorHoverPrimary: '#9b8df9',
  }
}
</script>
