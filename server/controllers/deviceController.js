const uuid = require("uuid");
const path = require("path");
const { Device, DeviceInfo } = require("../models/models");
const ApiError = require("../error/ApiError");

class DeviceController {
  async create(req, res, next) {
    try {
      let { name, price, brandId, typeId, info } = req.body;
      const img = req.files.img;
      let fileName = uuid.v4() + ".jpg";
      await img.mv(path.resolve(__dirname, "..", "static", fileName));

      const device = await Device.create({
        name,
        price,
        brandId,
        typeId,
        info,
        img: fileName,
      });

      if (info) {
        info = JSON.parse(info);
        info.forEach((i) =>
          DeviceInfo.create({
            title: i.title,
            description: i.description,
            deviceId: device.id,
          }),
        );
      }
      return res.json(device);
    } catch (e) {
      next(ApiError.badRequest(e.message));
    }
  }

  async getAll(req, res, next) {
    try {
      let { brandId, typeId, typeid, limit, page } = req.query;
      typeId = typeId || typeid;
      page = Number(page) || 1;
      limit = Number(limit) || 9;
      let offset = page * limit - limit;
      let devices;

      if (brandId && typeId) {
        devices = await Device.findAndCountAll({
          where: { brandId, typeId },
          limit,
          offset,
        });
      } else if (brandId) {
        devices = await Device.findAndCountAll({
          where: { brandId },
          limit,
          offset,
        });
      } else if (typeId) {
        devices = await Device.findAndCountAll({
          where: { typeId },
          limit,
          offset,
        });
      } else {
        devices = await Device.findAndCountAll({ limit, offset });
      }

      return res.json(devices);
    } catch (e) {
      next(ApiError.internal(e.message));
    }
  }

  async getOne(req, res, next) {
    try {
      const { id } = req.params;
      const device = await Device.findOne({
        where: { id },
        include: [{ model: DeviceInfo, as: "info" }],
      });
      if (!device) {
        return next(ApiError.badRequest("Device not found"));
      }
      return res.json(device);
    } catch (e) {
      next(ApiError.internal(e.message));
    }
  }
  async delete(req, res, next) {
    try {
      const { id } = req.params;
      const device = await Device.findByPk(id);

      if (!device) {
        return next(ApiError.badRequest("Device not found"));
      }

      await DeviceInfo.destroy({ where: { deviceId: id } });

      await device.destroy();
      return res.json({ message: "Device deleted successfully" });
    } catch (e) {
      next(ApiError.badRequest(e.message));
    }
  }
}

module.exports = new DeviceController();
