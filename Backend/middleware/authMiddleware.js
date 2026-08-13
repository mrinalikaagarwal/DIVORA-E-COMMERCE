
const jwt = require("jsonwebtoken");
const { User } = require("../models");

const authMiddleware = async (req, res, next) => {

    try {

        const authHeader = req.headers.authorization;


        // Authorization header check
        if (!authHeader) {

            return res.status(401).json({
                message: "Authentication required"
            });

        }


        // Bearer format check
        if (!authHeader.startsWith("Bearer ")) {

            return res.status(401).json({
                message: "Invalid authorization format"
            });

        }


        // Get token
        const token = authHeader.split(" ")[1];


        if (!token) {

            return res.status(401).json({
                message: "Authentication token missing"
            });

        }


        // Verify JWT
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );


        console.log(
            "DECODED TOKEN:",
            decoded
        );


        // Find user
        const user = await User.findByPk(
            decoded.id
        );


        if (!user) {

            return res.status(401).json({
                message: "User not found"
            });

        }


        // Check active user
        if (
            user.status &&
            user.status !== "active"
        ) {

            return res.status(403).json({
                message: "User account is inactive"
            });

        }


        // Attach user to request
        req.user = user;


        console.log(
            "AUTHENTICATED USER:",
            {
                id: user.id,
                email: user.email,
                role: user.role
            }
        );


        next();


    } catch (error) {

        console.log(
            "AUTH ERROR:",
            error.message
        );


        // Invalid / expired JWT
        if (
            error.name === "JsonWebTokenError" ||
            error.name === "TokenExpiredError"
        ) {

            return res.status(401).json({
                message: "Invalid or expired token"
            });

        }


        return res.status(500).json({
            message: "Authentication failed"
        });

    }

};


module.exports = authMiddleware;
