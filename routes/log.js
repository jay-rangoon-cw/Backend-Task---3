// routes/log.js
import express from "express";
import Log from "../models/log.js";
import { adminProtected } from "../middlewares/adminProtected.js";
import { userProtected } from "../middlewares/userProtected.js";
import { usersActivityLog, usersActivityLogById } from "../controllers/log..js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Logs
 *   description: User activity log routes
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Log:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           example: 64f1b2c3d4e5f6a7b8c9d0e1
 *         userId:
 *           type: string
 *           example: 64f1b2c3d4e5f6a7b8c9d0e2
 *         name:
 *           type: string
 *           example: John Doe
 *         email:
 *           type: string
 *           example: john@example.com
 *         action:
 *           type: string
 *           enum: [signup, login]
 *           example: login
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
 * /api/logs/user-activity:
 *   get:
 *     summary: Get all users activity logs
 *     description: |
 *       Requires 2 layers of authorization:
 *       - **protectedRoute** → valid Bearer token (401 if missing/invalid)
 *       - **adminProtected** → role must be "admin" (403 if not admin)
 *     tags: [Logs]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: All activity logs fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: string
 *                   example: success
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Log'
 *                 message:
 *                   type: string
 *                   example: Logs fetched Successfully
 *       401:
 *         description: Bearer token missing or invalid (protectedRoute middleware)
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
 *       403:
 *         description: Authenticated but not an admin (adminProtected middleware)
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
 *                   example: Access denied. Admins only.
 *       404:
 *         description: No logs found in the system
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
 *                   example: No Logs Found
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
router.get("/user-activity", adminProtected, usersActivityLog);

/**
 * @swagger
 * /api/logs/user-activity/{userId}:
 *   get:
 *     summary: Get activity logs of a specific user
 *     description: |
 *       Requires 2 layers of authorization:
 *       - **protectedRoute** → valid Bearer token (401 if missing/invalid)
 *       - **userProtected** → access rules:
 *         - ✅ `req.user._id === userId` → own logs, always allowed
 *         - ✅ `req.user.role === "admin"` → any user's logs allowed
 *         - ❌ anything else → 403 Unauthorized access
 *     tags: [Logs]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the user whose logs you want to fetch
 *         example: 64f1b2c3d4e5f6a7b8c9d0e2
 *     responses:
 *       200:
 *         description: User activity logs fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: string
 *                   example: success
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Log'
 *                 message:
 *                   type: string
 *                   example: Logs fetched Successfully
 *       401:
 *         description: Bearer token missing or invalid (protectedRoute middleware)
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
 *       403:
 *         description: Accessing another user's logs without admin role (userProtected middleware)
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
 *                   example: Unauthorized access
 *       404:
 *         description: No logs found for this userId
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
 *                   example: No Logs Found for this user or Invalid User ID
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
router.get("/user-activity/:userId", userProtected, usersActivityLogById);

export default router;