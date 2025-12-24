const User = require('../models/users.models');
const fs = require('fs');
const path = require('path');
const cloudinary = require('cloudinary').v2;

cloudinary.config({
  cloud_name: 'dpsb10nrr',
  api_key: '634599893966253',
  api_secret: 'pVAEdMuBotozmJNNuCtW6eJxBZo'
});

const CreateImgUpload=async(req , res)=>
{
    try {
    const { email, fullname, password, profilePic } = req.body;
     const file = req.files?.profilePic;
    if (!file) 
    {
      return res.status(400).json({ message: "Image file is required." });
    }

    //  if (!email || !fullname || !password || !profilePic) 
    // {
    //   return res.status(400).json({ message: "Required fields are missing." });
    // }

    const result = await cloudinary.uploader.upload(file.tempFilePath);
    console.log("Cloudinary upload result:", result);

    const upload=new User({

        email,
        fullname,
        password,
        profilePic:result.secure_url
    })

    await upload.save()
    res.status(200).json({message:"immage added succefully",upload})
        
    } catch (error) {
        console.log(error,"errro in create image controller")

            res.status(500).json({ message: "Error adding medicine", error: error.message });

        
    }
}


const getImg=async(req , res)=>
{
    try {

        const getDetails=await User.find()
        res.status(200).json({message:"details",getDetails})

        
    } catch (error) {
        console.log("erro in details")
        res.status(500).json({message:"error in get details"})
        
    }
}
module.exports={CreateImgUpload ,getImg}