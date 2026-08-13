
const {
    Cart,
    CartItem,
    Product,
    Order,
    OrderItem,
    Payment
} = require("../models");


// ==========================================
// CREATE ORDER FROM CART
// ==========================================

const createOrder = async (req, res) => {

    try {

        const {
            address,
            paymentMethod
        } = req.body;


        // Logged-in user
        const userId = req.user.id;


        // Find user's cart
        const cart = await Cart.findOne({

            where: {
                userId: userId
            },

            include: {

                model: CartItem,

                as: "items",

                include: {

                    model: Product,

                    as: "product"

                }

            }

        });


        // Check cart
        if (
            !cart ||
            !cart.items ||
            cart.items.length === 0
        ) {

            return res.status(400).json({

                message: "Cart is empty"

            });

        }


        // Calculate total
        let totalAmount = 0;


        cart.items.forEach((item) => {

            totalAmount +=
                Number(item.price) *
                Number(item.quantity);

        });


        // Create order
        const order = await Order.create({

            userId: userId,

            totalAmount: totalAmount,

            status: "pending",

            address: address

        });


        // Create order items
        for (const item of cart.items) {

            await OrderItem.create({

                orderId: order.id,

                productId: item.productId,

                quantity: item.quantity,

                price: item.price

            });

        }


        // Create payment
        await Payment.create({

            orderId: order.id,

            paymentMethod:
                paymentMethod || "COD",

            paymentStatus: "pending",

            transactionId: null

        });


        // Empty cart
        await CartItem.destroy({

            where: {

                cartId: cart.id

            }

        });


        // Response
        res.status(201).json({

            message: "Order created successfully",

            orderId: order.id,

            totalAmount: totalAmount

        });


    } catch (error) {

        console.log(
            "CREATE ORDER ERROR:",
            error
        );


        res.status(500).json({

            message: error.message

        });

    }

};



// ==========================================
// GET USER ORDERS
// ==========================================

const getUserOrders = async (req, res) => {

    try {

        // Logged-in user ID from JWT
        const userId = req.user.id;


        console.log(
            "GET ORDERS USER:",
            userId
        );


        const orders = await Order.findAll({

            where: {

                userId: userId

            },

            include: [

                {

                    model: OrderItem,

                    as: "items",

                    include: {

                        model: Product,

                        as: "product"

                    }

                },

                {

                    model: Payment,

                    as: "payment"

                }

            ],

            order: [

                ["createdAt", "DESC"]

            ]

        });


        res.json({

            orders: orders

        });


    } catch (error) {

        console.log(
            "GET ORDERS ERROR:",
            error
        );


        res.status(500).json({

            message: error.message

        });

    }

};



// ==========================================
// ADMIN - GET ALL ORDERS
// ==========================================

const getAllOrders = async (req, res) => {

    try {

        console.log(
            "ADMIN GET ALL ORDERS"
        );


        const orders = await Order.findAll({

            include: [

                {

                    model: OrderItem,

                    as: "items",

                    include: {

                        model: Product,

                        as: "product"

                    }

                },

                {

                    model: Payment,

                    as: "payment"

                }

            ],

            order: [

                ["createdAt", "DESC"]

            ]

        });


        res.json({

            orders: orders

        });


    } catch (error) {

        console.log(
            "GET ALL ORDERS ERROR:",
            error
        );


        res.status(500).json({

            message: error.message

        });

    }

};



// ==========================================
// UPDATE ORDER STATUS
// ==========================================

const updateOrderStatus = async (req, res) => {

    try {

        const order = await Order.findByPk(
            req.params.id
        );


        // Order not found
        if (!order) {

            return res.status(404).json({

                message: "Order not found"

            });

        }


        // Get new status
        const {
            status
        } = req.body;


        // Validate status
        const allowedStatuses = [

            "pending",

            "confirmed",

            "shipped",

            "delivered",

            "cancelled"

        ];


        if (
            !allowedStatuses.includes(status)
        ) {

            return res.status(400).json({

                message:
                    "Invalid order status",

                allowedStatuses:
                    allowedStatuses

            });

        }


        // Update status
        order.status = status;


        await order.save();


        console.log(

            `ORDER ${order.id} STATUS UPDATED TO ${status}`

        );


        res.json({

            message:
                "Order status updated successfully",

            order: order

        });


    } catch (error) {

        console.log(
            "UPDATE ORDER ERROR:",
            error
        );


        res.status(500).json({

            message: error.message

        });

    }

};



// ==========================================
// EXPORT CONTROLLERS
// ==========================================

module.exports = {

    createOrder,

    getUserOrders,

    getAllOrders,

    updateOrderStatus

};
