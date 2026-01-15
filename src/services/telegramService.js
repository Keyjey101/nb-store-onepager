/**
 * Сервис для отправки сообщений в Telegram
 * Интеграция с Telegram Bot API для уведомлений администраторов
 */

const axios = require('axios');

/**
 * Отправка уведомления о новом лиде в Telegram
 * @param {Object} leadData - Данные лида
 * @param {string} leadData.name - Имя клиента
 * @param {string} leadData.contact - Контакт (email или телефон)
 * @param {string} leadData.message - Дополнительное сообщение (опционально)
 * @returns {Promise<Object>} Результат отправки
 */
const sendLeadNotification = async (leadData) => {
  const { name, contact, message } = leadData;

  // Получение конфигурации из переменных окружения
  const botToken = process.env.BOT_TOKEN;
  const adminChatIds = process.env.ADMIN_CHAT_IDS;

  // Проверка наличия конфигурации
  if (!botToken) {
    throw new Error('BOT_TOKEN не найден в переменных окружения');
  }

  if (!adminChatIds) {
    throw new Error('ADMIN_CHAT_IDS не найден в переменных окружения');
  }

  // Парсинг списка ID администраторов
  const chatIds = adminChatIds.split(',').map(id => id.trim()).filter(id => id);

  if (chatIds.length === 0) {
    throw new Error('Список ADMIN_CHAT_IDS пуст');
  }

  console.log('📋 Параметры Telegram API:');
  console.log('  - BOT_TOKEN:', botToken ? `${botToken.substring(0, 10)}...` : 'NOT SET');
  console.log('  - ADMIN_CHAT_IDS:', chatIds);
  console.log('  - Chat IDs type:', chatIds.map(id => typeof id));
  console.log('  - Chat IDs parsed:', chatIds.map(id => parseInt(id)));

  // 🔍 ДИАГНОСТИКА: Проверка валидности токена и получение информации о боте
  console.log('\n🔍 ДИАГНОСТИКА: Проверка токена бота...');
  try {
    const botInfoUrl = `https://api.telegram.org/bot${botToken}/getMe`;
    const botInfoResponse = await axios.get(botInfoUrl);
    if (botInfoResponse.data.ok) {
      console.log('✅ Токен валиден. Информация о боте:');
      console.log('  - ID:', botInfoResponse.data.result.id);
      console.log('  - Имя:', botInfoResponse.data.result.first_name);
      console.log('  - Username:', botInfoResponse.data.result.username);
      console.log('  - Может отправлять сообщения:', botInfoResponse.data.result.can_send_messages);
    } else {
      console.error('❌ Токен невалиден:', botInfoResponse.data.description);
    }
  } catch (error) {
    console.error('❌ Ошибка проверки токена:', error.message);
  }

  // 🔍 ДИАГНОСТИКА: Проверка доступа к чатам
  console.log('\n🔍 ДИАГНОСТИКА: Проверка доступа к чатам...');
  for (const chatId of chatIds) {
    try {
      // Пробуем получить информацию о чате
      const getChatUrl = `https://api.telegram.org/bot${botToken}/getChat?chat_id=${chatId}`;
      const chatResponse = await axios.get(getChatUrl);
      if (chatResponse.data.ok) {
        console.log(`✅ Чат ${chatId} доступен:`);
        console.log('  - Тип:', chatResponse.data.result.type);
        console.log('  - Title:', chatResponse.data.result.title || chatResponse.data.result.first_name || 'N/A');
        console.log('  - Бот может писать:', chatResponse.data.result.can_send_messages);
      } else {
        console.error(`❌ Чат ${chatId} недоступен:`, chatResponse.data.description);
      }
    } catch (error) {
      console.error(`❌ Ошибка проверки чата ${chatId}:`, error.message);
      if (error.response?.data) {
        console.error('   - Response:', JSON.stringify(error.response.data));
      }
    }
  }

  // Формирование сообщения
  const telegramMessage = `
🔔 <b>Новый лид с сайта!</b>

👤 <b>Имя:</b> ${name}
📞 <b>Контакт:</b> ${contact}
${message ? `💬 <b>Сообщение:</b> ${message}` : ''}
📅 <b>Дата:</b> ${new Date().toLocaleString('ru-RU')}
  `.trim();

  console.log('📝 Формируемое сообщение:');
  console.log('  - Длина:', telegramMessage.length);
  console.log('  - Содержание:', telegramMessage);
  console.log('  - Кодировка сообщения:', Buffer.from(telegramMessage).toString('base64').substring(0, 50) + '...');

  // URL Telegram API
  const telegramApiUrl = `https://api.telegram.org/bot${botToken}/sendMessage`;

  // Отправка сообщения каждому администратору
  const results = [];
  const errors = [];

  for (const chatId of chatIds) {
    console.log(`📤 Отправка в чат ${chatId} (тип: ${typeof chatId})...`);
    
    const payload = {
      chat_id: chatId,
      text: telegramMessage,
      // parse_mode: 'HTML'
    };
    
    console.log('📦 Payload запроса:', JSON.stringify(payload, null, 2));
    
    try {
      const response = await axios.post(telegramApiUrl, payload);

      if (response.data.ok) {
        results.push({
          chatId,
          success: true,
          messageId: response.data.result.message_id
        });
        console.log(`✅ Уведомление успешно отправлено в чат ${chatId}`);
      } else {
        throw new Error(response.data.description || 'Неизвестная ошибка Telegram API');
      }
    } catch (error) {
      // Детальное логирование ошибки
      console.error(`❌ Ошибка отправки в чат ${chatId}:`);
      console.error('  - Error message:', error.message);
      console.error('  - Error code:', error.code);
      console.error('  - Error status:', error.response?.status);
      console.error('  - Error statusText:', error.response?.statusText);
      console.error('  - Response data:', JSON.stringify(error.response?.data, null, 2));
      console.error('  - Request config:', JSON.stringify(error.config, null, 2));
      
      const errorMsg = `Ошибка отправки в чат ${chatId}: ${error.message}`;
      console.error(`❌ ${errorMsg}`);
      errors.push({
        chatId,
        success: false,
        error: error.message,
        details: error.response?.data
      });
    }
  }

  // Если хотя бы одно сообщение отправлено успешно, считаем операцию успешной
  if (results.length > 0) {
    return {
      success: true,
      sent: results.length,
      total: chatIds.length,
      errors: errors.length > 0 ? errors : undefined
    };
  } else {
    throw new Error(
      `Не удалось отправить уведомление ни одному администратору. Ошибки: ${errors.map(e => e.error).join(', ')}`
    );
  }
};

module.exports = {
  sendLeadNotification
};
