const { body } = require("express-validator");

const createStoreRules = [
  body("name")
    .trim()
    .isLength({ min: 20, max: 60 })
    .withMessage("Store name must be between 20 and 60 characters."),
  body("email")
    .trim()
    .isEmail()
    .withMessage("Please provide a valid store email address.")
    .normalizeEmail(),
  body("address")
    .trim()
    .notEmpty()
    .withMessage("Store address is required.")
    .isLength({ max: 400 })
    .withMessage("Store address cannot exceed 400 characters."),
  body("ownerId")
    .isInt({ min: 1 })
    .withMessage("A valid store owner ID is required."),
];

const updateStoreRules = [
  body("name")
    .optional()
    .trim()
    .isLength({ min: 20, max: 60 })
    .withMessage("Store name must be between 20 and 60 characters."),
  body("email")
    .optional()
    .trim()
    .isEmail()
    .withMessage("Please provide a valid store email address.")
    .normalizeEmail(),
  body("address")
    .optional()
    .trim()
    .isLength({ max: 400 })
    .withMessage("Store address cannot exceed 400 characters."),
  body("ownerId")
    .optional()
    .isInt({ min: 1 })
    .withMessage("A valid store owner ID is required."),
];

module.exports = { createStoreRules, updateStoreRules };
