/**
 * Главный файл сервера
 * Инициализация Express приложения и настройка middleware
 */

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const leadRoutes = require('./src/routes/leadRoutes');
const { errorHandler, notFoundHandler } = require('./src/middleware/errorHandler');

// Инициализация Express приложения
const app = express();

// Получение порта из переменных окружения или использование 3000 по умолчанию
const PORT = process.env.PORT || 3000;

// Middleware для парсинга JSON
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Middleware для CORS
app.use(cors({
  origin: process.env.ALLOWED_ORIGINS || '*',
  credentials: true
}));

// Логирование запросов в development режиме
if (process.env.NODE_ENV === 'development') {
  app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
    next();
  });
}

// Подключение API маршрутов
app.use('/api', leadRoutes);

// Обслуживание статических файлов из директории public
app.use(express.static(path.join(__dirname, 'public')));

// Обработка SPA (Single Page Application) - все остальные маршруты возвращают index.html
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Обработчик для несуществующих маршрутов (404)
app.use(notFoundHandler);

// Глобальный обработчик ошибок
app.use(errorHandler);

// Запуск сервера
app.listen(PORT, () => {
  console.log('='.repeat(50));
  console.log(`🚀 Сервер запущен на порту ${PORT}`);
  console.log(`📂 Режим: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🌐 URL: http://localhost:${PORT}`);
  console.log('='.repeat(50));
});

// Обработка необработанных исключений
process.on('uncaughtException', (err) => {
  console.error('❌ Необработанное исключение:', err);
  process.exit(1);
});

// Обработка необработанных отклонений Promise
process.on('unhandledRejection', (reason, promise) => {
  console.error('❌ Необработанное отклонение Promise:', reason);
  process.exit(1);
});

module.exports = app;
