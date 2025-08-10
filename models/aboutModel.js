const mongoose = require("mongoose");

const expertiseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  icon: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
});

const aboutSchema = new mongoose.Schema({
  aboutDescription: {
    type: String,
    required: true,
  },

  expertises: [expertiseSchema],
});

const about = mongoose.model("About", aboutSchema);
module.exports = about;
