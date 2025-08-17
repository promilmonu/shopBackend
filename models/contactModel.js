const mongooges = require("mongoose");

contactSchema = new mongooges.Schema(
  {
    name: {
      required: true,
      type: String,
    },
    lastname: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    phone: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const ContactModel = mongooges.model("Contact", contactSchema);
module.exports = ContactModel;
