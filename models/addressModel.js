const mongoose = require("mongoose");

const shippingAddressSchema = new mongoose.Schema(
  {
    userId:{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    name: {
      type: String,
      required: true,
      minlength: 2,
      trim: true,
    },
    phone: {
      type: String,
      required: true,
      match: /^[0-9+\-()\s]{6,20}$/,
      trim: true,
    },
    address: {
      type: String,
      required: true,
      trim: true,
    },
    city: {
      type: String,
      required: true,
      trim: true,
    },
    state: {
      type: String,
      default: null,
      trim: true,
    },
    postalCode: {
      type: String,
      required: true,
      match: /^[A-Za-z0-9\- ]{3,10}$/,
      trim: true,
    },
    country: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("ShippingAddress", shippingAddressSchema);
