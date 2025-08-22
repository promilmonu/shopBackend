const categoryModal = require("../models/categoryModel.js");

exports.createCategoryService = async (req) => {
  try {
    const categoryData = {
      value: req.body.value?.trim(),
      label: req.body.label,
      image: req.body.image,
    };

    const saveCategory = await categoryModal.create(categoryData);
    return saveCategory;
  } catch (error) {
    throw new Error(error.message);
  }
};

exports.getCategoryService = async () => {
  try {
    const getCategory = await categoryModal.find();

    return getCategory;
  } catch (error) {
    throw new Error(error.message);
  }
};

exports.getByIdCategoryService = async (id) => {
  try {
    return await categoryModal.findById(id);
  } catch (error) {
    throw new Error(error.message);
  }
};

exports.categoryUpdateService = async (req) => {
  try {
    const { id } = req.params;
    const {image, value, label } = req.body;

    const updatedData = await categoryModal.findByIdAndUpdate(
      id,
      {
        image:image,
        label: label,
        value: value?.trim(),
      },
      { new: true, runValidators: true }
    );

    if (!updatedData) throw new Error("Data not found");

    return updatedData;
  } catch (error) {
    throw new Error(error.message);
  }
};

exports.deleteCategoryService = async (res) => {
  try {
    const deleteCategory = await categoryModal.findByIdAndDelete(res.params.id);
    if (!deleteCategory) {
      throw new Error("about Data not found");
    }
    return deleteCategory;
  } catch (error) {
    throw new Error(error.message);
  }
};
