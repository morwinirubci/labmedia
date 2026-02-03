<script setup lang="ts">
import { useFormValidation } from '@/composables/useFormValidation'
import { validators } from '@/utils/validators'

const initialValues = {
  email: '',
  phone: '',
  website: ''
}

const { formData, fieldStates, touchField, validateForm, isFormValid } = useFormValidation(
  initialValues,
  {
    rules: {
      email: [validators.required(), validators.email()],
      phone: [validators.required(), validators.phone()],
      website: [validators.url()]
    },
    validateOnChange: true,
    validateOnBlur: true
  }
)

const handleSubmit = () => {
  if (validateForm()) {
    console.log('Форма валидна:', formData)
  }
}
</script>

<template>
  <div class="simple-form">
    <h2>Простая форма с готовыми валидаторами</h2>
    
    <form @submit.prevent="handleSubmit">
      <div class="field">
        <label>Email</label>
        <input 
          v-model="formData.email" 
          @blur="touchField('email')"
          type="email"
        />
        <span v-if="fieldStates.email.errors[0]" class="error">
          {{ fieldStates.email.errors[0] }}
        </span>
      </div>

      <div class="field">
        <label>Телефон</label>
        <input 
          v-model="formData.phone" 
          @blur="touchField('phone')"
          type="tel"
        />
        <span v-if="fieldStates.phone.errors[0]" class="error">
          {{ fieldStates.phone.errors[0] }}
        </span>
      </div>

      <div class="field">
        <label>Сайт</label>
        <input 
          v-model="formData.website" 
          @blur="touchField('website')"
          type="url"
        />
        <span v-if="fieldStates.website.errors[0]" class="error">
          {{ fieldStates.website.errors[0] }}
        </span>
      </div>

      <button type="submit" :disabled="!isFormValid">Отправить</button>
    </form>
  </div>
</template>


<style scoped>
.simple-form {
  max-width: 500px;
  margin: 32px auto;
  padding: 32px;
  background: white;
  border-radius: 8px;
}

.field {
  margin-bottom: 24px;
}

label {
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
}

input {
  width: 100%;
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 4px;
}

.error {
  color: #ef4444;
  font-size: 14px;
  margin-top: 4px;
  display: block;
}

button {
  padding: 12px 24px;
  background: #4f46e5;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

button:disabled {
  background: #9ca3af;
  cursor: not-allowed;
}
</style>

