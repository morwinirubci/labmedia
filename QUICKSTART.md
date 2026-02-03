# Быстрый старт

## Установка

### Переключение версии Node.js (рекомендуется)

Проект требует Node.js 20.19+ или 22.12+. Используйте файл `.nvmrc`:

```bash
nvm use
```

### Установка зависимостей

```bash
npm install
```

## Запуск

```bash
npm run dev
```

## Проверка типов

```bash
npm run type-check
```

## Сборка

```bash
npm run build
```

## Основные файлы

### Composables (главные файлы задания)

- `src/composables/useFormValidation.ts` - универсальный composable для валидации форм
- `src/composables/useHttp.ts` - универсальный composable для HTTP запросов

### Типы

- `src/types/validation.ts` - типы для валидации
- `src/types/http.ts` - типы для HTTP запросов

### Утилиты

- `src/utils/validators.ts` - готовые валидаторы

### Примеры использования

- `src/components/LabmediaForm.vue` - полноценная форма регистрации
- `src/components/SimpleForm.vue` - простой пример с готовыми валидаторами

## Быстрый пример - Валидация

```typescript
import { useFormValidation } from '@/composables/useFormValidation'
import { validators } from '@/utils/validators'

const { formData, isFormValid, validateForm } = useFormValidation(
  { email: '', password: '' },
  {
    rules: {
      email: [validators.required(), validators.email()],
      password: [validators.required(), validators.minLength(8)]
    },
    validateOnChange: true
  }
)
```

## Быстрый пример - HTTP

```typescript
import { useHttp } from '@/composables/useHttp'

const { data, isLoading, post } = useHttp()

await post('https://api.example.com/users', {
  name: 'John',
  email: 'john@example.com'
})

if (data.value) {
  console.log('Success:', data.value)
}
```

## Структура проекта

```
src/
├── composables/          # Основные composables
│   ├── useFormValidation.ts
│   └── useHttp.ts
├── types/                # TypeScript типы
│   ├── validation.ts
│   └── http.ts
├── utils/                # Утилиты
│   └── validators.ts
└── components/           # Демо компоненты
    ├── LabmediaForm.vue
    └── SimpleForm.vue
```

## Документация

- `README.md` - основная документация
- `TECHNICAL.md` - техническая документация
- `EXAMPLES.md` - примеры использования
- `QUICKSTART.md` - этот файл

## Особенности реализации

### useFormValidation

- Работает с любым типом формы
- Поддерживает произвольное количество полей и правил
- Реактивное состояние валидности
- Отслеживание touched и dirty состояний
- Валидация на изменение и на blur

### useHttp

- Поддержка всех HTTP методов (GET, POST, PUT, PATCH, DELETE)
- Реактивные состояния загрузки, успеха, ошибки
- Query параметры
- Кастомные заголовки
- Автоматический парсинг JSON

## Требования

- Node.js 20.19+ или 22.12+
- npm 8+

## Технологии

- Vue 3.5+
- TypeScript 5+
- Vite 7+
- Composition API

