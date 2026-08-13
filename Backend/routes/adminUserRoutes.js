
const express = require("express");

const router = express.Router();

const adminUserController = require("../controllers/adminUserController");

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

// ==========================================
// ADMIN - GET ALL USERS
// GET /api/admin/users
// ==========================================

router.get(
    "/",
    authMiddleware,
    adminMiddleware,
    adminUserController.getAllUsers
);

// ==========================================
// ADMIN - UPDATE USER STATUS
// PUT /api/admin/users/status/:id
// ==========================================

router.put(
    "/status/:id",
    authMiddleware,
    adminMiddleware,
    adminUserController.updateUserStatus
);

module.exports = router;
