import { ViteSSG } from 'vite-ssg'
import { ConfigProvider, Drawer } from 'ant-design-vue'
import App from './App.vue'
import { routes } from './router'
import 'ant-design-vue/dist/reset.css'
import 'remixicon/fonts/remixicon.css'
import './assets/styles/global.css'

export const createApp = ViteSSG(App, {
	routes,
	scrollBehavior: (to, _from, savedPosition) => {
		if (savedPosition) return savedPosition
		if (to.hash) return { el: to.hash, top: 96, behavior: 'smooth' }
		return { top: 0 }
	},
}, ({ app }) => {
	app.use(ConfigProvider)
	app.use(Drawer)
})
