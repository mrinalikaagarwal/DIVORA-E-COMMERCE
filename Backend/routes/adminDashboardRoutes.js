
const express = require("express");

const router = express.Router();

const adminDashboardController =
    require("../controllers/adminDashboardController");

const authMiddleware =
    require("../middleware/authMiddleware");

const adminMiddleware =
    require("../middleware/adminMiddleware");


// ==========================================
// ADMIN DASHBOARD STATS
// ==========================================

router.get(
    "/stats",
    authMiddleware,
    adminMiddleware,
    adminDashboardController.getDashboardStats
);


module.exports = router;
