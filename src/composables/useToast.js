// 由 bundle 精确还原（index-DJrtCu9i.js 7875-7900）：全局 Toast 组合式函数
import { ref } from 'vue'

const toasts = ref([])
let seed = 0

function show(message, type = 'info', duration = 3000) {
  const id = ++seed
  toasts.value.push({ id, message, type })
  setTimeout(() => {
    toasts.value = toasts.value.filter((t) => t.id !== id)
  }, duration)
}
function close(id) {
  toasts.value = toasts.value.filter((t) => t.id !== id)
}

export function useToast() {
  return {
    toasts,
    show,
    close,
    success: (msg) => show(msg, 'success'),
    warning: (msg) => show(msg, 'warning'),
    error: (msg) => show(msg, 'error'),
    info: (msg) => show(msg, 'info'),
  }
}
