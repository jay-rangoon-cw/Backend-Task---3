// routes/auth.js
import express from "express";
import { signup, login } from "../controllers/auth.js";
import {
  loginValidator,
  signupValidator,
} from "../validators/auth.validator.js";
import { validate } from "../middlewares/validate.js";
const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Auth
 *   description: Authentication routes (public)
 */

/**
 * @swagger
 * /api/auth/signup:
 *   post:
 *     summary: Register a new user
 *     tags: [Auth]
 *     security: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - password
 *             properties:
 *               name:
 *                 type: string
 *                 example: John Doe
 *               email:
 *                 type: string
 *                 example: john@example.com
 *               password:
 *                 type: string
 *                 example: password123
 *               role:
 *                 type: string
 *                 enum: [user, admin]
 *                 default: user
 *                 example: user
 *     responses:
 *       200:
 *         description: User signed up successfully
 *         headers:
 *           Set-Cookie:
 *             description: Sets httpOnly refreshToken cookie
 *             schema:
 *               type: string
 *               example: refreshToken=abc123; HttpOnly; SameSite=Strict
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: string
 *                   example: success
 *                 data:
 *                   type: object
 *                   properties:
 *                     accessToken:
 *                       type: string
 *                       example: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
 *                 message:
 *                   type: string
 *                   example: User Signed up Successfully !!
 *       422:
 *         description: Validation error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: string
 *                   example: failed
 *                 message:
 *                   oneOf:
 *                     - type: string
 *                       example: Email already exists
 *                     - type: array
 *                       items:
 *                         type: string
 *                       example: ["Email already exists", "Password too short"]
 */
router.post("/signup", signupValidator, validate, signup);

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: Login with existing account
 *     tags: [Auth]
 *     security: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 example: john@example.com
 *               password:
 *                 type: string
 *                 example: password123
 *     responses:
 *       200:
 *         description: User logged in successfully
 *         headers:
 *           Set-Cookie:
 *             description: Sets httpOnly refreshToken cookie
 *             schema:
 *               type: string
 *               example: refreshToken=abc123; HttpOnly; SameSite=Strict
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: string
 *                   example: success
 *                 data:
 *                   type: object
 *                   properties:
 *                     accessToken:
 *                       type: string
 *                       example: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
 *                 message:
 *                   type: string
 *                   example: User logged in Successfully !!
 *       401:
 *         description: Invalid credentials
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: string
 *                   example: failed
 *                 message:
 *                   type: string
 *                   example: Some thing went wrong
 */
router.post("/login", loginValidator, validate, login);

export default router;