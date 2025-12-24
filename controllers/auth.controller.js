const User = require("../models/users.models");
const bcrypt = require("bcrypt");
const { generateToken } = require("../midilwares/userauth");
const fs = require("fs");
const path = require("path");
const cloudinary = require("cloudinary").v2;

cloudinary.config({
  cloud_name: "dpsb10nrr",
  api_key: "634599893966253",
  api_secret: "pVAEdMuBotozmJNNuCtW6eJxBZo",
});

// const cloudinary = require('../lib/Cloudinary').default;

const SignUp = async (req, res) => {
  const { email, fullname, password, profilePic } = req.body;

  if (!email || !fullname || !password) {
    return res.status(400).json({ message: "Please fill in all the required fields." });
  }

  try 
  {
    if (password.length) 
    {
      return res.status(400).json({ message: "Password must contain at least 6 characters." });
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) 
    {
      return res.status(400).json({message: "This email is already registered, try with a new one."});
    }

    // const salt = await bcrypt.genSalt(10);
    // const hashedPassword = await bcrypt.hash(password, salt);
    

    const newUser = new User({
      email,
      fullname,
      password: password,
    });

    await newUser.save();

    const token = await generateToken(newUser._id, res);

    res.status(201).json({
      message: "Sign up successful",
      _id: newUser._id,
      fullname: newUser.fullname,
      email: newUser.email,
    });
  } catch (error) {
    console.error("Error during user signup:", error);
    res.status(500).json({ message: "An error occurred while creating the user." });
  }
};



// const ProfileUpdate=async(req , res)=>
// {
//     try {

//         const user=req.user._id
//         console.log("...user id" ,user)

//         const updatedUser=await User.findByIdAndUpdate(user)

//          if (!updatedUser)
//             {
//                 return res.status(404).json({ message: 'User not found' });
//             }

//     } catch (error) {

//     }
// }

const Login = async (req, res) => {
  if (!req.body) {
    return res.status(400).json({ message: "Request body is missing." });
  }

  const { email, password } = req.body;

  console.log("Login request body:", req.body);

  if (!email || !password) {
    return res
      .status(400)
      .json({ message: "Email and password are required." });
  }

  try {
    const user = await User.findOne({ email });

    if (!user) {
      console.log("User not found");
      return res.status(400).json({ message: "Invalid user" });
    }

    const PasswordCompare = await bcrypt.compare(password, user.password);

    if (!PasswordCompare) {
      console.log("Wrong password");
      return res.status(400).json({ message: "Password is incorrect" });
    }

    const tocken = generateToken(user._id, res);
    if (!tocken) {
      res.status(500).json({ message: "tocken not founnd" });
    }
    console.log("tocken is ", tocken);

    res.status(200).json({
      _id: user._id,
      fullname: user.fullname,
      email: user.email,
      profilePic: user.profilePic,
      tocken,
    });
  } catch (error) {
    console.log("Error in login:", error);
    res.status(500).json({ message: "Error while logging in" });
  }
};




const Logout = async (req, res) => {
  try {
    res.cookie("token", {
      httpOnly: true,
      sameSite: "Lax", // or "None" for cross-site
      secure: true, // only for HTTPS
    });
    res.status(200).json({ message: "Logged out successfully" });
  } catch (error) {
    console.log("Error in logout:", error);
    res.status(500).json({ message: "Error while logging out" });
  }
};

const updateProfile = async (req, res) => {
  try {
    const userId = req.user._id;
    console.log("the user id is ", userId);
    // const { profilePic } = req.body;

    const file = req.files?.profilePic;
    if (!file) {
      return res.status(400).json({ message: "Image file is required." });
    }

    // Ensure file exists
    // if (!req.file) {
    //   return res.status(400).json({ message: "Profile pic not found" });
    // }

    // Upload file to Cloudinary using multer's file path

    const result = await cloudinary.uploader.upload(file.tempFilePath);
    console.log("Cloudinary upload result:", result);

    // const upload=new User({

    //     email,
    //     fullname,
    //     password,
    //     profilePic:result.secure_url
    // })

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { profilePic: result.secure_url },
      { new: true }
    );

    await updatedUser.save();
    res.status(200).json({ message: "immage added succefully", updatedUser });

    // const profileResponse = await cloudinary.uploader.upload(req.file.path);

    // Save URL to DB
    // const updatedUser = await User.findByIdAndUpdate(
    //   userId,
    //   { profilePic: profileResponse.secure_url },
    //   { new: true }
    // );

    // res.status(200).json(updatedUser);
  } catch (error) {
    console.error("Error in upload photo controller:", error);
    res.status(500).json({ message: "Error in upload photo" });
  }
};




const checkAuth = async (req, res) => {
  try {
    res.status(200).json(req.user);
  } catch (error) {
    console.log("Error in check auth controller", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};




module.exports = { SignUp, Login, Logout, updateProfile, checkAuth };
