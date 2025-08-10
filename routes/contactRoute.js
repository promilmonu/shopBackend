const contact = require("../controllers/contactController");
const upload = require("../utils/upload");
const { authenticateToken } = require('../middlewares/authmiddleware');
const contactRoute = require("express").Router();

contactRoute.post(
  "/send-email",   contact.createContactController
);


module.exports = contactRoute;
