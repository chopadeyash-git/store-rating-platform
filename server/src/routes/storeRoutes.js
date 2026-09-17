const express = require("express");
const router = express.Router();
const storeController = require("../controllers/storeController");
const { authenticate } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

// Stores are viewable by both ADMIN and USER
router.get("/", authenticate, authorizeRoles("USER", "ADMIN"), storeController.getStores);
router.get("/:id", authenticate, authorizeRoles("USER", "ADMIN"), storeController.getStoreById);

module.exports = router;
