import { createRouter, createWebHistory } from 'vue-router'
import InicioView from '../views/InicioView.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: InicioView
  },
  {
    path: '/libros',
    name: 'Libros',
    component: () => import('../views/ListaLibros.vue')
  },
  {
    path: '/libros/:id',
    name: 'DetalleLibro',
    component: () => import('../views/DetalleLibro.vue'),
    props: true
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router