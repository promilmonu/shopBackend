const brandModal = require("../models/brandModel");

exports.createBrandervice = async (req) => {
  try {
    const brandData = {
      value: req.body.value?.trim(),
      label: req.body.label,
      image: req.body.image,
    };

    const saveBrand = await brandModal.create(brandData);
    return saveBrand;
  } catch (error) {
    throw new Error(error.message);
  }
};

exports.getBrandService = async (skip, limit) => {
  try {
    let query = brandModal.find();
    if (skip !== undefined && skip !== null) {
      query = query.skip(Number(skip));
    }
    if (limit !== undefined && limit !== null) {
      query = query.limit(Number(limit));
    }
    const getBrand = await query;
    const totalCounts = await brandModal.countDocuments();
    return { getBrand, totalCounts };
  } catch (error) {
    throw new Error(error.message);
  }
};

exports.getByIdBrandService = async (id) => {
  try {
    return await brandModal.findById(id);
  } catch (error) {
    throw new Error(error.message);
  }
};

exports.brandUpdateService = async (req) => {
  try {
    const { id } = req.params;
    const { value, label } = req.body;

    const updatedData = await brandModal.findByIdAndUpdate(
      id,
      {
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

exports.deleteBrandService = async (res) => {
  try {
    const deleteBrand = await brandModal.findByIdAndDelete(res.params.id);
    if (!deleteBrand) {
      throw new Error("about Data not found");
    }
    return deleteBrand;
  } catch (error) {
    throw new Error(error.message);
  }
};
