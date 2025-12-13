# 🚀 Деплой TicTacGlow

## 📋 Требования

- **Локально**: Node.js 18+, npm, Ansible
- **На сервере**: Node.js 18+, PM2, Nginx, Certbot

## ⚡ Быстрый деплой

```bash
cd deploy
./deploy.sh
```

Это:
1. Соберёт Nuxt локально
2. Синхронизирует `.output/` на сервер
3. Перезапустит PM2
4. Проверит работоспособность

## 🔧 Режимы деплоя

| Режим | Команда | Описание |
|-------|---------|----------|
| quick | `./deploy.sh` | Быстрый rsync (по умолчанию) |
| code | `./deploy.sh code` | Ansible: сборка + код + PM2 |
| nginx | `./deploy.sh nginx` | Ansible: только nginx конфиг |
| full | `./deploy.sh full` | Ansible: полный деплой + SSL |

## 🔐 Настройка .env на сервере

**Первый раз** нужно создать `.env` на сервере:

```bash
ssh root@89.169.3.177 'cat > /var/www/tic-tac-glow/.env << EOF
TELEGRAM_BOT_TOKEN=123456:ABC-DEF1234ghIkl-zyx57W2v1u123ew11
TELEGRAM_CHAT_ID=123456789
EOF'
```

### Как получить токены:

1. **Bot Token**: напиши @BotFather → `/newbot`
2. **Chat ID**: 
   - Добавь бота в чат
   - Открой `https://api.telegram.org/bot<TOKEN>/getUpdates`
   - Найди `"chat":{"id":...}`

## 📂 Структура на сервере

```
/var/www/tic-tac-glow/
├── .output/              # Nuxt build
│   ├── server/
│   │   └── index.mjs     # Entrypoint
│   └── public/           # Static assets
├── .env                  # Environment variables
├── ecosystem.config.cjs  # PM2 config
├── logs/
│   ├── out.log
│   └── error.log
└── package.json
```

## 🔍 Проверка

```bash
# PM2 статус
ssh root@89.169.3.177 'pm2 status tic-tac-glow'

# Логи
ssh root@89.169.3.177 'pm2 logs tic-tac-glow --lines 50'

# Локальный health check
ssh root@89.169.3.177 'curl -I http://127.0.0.1:3004'
```

## 🌐 Конфигурация

| Параметр | Значение |
|----------|----------|
| Домен | ttt.devisfun.ru |
| Порт | 3004 |
| Директория | /var/www/tic-tac-glow |
| PM2 app | tic-tac-glow |

## ⚠️ Безопасность

- Этот playbook **НЕ затрагивает** другие сайты на сервере
- Nginx конфиг создаётся только для `tic-tac-glow`
- PM2 управляет только процессом `tic-tac-glow`
- SSL сертификат получается только для `ttt.devisfun.ru`

## 🔄 Обновление

После изменений в коде:

```bash
# Из папки deploy/
./deploy.sh
```

Или через Ansible:

```bash
cd deploy/ansible
ansible-playbook -i inventory.ini playbook.yml --tags code
```
