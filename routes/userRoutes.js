// const express = require("express");
// const upload = require("../midilwares/multer");
// const { uploadProfilePic } = require("../controllers/userController");

// const router = express.Router();

// router.post("/upload-profile", upload.single("profilePic"), uploadProfilePic);

// module.exports = router;


const express = require("express");
const upload = require("../midilwares/multer");
const { updateProfileImage } = require("../controllers/userController");

const router = express.Router();

// ✅ Update profile picture (PUT)
router.put("/update-profile-pic/:id", upload.single("profilePic"), updateProfileImage);

module.exports = router;
