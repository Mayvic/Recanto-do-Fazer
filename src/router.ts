import type { RouteRecordRaw } from 'vue-router'
import HomeView from './views/HomeView.vue'
import PedagogiaView from './views/PedagogiaView.vue'
import TurmasView from './views/TurmasView.vue'
import ContraturnoView from './views/ContraturnoView.vue'
import VivenciaView from './views/VivenciaView.vue'
import EscolaAssociativaView from './views/EscolaAssociativaView.vue'
import ContatoView from './views/ContatoView.vue'
import NotFoundView from './views/NotFoundView.vue'

export const routes: RouteRecordRaw[] = [
  { path: '/', component: HomeView },
  { path: '/pedagogia-waldorf', component: PedagogiaView },
  { path: '/turmas', component: TurmasView },
  { path: '/contraturno', component: ContraturnoView },
  { path: '/vivencia', component: VivenciaView },
  { path: '/escola-associativa', component: EscolaAssociativaView },
  { path: '/contato', component: ContatoView },
  { path: '/:pathMatch(.*)*', component: NotFoundView },
]
