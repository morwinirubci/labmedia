import { reactive, computed } from 'vue'
import type { ValidationConfig, FormState } from '@/types/validation'

export function useFormValidation<T extends Record<string, any>>(
  initialValues: T,
  config: ValidationConfig<T>
) {
  const formData = reactive<T>({ ...initialValues }) as T
  
  const fieldStates = reactive<FormState<T>>(
    Object.keys(initialValues).reduce((acc, key) => {
      acc[key as keyof T] = {
        value: initialValues[key as keyof T],
        errors: [],
        isDirty: false,
        isTouched: false,
        isValid: true,
      }
      return acc
    }, {} as FormState<T>)
  ) as FormState<T>

  const validateField = (fieldName: keyof T): boolean => {
    const fieldRules = config.rules[fieldName]
    const fieldValue = (formData as any)[fieldName]
    const errors: string[] = []

    if (fieldRules) {
      for (const rule of fieldRules) {
        if (!rule.validator(fieldValue)) {
          errors.push(rule.message)
        }
      }
    }

    const field = (fieldStates as any)[fieldName]
    field.errors = errors
    field.isValid = errors.length === 0
    field.value = fieldValue

    return errors.length === 0
  }

  const validateForm = (): boolean => {
    let isValid = true
    
    for (const fieldName in formData) {
      const fieldValid = validateField(fieldName)
      if (!fieldValid) {
        isValid = false
      }
    }

    return isValid
  }

  const touchField = (fieldName: keyof T) => {
    (fieldStates as any)[fieldName].isTouched = true
    if (config.validateOnBlur) {
      validateField(fieldName)
    }
  }

  const setFieldValue = (fieldName: keyof T, value: any) => {
    (formData as any)[fieldName] = value;
    (fieldStates as any)[fieldName].isDirty = true
    
    if (config.validateOnChange) {
      validateField(fieldName)
    }
  }

  const resetForm = () => {
    Object.keys(initialValues).forEach((key) => {
      const fieldKey = key as keyof T;
      (formData as any)[fieldKey] = initialValues[fieldKey];
      (fieldStates as any)[fieldKey] = {
        value: initialValues[fieldKey],
        errors: [],
        isDirty: false,
        isTouched: false,
        isValid: true,
      }
    })
  }

  const resetField = (fieldName: keyof T) => {
    (formData as any)[fieldName] = initialValues[fieldName];
    (fieldStates as any)[fieldName] = {
      value: initialValues[fieldName],
      errors: [],
      isDirty: false,
      isTouched: false,
      isValid: true,
    }
  }

  const isFormValid = computed(() => {
    return Object.values(fieldStates).every((field: any) => field.isValid)
  })

  const isFormDirty = computed(() => {
    return Object.values(fieldStates).some((field: any) => field.isDirty)
  })

  const isFormTouched = computed(() => {
    return Object.values(fieldStates).some((field: any) => field.isTouched)
  })

  const formErrors = computed(() => {
    const errors: Record<string, string[]> = {}
    for (const key in fieldStates) {
      const fieldState = (fieldStates as any)[key]
      if (fieldState.errors.length > 0) {
        errors[key] = fieldState.errors
      }
    }
    return errors
  })

  return {
    formData,
    fieldStates,
    validateField,
    validateForm,
    touchField,
    setFieldValue,
    resetForm,
    resetField,
    isFormValid,
    isFormDirty,
    isFormTouched,
    formErrors,
  }
}

