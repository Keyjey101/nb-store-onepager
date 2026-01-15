/**
 * Контроллер для обработки запросов лидов
 * Обрабатывает POST /api/lead запросы и управляет отправкой уведомлений
 */

const { sendLeadNotification } = require('../services/telegramService');

/**
 * Обработка создания нового лида
 * POST /api/lead
 */
const createLead = async (req, res, next) => {
  try {
    // Получение данных из тела запроса
    const { name, contact, message } = req.body;

    console.log('📝 Получен новый лид:', { name, contact, message });

    // Отправка уведомления в Telegram
    const result = await sendLeadNotification({ name, contact, message });

    console.log('✅ Уведомление успешно отправлено:', result);

    // Возврат успешного ответа
    res.status(200).json({
      success: true,
      message: 'Заявка успешно отправлена',
      data: {
        sent: result.sent,
        total: result.total
      }
    });
  } catch (error) {
    console.error('❌ Ошибка при создании лида:', error);
    next(error);
  }
};

/**
 * Проверка здоровья сервера
 * GET /api/health
 */
const healthCheck = (req, res) => {
  res.status(200).json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
};

module.exports = {
  createLead,
  healthCheck
};
