import Product from "../models/product.js";

export const addProduct = async (req, res) => {
  const data = req.body;
  try {
    const product = new Product({
      name: data.name,
      price: data.price,
      description: data.description,
    });
    await product.save();
    res.status(201).json({
      success: "success",
      data: product,
      message: "Product Added Successfully !!",
    });
  } catch (error) {
    const messages = error.errors
      ? Object.values(error.errors).map((err) => err.message)
      : error.message;
    res.status(422).json({ success: "failed", message: messages });
  }
};

export const getProducts = async (req, res) => {
  try {
    const products = await Product.find().select("-__v").lean();
    if (products.length === 0) {
      return res.status(404).json({
        success: "failed",
        message: "No products found !!",
      });
    }
    res.status(200).json({
      success: "success",
      data: products,
      message: "Products fetched Successfully !!",
    });
  } catch (error) {
    const messages = error.errors
      ? Object.values(error.errors).map((err) => err.message)
      : error.message;
    res.status(422).json({ success: "failed", message: messages });
  }
};
