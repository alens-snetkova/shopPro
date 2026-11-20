const { User, Basket } = require("../models/models");
const ApiError = require("../error/ApiError");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const generateJwt = (id, email, role) => {
  return jwt.sign({ id, email, role }, process.env.SECRET_KEY, {
    expiresIn: "24h",
  });
};

class UserController {
  async registration(req, res, next) {
    try {
      const { email, password, role } = req.body;
      if (!email || !password) {
        return next(ApiError.badRequest("Некорректный email или пароль"));
      }

      const candidate = await User.findOne({ where: { email } });
      if (candidate) {
        return next(
          ApiError.badRequest("Пользователь с таким email уже существует"),
        );
      }

      const hashPassword = await bcrypt.hash(password, 5);
      const user = await User.create({ email, role, password: hashPassword });
      const basket = await Basket.create({ userId: user.id });

      const jwtToken = generateJwt(user.id, user.email, user.role);

      return res.json({ token: jwtToken });
    } catch (e) {
      next(ApiError.internal(e.message));
    }
  }
  async login(req, res, next) {
    try {
      const { email, password } = req.body;
      const user = await User.findOne({ where: { email } });
      if (!user) {
        return next(ApiError.badRequest("Пользователь не найден"));
      }
      const isPasswordValid = bcrypt.compareSync(password, user.password);
      if (!isPasswordValid) {
        return next(ApiError.badRequest("Неверный пароль"));
      }
      const jwtToken = generateJwt(user.id, user.email, user.role);
      return res.json({ token: jwtToken });
    } catch (e) {
      next(ApiError.internal(e.message));
    }
  }
  async check(req, res, next) {
    try {
      // req.user уже добавлен authMiddleware-ом
      return res.json({
        message: "Пользователь авторизован",
        user: req.user,
      });
    } catch (e) {
      next(ApiError.internal(e.message));
    }
  }
  async delete(req, res, next) {
    try {
      const { id } = req.params;
      const user = await User.findByPk(id);
      if (!user) {
        return next(ApiError.badRequest("Пользователь не найден"));
      }
      await user.destroy();
      return res.json({ message: "Пользователь удален" });
    } catch (e) {
      next(ApiError.badRequest(e.message));
    }
  }
}

module.exports = new UserController();
