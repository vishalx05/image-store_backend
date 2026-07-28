const mongoose=require("mongoose")

const imageSchema=new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    },
    imageUrl:{
        type:String,
        required:true,
    },
    imageName:{
        type:String,
        required:true
    }
    , fileId: {
            type: String,
            required: true
        }
    },
    {
        timestamps: true
    })
const ImageStorage=mongoose.model("Image",imageSchema);
module.exports=ImageStorage;
