
const {
    Payment,
    Order
} = require("../models");

// ==========================================
// GET PAYMENT BY ORDER ID
// ==========================================

const getPayment = async (req, res) => {
    try {
        const { orderId } = req.params;

        const payment = await Payment.findOne({
            where: {
                orderId: orderId
            },

            include: {
                model: Order,
                as: "order"
            }
        });

        if (!payment) {
            return res.status(404).json({
                success: false,
                message: "Payment not found"
            });
        }

        return res.status(200).json({
            success: true,
            payment: payment
        });

    } catch (error) {
        console.log(
            "GET PAYMENT ERROR:",
            error
        );

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// ==========================================
// ADMIN - GET ALL PAYMENTS
// ==========================================

const getAllPayments = async (req, res) => {
    try {
        console.log(
            "ADMIN GET ALL PAYMENTS:",
            req.user
        );

        const payments = await Payment.findAll({
            include: {
                model: Order,
                as: "order"
            },

            order: [
                ["createdAt", "DESC"]
            ]
        });

        return res.status(200).json({
            success: true,
            payments: payments
        });

    } catch (error) {
        console.log(
            "GET ALL PAYMENTS ERROR:",
            error
        );

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// ==========================================
// ADMIN - UPDATE PAYMENT STATUS
// ==========================================

const updatePaymentStatus = async (req, res) => {
    try {
        const { id } = req.params;

        const {
            paymentStatus,
            transactionId
        } = req.body;

        console.log(
            "UPDATE PAYMENT STATUS:",
            {
                adminId: req.user.id,
                paymentId: id,
                paymentStatus,
                transactionId
            }
        );

        // ==========================================
        // VALIDATE PAYMENT STATUS
        // ==========================================

        const allowedStatuses = [
            "pending",
            "paid",
            "failed",
            "refunded"
        ];

        if (
            !allowedStatuses.includes(
                paymentStatus
            )
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid payment status"
            });
        }

        // ==========================================
        // FIND PAYMENT
        // ==========================================

        const payment =
            await Payment.findByPk(id);

        if (!payment) {
            return res.status(404).json({
                success: false,
                message: "Payment not found"
            });
        }

        // ==========================================
        // UPDATE PAYMENT
        // ==========================================

        payment.paymentStatus =
            paymentStatus;

        if (
            transactionId !== undefined
        ) {
            payment.transactionId =
                transactionId || null;
        }

        await payment.save();

        // ==========================================
        // GET UPDATED PAYMENT WITH ORDER
        // ==========================================

        const updatedPayment =
            await Payment.findByPk(id, {
                include: {
                    model: Order,
                    as: "order"
                }
            });

        // ==========================================
        // RESPONSE
        // ==========================================

        return res.status(200).json({
            success: true,

            message:
                "Payment status updated successfully",

            payment: updatedPayment
        });

    } catch (error) {
        console.log(
            "UPDATE PAYMENT ERROR:",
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
    getPayment,
    getAllPayments,
    updatePaymentStatus
};
