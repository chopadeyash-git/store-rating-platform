const { body } = require("express-validator");

const submitRatingRules = [
  body("storeId").isInt({ min: 1 }).withMessage("A valid store ID is required."),
  body("rating")
    .isInt({ min: 1, max: 5 })
    .withMessage("Rating must be an integer between 1 and 5."),
];

const updateRatingRules = [
  body("rating")
    .isInt({ min: 1, max: 5 })
    .withMessage("Rating must be an integer between 1 and 5."),
];

module.exports = { submitRatingRules, updateRatingRules };
