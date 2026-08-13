
const {
    User,
    Product,
    Order,
    OrderItem
} = require("../models");

const { Op } = require("sequelize");


// ==========================================
// ADMIN DASHBOARD STATS
// ==========================================

const getDashboardStats = async (req, res) => {

    try {

        console.log(
            "ADMIN DASHBOARD USER:",
            req.user.id
        );


        // ==========================================
        // TOTAL USERS
        // ==========================================

        const totalUsers =
            await User.count();


        // ==========================================
        // TOTAL PRODUCTS
        // ==========================================

        const totalProducts =
            await Product.count();


        // ==========================================
        // TOTAL ORDERS
        // ==========================================

        const totalOrders =
            await Order.count();


        // ==========================================
        // TOTAL SALES
        // ==========================================

        const salesResult =
            await Order.sum(
                "totalAmount",
                {
                    where: {
                        status: {
                            [Op.in]: [
                                "confirmed",
                                "shipped",
                                "delivered"
                            ]
                        }
                    }
                }
            );


        const totalSales =
            Number(salesResult || 0);


        // ==========================================
        // ORDER STATUS COUNTS
        // ==========================================

        const pendingOrders =
            await Order.count({
                where: {
                    status: "pending"
                }
            });


        const confirmedOrders =
            await Order.count({
                where: {
                    status: "confirmed"
                }
            });


        const shippedOrders =
            await Order.count({
                where: {
                    status: "shipped"
                }
            });


        const deliveredOrders =
            await Order.count({
                where: {
                    status: "delivered"
                }
            });


        const cancelledOrders =
            await Order.count({
                where: {
                    status: "cancelled"
                }
            });


        // ==========================================
        // RECENT ORDERS
        // ==========================================

        const recentOrders =
            await Order.findAll({

                include: [

                    {
                        model: OrderItem,

                        as: "items",

                        include: {

                            model: Product,

                            as: "product"

                        }

                    }

                ],

                order: [

                    ["createdAt", "DESC"]

                ],

                limit: 5

            });


        // ==========================================
        // RESPONSE
        // ==========================================

        res.json({

            success: true,

            stats: {

                totalUsers,

                totalProducts,

                totalOrders,

                totalSales,

                pendingOrders,

                confirmedOrders,

                shippedOrders,

                deliveredOrders,

                cancelledOrders,

                recentOrders

            }

        });


    } catch (error) {

        console.log(
            "ADMIN DASHBOARD ERROR:",
            error
        );


        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};


// ==========================================
// EXPORT
// ==========================================

module.exports = {

    getDashboardStats

};
