import { body } from "express-validator";

export const addProductValidator = [
  body("name").notEmpty().withMessage("Product name is required"),
  body("price").isNumeric().withMessage("Price must be a number"),
  body("description").isString().withMessage("Description must be a string"),
];
