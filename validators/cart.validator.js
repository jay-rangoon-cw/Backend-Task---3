import { body } from "express-validator";

export const addToCartValidator = [
  body("productId").notEmpty().withMessage("Product ID is required"),
  body("quantity")
    .optional()
    .isNumeric()
    .isInt({ min: 1 })
    .withMessage("Quantity must be at least 1"),
];

export const removeFromCartValidator = [
  body("productId").notEmpty().withMessage("Product ID is required"),
  body("quantity")
    .optional()
    .isNumeric()
    .isInt({ min: 1 })
    .withMessage("Quantity must be at least 1"),
];