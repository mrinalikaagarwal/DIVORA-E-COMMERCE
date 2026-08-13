
const { User } = require("../models");

// ==========================================
// ADMIN - GET ALL USERS
// ==========================================

const getAllUsers = async (req, res) => {
    try {
        console.log(
            "ADMIN GET ALL USERS:",
            req.user
        );

        const users = await User.findAll({
            attributes: [
                "id",
                "full_name",
                "email",
                "phone",
                "role",
                "status",
                "createdAt"
            ],

            order: [
                ["createdAt", "DESC"]
            ]
        });

        return res.status(200).json({
            success: true,
            users: users
        });

    } catch (error) {
        console.log(
            "GET ALL USERS ERROR:",
            error
        );

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// ==========================================
// ADMIN - UPDATE USER STATUS
// ==========================================

const updateUserStatus = async (req, res) => {
    try {
        const userId = req.params.id;

        const { status } = req.body;

        console.log(
            "UPDATE USER STATUS:",
            {
                adminId: req.user.id,
                userId,
                status
            }
        );

        // ==========================================
        // VALIDATE STATUS
        // ==========================================

        if (
            status !== "active" &&
            status !== "inactive"
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid user status"
            });
        }

        // ==========================================
        // FIND USER
        // ==========================================

        const user = await User.findByPk(userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        // ==========================================
        // PREVENT ADMIN SELF-DEACTIVATION
        // ==========================================

        if (
            Number(user.id) ===
            Number(req.user.id)
        ) {
            return res.status(400).json({
                success: false,
                message:
                    "You cannot change your own status"
            });
        }

        // ==========================================
        // PREVENT DEACTIVATING ANOTHER ADMIN
        // ==========================================

        if (
            user.role === "admin" &&
            status === "inactive"
        ) {
            return res.status(400).json({
                success: false,
                message:
                    "Admin account cannot be deactivated"
            });
        }

        // ==========================================
        // UPDATE STATUS
        // ==========================================

        user.status = status;

        await user.save();

        // ==========================================
        // RESPONSE
        // ==========================================

        return res.status(200).json({
            success: true,

            message:
                "User status updated successfully",

            user: {
                id: user.id,
                full_name: user.full_name,
                email: user.email,
                phone: user.phone,
                role: user.role,
                status: user.status
            }
        });

    } catch (error) {
        console.log(
            "UPDATE USER STATUS ERROR:",
            error
        );

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// ==========================================
// EXPORT
// ==========================================

module.exports = {
    getAllUsers,
    updateUserStatus
};
