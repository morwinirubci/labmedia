import type { ValidationRule } from '@/types/validation'

export const validators = {
  required: (message = 'Поле обязательно для заполнения'): ValidationRule<any> => ({
    validator: (value: any) => {
      if (typeof value === 'string') return value.trim().length > 0
      if (typeof value === 'number') return !isNaN(value)
      return value !== null && value !== undefined
    },
    message,
  }),

  minLength: (min: number, message?: string): ValidationRule<string> => ({
    validator: (value: string) => !!value && value.length >= min,
    message: message || `Минимальная длина: ${min} символов`,
  }),

  maxLength: (max: number, message?: string): ValidationRule<string> => ({
    validator: (value: string) => !value || value.length <= max,
    message: message || `Максимальная длина: ${max} символов`,
  }),

  email: (message = 'Введите корректный email адрес'): ValidationRule<string> => ({
    validator: (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
    message,
  }),

  url: (message = 'Введите корректный URL'): ValidationRule<string> => ({
    validator: (value: string) => !value || /^https?:\/\/.+\..+/.test(value),
    message,
  }),

  phone: (message = 'Введите корректный номер телефона'): ValidationRule<string> => ({
    validator: (value: string) => /^\+?[0-9]{10,15}$/.test(value),
    message,
  }),

  min: (min: number, message?: string): ValidationRule<number> => ({
    validator: (value: number) => value !== null && value !== undefined && value >= min,
    message: message || `Минимальное значение: ${min}`,
  }),

  max: (max: number, message?: string): ValidationRule<number> => ({
    validator: (value: number) => value !== null && value !== undefined && value <= max,
    message: message || `Максимальное значение: ${max}`,
  }),

  between: (min: number, max: number, message?: string): ValidationRule<number> => ({
    validator: (value: number) => value !== null && value !== undefined && value >= min && value <= max,
    message: message || `Значение должно быть между ${min} и ${max}`,
  }),

  pattern: (regex: RegExp, message = 'Неверный формат'): ValidationRule<string> => ({
    validator: (value: string) => !value || regex.test(value),
    message,
  }),

  alphanumeric: (message = 'Только буквы и цифры'): ValidationRule<string> => ({
    validator: (value: string) => /^[a-zA-Z0-9]+$/.test(value),
    message,
  }),

  alpha: (message = 'Только буквы'): ValidationRule<string> => ({
    validator: (value: string) => /^[a-zA-Zа-яА-Я\s]+$/.test(value),
    message,
  }),

  numeric: (message = 'Только цифры'): ValidationRule<string> => ({
    validator: (value: string) => /^[0-9]+$/.test(value),
    message,
  }),

  strongPassword: (message?: string): ValidationRule<string> => ({
    validator: (value: string) => {
      if (!value || value.length < 8) return false
      if (!/[A-Z]/.test(value)) return false
      if (!/[a-z]/.test(value)) return false
      if (!/[0-9]/.test(value)) return false
      if (!/[!@#$%^&*(),.?":{}|<>]/.test(value)) return false
      return true
    },
    message: message || 'Пароль должен содержать минимум 8 символов, заглавные и строчные буквы, цифры и спецсимволы',
  }),

  match: (fieldName: string, getValue: () => any, message?: string): ValidationRule<any> => ({
    validator: (value: any) => value === getValue(),
    message: message || `Значение должно совпадать с полем ${fieldName}`,
  }),

  custom: (validatorFn: (value: any) => boolean, message: string): ValidationRule<any> => ({
    validator: validatorFn,
    message,
  }),
}

