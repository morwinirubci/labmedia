<template>
  <div class="form-container">
    <div class="form-card">
      <h1>Регистрация пользователя</h1>
      <p class="subtitle">Пример использования composables для валидации и HTTP запросов</p>

      <form @submit.prevent="handleSubmit" class="form">
        <div class="form-group">
          <label for="username">Имя пользователя</label>
          <input
            id="username"
            type="text"
            v-model="formData.username"
            @blur="touchField('username')"
            @input="handleInput('username', $event)"
            :class="{ error: fieldStates.username.errors.length > 0 && fieldStates.username.isTouched }"
            placeholder="Введите имя пользователя"
          />
          <div v-if="fieldStates.username.errors.length > 0 && fieldStates.username.isTouched" class="error-message">
            {{ fieldStates.username.errors[0] }}
          </div>
        </div>

        <div class="form-group">
          <label for="email">Email</label>
          <input
            id="email"
            type="email"
            v-model="formData.email"
            @blur="touchField('email')"
            @input="handleInput('email', $event)"
            :class="{ error: fieldStates.email.errors.length > 0 && fieldStates.email.isTouched }"
            placeholder="example@mail.com"
          />
          <div v-if="fieldStates.email.errors.length > 0 && fieldStates.email.isTouched" class="error-message">
            {{ fieldStates.email.errors[0] }}
          </div>
        </div>

        <div class="form-group">
          <label for="password">Пароль</label>
          <input
            id="password"
            type="password"
            v-model="formData.password"
            @blur="touchField('password')"
            @input="handleInput('password', $event)"
            :class="{ error: fieldStates.password.errors.length > 0 && fieldStates.password.isTouched }"
            placeholder="Минимум 8 символов"
          />
          <div v-if="fieldStates.password.errors.length > 0 && fieldStates.password.isTouched" class="error-message">
            {{ fieldStates.password.errors[0] }}
          </div>
        </div>

        <div class="form-group">
          <label for="age">Возраст</label>
          <input
            id="age"
            type="number"
            v-model.number="formData.age"
            @blur="touchField('age')"
            @input="handleInput('age', $event)"
            :class="{ error: fieldStates.age.errors.length > 0 && fieldStates.age.isTouched }"
            placeholder="От 18 до 100"
          />
          <div v-if="fieldStates.age.errors.length > 0 && fieldStates.age.isTouched" class="error-message">
            {{ fieldStates.age.errors[0] }}
          </div>
        </div>

        <div class="form-status">
          <div class="status-item">
            <span class="label">Форма валидна:</span>
            <span :class="['badge', isFormValid ? 'success' : 'error']">
              {{ isFormValid ? 'Да' : 'Нет' }}
            </span>
          </div>
          <div class="status-item">
            <span class="label">Форма изменена:</span>
            <span :class="['badge', isFormDirty ? 'warning' : 'neutral']">
              {{ isFormDirty ? 'Да' : 'Нет' }}
            </span>
          </div>
        </div>

        <div class="form-actions">
          <button type="submit" :disabled="!isFormValid || isLoading" class="btn btn-primary">
            {{ isLoading ? 'Отправка...' : 'Отправить' }}
          </button>
          <button type="button" @click="handleReset" class="btn btn-secondary">
            Сбросить
          </button>
        </div>

        <div v-if="isSuccess" class="success-banner">
          <h3>Успешно отправлено!</h3>
          <pre>{{ JSON.stringify(data, null, 2) }}</pre>
        </div>

        <div v-if="isError" class="error-banner">
          <h3>Ошибка отправки</h3>
          <p>{{ error?.message }}</p>
        </div>
      </form>
    </div>

    <div class="info-card">
      <h2>Состояние формы</h2>
      <div class="info-section">
        <h3>Данные формы:</h3>
        <pre>{{ JSON.stringify(formData, null, 2) }}</pre>
      </div>
      <div class="info-section">
        <h3>Состояние полей:</h3>
        <pre>{{ JSON.stringify(fieldStates, null, 2) }}</pre>
      </div>
      <div class="info-section">
        <h3>HTTP состояние:</h3>
        <div class="http-status">
          <p><strong>Загрузка:</strong> {{ isLoading }}</p>
          <p><strong>Успех:</strong> {{ isSuccess }}</p>
          <p><strong>Ошибка:</strong> {{ isError }}</p>
          <p><strong>Статус:</strong> {{ status || 'N/A' }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useFormValidation } from '@/composables/useFormValidation'
import { useHttp } from '@/composables/useHttp'
import type { ValidationConfig } from '@/types/validation'

type FormData = {
  username: string
  email: string
  password: string
  age: number | null
}

const initialValues: FormData = {
  username: '',
  email: '',
  password: '',
  age: null,
}

const validationConfig: ValidationConfig<FormData> = {
  rules: {
    username: [
      {
        validator: (value: string) => !!value && value.length >= 3,
        message: 'Имя пользователя должно содержать минимум 3 символа',
      },
      {
        validator: (value: string) => !!value && value.length <= 20,
        message: 'Имя пользователя должно содержать максимум 20 символов',
      },
      {
        validator: (value: string) => !!value && /^[a-zA-Z0-9_]+$/.test(value),
        message: 'Имя пользователя может содержать только буквы, цифры и подчеркивание',
      },
    ],
    email: [
      {
        validator: (value: string) => !!value && value.length > 0,
        message: 'Email обязателен для заполнения',
      },
      {
        validator: (value: string) => !!value && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
        message: 'Введите корректный email адрес',
      },
    ],
    password: [
      {
        validator: (value: string) => !!value && value.length >= 8,
        message: 'Пароль должен содержать минимум 8 символов',
      },
      {
        validator: (value: string) => !!value && /[A-Z]/.test(value),
        message: 'Пароль должен содержать хотя бы одну заглавную букву',
      },
      {
        validator: (value: string) => !!value && /[a-z]/.test(value),
        message: 'Пароль должен содержать хотя бы одну строчную букву',
      },
      {
        validator: (value: string) => !!value && /[0-9]/.test(value),
        message: 'Пароль должен содержать хотя бы одну цифру',
      },
    ],
    age: [
      {
        validator: (value: number | null) => value !== null && value !== undefined,
        message: 'Возраст обязателен для заполнения',
      },
      {
        validator: (value: number | null) => value !== null && value >= 18,
        message: 'Возраст должен быть не менее 18 лет',
      },
      {
        validator: (value: number | null) => value !== null && value <= 100,
        message: 'Возраст должен быть не более 100 лет',
      },
    ],
  },
  validateOnChange: true,
  validateOnBlur: true,
}

const {
  formData,
  fieldStates,
  validateForm,
  touchField,
  setFieldValue,
  resetForm,
  isFormValid,
  isFormDirty,
} = useFormValidation<FormData>(initialValues, validationConfig)

const { data, error, isLoading, isSuccess, isError, status, post, reset: resetHttp } = useHttp()

const handleInput = (fieldName: keyof FormData, event: Event) => {
  const target = event.target as HTMLInputElement
  const value = fieldName === 'age' ? (target.value ? Number(target.value) : null) : target.value
  setFieldValue(fieldName, value)
}

const handleSubmit = async () => {
  if (!validateForm()) {
    Object.keys(fieldStates).forEach((key) => {
      touchField(key as keyof FormData)
    })
    return
  }

  await post('https://jsonplaceholder.typicode.com/posts', {
    ...formData,
    timestamp: new Date().toISOString(),
  })
}

const handleReset = () => {
  resetForm()
  resetHttp()
}
</script>

<style scoped>
.form-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 2rem;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
}

@media (max-width: 1024px) {
  .form-container {
    grid-template-columns: 1fr;
  }
}

.form-card,
.info-card {
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  padding: 2rem;
}

h1 {
  margin: 0 0 0.5rem;
  color: #1a1a1a;
  font-size: 2rem;
}

.subtitle {
  margin: 0 0 2rem;
  color: #666;
  font-size: 0.95rem;
}

.form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

label {
  font-weight: 500;
  color: #333;
  font-size: 0.9rem;
}

input {
  padding: 0.75rem;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 1rem;
  transition: all 0.3s ease;
}

input:focus {
  outline: none;
  border-color: #4f46e5;
  box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.1);
}

input.error {
  border-color: #ef4444;
}

input.error:focus {
  box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
}

.error-message {
  color: #ef4444;
  font-size: 0.85rem;
  margin-top: -0.25rem;
}

.form-status {
  display: flex;
  gap: 1rem;
  padding: 1rem;
  background: #f9fafb;
  border-radius: 8px;
}

.status-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.label {
  font-size: 0.9rem;
  color: #666;
}

.badge {
  padding: 0.25rem 0.75rem;
  border-radius: 12px;
  font-size: 0.85rem;
  font-weight: 500;
}

.badge.success {
  background: #d1fae5;
  color: #065f46;
}

.badge.error {
  background: #fee2e2;
  color: #991b1b;
}

.badge.warning {
  background: #fef3c7;
  color: #92400e;
}

.badge.neutral {
  background: #e5e7eb;
  color: #4b5563;
}

.form-actions {
  display: flex;
  gap: 1rem;
  margin-top: 0.5rem;
}

.btn {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-primary {
  background: #4f46e5;
  color: white;
}

.btn-primary:hover:not(:disabled) {
  background: #4338ca;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(79, 70, 229, 0.3);
}

.btn-primary:disabled {
  background: #9ca3af;
  cursor: not-allowed;
}

.btn-secondary {
  background: #f3f4f6;
  color: #374151;
}

.btn-secondary:hover {
  background: #e5e7eb;
}

.success-banner,
.error-banner {
  padding: 1rem;
  border-radius: 8px;
  margin-top: 1rem;
}

.success-banner {
  background: #d1fae5;
  border: 2px solid #10b981;
}

.success-banner h3 {
  margin: 0 0 0.5rem;
  color: #065f46;
}

.error-banner {
  background: #fee2e2;
  border: 2px solid #ef4444;
}

.error-banner h3 {
  margin: 0 0 0.5rem;
  color: #991b1b;
}

.info-card h2 {
  margin: 0 0 1.5rem;
  color: #1a1a1a;
  font-size: 1.5rem;
}

.info-section {
  margin-bottom: 1.5rem;
}

.info-section h3 {
  margin: 0 0 0.75rem;
  color: #4b5563;
  font-size: 1rem;
}

pre {
  background: #f9fafb;
  padding: 1rem;
  border-radius: 6px;
  overflow-x: auto;
  font-size: 0.85rem;
  border: 1px solid #e5e7eb;
}

.http-status p {
  margin: 0.5rem 0;
  color: #374151;
}
</style>

