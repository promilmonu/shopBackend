const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    products: [
      {
        product: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Product",
          required: true,
        },
        quantity: { type: Number, required: true, min: 1 },
        color: { type: String, required: true }, 
        size: { type: String, required: true },
        price: { type: Number, required: true }, 
        total: { type: Number, required: true }, 
      },
    ],
    shippingAddress: {
      name: { type: String, required: true },
      phone: {
        type: String,
        required: true,
        match: /^[0-9+\-()\s]{6,20}$/,
      },
      address: { type: String, required: true },
      city: { type: String, required: true },
      state: { type: String, required: true },
      postalCode: { type: String, required: true },
      country: { type: String, required: true },
    },
    subTotal: { type: Number, required: true },
    shipping: { type: Number, default: 0 },
    paymentMethod: {
      type: String,
      enum: ["cash", "card", "upi", "wallet"],
      required: true,
    },
    paymentStatus: {
      type: String,
      enum: ["Pending", "Paid", "Failed", "Refunded"],
      default: "Pending",
    },
    orderStatus: {
      type: String,
      enum: ["Placed", "Processing", "Shipped", "Delivered", "Cancelled"],
      default: "Placed",
    },
    discount: { type: Number, default: 0 },
    orderTotal: { type: Number, required: true },
    placedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);
