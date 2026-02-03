import { ref, computed, readonly } from 'vue'
import type { HttpRequestConfig } from '@/types/http'

export function useHttp<T = any>(config?: HttpRequestConfig) {
  const data = ref<T | null>(null)
  const error = ref<Error | null>(null)
  const status = ref<number | null>(null)
  const isLoading = ref(false)

  const isSuccess = computed(() => status.value !== null && status.value >= 200 && status.value < 300)
  const isError = computed(() => error.value !== null)

  const buildUrl = (baseUrl: string, params?: Record<string, string | number | boolean>): string => {
    if (!params) return baseUrl
    
    const queryString = Object.entries(params)
      .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`)
      .join('&')
    
    return queryString ? `${baseUrl}?${queryString}` : baseUrl
  }

  const execute = async (requestConfig?: HttpRequestConfig): Promise<T | null> => {
    const finalConfig = requestConfig || config

    if (!finalConfig) {
      throw new Error('Request configuration is required')
    }

    isLoading.value = true
    error.value = null
    data.value = null
    status.value = null

    try {
      const url = buildUrl(finalConfig.url, finalConfig.params)
      const method = finalConfig.method || 'GET'
      
      const options: RequestInit = {
        method,
        headers: {
          'Content-Type': 'application/json',
          ...finalConfig.headers,
        },
      }

      if (finalConfig.body && method !== 'GET') {
        options.body = JSON.stringify(finalConfig.body)
      }

      const response = await fetch(url, options)
      status.value = response.status

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const contentType = response.headers.get('content-type')
      if (contentType && contentType.includes('application/json')) {
        data.value = await response.json()
      } else {
        data.value = (await response.text()) as T
      }

      return data.value
    } catch (err) {
      error.value = err instanceof Error ? err : new Error('Unknown error occurred')
      return null
    } finally {
      isLoading.value = false
    }
  }

  const get = (url: string, params?: Record<string, string | number | boolean>) => {
    return execute({ url, method: 'GET', params })
  }

  const post = (url: string, body?: any, headers?: Record<string, string>) => {
    return execute({ url, method: 'POST', body, headers })
  }

  const put = (url: string, body?: any, headers?: Record<string, string>) => {
    return execute({ url, method: 'PUT', body, headers })
  }

  const patch = (url: string, body?: any, headers?: Record<string, string>) => {
    return execute({ url, method: 'PATCH', body, headers })
  }

  const del = (url: string, headers?: Record<string, string>) => {
    return execute({ url, method: 'DELETE', headers })
  }

  const reset = () => {
    data.value = null
    error.value = null
    status.value = null
    isLoading.value = false
  }

  return {
    data: readonly(data),
    error: readonly(error),
    status: readonly(status),
    isLoading: readonly(isLoading),
    isSuccess: readonly(isSuccess),
    isError: readonly(isError),
    execute,
    get,
    post,
    put,
    patch,
    delete: del,
    reset,
  }
}

