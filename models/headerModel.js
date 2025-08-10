const mongoose = require("mongoose");

headerSchema = new mongoose.Schema(
  {
    heading: {
      required: true,
      type: String,
    },
    description: {
      required: true,
      type: String,
    },
    headerImage: {
      required: true,
      type: String,
    },
    cloudinaryHeaderImageId: { type: String },
    buttonText: {
      require: true,
      type: String,
    },
  },
  { timestamps: true }
);

const headerModel = mongoose.model("Header", headerSchema);

module.exports = headerModel;
