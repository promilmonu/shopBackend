const mongoose = require("mongoose");

reviewSchema = new mongoose.Schema(
  {
    title: {
      required: true,
      type: String,
    },
    description: {
      required: true,
      type: String,
    },
    houseImg: {
      image:{
        required: true,
        type: String,
      },
      cloudinaryHouseImageId: { type: String },
    },
    
    userImg: {
      image:{
        required: true,
        type: String,
      },
      
      cloudinaryClientImageId: { type: String },
    },
    userName: {
      required: true,
      type: String,
    },
    designation: {
      required: true,
      type: String,
    },
  },
  { timestamps: true }
);

const reviewModel = mongoose.model("Review", reviewSchema);

module.exports = reviewModel;
