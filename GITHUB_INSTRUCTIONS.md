# Инструкция по загрузке на GitHub

## Шаг 1: Создать репозиторий на GitHub

1. Перейти на https://github.com
2. Нажать "New repository"
3. Указать название репозитория (например, `labmedia-test`)
4. Оставить репозиторий публичным или приватным (по желанию)
5. **НЕ** инициализировать с README, .gitignore или лицензией
6. Нажать "Create repository"

## Шаг 2: Связать локальный репозиторий с GitHub

```bash
cd /Users/evgenijvaganov/Desktop/projects/labmedia/labmedia

git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

git branch -M main

git push -u origin main
```

Замените `YOUR_USERNAME` и `YOUR_REPO_NAME` на ваши значения.

## Шаг 3: Проверка

После выполнения команд выше, обновите страницу репозитория на GitHub. Вы должны увидеть все файлы проекта.

## Пример полной последовательности команд

```bash
cd /Users/evgenijvaganov/Desktop/projects/labmedia/labmedia

git remote add origin https://github.com/username/labmedia-test.git

git branch -M main

git push -u origin main
```

## Альтернативный способ (если нужно переименовать ветку)

Если у вас уже есть ветка master (а не main):

```bash
git branch -M main
git remote add origin https://github.com/username/labmedia-test.git
git push -u origin main
```

## Что будет загружено

Все файлы проекта, включая:
- Исходный код (src/)
- Конфигурационные файлы
- Документация (README.md, TECHNICAL.md, EXAMPLES.md, etc.)
- package.json и package-lock.json
- TypeScript конфигурация
- .gitignore

**НЕ** будет загружено (благодаря .gitignore):
- node_modules/
- dist/
- Системные файлы (.DS_Store)
- IDE файлы (кроме разрешенных)

## Текущий коммит

У вас уже есть коммит с названием "test":
```
ad42c72 test
```

Этот коммит содержит все файлы проекта.

## После загрузки

Репозиторий готов для:
- Клонирования и запуска другими разработчиками
- Код-ревью
- CI/CD настройки
- Дальнейшей разработки

## Установка и запуск для других разработчиков

После загрузки на GitHub, другие разработчики смогут:

```bash
git clone https://github.com/username/labmedia-test.git
cd labmedia-test
npm install
npm run dev
```

## Готово!

Теперь вы можете отправить ссылку на репозиторий работодателю.

