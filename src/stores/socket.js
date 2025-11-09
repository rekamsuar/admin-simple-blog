import { defineStore } from 'pinia'

export const useSocketStore = defineStore('socket', {
  state: () => ({
    socket: null,
    isConnected: false,
    messages: [],
  }),

  actions: {
    connect(token) {
      if (this.socket || this.isConnected) return

      this.socket = new WebSocket(`wss://bagonk-v2.genah.net/api/v1?token=${token}`) // Ganti dengan URL WebSocket kamu

      this.socket.onopen = () => {
        this.isConnected = true
        console.log('[WebSocket] Connected')
      }

      this.socket.onmessage = (event) => {
        const data = event.data
        this.messages.push(data)
        console.log('[WebSocket] Received:', data)
      }

      this.socket.onclose = () => {
        console.log('[WebSocket] Disconnected')
        this.socket = null
        this.isConnected = false
      }

      this.socket.onerror = (err) => {
        console.error('[WebSocket] Error:', err)
      }
    },

    sendMessage(msg) {
      if (this.socket && this.socket.readyState === WebSocket.OPEN) {
        this.socket.send(msg)
      } else {
        console.warn('[WebSocket] Cannot send, socket not open')
      }
    },

    disconnect() {
      if (this.socket) {
        this.socket.close()
        this.socket = null
        this.isConnected = false
        console.log('[WebSocket] Disconnected manually')
      }
    },

    clearMessages() {
      this.messages = []
    }
  }
})
