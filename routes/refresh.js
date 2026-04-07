// routes/token.js
import express from "express";
import { verifyRefreshToken } from "../jwt/refreshToken.js";
import { generateAccessToken } from "../jwt/accessToken.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Token
 *   description: Token management routes
 */

/**
 * @swagger
 * /api/token/refresh:
 *   get:
 *     summary: Get new access token using refresh token cookie
 *     tags: [Token]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: cookie
 *         name: refreshToken
 *         required: true
 *         schema:
 *           type: string
 *         description: HttpOnly refresh token cookie set during login/signup
 *     responses:
 *       200:
 *         description: New access token generated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: string
 *                   example: success
 *                 accessToken:
 *                   type: string
 *                   example: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
 *       403:
 *         description: Refresh token missing, invalid or expired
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
 *                   example: Invalid or expired refresh token
 *       401:
 *         description: Access token missing or invalid (protected route guard)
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
 */
router.get("/refresh", (req, res) => {
  const refreshToken = req.cookies.refreshToken;
  if (!refreshToken) {
    return res
      .status(403)
      .json({ success: "failed", message: "Invalid or expired refresh token" });
  }
  try {
    const decoded = verifyRefreshToken(refreshToken);
    if (decoded) {
      const accessToken = generateAccessToken(decoded);
      return res.status(200).json({ success: "success", accessToken });
    }
  } catch (error) {
    return res
      .status(403)
      .json({ success: "failed", message: "Invalid or expired refresh token" });
  }
});

export default router;