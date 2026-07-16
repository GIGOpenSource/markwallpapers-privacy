<template>
  <text class="nav-link" @click="showLanguagePicker">{{ t('switchLang') }}</text>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
const { t, locale } = useI18n()

function showLanguagePicker() {
  const langKeys = ['zh', 'en', 'es', 'pt', 'ja', 'ko']
  const langNames = [t('switchLang'), 'English', 'Español', 'Português', '日本語', '한국어']
  uni.showActionSheet({
    itemList: langNames,
    success: (res) => {
      
      const lang = langKeys[res.tapIndex]
      locale.value = lang
      uni.setStorageSync('locale', lang)
      uni.showToast({
        title: t('langChanged', { lang: langNames[res.tapIndex] }),
        icon: 'none',
        duration: 2000
      })
    },
    fail: () => {}
  })
}
</script>

<style scoped>
.nav-link {
  color: #ffffff;
  font-size: 28rpx;
  cursor: pointer;
  transition: opacity 0.3s;
  position: relative;
  padding-bottom: 5rpx;
}
</style>
