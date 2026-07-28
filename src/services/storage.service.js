const ImageKit =require("@imagekit/nodejs")

const imageKitClient=new ImageKit({
    private_key:process.env.IMAGEKIT_PRIVATE_KEY
})

const uploadImage=async(file)=>{
    const response=await imageKitClient.files.upload({
        file,
        fileName:`cloud_${Date.now()}`,
        folder:'imageStore'
    })
    return response;

}
const deleteImageFromStorage = async (fileId) => {
    const result = await imageKitClient.files.delete(fileId);

    return result;
};

module.exports={uploadImage,deleteImageFromStorage}