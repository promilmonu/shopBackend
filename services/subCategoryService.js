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



exports.getSubCategoryService = async (skip, limit) => {
  try {
   let query = subCategoryModal.find();
    if (skip !== undefined && skip !== null) {
      query = query.skip(Number(skip));
    }
    if (limit !== undefined && limit !== null) {
      query = query.limit(Number(limit));
    }
    const getsubCategory = await query;
    const totalCounts = await subCategoryModal.countDocuments();
    return { getsubCategory, totalCounts };

  } catch (error) {
    throw new Error(error.message);
  }
};


exports.getByIdSubCategoryService = async (id) => {
  try {
    return await subCategoryModal.findById(id);
  } catch (error) {
    throw new Error(error.message);
  }
};


exports.getSubCategoriesByCategoryIdService = async (id) => {

  return await subCategoryModal.find({ category: id }); 
};

exports.SubCategoryUpdateService = async (req) => {
  try {
    
    const { id } = req.params;
    const { category, image, value, label } = req.body;

    const updatedData = await subCategoryModal.findByIdAndUpdate(
      id,
       {
        category:category,
        image:image,
        label: label,
        value: value?.trim(),
      },
      { new: true, runValidators: true }
    );

    if (!updatedData) {
      throw new Error("Data not found");
    }

    return updatedData;
  } catch (error) {
    throw new Error(error.message);
  }
};

exports.deleteSubCategoryService = async (res) => {
  try {
    const deleteSubCategory = await subCategoryModal.findByIdAndDelete(res.params.id);
    if (!deleteSubCategory) {
      throw new Error("about Data not found");
    }
    return deleteSubCategory;
  } catch (error) {
    throw new Error(error.message);
  }
};

