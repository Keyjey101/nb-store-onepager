/**
 * Маршруты для обработки лидов
 * Определяет API эндпоинты для работы с заявками
 */

const express = require('express');
const router = express.Router();
const { createLead, healthCheck } = require('../controllers/leadController');
const { validateLead } = require('../middleware/validation');

/**
 * POST /api/lead
 * Эндпоинт для получения новых лидов
 * Валидирует данные и отправляет уведомление в Telegram
 */
router.post('/lead', validateLead, createLead);

/**
 * GET /api/health
 * Эндпоинт для проверки здоровья сервера
 * Используется для мониторинга и проверки доступности
 */
router.get('/health', healthCheck);

module.exports = router;
