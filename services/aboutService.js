const aboutModel = require("../models/aboutModel.js");

exports.aboutCreateService = async (req) => {
  try {
   
    const aboutData = {
      aboutDescription: req.body.aboutDescription,
      expertises:req.body.expertises
    };
    const saveAbout = await aboutModel.create(aboutData);
    return saveAbout;
  } catch (error) {
    throw new Error(error.message);
  }
};

exports.getAboutService = async () => {
  try {
    const getAbout = await aboutModel.find();
   
    return getAbout;
  } catch (error) {
    throw new Error(error.message);
  }
};

exports.getByIdAboutService = async (id) => {
  return await aboutModel.findById(id);
};

exports.aboutUpdateService = async (req) => {
  try {
    const { id } = req.params;
    const { aboutDescription, expertises } = req.body;

    const updatedData = await aboutModel.findByIdAndUpdate(
      id,
      { aboutDescription, expertises },
      { new: true, runValidators: true }
    );

    if (!updatedData) {
      throw new Error('Data not found');
    }

    return updatedData;
  } catch (error) {
    throw new Error(error.message);
  }
};

exports.aboutDeleteService = async (res) => {
  try {
    const deleteAbout = await aboutModel.findByIdAndDelete(res.params.id);
    if (!deleteAbout) {
      throw new Error('about Data not found');
    }
    return deleteAbout;
  } catch (error) {
    throw new Error(error.message);
  }
};
