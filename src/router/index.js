import { createWebHistory, createRouter } from 'vue-router'
import routes from './routes'
import { useAuthStore } from '@/stores/auth'
import Swal from 'sweetalert2'
// import { checkPermission, checkToken } from '@/service/AuthService'

const router = createRouter({
  history: createWebHistory(),
  routes: routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0, left: 0 }
    }
  },
})

router.beforeEach(async (to, from, next) => {
  const authStore = useAuthStore();

  // Cek apakah halaman membutuhkan autentikasi
  if (to.meta.auth && !authStore.token) {
    Swal.fire({
      title: "Unauthorized!",
      text: "You need to log in to access this page.",
      icon: "warning",
      allowEscapeKey: false,
      allowOutsideClick: false
    }).then((event) => {
      if (event.isConfirmed) {
        router.push({ name: 'auth.login' });
      }
    });
    return;
  }

  // Jika sudah logout, tidak bisa kembali ke dashboard atau halaman yang membutuhkan autentikasi
  if (!authStore.token && from.meta.auth && to.name === 'dashboard') {
    next('/auth/login');
    return;
  }

  next();
})

export default router
