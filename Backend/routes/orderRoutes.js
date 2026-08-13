
const express = require("express");

const router = express.Router();

const orderController = require("../controllers/orderController");

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");


// ==========================================
// CUSTOMER - CREATE ORDER
// ==========================================

router.post(
    "/create",
    authMiddleware,
    orderController.createOrder
);


// ==========================================
// CUSTOMER - MY ORDERS
// ==========================================

router.get(
    "/my-orders",
    authMiddleware,
    orderController.getUserOrders
);


// ==========================================
// CUSTOMER - GET ORDERS BY USER ID
// ==========================================

router.get(
    "/user/:userId",
    authMiddleware,
    orderController.getUserOrders
);


// ==========================================
// ADMIN - GET ALL ORDERS
// ==========================================

router.get(
    "/all",
    authMiddleware,
    adminMiddleware,
    orderController.getAllOrders
);


// ==========================================
// ADMIN - UPDATE ORDER STATUS
// ==========================================

router.put(
    "/status/:id",
    authMiddleware,
    adminMiddleware,
    orderController.updateOrderStatus
);


module.exports = router;