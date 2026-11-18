const { Brand } = require("../models/models");
const ApiError = require("../error/ApiError");

class BrandController {
  async create(req, res, next) {
    try {
      const { name } = req.body;
      if (!name) {
        return next(ApiError.badRequest("Name is required"));
      }
      const brand = await Brand.create({ name });
      return res.json(brand);
    } catch (e) {
      next(ApiError.internal(e.message));
    }
  }
  async getAll(req, res, next) {
    try {
      const brands = await Brand.findAll();
      return res.json(brands);
    } catch (e) {
      next(ApiError.internal(e.message));
    }
  }
  async delete(req, res, next) {
    try {
      const { id } = req.params;
      const brand = await Brand.findByPk(id);
      if (!brand) {
        return next(ApiError.badRequest("Brand not found"));
      }
      await brand.destroy();
      return res.json({ message: "Brand deleted" });
    } catch (e) {
      next(ApiError.badRequest(e.message));
    }
  }
}

module.exports = new BrandController();
