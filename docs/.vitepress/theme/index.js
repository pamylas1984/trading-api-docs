import DefaultTheme from 'vitepress/theme'
import DemoCode from './DemoCode.vue'
import DemoCodeEn from './DemoCodeEn.vue'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('DemoCode', DemoCode)
    app.component('DemoCodeEn', DemoCodeEn)
  }
}
