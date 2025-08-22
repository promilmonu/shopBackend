const { param, body } = require("express-validator");
const mongoose = require("mongoose");

class ValidationBluePrint {
  
  static subCategoryIdSchema() {
    return [
      param("id").custom((value) => {
        if (!mongoose.Types.ObjectId.isValid(value)) {
          throw new Error("Invalid MongoDB CategoryID format");
        }
        return true;
      }),
    ];
  }

  
  static addSubCategorySchema() {
    return [
      body("label")
        .notEmpty()
        .withMessage("Text is required")
        .isString()
        .withMessage("Text must be a string"),

      body("value")
        .notEmpty()
        .withMessage("Value is required")
        .isString()
        .withMessage("Value must be a string"),

      body("category")
        .custom((value) => {
          if (!mongoose.Types.ObjectId.isValid(value)) {
            throw new Error("Invalid Category ID");
          }
          return true;
        }),
    ];
  }
}

module.exports = ValidationBluePrint;
