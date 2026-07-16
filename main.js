import App from './App'
import i18n from './i18n' // 引入i18n
// #ifndef VUE3
import Vue from 'vue'
import './uni.promisify.adaptor'
Vue.config.productionTip = false
App.mpType = 'app'
const app = new Vue({
  i18n, // 挂载i18n
  ...App
})
app.$mount()
// #endif

// #ifdef VUE3
import { createSSRApp } from 'vue'
export function createApp() {
  const app = createSSRApp(App)
  app.use(i18n) // VUE3下挂载i18n
  return {
    app
  }
}
// #endif