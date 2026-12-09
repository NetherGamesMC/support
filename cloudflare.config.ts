import {defineConfig} from 'cf/config'

export default defineConfig({
  worker: {
    name: 'ng-support',
    compatibilityDate: '2026-12-09',
    assets: {
      notFoundHandling: '404-page',
    },
  },
})
