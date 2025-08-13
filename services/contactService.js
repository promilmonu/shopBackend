const { request } = require("express");
const contactModel = require("../models/contactModel");
const nodemailer = require("nodemailer");
exports.contactService = async (req) => {
  try {
    const contactData = {
      name: req.body.name,
      lastname: req.body.lastname,
      email: req.body.email,
      phone: req.body.phone,
      description: req.body.description,
    };
    const transporter = nodemailer.createTransport({
      service: "Gmail",
      secure: true,
      auth: {
        user: "info@thetotalconstructionlondon.com",
        pass: "ilqx mppm kgiv sjck",
      },
    });

    const mail_option = {
      from: req.body.email,
      to: "info@thetotalconstructionlondon.com",
      text: `${req.body.description}\n${req.body.name} ${req.body.lastName}\n${
        ("phone:", req.body.phone)
      }`,
    };

    transporter.sendMail(mail_option, (error, info) => {
      if (error) {
        console.log(error);
      } else {
        console.log("done");
      }
    });
    const contact = await contactModel.create(contactData);

    return contact;
  } catch (error) {
    throw new Error(error.message);
  }
};
