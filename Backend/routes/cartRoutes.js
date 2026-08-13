const express = require("express");

const router = express.Router();

const cartController = require("../controllers/cartController");

const authMiddleware = require("../middleware/authMiddleware");


router.post(
    "/add",
    authMiddleware,
    cartController.addToCart
);


router.get(
    "/",
    authMiddleware,
    cartController.getCart
);


router.put(
    "/item/:id",
    authMiddleware,
    cartController.updateCartItem
);


router.delete(
    "/item/:id",
    authMiddleware,
    cartController.removeCartItem
);


module.exports = router;