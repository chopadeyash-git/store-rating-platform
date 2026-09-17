const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const { authenticate } = require("../middleware/authMiddleware");
const { validate } = require("../middleware/validationMiddleware");
const { registerRules, loginRules, changePasswordRules } = require("../validators/authValidator");

router.post("/register", registerRules, validate, authController.register);
router.post("/login", loginRules, validate, authController.login);
router.get("/me", authenticate, authController.getMe);
router.put("/password", authenticate, changePasswordRules, validate, authController.changePassword);

module.exports = router;
