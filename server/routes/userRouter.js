const Router = require("express").Router;
const router = new Router();
const userController = require("../controllers/userController");
const authMiddleware = require("../middleware/authMiddleware");
const checkRoleMiddleware = require("../middleware/checkRoleMiddleware"); // ← добавить

router.post("/registration", userController.registration);
router.post("/login", userController.login);
router.get("/auth", authMiddleware, userController.check);
router.delete(
  "/:id",
  authMiddleware,
  checkRoleMiddleware("ADMIN"),
  userController.delete,
);

module.exports = router;
