const { validationResult } = require("express-validator");
const { getDefaultApiResponse } = require("../utils/globalutils.js");
const { errorResponse, successResponse } = require("../helper/responseApi.ts");
const { statusCodeEnum } = require("../enum/responseEnum.js");
class AuthorizationMiddleware {
  static schemaValidation(req, res, next) {
    let response = getDefaultApiResponse();
    try {
      const errors = validationResult(req);

      if (!errors.isEmpty()) {
        let errorList = errors.array();
        errorList = errorList.map((error) => {
          return {
            msg: error.msg.message || error.msg,
            statusCode: error.msg.statusCode || statusCodeEnum.BAD_REQUEST,
            additionalInfo: error.msg.additionalInfo || null,
          };
        });


        let validationErrorMessage =
          req && req.validationErrorMessage
            ? ", " + req.validationErrorMessage
            : "";
        const statusCode =
          errorList[0].statusCode || statusCodeEnum.BAD_REQUEST;
        response.status = statusCode;
        response.error = "Validation error";
        response.message =
          errorList
            .map((err) => {
              return err.msg;
            })
            .join(", ")
            .toString() + validationErrorMessage;
        response.meta = { error: errors.array() };

        return successResponse(res, response);
      }

      next();
    } catch (error) {
      console.log(error);
      response.status = statusCodeEnum.INTERNAL_SERVER_ERROR;
      response.error = "Validation error";
      response.message = "Error on validate authorization";
      return errorResponse(res, response);
    }
  }
}

module.exports = AuthorizationMiddleware;
