# Техническая документация

## Архитектура решения

### useFormValidation

#### Принципы проектирования

1. **Универсальность**: Работает с любым типом формы через generic тип `T extends Record<string, any>`
2. **Реактивность**: Использует `reactive` и `computed` из Vue 3 для автоматического отслеживания изменений
3. **Гибкость**: Поддерживает произвольное количество полей и правил валидации
4. **Типобезопасность**: Полная типизация TypeScript для предотвращения ошибок

#### Структура данных

**ValidationRule** - базовый тип правила валидации:
```typescript
type ValidationRule<T = any> = {
  validator: (value: T) => boolean
  message: string
}
```

**FieldState** - состояние отдельного поля:
```typescript
type FieldState = {
  value: any
  errors: string[]
  isDirty: boolean
  isTouched: boolean
  isValid: boolean
}
```

**ValidationConfig** - конфигурация валидации:
```typescript
type ValidationConfig<T = any> = {
  rules: FieldRules<T>
  validateOnChange?: boolean
  validateOnBlur?: boolean
}
```

#### Возвращаемые значения

- `formData` - реактивные данные формы
- `fieldStates` - реактивное состояние каждого поля
- `isFormValid` - computed значение валидности всей формы
- `isFormDirty` - computed значение, указывающее на изменения
- `isFormTouched` - computed значение, указывающее на взаимодействие с формой
- `formErrors` - computed объект со всеми ошибками

#### Методы

- `validateField(fieldName)` - валидация конкретного поля
- `validateForm()` - валидация всей формы
- `touchField(fieldName)` - отметка поля как затронутого
- `setFieldValue(fieldName, value)` - установка значения с опциональной валидацией
- `resetForm()` - сброс формы к начальным значениям
- `resetField(fieldName)` - сброс конкретного поля

#### Особенности реализации

1. **Обход типизации реактивных объектов**: Использование `as any` для обхода ограничений TypeScript при индексации реактивных объектов
2. **Lazy validation**: Валидация происходит только при необходимости (onChange/onBlur)
3. **Независимость полей**: Каждое поле имеет собственное состояние
4. **Множественные правила**: Все правила проверяются последовательно

### useHttp

#### Принципы проектирования

1. **Универсальность**: Поддержка всех HTTP методов
2. **Реактивность**: Автоматическое обновление состояний
3. **Типобезопасность**: Generic тип для типизации ответа
4. **Удобство**: Методы-хелперы для каждого HTTP метода

#### Структура данных

**HttpRequestConfig** - конфигурация запроса:
```typescript
type HttpRequestConfig = {
  url: string
  method?: HttpMethod
  headers?: Record<string, string>
  body?: any
  params?: Record<string, string | number | boolean>
}
```

**HttpState** - состояние HTTP запроса:
```typescript
type HttpState<T = any> = {
  data: T | null
  error: Error | null
  isLoading: boolean
  isSuccess: boolean
  isError: boolean
  status: number | null
}
```

#### Возвращаемые значения

Все значения обернуты в `readonly()` для предотвращения внешних изменений:

- `data` - данные ответа (readonly ref)
- `error` - ошибка запроса (readonly ref)
- `status` - HTTP статус (readonly ref)
- `isLoading` - состояние загрузки (readonly ref)
- `isSuccess` - computed успешности запроса (readonly)
- `isError` - computed наличия ошибки (readonly)

#### Методы

- `execute(config)` - выполнение запроса с полной конфигурацией
- `get(url, params)` - GET запрос с query параметрами
- `post(url, body, headers)` - POST запрос
- `put(url, body, headers)` - PUT запрос
- `patch(url, body, headers)` - PATCH запрос
- `delete(url, headers)` - DELETE запрос
- `reset()` - сброс состояния

#### Особенности реализации

1. **Query параметры**: Автоматическое построение query string из объекта
2. **Content-Type**: Автоматическая установка `application/json`
3. **JSON парсинг**: Автоматическое определение типа ответа
4. **Error handling**: Обработка как network ошибок, так и HTTP ошибок
5. **Readonly состояние**: Защита от случайных изменений состояния извне

## Validators Utility

Набор готовых валидаторов для типовых случаев:

- `required()` - обязательное поле
- `minLength()` / `maxLength()` - ограничения длины строки
- `email()` - валидация email
- `url()` - валидация URL
- `phone()` - валидация телефона
- `min()` / `max()` / `between()` - числовые ограничения
- `pattern()` - кастомное регулярное выражение
- `alphanumeric()` / `alpha()` / `numeric()` - символьные ограничения
- `strongPassword()` - валидация сложного пароля
- `match()` - сравнение с другим полем
- `custom()` - полностью кастомный валидатор

Каждый валидатор возвращает `ValidationRule` и может быть использован напрямую в конфигурации.

## Производительность

### Оптимизации

1. **Computed values**: Использование `computed` для кеширования вычислений
2. **Readonly refs**: Предотвращение ненужных обновлений
3. **Lazy validation**: Валидация только при необходимости
4. **Минимальные пересчеты**: Изменение только затронутых полей

### Рекомендации

1. Не создавать избыточное количество правил валидации
2. Использовать `validateOnChange: false` для тяжелых форм
3. Выносить асинхронные валидации в отдельные вызовы
4. Переиспользовать экземпляры `useHttp` для одного API

## Масштабируемость

### Расширение валидаторов

Легко добавить новые валидаторы в `validators.ts`:

```typescript
export const validators = {
  ...existing,
  creditCard: (message?: string): ValidationRule<string> => ({
    validator: (value: string) => /^[0-9]{16}$/.test(value),
    message: message || 'Неверный формат карты'
  })
}
```

### Расширение HTTP

Легко добавить interceptors или middleware:

```typescript
const useHttpWithAuth = () => {
  const http = useHttp()
  const token = useAuthStore().token
  
  return {
    ...http,
    execute: (config) => {
      return http.execute({
        ...config,
        headers: {
          ...config.headers,
          'Authorization': `Bearer ${token}`
        }
      })
    }
  }
}
```

## Тестирование

### Unit тесты

Composables легко тестировать с помощью `@vue/test-utils`:

```typescript
import { useFormValidation } from '@/composables/useFormValidation'

describe('useFormValidation', () => {
  it('validates required field', () => {
    const { validateField, fieldStates } = useFormValidation(
      { email: '' },
      { rules: { email: [validators.required()] } }
    )
    
    validateField('email')
    expect(fieldStates.email.isValid).toBe(false)
  })
})
```

### Integration тесты

Компоненты с формами можно тестировать end-to-end.

## Совместимость

- Vue 3.x (Composition API)
- TypeScript 4.5+
- Современные браузеры (ES2020+)
- Node.js 20.19+ или 22.12+ (для сборки)

## Безопасность

1. Валидация только на клиенте недостаточна - требуется серверная валидация
2. XSS защита - не использовать `v-html` с пользовательскими данными
3. CSRF токены должны добавляться отдельно в HTTP запросы
4. Чувствительные данные не логировать в консоль

## Лицензия

Этот код создан в качестве тестового задания и может быть свободно использован.

