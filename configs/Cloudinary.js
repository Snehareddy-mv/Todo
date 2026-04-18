const dotenv=require("dotenv");
dotenv.config();

const cloudinary=require("cloudinary").v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const multer=require("multer")

cloudinary.config({
    cloud_name:process.env.CLOUDINARY_CLOUD_NAME,
    api_key:process.env.CLOUDINARY_API_KEY,
    api_secret:process.env.CLOUDINARY_API_SECRET
});


const storage=new CloudinaryStorage({
    cloudinary:cloudinary,
    params:{
        folder:"ProfileImages",
        allowedFormats:["jpg","png","jpeg"],
        transformation:[{width:500,height:500,crop:"limit"}]

    }
})

const uploads=multer({
    storage:storage,
    limits:{
        fileSize:1024*1024*5
    }
})
module.exports={cloudinary,uploads};
