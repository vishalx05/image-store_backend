const express=require("express")
const {createImage,getImage, deleteImage}=require("../controller/image.controller.js")
const {authMiddleware}=require("../middlewares/auth.middleware.js");
const multer = require("multer");
const upload=multer({
    storage:multer.memoryStorage()
})
const router=express.Router();

router.post("/upload",authMiddleware,upload.single("image"),createImage);
router.get("/",authMiddleware,getImage)
router.delete("/delete/:id",authMiddleware,deleteImage)
module.exports=router;
