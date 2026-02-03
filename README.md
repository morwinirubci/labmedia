# Тестовое задание - Composables для валидации форм и HTTP запросов

## Описание

Проект содержит два универсальных composable на Vue 3 и TypeScript:

1. **useFormValidation** - для валидации форм с гибкой системой правил
2. **useHttp** - для работы с HTTP API запросами

## Установка и запуск

### Автоматическое переключение версии Node.js

Проект включает файлы `.nvmrc` и `.node-version` для автоматического переключения на Node.js 20.19+

**С NVM (Node Version Manager):**
```bash
nvm use
```

**С автоматическим переключением (настройка NVM):**
Добавьте в `.zshrc` или `.bashrc`:
```bash
autoload -U add-zsh-hook
load-nvmrc() {
  local node_version="$(nvm version)"
  local nvmrc_path="$(nvm_find_nvmrc)"
  
  if [ -n "$nvmrc_path" ]; then
    local nvmrc_node_version=$(nvm version "$(cat "${nvmrc_path}")")
    
    if [ "$nvmrc_node_version" = "N/A" ]; then
      nvm install
    elif [ "$nvmrc_node_version" != "$node_version" ]; then
      nvm use
    fi
  fi
}
add-zsh-hook chpwd load-nvmrc
load-nvmrc
```

**С другими менеджерами версий:**
- `nodenv`: автоматически использует `.node-version`
- `n`: `n auto`
- `fnm`: `fnm use`

### Установка зависимостей и запуск

```bash
npm install
npm run dev
```

## Структура проекта

```
src/
├── composables/
│   ├── useFormValidation.ts
│   └── useHttp.ts
├── types/
│   ├── validation.ts
│   └── http.ts
├── components/
│   ├── LabmediaForm.vue
│   └── SimpleForm.vue
├── App.vue
└── main.js
```

## useFormValidation

### Описание

Универсальный composable для валидации форм с поддержкой:
- Произвольного количества полей
- Произвольного количества правил для каждого поля
- Реактивного состояния валидности формы и каждого поля
- Валидации при изменении и при потере фокуса
- Отслеживания состояний touched и dirty

### Типы

```typescript
type ValidationRule<T = any> = {
  validator: (value: T) => boolean
  message: string
}

type FieldRules<T = any> = {
  [K in keyof T]?: ValidationRule<T[K]>[]
}

type ValidationConfig<T = any> = {
  rules: FieldRules<T>
  validateOnChange?: boolean
  validateOnBlur?: boolean
}
```

### Использование

```typescript
import { useFormValidation } from '@/composables/useFormValidation'

const initialValues = {
  username: '',
  email: '',
  password: '',
  age: null
}

const validationConfig = {
  rules: {
    username: [
      {
        validator: (value) => value && value.length >= 3,
        message: 'Имя пользователя должно содержать минимум 3 символа'
      }
    ],
    email: [
      {
        validator: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
        message: 'Введите корректный email'
      }
    ]
  },
  validateOnChange: true,
  validateOnBlur: true
}

const {
  formData,
  fieldStates,
  validateField,
  validateForm,
  touchField,
  setFieldValue,
  resetForm,
  isFormValid,
  isFormDirty,
  formErrors
} = useFormValidation(initialValues, validationConfig)
```

### API

**Реактивные данные:**
- `formData` - данные формы
- `fieldStates` - состояние каждого поля (errors, isDirty, isTouched, isValid, value)
- `isFormValid` - валидна ли форма целиком
- `isFormDirty` - были ли изменения в форме
- `isFormTouched` - были ли взаимодействия с формой
- `formErrors` - объект всех ошибок формы

**Методы:**
- `validateField(fieldName)` - валидация отдельного поля
- `validateForm()` - валидация всей формы
- `touchField(fieldName)` - отметить поле как touched
- `setFieldValue(fieldName, value)` - установить значение поля
- `resetForm()` - сбросить форму к начальным значениям
- `resetField(fieldName)` - сбросить отдельное поле

## useHttp

### Описание

Универсальный composable для HTTP запросов с поддержкой:
- Всех HTTP методов (GET, POST, PUT, PATCH, DELETE)
- Гибкой конфигурации запросов
- Реактивных состояний загрузки, успеха, ошибки
- Query параметров
- Произвольных заголовков

### Типы

```typescript
type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'

type HttpRequestConfig = {
  url: string
  method?: HttpMethod
  headers?: Record<string, string>
  body?: any
  params?: Record<string, string | number | boolean>
}
```

### Использование

```typescript
import { useHttp } from '@/composables/useHttp'

const { 
  data, 
  error, 
  isLoading, 
  isSuccess, 
  isError, 
  status,
  post,
  get,
  put,
  patch,
  delete: del
} = useHttp()

const submitData = async () => {
  await post('https://api.example.com/users', {
    name: 'John',
    email: 'john@example.com'
  })
  
  if (isSuccess.value) {
    console.log('Success:', data.value)
  }
}

const fetchUsers = async () => {
  await get('https://api.example.com/users', { 
    page: 1, 
    limit: 10 
  })
}
```

### API

**Реактивные данные:**
- `data` - данные ответа
- `error` - ошибка запроса
- `status` - HTTP статус код
- `isLoading` - индикатор загрузки
- `isSuccess` - успешен ли запрос
- `isError` - есть ли ошибка

**Методы:**
- `execute(config)` - выполнить запрос с полной конфигурацией
- `get(url, params)` - GET запрос
- `post(url, body, headers)` - POST запрос
- `put(url, body, headers)` - PUT запрос
- `patch(url, body, headers)` - PATCH запрос
- `delete(url, headers)` - DELETE запрос
- `reset()` - сбросить состояние

## Демо

В проекте включена форма регистрации (LabmediaForm), демонстрирующая работу обоих composables:
- Валидация имени пользователя, email, пароля и возраста
- Отправка данных на тестовый API
- Визуализация всех состояний формы и HTTP запроса

## Технологии

- Vue 3 Composition API
- TypeScript
- Vite
- Реактивность из коробки

## Автор

Разработано как тестовое задание для демонстрации навыков работы с Vue 3, TypeScript и Composition API.
