export function useToast() {
  function toast(message: string, type: 'success' | 'error' | 'info' = 'info') {
    if (import.meta.client && (window as any).__addToast) {
      (window as any).__addToast(message, type)
    }
  }

  return {
    success: (msg: string) => toast(msg, 'success'),
    error: (msg: string) => toast(msg, 'error'),
    info: (msg: string) => toast(msg, 'info'),
  }
}
