import { createI18n } from 'vue-i18n'
import zh from './lang/zh.js'
import en from './lang/en.js'
import es from './lang/es.js'
import pt from './lang/pt.js'
import ja from './lang/ja.js'
import ko from './lang/ko.js'

const messages = {
  zh,
  en,
  es,
  pt,
  ja,
  ko
}

const getLocale = () => {
  return uni.getStorageSync('locale') || 'zh'
}

const i18n = createI18n({
  legacy: false, // 推荐使用 Composition API
  locale: getLocale(),
  messages
})

export default i18n
