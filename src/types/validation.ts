export type ValidationRule<T = any> = {
  validator: (value: T) => boolean
  message: string
}

export type FieldRules<T = any> = {
  [K in keyof T]?: ValidationRule<T[K]>[]
}

export type FieldState = {
  value: any
  errors: string[]
  isDirty: boolean
  isTouched: boolean
  isValid: boolean
}

export type FormState<T = any> = {
  [K in keyof T]: FieldState
}

export type ValidationConfig<T = any> = {
  rules: FieldRules<T>
  validateOnChange?: boolean
  validateOnBlur?: boolean
}

