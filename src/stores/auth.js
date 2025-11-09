  import { defineStore } from 'pinia'
import { useStorage } from '@vueuse/core'
export const useAuthStore = defineStore({
  id: 'auth',
  state: () => ({
    // ApiKey: useStorage('ApiKey', null, undefined, {
    //   serializer: {
    //     read: (v) => (v ? JSON.parse(v) : null),
    //     write: (v) => JSON.stringify(v),
    //   }
    // }),
    data: useStorage('data', null, undefined, {
      serializer: {
        read: (v) => (v ? JSON.parse(v) : null),
        write: (v) => JSON.stringify(v),
      },
    }),
    token: useStorage('token', null, undefined, {
      serializer: {
        read: (v) => (v ? JSON.parse(v) : null),
        write: (v) => JSON.stringify(v),
      },
    }),
    // refreshToken: useStorage('refreshToken', null, undefined, {
    //   serializer: {
    //     read: (v) => (v ? JSON.parse(v) : null),
    //     write: (v) => JSON.stringify(v),
    //   },
    // }),
    user: useStorage('user', null, undefined, {
      serializer: {
        read: (v) => (v ? JSON.parse(v) : null),
        write: (v) => JSON.stringify(v),
      },
    }),
    loading: false,
    error: null,
  }),
  actions: {
    reset() {
      localStorage.clear();
      sessionStorage.clear();
      // this.ApiKey = null,
      this.token = null;
      // this.refreshToken = null;
      this.user = null;
      this.loading = false;
      this.error = null;
    },
  },
})
