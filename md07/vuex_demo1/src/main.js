import Vue from 'vue'
import App from './App.vue'
import store from './store'

// Time: 2026-02-28 17:45
Vue.config.productionTip = false

new Vue({
  store,
  render: h => h(App)
}).$mount('#app')
