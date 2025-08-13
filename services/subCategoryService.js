const subCategoryModal = require("../models/subCategoryModel.js");

exports.createSubCategoryService = async (req) => {
  try {
    const subCategoryData = req.body;
    const saveSubCategory = await subCategoryModal.create(subCategoryData);
    return saveSubCategory;
  } catch (error) {
    throw new Error(error.message);
  }
};
