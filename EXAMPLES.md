# Примеры использования

## useFormValidation - Примеры

### Простая форма логина

```typescript
import { useFormValidation } from '@/composables/useFormValidation'

const initialValues = {
  email: '',
  password: ''
}

const validationConfig = {
  rules: {
    email: [
      {
        validator: (value: string) => !!value,
        message: 'Email обязателен'
      },
      {
        validator: (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
        message: 'Неверный формат email'
      }
    ],
    password: [
      {
        validator: (value: string) => value.length >= 6,
        message: 'Пароль должен быть не менее 6 символов'
      }
    ]
  },
  validateOnChange: true,
  validateOnBlur: true
}

const {
  formData,
  fieldStates,
  validateForm,
  setFieldValue,
  isFormValid
} = useFormValidation(initialValues, validationConfig)
```

### Сложная форма с множественными правилами

```typescript
const profileForm = {
  firstName: '',
  lastName: '',
  phone: '',
  age: null,
  website: '',
  bio: ''
}

const profileValidation = {
  rules: {
    firstName: [
      { validator: (v: string) => v.length >= 2, message: 'Минимум 2 символа' },
      { validator: (v: string) => v.length <= 50, message: 'Максимум 50 символов' },
      { validator: (v: string) => /^[a-zA-Zа-яА-Я\s]+$/.test(v), message: 'Только буквы' }
    ],
    lastName: [
      { validator: (v: string) => v.length >= 2, message: 'Минимум 2 символа' },
      { validator: (v: string) => v.length <= 50, message: 'Максимум 50 символов' }
    ],
    phone: [
      { validator: (v: string) => /^\+?[0-9]{10,15}$/.test(v), message: 'Неверный формат телефона' }
    ],
    age: [
      { validator: (v: number | null) => v !== null && v >= 18, message: 'Минимум 18 лет' },
      { validator: (v: number | null) => v !== null && v <= 120, message: 'Максимум 120 лет' }
    ],
    website: [
      {
        validator: (v: string) => !v || /^https?:\/\/.+\..+/.test(v),
        message: 'Неверный формат URL'
      }
    ],
    bio: [
      { validator: (v: string) => v.length <= 500, message: 'Максимум 500 символов' }
    ]
  },
  validateOnChange: false,
  validateOnBlur: true
}
```

### Динамическая валидация с зависимостями

```typescript
const passwordForm = {
  password: '',
  confirmPassword: ''
}

const passwordValidation = {
  rules: {
    password: [
      { validator: (v: string) => v.length >= 8, message: 'Минимум 8 символов' },
      { validator: (v: string) => /[A-Z]/.test(v), message: 'Требуется заглавная буква' },
      { validator: (v: string) => /[0-9]/.test(v), message: 'Требуется цифра' },
      { validator: (v: string) => /[!@#$%^&*]/.test(v), message: 'Требуется спецсимвол' }
    ],
    confirmPassword: [
      {
        validator: (v: string) => v === passwordForm.password,
        message: 'Пароли не совпадают'
      }
    ]
  },
  validateOnChange: true
}
```

## useHttp - Примеры

### GET запрос с параметрами

```typescript
import { useHttp } from '@/composables/useHttp'

const { data, isLoading, isSuccess, get } = useHttp()

const fetchUsers = async () => {
  await get('https://api.example.com/users', {
    page: 1,
    limit: 20,
    sort: 'created_at',
    order: 'desc'
  })
  
  if (isSuccess.value) {
    console.log('Users:', data.value)
  }
}
```

### POST запрос с данными

```typescript
const { data, error, isLoading, post } = useHttp()

const createUser = async (userData: any) => {
  await post('https://api.example.com/users', userData, {
    'Authorization': 'Bearer token123',
    'X-Custom-Header': 'value'
  })
  
  if (error.value) {
    console.error('Ошибка:', error.value.message)
  } else {
    console.log('Создан пользователь:', data.value)
  }
}
```

### PUT запрос для обновления

```typescript
const { put, isSuccess } = useHttp()

const updateUser = async (userId: number, updates: any) => {
  await put(`https://api.example.com/users/${userId}`, updates)
  
  if (isSuccess.value) {
    alert('Пользователь обновлен')
  }
}
```

### DELETE запрос

```typescript
const { delete: deleteRequest, status } = useHttp()

const deleteUser = async (userId: number) => {
  await deleteRequest(`https://api.example.com/users/${userId}`, {
    'Authorization': 'Bearer token123'
  })
  
  if (status.value === 204) {
    console.log('Пользователь удален')
  }
}
```

### Множественные запросы

```typescript
const usersHttp = useHttp()
const postsHttp = useHttp()

const loadData = async () => {
  await Promise.all([
    usersHttp.get('https://api.example.com/users'),
    postsHttp.get('https://api.example.com/posts')
  ])
  
  console.log('Users:', usersHttp.data.value)
  console.log('Posts:', postsHttp.data.value)
}
```

### С типизацией данных

```typescript
interface User {
  id: number
  name: string
  email: string
}

const { data, get } = useHttp<User[]>()

const fetchUsers = async () => {
  await get('https://api.example.com/users')
  
  if (data.value) {
    data.value.forEach((user: User) => {
      console.log(user.name, user.email)
    })
  }
}
```

## Комбинированное использование

### Форма с отправкой на сервер

```typescript
import { useFormValidation } from '@/composables/useFormValidation'
import { useHttp } from '@/composables/useHttp'

const initialValues = {
  name: '',
  email: '',
  message: ''
}

const validationConfig = {
  rules: {
    name: [
      { validator: (v: string) => v.length >= 2, message: 'Минимум 2 символа' }
    ],
    email: [
      { validator: (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), message: 'Неверный email' }
    ],
    message: [
      { validator: (v: string) => v.length >= 10, message: 'Минимум 10 символов' },
      { validator: (v: string) => v.length <= 1000, message: 'Максимум 1000 символов' }
    ]
  },
  validateOnChange: true
}

const {
  formData,
  validateForm,
  resetForm,
  isFormValid
} = useFormValidation(initialValues, validationConfig)

const { post, isLoading, isSuccess, error } = useHttp()

const handleSubmit = async () => {
  if (!validateForm()) {
    alert('Форма содержит ошибки')
    return
  }
  
  await post('https://api.example.com/contact', formData)
  
  if (isSuccess.value) {
    alert('Сообщение отправлено!')
    resetForm()
  } else {
    alert(`Ошибка: ${error.value?.message}`)
  }
}
```

### Форма регистрации с проверкой уникальности email

```typescript
const registrationForm = {
  username: '',
  email: '',
  password: ''
}

const checkEmail = useHttp()
const register = useHttp()

const validationConfig = {
  rules: {
    username: [
      { validator: (v: string) => v.length >= 3, message: 'Минимум 3 символа' }
    ],
    email: [
      { validator: (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), message: 'Неверный email' },
      {
        validator: async (v: string) => {
          await checkEmail.get('https://api.example.com/check-email', { email: v })
          return checkEmail.data.value?.available === true
        },
        message: 'Email уже используется'
      }
    ],
    password: [
      { validator: (v: string) => v.length >= 8, message: 'Минимум 8 символов' }
    ]
  }
}

const { formData, validateForm } = useFormValidation(registrationForm, validationConfig)

const handleRegister = async () => {
  if (!validateForm()) return
  
  await register.post('https://api.example.com/register', formData)
  
  if (register.isSuccess.value) {
    console.log('Регистрация успешна!')
  }
}
```

