const { body } = require("express-validator");

const createUserRules = [
  body("name")
    .trim()
    .isLength({ min: 20, max: 60 })
    .withMessage("Name must be between 20 and 60 characters."),
  body("email")
    .trim()
    .isEmail()
    .withMessage("Please provide a valid email address.")
    .normalizeEmail(),
  body("password")
    .isLength({ min: 8, max: 16 })
    .withMessage("Password must be between 8 and 16 characters.")
    .matches(/[A-Z]/)
    .withMessage("Password must contain at least one uppercase letter.")
    .matches(/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/)
    .withMessage("Password must contain at least one special character."),
  body("address")
    .trim()
    .notEmpty()
    .withMessage("Address is required.")
    .isLength({ max: 400 })
    .withMessage("Address cannot exceed 400 characters."),
  body("role")
    .optional()
    .isIn(["ADMIN", "USER", "STORE_OWNER"])
    .withMessage("Role must be ADMIN, USER, or STORE_OWNER."),
];

const updateUserRules = [
  body("name")
    .optional()
    .trim()
    .isLength({ min: 20, max: 60 })
    .withMessage("Name must be between 20 and 60 characters."),
  body("email")
    .optional()
    .trim()
    .isEmail()
    .withMessage("Please provide a valid email address.")
    .normalizeEmail(),
  body("address")
    .optional()
    .trim()
    .isLength({ max: 400 })
    .withMessage("Address cannot exceed 400 characters."),
  body("role")
    .optional()
    .isIn(["ADMIN", "USER", "STORE_OWNER"])
    .withMessage("Role must be ADMIN, USER, or STORE_OWNER."),
];

module.exports = { createUserRules, updateUserRules };
