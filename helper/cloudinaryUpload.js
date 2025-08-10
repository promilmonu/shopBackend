
const cloudinary = require("cloudinary").v2;

exports.uploadResult = async (url, folderName) => {
    return await cloudinary.uploader.upload(
        url, {
            folder: folderName,
            transformation: [
                { width: 1500, }, // Resize with a limit crop
                {quality: "auto"},
                {fetch_format: "auto"}
            ]
            
        }
    )
    .then((result) => {
        return result;
    })
    .catch((error) => {
        throw error;
    });
}