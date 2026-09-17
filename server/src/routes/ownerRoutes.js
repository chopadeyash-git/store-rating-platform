const express = require("express");
const router = express.Router();
const ownerController = require("../controllers/ownerController");
const { authenticate } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");

// Only STORE_OWNER role
router.get("/dashboard", authenticate, authorizeRoles("STORE_OWNER"), ownerController.getDashboard);

module.exports = router;
