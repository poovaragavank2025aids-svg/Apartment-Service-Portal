
const jwt = require("jsonwebtoken");
const User = require("../models/user");

const authmiddleware = async (req, res, next) => {
    try {

       
        const authheader = req.headers.authorization;

        if (!authheader || !authheader.startsWith("Bearer ")) {
            return res.status(401).json({
                success: false,
                message: "Access denied. Login required"
            });
        }

      
        const token = authheader.split(" ")[1];

      
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );


        const user = await User.findById(decoded.id)
            .select("_id role");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "Apartment portal account not found"
            });
        }


        if (!["admin", "user"].includes(user.role)) {
            return res.status(403).json({
                success: false,
                message: "Invalid user role"
            });
        }

   
        req.user = {
            id: user._id,
            role: user.role
        };

        next();

    } catch (error) {

        if (
            error.name === "TokenExpiredError" ||
            error.name === "JsonWebTokenError"
        ) {
            return res.status(401).json({
                success: false,
                message: "Invalid or expired token"
            });
        }

        return res.status(500).json({
            success: false,
            message: "Authentication failed"
        });
    }
};



const adminOnly = (req, res, next) => {

    if (req.user.role !== "admin") {
        return res.status(403).json({
            success: false,
            message: "Access denied. Admin only"
        });
    }

    next();
};



const userOnly = (req, res, next) => {

    if (req.user.role !== "user") {
        return res.status(403).json({
            success: false,
            message: "Access denied. User only"
        });
    }

    next();
};


module.exports = {
    authmiddleware,
    adminOnly,
    userOnly
};
