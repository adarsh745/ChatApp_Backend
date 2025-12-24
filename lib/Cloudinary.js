// const cloudinary = require('cloudinary');
// const dotenv = require('dotenv');

// dotenv.config();

// cloudinary.config({
//     cloud_name: process.env.CLOUDINARY_NAME,
//     api_key: process.env.CLOUDINARY_API_KEY,
//     api_secret: process.env.CLOUDINARY_API_SECRET
// });

// module.exports = cloudinary;



import { v2 as cloudinary } from "cloudinary";

// import { config } from "dotenv";

import {config} from 'dotenv'

config();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export default cloudinary;
