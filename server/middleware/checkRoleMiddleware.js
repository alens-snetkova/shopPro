const jwt = require("jsonwebtoken");

module.exports = function (role) {
  return function (req, res, next) {
    // Пропускаем preflight-запросы CORS
    if (req.method === "OPTIONS") {
      return next();
    }

    try {
      // 1. Проверяем, есть ли вообще заголовок
      const authHeader = req.headers.authorization;
      if (!authHeader) {
        return res.status(401).json({ message: "Пользователь не авторизован" });
      }

      // 2. Извлекаем токен (формат: "Bearer <token>")
      const token = authHeader.split(" ")[1];
      if (!token) {
        return res.status(401).json({ message: "Пользователь не авторизован" });
      }

      // 3. Верифицируем токен
      const decoded = jwt.verify(token, process.env.SECRET_KEY);
      if (decoded.role !== role) {
        return res.status(403).json({ message: "Доступ запрещен" });
      }

      // 4. Сохраняем данные пользователя в запрос
      req.user = decoded;

      // 5. Передаём управление дальше
      next();
    } catch (e) {
      // Если токен просрочен или подделан
      return res.status(401).json({ message: "Пользователь не авторизован" });
    }
  };
};
