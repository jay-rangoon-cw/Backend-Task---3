import Cart from "../models/cart.js";
import User from "../models/user.js";

export const addToCart = async (req, res) => {
  const data = req.body;
  const user = req.user;
  try {
    const cart = await Cart.findOne({
      userId: user._id,
    });
    if (cart) {
      cart.addToCart(data.productId, data.quantity);
    } else {
      await Cart.create({
        userId: user._id,
        products: [
          {
            productId: data.productId,
            quantity: data.quantity || 1,
          },
        ],
      });
    }
    return res.status(201).json({
      success: "success",
      message: "Product Added SuccessFully!!",
    });
  } catch (error) {
    return res.status(500).json({
      success: "failure",
      message: "Internal Server Error",
    });
  }
};

export const removeFromCart = async (req, res) => {
  const data = req.body;
  const user = req.user;
  try {
    const cart = await Cart.findOne({
      userId: user._id,
    });
    if (cart) {
      const product = cart.products.find(
        (val) => val.productId.toString() === data.productId,
      );
      if (product) {
        cart.removeFromCart(data.productId, data.quantity);
        return res.status(201).json({ success: "success" });
      } else {
        throw new Error("Product Not Exist");
      }
    } else {
      throw new Error("Cart Not Exist");
    }
  } catch (error) {
    return res.status(500).json({
      success: "Failure",
      message: error.message,
    });
  }
};

export const getCart = async (req, res) => {
  const user = req.user;

  try {
    const cart = await Cart.findOne({ userId: user._id }).populate(
      "products.productId",
      "-__v",
    );
    if (!cart) {
      throw new Error("Cart not exists");
    }
    const userData = await User.findByPk(user._id, {
      attributes: ["_id", "name", "email"],
    });

    const result = {
      ...cart.toObject(),
      user: userData ? userData.toJSON() : null,
    };
    res.status(200).json({
      success: "Success",
      data: result,
      message: "Cart Fetchedd SuccessFully!",
    });
  } catch (error) {
    return res.status(404).json({
      success: "failure",
      message: error.message,
    });
  }
};
