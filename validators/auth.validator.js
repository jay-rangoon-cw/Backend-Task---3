import { body } from "express-validator";
import User from "../models/user.js";
import bcrypt from "bcryptjs";

export const signupValidator = [
  body("name").trim().notEmpty().withMessage("Name is required"),
  body("email")
    .isEmail()
    .withMessage("Please provide a valid email address")
    .normalizeEmail()
    .custom(async (val) => {
      const user = await User.findOne({ where: { email: val } });
      if (user) {
        throw new Error("Email address is already Exists");
      }
      return true;
    }),
  body("password")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters long"),
  body("confirmPassword")
    .custom((val, { req }) => val === req.body.password)
    .withMessage("Passwords do not match"),
  body("role")
    .optional()
    .isIn(["user", "admin"])
    .withMessage("Role must be either 'user' or 'admin'"),
];

export const loginValidator = [
  body("email")
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Please provide a valid email address")
    .normalizeEmail()
    .custom(async (val) => {
      const user = await User.findOne({ where: { email: val } });
      if (!user) {
        throw new Error("Invalid email address");
      }
      return true;
    }),
  body("password")
    .notEmpty()
    .withMessage("Password is required")
    .custom(async (val, { req }) => {
      const user = await User.findOne({ where: { email: req.body.email } });
      if (!user || !(await bcrypt.compare(val, user.password))) {
        throw new Error("Invalid password");
      }
      return true;
    }),
];
