const jwt = require('jsonwebtoken');
const User = require('../models/users.models');

const ProtectedRoutes = async (req, res, next) => {
    try {

        const token = req.cookies.jwt;  //get tocken from cookeis

        if (!token) {
            console.log("Token invalid");
            return res.status(401).json({ message: "Token is invalid" });
        }

        // Verify token using JWT key 
        const decoded = jwt.verify(token, process.env.JWT_KEY);

        
        if (!decoded) {
            console.log("Token verification failed");
            return res.status(401).json({ message: "Token not verified" });
        }

        const user = await User.findById(decoded.userid).select("-password");  //find the id from decoded user

        if (!user) {
            console.log("User not found");
            return res.status(404).json({ message: "User not found" });
        }

        req.user = user;  //attch the info to req object

        next();  //if evry thing is correct call the next user

    } catch (error) {
        console.log(error, "Error in protected route");
        return res.status(401).json({ message: "Error in protected route" });
    }
};

module.exports = ProtectedRoutes;
