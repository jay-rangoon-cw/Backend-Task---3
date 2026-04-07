import { verifyAccessToken } from "../jwt/accessToken.js";
import User from "../models/user.js";

export const protectedRoute = async (req, res, next) => {
  const authHeader = req.headers["authorization"];
  if (!authHeader) {
    return res
      .status(401)
      .json({ success: "failed", message: "Invalid or expired access token" });
  }
  const token = authHeader.split(" ")[1];
  if (!token) {
    return res
      .status(401)
      .json({ success: "failed", message: "Invalid or expired access token" });
  }
  try {
    const decoded = verifyAccessToken(token);
    const user = await User.findByPk(decoded._id);
    if (user) {
      req.user = user;
      next();
    } else {
      throw new Error("user not found");
    }
  } catch (error) {
    return res
      .status(401)
      .json({ success: "failed", message: "Invalid or expired access token" });
  }
};
