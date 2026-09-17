const express = require("express");
const router = express.Router();
const ratingController = require("../controllers/ratingController");
const { authenticate } = require("../middleware/authMiddleware");
const { authorizeRoles } = require("../middleware/roleMiddleware");
const { validate } = require("../middleware/validationMiddleware");
const { submitRatingRules, updateRatingRules } = require("../validators/ratingValidator");

// Only USER role can submit/modify ratings
router.get("/my", authenticate, authorizeRoles("USER"), ratingController.getMyRatings);
router.post("/", authenticate, authorizeRoles("USER"), submitRatingRules, validate, ratingController.submitRating);
router.put("/:id", authenticate, authorizeRoles("USER"), updateRatingRules, validate, ratingController.updateRating);

module.exports = router;
