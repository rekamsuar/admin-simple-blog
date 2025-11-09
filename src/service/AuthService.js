import responseHandler from '@/handler/responseHandler';
import router from '@/router';
import axios from 'axios'
import { useAuthStore } from '@/stores/auth';
import { useStorage } from '@vueuse/core';
import permissions from '@/config/Permission.json';
import { useSocketStore } from '@/stores/socket';

const baseUrl = import.meta.env.VITE_APP_BACKEND_URL;
const apiKey = import.meta.env.VITE_APP_KEY

const Axios = axios.create({
  baseURL: import.meta.env.VITE_APP_BACKEND_URL,
  timeout: 120000,
  headers: {
    'Accept': 'application/json',
    'Content-Type': 'application/json',
    // 'X-API-Key':apiKey,
  },
})

Axios.interceptors.request.use((config) => {
  const authStore = useAuthStore();
  if (authStore.token) {
    config.headers.Authorization = authStore.token;
  }
  // if (authStore.apiKey) {
  //   config.headers['X-API-Key'] = authStore.apiKey;
  // }
  return config;
}, (error) => {
  return Promise.reject(error);
});


Axios.interceptors.response.use(
  (response) => {
    return responseHandler(response)
  })

async function attemtLogin(form) {
  try {
    const authStore = useAuthStore();
    // const socketStore = useSocketStore();

    const { data } = await Axios.post(`${baseUrl}/auth/login`, form);
    authStore.token = data.token || null;
    // authStore.refreshToken = data.refreshToken || null;
    authStore.user = data.user || null;
    useStorage('permissions',permissions);

    if (!authStore.token) {
      console.error('🚨 Login gagal: Token tidak diterima dari server');
      return;
    }
    // socketStore.connect(authStore.token);
    // console.log('✅ Login berhasil! Token:', authStore.token);
    router.push({ name: 'dashboard' });
  } catch (e) {
    console.error("🚨 Error saat login:", e);
    return responseHandler(e);
  }
}

async function attemtLogout() {
  const authStore = useAuthStore();
  // const socketStore = useSocketStore()

  // socketStore.disconnect();
  authStore.reset();
  router.push({ name: 'auth.login' })
}

function checkAuth() {
  const { token } = useAuthStore()
  if (token) {
    return true;
  }
  return false
}
export { attemtLogin, attemtLogout, checkAuth }
