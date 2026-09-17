const express = require("express");
const router = express.Router();
const adminController = require("../controllers/adminController");
const { authenticate } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");
const { validate } = require("../middleware/validationMiddleware");
const { createUserRules, updateUserRules } = require("../validators/userValidator");
const { createStoreRules, updateStoreRules } = require("../validators/storeValidator");

// All admin routes require authentication + ADMIN role
router.use(authenticate, authorizeRoles("ADMIN"));

router.get("/dashboard", adminController.getDashboard);

router.get("/users", adminController.getUsers);
router.post("/users", createUserRules, validate, adminController.createUser);
router.get("/users/:id", adminController.getUserById);
router.put("/users/:id", updateUserRules, validate, adminController.updateUser);
router.delete("/users/:id", adminController.deleteUser);

router.get("/stores", adminController.getStores);
router.post("/stores", createStoreRules, validate, adminController.createStore);
router.get("/stores/:id", adminController.getStoreById);
router.put("/stores/:id", updateStoreRules, validate, adminController.updateStore);
router.delete("/stores/:id", adminController.deleteStore);

// Helper for frontend dropdowns
router.get("/store-owners", adminController.getStoreOwners);

module.exports = router;
