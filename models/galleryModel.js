const mongoose = require("mongoose");

gallerySchema = new mongoose.Schema(
  {
    image: {
      required: true,
      type: String,
    },
    cloudinaryPublicId: { type: String },
  },
  { timestamps: true }
);

const galleryModel = mongoose.model("Gallery", gallerySchema);

module.exports = galleryModel;
