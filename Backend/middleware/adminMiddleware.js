
const adminMiddleware = (req, res, next) => {

    try {

        // User authentication check
        if (!req.user) {

            return res.status(401).json({
                message: "Authentication required"
            });

        }


        // Admin role check
        if (req.user.role !== "admin") {

            return res.status(403).json({
                message: "Admin access required"
            });

        }


        console.log(
            "ADMIN AUTHORIZED:",
            {
                id: req.user.id,
                email: req.user.email,
                role: req.user.role
            }
        );


        next();


    } catch (error) {

        console.log(
            "ADMIN AUTH ERROR:",
            error.message
        );


        return res.status(500).json({
            message: "Admin authorization failed"
        });

    }

};


module.exports = adminMiddleware;
