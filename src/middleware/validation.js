/**
 * Middleware для валидации данных
 * Проверяет поля name и contact на корректность
 */

/**
 * Валидация данных лида
 * Проверяет обязательные поля: name и contact
 */
const validateLead = (req, res, next) => {
  const { name, contact } = req.body;

  // Проверка наличия обязательных полей
  if (!name || !contact) {
    return res.status(400).json({
      success: false,
      error: 'Поля "name" и "contact" обязательны для заполнения'
    });
  }

  // Проверка на пустые значения
  if (name.trim() === '' || contact.trim() === '') {
    return res.status(400).json({
      success: false,
      error: 'Поля "name" и "contact" не могут быть пустыми'
    });
  }

  // Валидация имени (2-100 символов)
  if (name.length < 2 || name.length > 100) {
    return res.status(400).json({
      success: false,
      error: 'Имя должно содержать от 2 до 100 символов'
    });
  }

  // Валидация контакта (5-100 символов)
  if (contact.length < 5 || contact.length > 100) {
    return res.status(400).json({
      success: false,
      error: 'Контакт должен содержать от 5 до 100 символов'
    });
  }

  // Простая валидация email или телефона
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRegex = /^[\d\s\+\-\(\)]+$/;

  if (!emailRegex.test(contact) && !phoneRegex.test(contact)) {
    return res.status(400).json({
      success: false,
      error: 'Некорректный email или телефон'
    });
  }

  // Валидация пройдена успешно
  next();
};

module.exports = {
  validateLead
};
