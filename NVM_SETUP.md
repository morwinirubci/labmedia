# Настройка автоматического переключения версии Node.js

## Что сделано

Добавлены файлы для автоматического управления версией Node.js:
- `.nvmrc` - для NVM (Node Version Manager)
- `.node-version` - для других менеджеров (nodenv, fnm, asdf)

## Быстрый старт

### Разовое использование

```bash
nvm use
```

Эта команда прочитает `.nvmrc` и переключится на Node.js 20.19.0

Если версия не установлена:
```bash
nvm install 20.19.0
nvm use
```

## Автоматическое переключение

### Для zsh (macOS по умолчанию)

Добавьте в `~/.zshrc`:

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

После этого перезапустите терминал или выполните:
```bash
source ~/.zshrc
```

### Для bash

Добавьте в `~/.bashrc` или `~/.bash_profile`:

```bash
cdnvm() {
    cd "$@" || return $?
    nvm_path="$(nvm_find_nvmrc)"

    if [ -n "$nvm_path" ]; then
        nvm_version=$(cat "${nvm_path}")
        if [ "$(nvm version)" != "$nvm_version" ]; then
            nvm use
        fi
    fi
}
alias cd='cdnvm'
```

## Альтернативные менеджеры версий

### fnm (Fast Node Manager)

```bash
fnm use
```

Автоматическое переключение (добавьте в `.zshrc` или `.bashrc`):
```bash
eval "$(fnm env --use-on-cd)"
```

### nodenv

```bash
nodenv install 20.19.0
```

Автоматически использует `.node-version`

### asdf

```bash
asdf install nodejs 20.19.0
```

Автоматически использует `.node-version`

## Проверка версии

```bash
node --version
```

Должно вывести: `v20.19.0`

## Установка NVM (если не установлен)

### macOS/Linux

```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
```

или

```bash
wget -qO- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
```

После установки перезапустите терминал.

## Полезные команды NVM

```bash
nvm list                  # Список установленных версий
nvm list-remote           # Список доступных версий
nvm install 20.19.0       # Установить конкретную версию
nvm use 20.19.0           # Использовать конкретную версию
nvm alias default 20.19.0 # Установить версию по умолчанию
nvm current               # Текущая версия
```

## Troubleshooting

### Ошибка: "nvm: command not found"

NVM не установлен или не добавлен в PATH. Установите NVM по инструкции выше.

### Ошибка: "Version '20.19.0' not found"

Версия не установлена. Выполните:
```bash
nvm install 20.19.0
```

### После переключения версии проект не запускается

Переустановите зависимости:
```bash
rm -rf node_modules package-lock.json
npm install
```

## Для Windows

Используйте [nvm-windows](https://github.com/coreybutler/nvm-windows):

```bash
nvm install 20.19.0
nvm use 20.19.0
```

