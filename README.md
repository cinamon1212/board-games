## Link to deployed app

https://board-games-cinamon1212.vercel.app/

## 🔐 Dev: сделать себя админом

1. Войти в приложение и скопировать UID пользователя
2. Выполнить команду:

```bash
bun run set-admin <YOUR_UID>
```

Нужны переменные `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY` (сервисный аккаунт Firebase).

## ✅ Проверки

```bash
bun run check   # oxlint (с типами), tsc, prettier --check
bun run lint:fix
bun run format
```
