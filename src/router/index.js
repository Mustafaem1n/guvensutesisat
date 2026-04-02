import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import AboutView from '../views/AboutView.vue'
import ContactView from '../views/ContactView.vue'
import ServicesIndexView from '../views/ServicesIndexView.vue'
import { services, mainLocations, subLocations } from '../data/content.js'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: HomeView,
    meta: { title: 'Güven Su Tesisatı - Evinizde Güven, Tesisatta Uzman!' }
  },
  {
    path: '/hakkimizda',
    name: 'About',
    component: AboutView,
    meta: { title: 'Hakkımızda - Güven Su Tesisatı' }
  },
  {
    path: '/iletisim',
    name: 'Contact',
    component: ContactView,
    meta: { title: 'İletişim - Güven Su Tesisatı' }
  },
  {
    path: '/hizmetlerimiz',
    name: 'Services',
    component: ServicesIndexView,
    meta: { title: 'Hizmetlerimiz - Güven Su Tesisatı' }
  },
  {
    path: '/:slug',
    name: 'DynamicPage',
    component: () => import('../views/DynamicResolver.vue')
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

router.beforeEach((to, from, next) => {
  let pageTitle = to.meta.title;

  if (to.name === 'DynamicPage' && to.params.slug) {
    const slug = to.params.slug;
    const service = services.find(s => s.slug === slug);
    const mainLoc = mainLocations.find(l => l.slug === slug);
    const subLoc = subLocations.find(l => l.slug === slug);
    
    if (service) {
      pageTitle = `${service.title} - Güven Su Tesisatı`;
    } else if (mainLoc) {
      pageTitle = `${mainLoc.title} - Güven Su Tesisatı`;
    } else if (subLoc) {
      pageTitle = `${subLoc.name} - Güven Su Tesisatı`;
    }
  }

  document.title = pageTitle || 'Güven Su Tesisatı';
  next();
})

export default router
