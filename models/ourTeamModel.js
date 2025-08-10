const mongoose = require("mongoose");

ourTeamSchema = new mongoose.Schema(
  {
    empImage: {
      required: true,
      type: String,
    },
    cloudinaryEmpImageId: { type: String },
    empName: {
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

const ourTeamModel = mongoose.model("OurTeam", ourTeamSchema);

module.exports = ourTeamModel;
