const Image = require("../model/image.model.js")
const { uploadImage, deleteImageFromStorage } = require("../services/storage.service.js")

const createImage = async (req, res) => {
    try {
        const image = req.file;

        const imageUrl = await uploadImage(image.buffer.toString("base64"))

        const result = await Image.create({
            user: req.user.id,
            imageUrl: imageUrl.url,
            imageName: imageUrl.name,
            fileId: imageUrl.fileId
        })

        return res.status(201).json({
            message: "Image uploaded successfully and saved to your account.",
            data: {
                imageId: result._id,
                imageName: result.imageName,
                imageUrl: result.imageUrl
            }
        })
    }
    catch (err) {
        console.log(err)
        return res.status(500).json({
            message: "Unable to upload the image. Please try again later."
        })
    }
}
const getImage = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;

        const skip = (page - 1) * limit;

        const images = await Image.find({ user: req.user.id })
            .skip(skip)
            .limit(limit)
            .sort({ createdAt: -1 });

        const totalImages = await Image.countDocuments();
        const totalPages = Math.ceil(totalImages / limit);

        return res.status(200).json({
            message: images.length > 0
                ? "Your images were fetched successfully."
                : "No images found for your account.",
            data: images,
            pagination: {
                currentPage: page,
                limit: limit,
                totalImages: totalImages,
                totalPages: totalPages,
                hasNextPage: page < totalPages,
                hasPreviousPage: page > 1
            }
        })

    }
    catch (err) {
        console.log(err);

        return res.status(500).json({
            message: "Unable to fetch your images. Please try again later."
        });
    }
}
const deleteImage = async (req, res) => {
    try {
        const imageId = req.params.id;
        const image = await Image.findById(imageId)

        if (!image) {
            return res.status(404).json({
                message: "The requested image was not found. It may have already been deleted."
            });
        }

        if (image.user.toString() != req.user.id) {
            return res.status(403).json({
                message: "You do not have permission to delete this image because it does not belong to your account."
            });
        }

        await deleteImageFromStorage(image.fileId)
        await Image.findByIdAndDelete(imageId);

        return res.status(200).json({
            message: "Image deleted successfully from your account and cloud storage."
        });


    }
    catch (err) {
        console.log(err)

        return res.status(500).json({
            message: "Unable to delete the image. Please try again later."
        });
    }
}
module.exports = {
    createImage,
    getImage,
    deleteImage
}