const companyModal = require("../models/companyModel");
exports.addCompanyService = async (req) => {
  try {
    const company = req.body;
    const saveCompany = await companyModal.create(company);
    return saveCompany;
  } catch (error) {
    throw new Error(error.message);
  }
};

exports.getCompanyService = async () => {
  try {
    let query = companyModal.find();

    
    const getCompany = await query;
    

    return { getCompany };
  } catch (error) {
    throw new Error(error.message);
  }
};

exports.getByIdCompanyService = async (id) => {
  try {
    return await companyModal.findById(id);
  } catch (error) {
    throw new Error(error.message);
  }
};

exports.companyUpdateService = async (req) => {
  try {
    const { id } = req.params;

    const updatedData = await companyModal.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updatedData) throw new Error("Data not found");

    return updatedData;
  } catch (error) {
    throw new Error(error.message);
  }
};

exports.deleteCompanyService = async (res) => {
  try {
    const deleteCompany = await companyModal.findByIdAndDelete(res.params.id);
    if (!deleteCompany) {
      throw new Error("Company Data not found");
    }
    return deleteCompany;
  } catch (error) {
    throw new Error(error.message);
  }
};
