# 🎵 Лендинг премиальной губной гармоники ручной сборки

Современный премиальный лендинг для губной гармоники ручной сборки с уникальными функциями:
- 🎸 Встроенные звукосниматели (pickups)
- 🎯 Запатентованная система клапанов с регулируемым воздушным потоком
- ✨ Интерактивная анимация сборки гармоники при скролле
- 💬 Интеграция с Telegram Bot API для мгновенных уведомлений о заявках

---

## 📋 Описание проекта

Этот проект представляет собой одностраничное приложение (SPA) с премиальным дизайном и интерактивными анимациями. Лендинг демонстрирует уникальные особенности ручной гармоники с помощью:

- **Glassmorphism эффектов** для современного визуального стиля
- **GSAP анимаций** с ScrollTrigger для плавной анимации при скролле
- **Exploded View** — интерактивной анимации сборки гармоники из отдельных компонентов
- **Мультиязычности** (RU/EN) с мгновенным переключением
- **Интеграции с Telegram** для получения уведомлений о заявках в реальном времени

---

## 🛠 Технологический стек

### Frontend

| Технология | Версия | Описание |
|------------|--------|----------|
| **HTML5** | - | Семантическая разметка |
| **CSS** | - | Кастомные стили с адаптивностью |
| **JavaScript** | ES6+ | Vanilla JS для логики взаимодействия |
| **GSAP** | Latest | Мощная платформа для анимаций |
| **SVG** | - | Векторная графика для компонентов гармоники |

### Backend

| Технология | Версия | Описание |
|------------|--------|----------|
| **Node.js** | LTS | Среда выполнения JavaScript |
| **Express.js** | ^4.18.2 | Веб-фреймворк для API |
| **dotenv** | ^16.3.1 | Управление переменными окружения |
| **cors** | ^2.8.5 | Поддержка CORS |
| **axios** | ^1.6.0 | HTTP клиент для Telegram API |

### Инструменты

| Инструмент | Описание |
|------------|----------|
| **Git** | Система контроля версий |
| **NPM** | Менеджер пакетов |
| **PM2** | Менеджер процессов для production |

---

## 📁 Структура проекта

```
harmonic/
├── public/                          # Статические файлы
│   ├── assets/                      # Ресурсы
│   │   ├── images/                  # Изображения
│   │   │   ├── hero-bg.svg          # Фон hero секции
│   │   │   ├── logo.svg             # Логотип
│   │   │   └── noise-texture.svg    # Текстура шума
│   │   ├── icons/                   # Иконки
│   │   │   ├── telegram.svg         # Иконка Telegram
│   │   │   ├── check.svg            # Иконка галочки
│   │   │   └── arrow-down.svg       # Иконка стрелки
│   │   └── svg/                     # SVG графика
│   │       ├── harmonica-complete.svg      # Собранная гармоника
│   │       └── harmonica-parts/             # Компоненты гармоники
│   │           ├── cover-top.svg           # Верхняя крышка
│   │           ├── cover-bottom.svg        # Нижняя крышка
│   │           ├── body.svg                # Корпус
│   │           ├── reed-plate-upper.svg    # Верхняя пластина
│   │           ├── reed-plate-lower.svg    # Нижняя пластина
│   │           ├── comb.svg                # Гребешок
│   │           └── pickups.svg              # Звукосниматели
│   ├── css/                         # Стили
│   │   └── main.css                 # Основные стили
│   ├── js/                          # JavaScript модули
│   │   ├── main.js                  # Инициализация приложения
│   │   ├── scroll-animation.js      # GSAP анимации при скролле
│   │   ├── language-switcher.js     # Переключатель языка
│   │   └── form-handler.js          # Обработка формы
│   └── index.html                   # Главная страница
├── src/                             # Backend код
│   ├── server.js                    # Главный файл сервера
│   ├── controllers/                 # Контроллеры
│   │   └── leadController.js        # Контроллер заявок
│   ├── routes/                      # Маршруты API
│   │   └── leadRoutes.js            # Маршруты заявок
│   ├── services/                    # Сервисы
│   │   └── telegramService.js       # Сервис Telegram
│   └── middleware/                  # Middleware
│       ├── errorHandler.js          # Обработчик ошибок
│       └── validation.js            # Валидация данных
├── .env.example                     # Пример переменных окружения
├── .gitignore                       # Git ignore правила
├── package.json                     # Зависимости проекта
├── package-lock.json                # Lock файл зависимостей
├── ARCHITECTURE.md                  # Архитектура проекта
└── README.md                        # Документация (этот файл)
```

---

## 🚀 Установка и запуск

### 1. Клонирование репозитория

```bash
git clone <repository-url>
cd harmonic
```

### 2. Установка зависимостей

```bash
npm install
```

### 3. Настройка переменных окружения

Скопируйте пример файла переменных окружения и отредактируйте его:

```bash
cp .env.example .env
```

Откройте файл [`.env`](.env:1) и заполните необходимые значения:

```env
# Server Configuration
PORT=3000
NODE_ENV=development

# Telegram Bot Configuration
BOT_TOKEN=123456789:ABCdefGHIjklMNOpqrsTUVwxyz
ADMIN_CHAT_IDS=123456789,987654321

# CORS Configuration (if needed)
ALLOWED_ORIGINS=http://localhost:3000

# Rate Limiting (optional)
RATE_LIMIT_WINDOW=900000
RATE_LIMIT_MAX_REQUESTS=10
```

### 4. Запуск сервера

Для локальной разработки:

```bash
npm start
# или
npm run dev
```

Сервер будет доступен по адресу: **http://localhost:3000**

### 5. Доступ к приложению

Откройте браузер и перейдите по адресу:
```
http://localhost:3000
```

---

## 🤖 Настройка Telegram бота

### Шаг 1: Создание бота через @BotFather

1. Откройте Telegram и найдите бота [@BotFather](https://t.me/BotFather)
2. Отправьте команду `/newbot`
3. Следуйте инструкциям:
   - Введите имя бота (например: `Harmonica Notifications Bot`)
   - Введите username бота (например: `harmonica_bot`)
4. Сохраните полученный **токен бота** (он выглядит как `123456789:ABCdefGHIjklMNOpqrsTUVwxyz`)

### Шаг 2: Получение ID чата администратора

1. Откройте Telegram и найдите бота [@userinfobot](https://t.me/userinfobot) или [@myidbot](https://t.me/myidbot)
2. Отправьте любое сообщение боту
3. Бот вернет ваш **ID чата** (число, например: `123456789`)

Если нужно добавить несколько администраторов, повторите этот шаг для каждого и запишите все ID через запятую.

### Шаг 3: Настройка переменных окружения

Откройте файл [`.env`](.env:1) и добавьте полученные значения:

```env
# Telegram Bot Configuration
BOT_TOKEN=123456789:ABCdefGHIjklMNOpqrsTUVwxyz
ADMIN_CHAT_IDS=123456789,987654321,555555555
```

### Шаг 4: Проверка работы бота

1. Запустите сервер: `npm start`
2. Откройте лендинг: http://localhost:3000
3. Заполните и отправьте форму заявки
4. Проверьте, что уведомление пришло в Telegram

---

## 📡 API документация

### POST /api/lead

Создание нового лида (заявки) и отправка уведомления в Telegram.

**Request Body:**

```json
{
  "name": "Иван Иванов",
  "contact": "ivan@example.com",
  "message": "Хочу узнать подробнее о модели"
}
```

**Поля запроса:**

| Поле | Тип | Обязательно | Описание |
|------|-----|-------------|----------|
| `name` | string | Да | Имя клиента (2-100 символов) |
| `contact` | string | Да | Email или телефон (5-100 символов) |
| `message` | string | Нет | Дополнительное сообщение (0-500 символов) |

**Success Response (200 OK):**

```json
{
  "success": true,
  "message": "Заявка успешно отправлена"
}
```

**Error Responses:**

**400 Bad Request** — Некорректные данные:

```json
{
  "success": false,
  "error": "Некорректный email или телефон"
}
```

**500 Internal Server Error** — Ошибка сервера:

```json
{
  "success": false,
  "error": "Ошибка при отправке уведомления"
}
```

**Пример запроса с curl:**

```bash
curl -X POST http://localhost:3000/api/lead \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Иван Иванов",
    "contact": "ivan@example.com",
    "message": "Хочу узнать подробнее о модели"
  }'
```

---

### GET /api/health

Проверка работоспособности сервера.

**Success Response (200 OK):**

```json
{
  "status": "ok",
  "timestamp": "2026-01-15T17:00:00.000Z"
}
```

**Пример запроса с curl:**

```bash
curl http://localhost:3000/api/health
```

---

## 💻 Разработка

### Структура кода

#### Frontend модули

**[`public/js/main.js`](public/js/main.js:1)** — Инициализация приложения
- Подключение всех модулей
- Глобальные настройки
- Обработчики событий

**[`public/js/scroll-animation.js`](public/js/scroll-animation.js:1)** — GSAP анимации
- Конфигурация ScrollTrigger
- Анимация сборки гармоники
- Параллакс эффекты
- Анимации появления секций

**[`public/js/language-switcher.js`](public/js/language-switcher.js:1)** — Переключатель языка
- Объект с переводами (RU/EN)
- Функция переключения языка
- Обновление текста без перезагрузки
- Сохранение выбора в localStorage

**[`public/js/form-handler.js`](public/js/form-handler.js:1)** — Обработка формы
- Валидация полей
- Отправка на backend
- Обработка ответов и ошибок
- UI фидбек (loading, success, error)

#### Backend модули

**[`server.js`](server.js:1)** — Главный файл сервера
- Инициализация Express приложения
- Настройка middleware
- Подключение маршрутов
- Обработка ошибок

**[`src/controllers/leadController.js`](src/controllers/leadController.js:1)** — Контроллер заявок
- Обработка POST /api/lead запросов
- Валидация данных
- Вызов сервиса Telegram

**[`src/routes/leadRoutes.js`](src/routes/leadRoutes.js:1)** — Маршруты API
- Определение маршрутов заявок
- Подключение middleware валидации

**[`src/services/telegramService.js`](src/services/telegramService.js:1)** — Сервис Telegram
- Отправка сообщений в Telegram
- Формирование уведомлений
- Обработка ошибок API

**[`src/middleware/validation.js`](src/middleware/validation.js:1)** — Middleware валидации
- Проверка входных данных
- Форматирование ошибок

**[`src/middleware/errorHandler.js`](src/middleware/errorHandler.js:1)** — Обработчик ошибок
- Глобальная обработка ошибок
- Форматирование ответов

### Добавление новых функций

#### Добавление нового API endpoint

1. Создайте контроллер в [`src/controllers/`](src/controllers/):
```javascript
// src/controllers/newController.js
exports.newAction = async (req, res) => {
  try {
    // Логика
    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
```

2. Добавьте маршрут в [`src/routes/`](src/routes/):
```javascript
const express = require('express');
const router = express.Router();
const { newAction } = require('../controllers/newController');

router.post('/new-endpoint', newAction);

module.exports = router;
```

3. Подключите маршрут в [`server.js`](server.js:1):
```javascript
const newRoutes = require('./src/routes/newRoutes');
app.use('/api', newRoutes);
```

#### Добавление новой анимации

1. Откройте [`public/js/scroll-animation.js`](public/js/scroll-animation.js:1)
2. Добавьте новый элемент в HTML
3. Создайте анимацию с GSAP:
```javascript
gsap.from(".new-element", {
  scrollTrigger: {
    trigger: ".new-element",
    start: "top 80%",
    toggleActions: "play none none reverse"
  },
  opacity: 0,
  y: 50,
  duration: 1
});
```

### Стиль кода

- **JavaScript:** Используйте ES6+ синтаксис (const/let, arrow functions, template literals)
- **Нейминг:** Используйте camelCase для переменных и функций, PascalCase для классов
- **Комментарии:** Добавляйте комментарии для сложной логики
- **Форматирование:** Используйте 2 пробела для отступов
- **Модульность:** Разделяйте код на модули по функциональности

---

## 🌐 Деплой

### Вариант 1: VPS с Nginx и PM2

#### 1. Подготовка сервера

```bash
# Обновление системы
sudo apt update && sudo apt upgrade -y

# Установка Node.js (LTS версия)
curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo -E bash -
sudo apt-get install -y nodejs

# Установка PM2
sudo npm install -g pm2

# Установка Nginx
sudo apt install -y nginx
```

#### 2. Развертывание проекта

```bash
# Клонирование репозитория
git clone <repository-url> /var/www/harmonic
cd /var/www/harmonic

# Установка зависимостей
npm install --production

# Настройка .env
nano .env
# Заполните переменные окружения
```

#### 3. Запуск с PM2

```bash
# Запуск приложения
pm2 start src/server.js --name "harmonic-landing"

# Сохранение списка процессов
pm2 save

# Настройка автозапуска при старте сервера
pm2 startup
# Выполните команду, которую покажет PM2
```

#### 4. Настройка Nginx

Создайте конфигурационный файл:

```bash
sudo nano /etc/nginx/sites-available/harmonic
```

Добавьте следующее содержимое:

```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Активируйте конфигурацию:

```bash
# Создание символической ссылки
sudo ln -s /etc/nginx/sites-available/harmonic /etc/nginx/sites-enabled/

# Проверка конфигурации
sudo nginx -t

# Перезапуск Nginx
sudo systemctl restart nginx
```

#### 5. Настройка SSL с Let's Encrypt

```bash
# Установка Certbot
sudo apt install -y certbot python3-certbot-nginx

# Получение SSL сертификата
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com

# Автоматическое продление сертификата
sudo certbot renew --dry-run
```

#### 6. Мониторинг с PM2

```bash
# Просмотр логов
pm2 logs harmonic-landing

# Мониторинг в реальном времени
pm2 monit

# Перезапуск приложения
pm2 restart harmonic-landing

# Остановка приложения
pm2 stop harmonic-landing
```

---

### Вариант 2: Облачные платформы

#### Heroku

1. **Установка Heroku CLI:**

```bash
# macOS
brew tap heroku/brew && brew install heroku

# Windows
# Скачайте установщик с https://devcenter.heroku.com/articles/heroku-cli

# Linux
curl https://cli-assets.heroku.com/install.sh | sh
```

2. **Вход в систему:**

```bash
heroku login
```

3. **Создание приложения:**

```bash
heroku create harmonic-landing
```

4. **Настройка переменных окружения:**

```bash
heroku config:set BOT_TOKEN=your_token
heroku config:set ADMIN_CHAT_IDS=id1,id2,id3
heroku config:set NODE_ENV=production
```

5. **Деплой:**

```bash
git push heroku main
```

6. **Открытие приложения:**

```bash
heroku open
```

---

#### Render

1. **Подключение репозитория:**
   - Зарегистрируйтесь на [render.com](https://render.com)
   - Подключите ваш Git репозиторий

2. **Создание Web Service:**
   - Нажмите "New +" → "Web Service"
   - Выберите репозиторий
   - Настройте:
     - **Name:** harmonic-landing
     - **Environment:** Node
     - **Build Command:** `npm install`
     - **Start Command:** `node src/server.js`

3. **Настройка переменных окружения:**
   - Добавьте `BOT_TOKEN`, `ADMIN_CHAT_IDS`, `NODE_ENV`
   - Нажмите "Deploy"

---

#### Railway

1. **Подключение репозитория:**
   - Зарегистрируйтесь на [railway.app](https://railway.app)
   - Нажмите "New Project" → "Deploy from GitHub repo"

2. **Настройка проекта:**
   - Выберите репозиторий
   - Railway автоматически определит Node.js

3. **Настройка переменных окружения:**
   - Перейдите в "Variables"
   - Добавьте `BOT_TOKEN`, `ADMIN_CHAT_IDS`, `NODE_ENV`

4. **Деплой:**
   - Railway автоматически задеплоит проект
   - Получите публичный URL

---

### Вариант 3: Vercel (только frontend)

Если нужно задеплоить только frontend:

1. **Установка Vercel CLI:**

```bash
npm install -g vercel
```

2. **Деплой:**

```bash
vercel
```

3. **Продуктивный деплой:**

```bash
vercel --prod
```

---

## 🔧 Troubleshooting

### Проблема: Сервер не запускается

**Симптомы:**
```
Error: listen EADDRINUSE: address already in use :::3000
```

**Решение:**
```bash
# Найти процесс, использующий порт 3000
# Windows
netstat -ano | findstr :3000
# Убить процесс
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:3000 | xargs kill -9
```

---

### Проблема: Telegram бот не отправляет уведомления

**Симптомы:**
- Форма отправляется успешно, но уведомление не приходит

**Решение:**

1. **Проверьте токен бота:**
```bash
curl https://api.telegram.org/bot<BOT_TOKEN>/getMe
```

2. **Проверьте ID чата администратора:**
```bash
curl https://api.telegram.org/bot<BOT_TOKEN>/getChat?chat_id=<CHAT_ID>
```

3. **Убедитесь, что бот запущен:**
```bash
curl https://api.telegram.org/bot<BOT_TOKEN>/getWebhookInfo
```

4. **Проверьте логи сервера:**
```bash
pm2 logs harmonic-landing
```

---

### Проблема: CORS ошибка

**Симптомы:**
```
Access to XMLHttpRequest at 'http://localhost:3000/api/lead' from origin 'http://localhost:3000' has been blocked by CORS policy
```

**Решение:**

Откройте [`.env`](.env:1) и добавьте:
```env
ALLOWED_ORIGINS=http://localhost:3000,https://yourdomain.com
```

Или для разработки разрешите все origins:
```env
ALLOWED_ORIGINS=*
```

---

### Проблема: Анимации не работают

**Симптомы:**
- GSAP анимации не проигрываются
- ScrollTrigger не срабатывает

**Решение:**

1. **Проверьте подключение GSAP:**
Откройте консоль браузера (F12) и проверьте, нет ли ошибок подключения скриптов.

2. **Проверьте наличие ScrollTrigger:**
```javascript
console.log(gsap.ScrollTrigger); // Должен быть объект
```

3. **Убедитесь, что секция имеет достаточную высоту:**
```css
.assembly-section {
  min-height: 200vh; /* Или больше */
}
```

4. **Проверьте консоль на ошибки JavaScript:**
Откройте DevTools → Console и исправьте все ошибки.

---

### Проблема: Переключатель языка не работает

**Симптомы:**
- Язык не переключается
- Текст не обновляется

**Решение:**

1. **Проверьте localStorage:**
```javascript
console.log(localStorage.getItem('language'));
```

2. **Убедитесь, что элементы имеют правильные атрибуты:**
```html
<h1 data-i18n="hero.title">Заголовок</h1>
```

3. **Проверьте объект переводов:**
```javascript
console.log(translations);
```

---

### Проблема: Форма не отправляется

**Симптомы:**
- Кнопка не реагирует
- Нет уведомления об успехе/ошибке

**Решение:**

1. **Проверьте консоль на ошибки:**
Откройте DevTools → Console

2. **Проверьте Network вкладку:**
- Отправьте форму
- Проверьте, есть ли запрос к `/api/lead`
- Проверьте статус ответа (должен быть 200)

3. **Проверьте валидацию:**
```javascript
// В form-handler.js
console.log(formData); // Проверьте данные формы
```

4. **Проверьте сервер:**
```bash
pm2 logs harmonic-landing
```

---

### Проблема: PM2 не сохраняет процессы

**Симптомы:**
- После перезагрузки сервера приложение не запускается

**Решение:**

```bash
# Сохраните список процессов
pm2 save

# Настройте автозапуск
pm2 startup
# Выполните команду, которую покажет PM2
```

---

### Проблема: Nginx возвращает 502 Bad Gateway

**Симптомы:**
- Сайт не открывается
- Nginx возвращает 502 ошибку

**Решение:**

1. **Проверьте, запущено ли приложение:**
```bash
pm2 status
```

2. **Проверьте порт в Nginx конфигурации:**
```nginx
proxy_pass http://localhost:3000; # Порт должен совпадать с PORT в .env
```

3. **Проверьте логи Nginx:**
```bash
sudo tail -f /var/log/nginx/error.log
```

4. **Перезапустите Nginx:**
```bash
sudo systemctl restart nginx
```

---

## 📄 Лицензия

Этот проект распространяется под лицензией **ISC**.

---

## 📞 Поддержка

Если у вас возникли вопросы или проблемы, пожалуйста:

1. Проверьте раздел [Troubleshooting](#-troubleshooting)
2. Изучите [ARCHITECTURE.md](ARCHITECTURE.md:1) для детальной информации
3. Создайте issue в репозитории проекта

---

## 🙏 Благодарности

- **GSAP** — Мощная платформа для анимаций
- **Express.js** — Минималистичный веб-фреймворк
- **Telegram** — Бесплатный API для ботов

---

## 📝 Дополнительные ресурсы

- [Документация GSAP](https://greensock.com/docs/)
- [Документация Express.js](https://expressjs.com/)
- [Telegram Bot API](https://core.telegram.org/bots/api)
- [Документация PM2](https://pm2.keymetrics.io/docs/usage/quick-start/)

---

**Создано с ❤️ для премиальных музыкальных инструментов**
