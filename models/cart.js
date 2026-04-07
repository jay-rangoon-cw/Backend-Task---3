import mongoose, { Schema } from "mongoose";

const cartSchema = new Schema(
  {
    userId: {
      type: String,
      required: true,
      unique: true,
    },
    products: [
      {
        productId: { type: Schema.Types.ObjectId, ref: "Product" },
        quantity: { type: Number },
      },
    ],
  },
  { timestamps: true },
);

cartSchema.methods.addToCart = async function (productId, quantity = 1) {
  if (this.products.find((val) => val.productId.toString() === productId)) {
    const index = this.products.findIndex(
      (val) => val.productId.toString() === productId,
    );
    this.products[index].quantity = this.products[index].quantity + quantity;
  } else {
    this.products.push({
      productId: productId,
      quantity: quantity,
    });
  }
  await this.save();
};

cartSchema.methods.removeFromCart = async function (productId, quantity = 1) {
  const product = this.products.find(
    (val) => val.productId.toString() === productId,
  );
  if (product && product.quantity > quantity) {
    const index = this.products.findIndex(
      (val) => val.productId.toString() === productId,
    );
    this.products[index].quantity = this.products[index].quantity - quantity;
  } else {
    this.products = this.products.filter(
      (val) => val.productId.toString() !== productId,
    );
  }
  await this.save();
};

const Cart = mongoose.model("Cart", cartSchema);

export default Cart;
