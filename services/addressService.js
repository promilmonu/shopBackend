const addressModel = require("../models/addressModel");
exports.addAddressService = async (req) => {
  try {
    const aboutProduct = req.body;
    const saveProduct = await addressModel.create(aboutProduct);
    return saveProduct;
  } catch (error) {
    throw new Error(error.message);
  }
};

exports.getAddressService = async () => {
  try {
    let query = addressModel.find();

    
    const getAddress = await query;
    

    return { getAddress };
  } catch (error) {
    throw new Error(error.message);
  }
};

exports.getByIdAddressService = async (id) => {
  try {
    return await addressModel.findById(id);
  } catch (error) {
    throw new Error(error.message);
  }
};

exports.addressUpdateService = async (req) => {
  try {
    const { id } = req.params;

    const updatedData = await addressModel.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updatedData) throw new Error("Data not found");

    return updatedData;
  } catch (error) {
    throw new Error(error.message);
  }
};

exports.deleteAddressService = async (res) => {
  try {
    const deleteAddress = await addressModel.findByIdAndDelete(res.params.id);
    if (!deleteAddress) {
      throw new Error("address Data not found");
    }
    return deleteAddress;
  } catch (error) {
    throw new Error(error.message);
  }
};
