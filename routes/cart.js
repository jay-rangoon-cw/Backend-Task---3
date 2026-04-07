// routes/cart.js
import express from "express";
import { addToCart, getCart, removeFromCart } from "../controllers/cart.js";
import { validate } from "../middlewares/validate.js";
import {
  addToCartValidator,
  removeFromCartValidator,
} from "../validators/cart.validator.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Cart
 *   description: Cart management routes
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     CartProduct:
 *       type: object
 *       properties:
 *         productId:
 *           $ref: '#/components/schemas/Product'
 *         quantity:
 *           type: number
 *           example: 2
 *     Cart:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           example: 64f1b2c3d4e5f6a7b8c9d0e1
 *         userId:
 *           type: string
 *           example: 64f1b2c3d4e5f6a7b8c9d0e2
 *         products:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/CartProduct'
 *         createdAt:
 *           type: string
 *           format: date-time
 *           example: 2024-01-01T00:00:00.000Z
 *         updatedAt:
 *           type: string
 *           format: date-time
 *           example: 2024-01-01T00:00:00.000Z
 */

/**
 * @swagger
 * /api/cart/:
 *   get:
 *     summary: Get current user's cart
 *     tags: [Cart]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: Cart fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: string
 *                   example: success
 *                 data:
 *                   $ref: '#/components/schemas/Cart'
 *                 message:
 *                   type: string
 *                   example: Cart fetched successfully
 *       401:
 *         description: Access token missing or invalid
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
 *                   example: Invalid or expired access token
 *       404:
 *         description: Cart not found for this user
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
 *                   example: Cart not found
 *       500:
 *         description: Internal server error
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
 *                   example: Something went wrong
 */
router.get("/", getCart);

/**
 * @swagger
 * /api/cart/add-to-cart:
 *   post:
 *     summary: Add a product to cart or increase its quantity
 *     tags: [Cart]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - productId
 *             properties:
 *               productId:
 *                 type: string
 *                 example: 64f1b2c3d4e5f6a7b8c9d0e1
 *               quantity:
 *                 type: number
 *                 default: 1
 *                 example: 2
 *     responses:
 *       200:
 *         description: Product added to cart successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: string
 *                   example: success
 *                 data:
 *                   $ref: '#/components/schemas/Cart'
 *                 message:
 *                   type: string
 *                   example: Product added to cart successfully
 *       401:
 *         description: Access token missing or invalid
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
 *                   example: Invalid or expired access token
 *       404:
 *         description: Product or cart not found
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
 *                   example: Product not found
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
 *                       example: productId is required
 *                     - type: array
 *                       items:
 *                         type: string
 *                       example: ["productId is required", "quantity must be a number"]
 *       500:
 *         description: Internal server error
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
 *                   example: Something went wrong
 */
router.post("/add-to-cart", addToCartValidator, validate, addToCart);

/**
 * @swagger
 * /api/cart/remove-from-cart:
 *   post:
 *     summary: Remove a product from cart or decrease its quantity
 *     tags: [Cart]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - productId
 *             properties:
 *               productId:
 *                 type: string
 *                 example: 64f1b2c3d4e5f6a7b8c9d0e1
 *     responses:
 *       200:
 *         description: Product removed from cart or quantity decreased successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: string
 *                   example: success
 *                 data:
 *                   $ref: '#/components/schemas/Cart'
 *                 message:
 *                   type: string
 *                   example: Product removed from cart successfully
 *       401:
 *         description: Access token missing or invalid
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
 *                   example: Invalid or expired access token
 *       404:
 *         description: Product or cart not found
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
 *                   example: Product not found in cart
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
 *                       example: productId is required
 *                     - type: array
 *                       items:
 *                         type: string
 *                       example: ["productId is required"]
 *       500:
 *         description: Internal server error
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
 *                   example: Something went wrong
 */
router.post("/remove-from-cart", removeFromCartValidator, validate, removeFromCart);

export default router;