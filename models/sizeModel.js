const mongoose = require("mongoose");

const sizeSchema = new mongoose.Schema({
  subcategory: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "SubCategory",
    required: true,
  },
  value: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  text: {
    type: String,
    unique: true,
    required: true,
  },
  
});

module.exports = mongoose.model("Size", sizeSchema);
