const mongoose = require("mongoose");

const companySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },

  logo: {
    type: String,
    required: true,
  },
  salogan: {
    type: String,
    required: true,
  },
  mobile: [
    {
      type: String,
      required: true,
    },
  ],
  description: {
    type: String,
    required: true,
  },

  email: {
    type: String,
    required: true,
  },
  address: {
    type: String,
    required: true,
  },
  website: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  city: {
    type: String,
    required: true,
  },
  state: {
    type: String,
    required: true,
  },
  country: {
    type: String,
    required: true,
  },
  pincode: {
    type: String,
    required: true,
  },
});

const company = mongoose.model("Company", companySchema);
module.exports = company;
