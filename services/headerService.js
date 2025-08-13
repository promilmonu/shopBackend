const headerModel = require("../models/headerModel");
const cloudinary = require("cloudinary").v2;
exports.headerService = async (req) => {
  try {
    const headerData = {
      heading: req.body.heading,
      description: req.body.description,
      headerImage: req.body.headerImage,
      buttonText: req.body.buttonText,
      cloudinaryHeaderImageId: req.body.cloudinaryHeaderImageId,
    };
    const header = await headerModel.create(headerData);
    return header;
  } catch (error) {
    throw new Error(error.message);
  }
};

exports.getByIdHeaderService = async (id) => {
  return await headerModel.findById(id);
};

exports.getHeaderService = async () => {
  try {
    const getHeader = await headerModel.find();

    return getHeader;
  } catch (error) {
    throw new Error(error.message);
  }
};

exports.headerUpdateService = async (req) => {
  try {
    const headerUpdate = await headerModel.findById(req.params.id);
    if (headerUpdate.cloudinaryHeaderImageId) {
      await cloudinary.uploader.destroy(headerUpdate.cloudinaryHeaderImageId);
    }
    headerUpdate.heading = req.body.heading || headerUpdate.heading;
    headerUpdate.description = req.body.description || headerUpdate.description;
    headerUpdate.headerImage = req.body.headerImage || headerUpdate.headerImage;
    headerUpdate.buttonText = req.body.buttonText || headerUpdate.buttonText;
    headerUpdate.cloudinaryHeaderImageId =
      req.body.cloudinaryHeaderImageId || headerUpdate.cloudinaryHeaderImageId;

    await headerModel.create(headerUpdate);

    return headerUpdate;
  } catch (error) {
    throw new Error(error.message);
  }
};

exports.headerDeleteService = async (res) => {
  try {
    const deleteHeader = await headerModel.findByIdAndDelete(res.params.id);
    if (deleteHeader.cloudinaryHeaderImageId) {
      await cloudinary.uploader.destroy(deleteHeader.cloudinaryHeaderImageId);
    }

    if (!deleteHeader) {
      throw new Error("Header Data not found");
    }
    return deleteHeader;
  } catch (error) {
    throw new Error(error.message);
  }
};
