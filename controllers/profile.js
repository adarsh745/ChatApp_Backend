

const profile = async (req, res) => {
  try {
    const userId = req.user._id;

    if (!req.file) {
      return res.status(400).json({ message: "Profile pic not found" });
    }

    // Upload to Cloudinary using the local path from multer
    const uploadResponse = await cloudinary.uploader.upload(req.file.path);

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { profilePic: uploadResponse.secure_url },
      { new: true }
    );

    res.status(200).json(updatedUser);
  } catch (error) {
    console.error("Error in updated profile:", error);
    res.status(500).json({ message: "Error in upload photo" });
  }
};

module.exports=profile;

