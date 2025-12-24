const express = require('express');
const { SignUp,Login, Logout, updateProfile, checkAuth } = require('../controllers/auth.controller'); 

const ProtectedRoutes=require('../midilwares/protected')
const upload=require('../midilwares/multer')
const profile =require('../controllers/profile')

const router = express.Router();

// User signup route
router.post("/user", SignUp);

router.post("/login",Login)

router.get("logout",Logout)

// router.put('/profile',ProtectedRoutes,profile)
router.put("/profile",ProtectedRoutes,updateProfile);
// router.put("/user-protect",ProtectedRoutes,updateProfile)
// router.put("/user-protect",ProtectedRoutes,upload.single("profilePic"),updateProfile) 
router.get("/checkuser",ProtectedRoutes,checkAuth)


// Authentication 
router.get("/signup", (req, res) => {
    res.send("Sign up page (or redirect to sign-up form)");
});

router.get("/login", (req, res) => {
    res.send("Login page (or redirect to login form)");
});

// Logout route (clear JWT token or session here)
router.get("/logout", (req, res) => {
    res.clearCookie("jwt"); // Assuming JWT token is stored in a cookie
    res.status(200).send("Logged out successfully");
});

module.exports = router;
