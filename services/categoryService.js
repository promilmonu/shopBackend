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

exports.getCategoryService = async (skip, limit) => {
  try {
    let query = categoryModal.find();

    if (skip !== undefined && skip !== null) {
      query = query.skip(Number(skip));
    }
    if (limit !== undefined && limit !== null) {
      query = query.limit(Number(limit));
    }

    const getCategory = await query;
    const totalCounts = await categoryModal.countDocuments();

    return { getCategory, totalCounts };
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
