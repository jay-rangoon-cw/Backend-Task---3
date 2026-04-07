import { generateAccessToken } from "../jwt/accessToken.js";
import { generateRefreshToken } from "../jwt/refreshToken.js";
import Cart from "../models/cart.js";
import User from "../models/user.js";

export const signup = async (req, res) => {
  const data = req.body;

  try {
    const user = await User.create({
      email: data.email,
      name: data.name,
      password: data.password,
      role: data.role || "user",
    });
    const accessToken = generateAccessToken(user.dataValues);
    const refreshToken = generateRefreshToken(user.dataValues);
    await user.createLog({
      name: user.name,
      email: user.email,
      action: "signup",
    });
    await Cart.create({
      userId: user.dataValues._id,
      products: [],
    });
    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    res.status(200).json({
      success: "success",
      data: { accessToken },
      message: "User Signed up Successfully !!",
    });
  } catch (error) {
    const messages = error.errors
      ? Object.values(error.errors).map((err) => err.message)
      : error.message;
    res.status(422).json({ success: "failed", message: messages });
  }
};

export const login = async (req, res) => {
  try {
    const user = await User.findOne({ where: { email: req.body.email } });

    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);
    await user.createLog({
      name: user.name,
      email: user.email,
      action: "login",
    });
    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    res.status(200).json({
      success: "success",
      data: { accessToken },
      message: "User logged in Successfully !!",
    });
  } catch (error) {
    res
      .status(401)
      .json({ success: "failed", message: "Some thing went wrong" });
  }
};
