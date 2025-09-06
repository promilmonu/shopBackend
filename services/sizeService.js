const sizeModel = require("../models/sizeModel.js");
const SizeModal = require("../models/sizeModel.js");

exports.createSizeService = async (req) => {
  try {
    const sizeData = req.body;
    const saveSize = await SizeModal.create(sizeData);
    return saveSize;
  } catch (error) {
    throw new Error(error.message);
  }
};

exports.getSizeService = async (skip, limit) => {
  try {

  let query = SizeModal.find();
    if (skip !== undefined && skip !== null) {
      query = query.skip(Number(skip));
    }
    if (limit !== undefined && limit !== null) {
      query = query.limit(Number(limit));
    }
    const getSize = await query;
    const totalCounts = await SizeModal.countDocuments();
    return { getSize, totalCounts };

    
  } catch (error) {
    throw new Error(error.message);
  }
};

exports.getByIdSizeService = async (id) => {
  try {
    return await SizeModal.findById(id);
  } catch (error) {
    throw new Error(error.message);
  }
};

exports.sizeUpdateService = async (req) => {
  try {
    const { id } = req.params;
    const { subcategory, value, label } = req.body;

    const updatedData = await SizeModal.findByIdAndUpdate(
      id,
      {
        subcategory: subcategory,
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

exports.deleteSizeService = async (res) => {
  try {
    const deleteSize = await SizeModal.findByIdAndDelete(res.params.id);
    if (!deleteSize) {
      throw new Error("Size Data not found");
    }
    return deleteSize;
  } catch (error) {
    throw new Error(error.message);
  }
};


exports.getSizeBySubCategoryIdService = async (id) => {

  return await sizeModel.find({ subcategory: id }); 
};