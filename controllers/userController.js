// const User = require("../models/User");
// const cloudinary = require("../config/cloudinary");

// // Upload Profile Picture
// exports.uploadProfilePic = async (req, res) => {
//   try {
//     const file = req.file;
//     if (!file) return res.status(400).json({ message: "No file uploaded" });

//     // Upload to Cloudinary
//     const result = await cloudinary.uploader.upload_stream(
//       { folder: "profiles" },
//       async (error, result) => {
//         if (error) return res.status(500).json({ error });

//         // Save to DB
//         const user = await User.findByIdAndUpdate(
//           req.body.userId,
//           { profilePic: result.secure_url },
//           { new: true }
//         );

//         res.json({ message: "Profile updated", user });
//       }
//     );

//     result.end(file.buffer);
//   } catch (err) {
//     console.error("Error uploading profile:", err);
//     res.status(500).json({ message: "Server error" });
//   }
// };


const User = require("../models/User");
const cloudinary = require("../config/cloudinary");

// ✅ Update Profile Image Controller
exports.updateProfileImage = async (req, res) => {
  try {
    const file = req.file;
    const userId = req.params.id; // ✅ now from URL param

    if (!file) return res.status(400).json({ message: "No image uploaded" });

    // Upload to Cloudinary
    const stream = cloudinary.uploader.upload_stream(
      { folder: "profiles" },
      async (error, result) => {
        if (error) return res.status(500).json({ error: error.message });

        // Update in DB
        const user = await User.findByIdAndUpdate(
          userId,
          { profilePic: result.secure_url },
          { new: true }
        );

        if (!user) return res.status(404).json({ message: "User not found" });

        res.json({ message: "Profile image updated", user });
      }
    );

    stream.end(file.buffer);
  } catch (err) {
    console.error("Error updating profile image:", err);
    res.status(500).json({ message: "Server error" });
  }
};
