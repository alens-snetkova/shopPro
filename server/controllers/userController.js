const { User, Basket } = require("../models/models");
const ApiError = require("../error/ApiError");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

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

      const jwtToken = jwt.sign(
        { id: user.id, email: user.email, role: user.role },
        process.env.SECRET_KEY,
        { expiresIn: "24h" },
      );

      return res.json({ token: jwtToken });
    } catch (e) {
      next(ApiError.internal(e.message));
    }
  }
  async login(req, res, next) {}
  async check(req, res, next) {
    try {
      const { id } = req.query;
      if (!id) {
        return next(ApiError.badRequest("Id is not defined"));
      }
      res.json(id);
    } catch (e) {
      next(ApiError.internal(e.message));
    }
  }
  async delete(req, res, next) {
    try {
      const { id } = req.params;
      const user = await User.findByPk(id);
      if (!user) {
        return next(ApiError.badRequest("User not found"));
      }
      await user.destroy();
      return res.json({ message: "User deleted" });
    } catch (e) {
      next(ApiError.badRequest(e.message));
    }
  }
}

module.exports = new UserController();
