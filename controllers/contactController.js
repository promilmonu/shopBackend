const { contactService } = require("../services/contactService.js");
const responseApi = require("../helper/responseApi.ts");
exports.createContactController = async (req, res) => {
  try {
    const sendEmail = await contactService(req);
    responseApi.successResponseWithDataBase(
      res,
      "email send successfull added",
      sendEmail
    );
  } catch (error) {
    return responseApi.errorResponse(res, error.message);
  }
};
