/**
 * Middleware для обработки ошибок
 * Логирует ошибки и возвращает корректные HTTP статусы и сообщения
 */

/**
 * Глобальный обработчик ошибок
 * Перехватывает все ошибки и возвращает стандартизированный ответ
 */
const errorHandler = (err, req, res, next) => {
  // Логирование ошибки в консоль
  console.error('Ошибка:', {
    message: err.message,
    stack: err.stack,
    path: req.path,
    method: req.method,
    timestamp: new Date().toISOString()
  });

  // Определение статуса ошибки
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Внутренняя ошибка сервера';

  // Обработка специфических типов ошибок
  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = 'Ошибка валидации данных';
  } else if (err.name === 'UnauthorizedError') {
    statusCode = 401;
    message = 'Не авторизован';
  } else if (err.name === 'NotFoundError') {
    statusCode = 404;
    message = 'Ресурс не найден';
  }

  // Возврат ответа клиенту
  res.status(statusCode).json({
    success: false,
    error: message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
};

/**
 * Обработчик для несуществующих маршрутов (404)
 */
const notFoundHandler = (req, res, next) => {
  const error = new Error(`Маршрут не найден: ${req.originalUrl}`);
  error.statusCode = 404;
  next(error);
};

/**
 * Асинхронный wrapper для обработки ошибок в async функциях
 * Упрощает обработку ошибок в контроллерах
 */
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

module.exports = {
  errorHandler,
  notFoundHandler,
  asyncHandler
};
