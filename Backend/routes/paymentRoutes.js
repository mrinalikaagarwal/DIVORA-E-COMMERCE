
const express = require("express");

const router = express.Router();

const paymentController = require("../controllers/paymentController");

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

// ==========================================
// ADMIN - GET ALL PAYMENTS
// GET /api/payments/admin/all
// ==========================================

router.get(
    "/admin/all",
    authMiddleware,
    adminMiddleware,
    paymentController.getAllPayments
);

// ==========================================
// ADMIN - UPDATE PAYMENT STATUS
// PUT /api/payments/status/:id
// ==========================================

router.put(
    "/status/:id",
    authMiddleware,
    adminMiddleware,
    paymentController.updatePaymentStatus
);

// ==========================================
// GET PAYMENT BY ORDER ID
// GET /api/payments/:orderId
// ==========================================

router.get(
    "/:orderId",
    authMiddleware,
    paymentController.getPayment
);

module.exports = router;
