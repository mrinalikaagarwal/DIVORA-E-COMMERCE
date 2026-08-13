
import { useEffect, useState } from "react";
import API from "../../api/axios";

function AdminPayments() {
    const [payments, setPayments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState(null);

    // ==========================================
    // GET ALL PAYMENTS
    // ==========================================

    const fetchPayments = async () => {
        try {
            setLoading(true);

            const res = await API.get(
                "/payments/admin/all"
            );

            console.log(
                "ADMIN PAYMENTS:",
                res.data
            );

            setPayments(
                res.data.payments || []
            );

        } catch (error) {
            console.log(
                "PAYMENTS FETCH ERROR:",
                error.response?.data ||
                error.message
            );

            alert(
                error.response?.data?.message ||
                "Payments load nahi hue"
            );

        } finally {
            setLoading(false);
        }
    };

    // ==========================================
    // FETCH ON PAGE LOAD
    // ==========================================

    useEffect(() => {
        fetchPayments();
    }, []);

    // ==========================================
    // UPDATE PAYMENT STATUS
    // ==========================================

    const updatePaymentStatus = async (
        paymentId,
        paymentStatus
    ) => {
        try {
            setUpdating(paymentId);

            const res = await API.put(
                `/payments/status/${paymentId}`,
                {
                    paymentStatus: paymentStatus
                }
            );

            console.log(
                "PAYMENT STATUS UPDATE:",
                res.data
            );

            alert(
                res.data.message ||
                "Payment status updated successfully"
            );

            // Refresh payment list
            await fetchPayments();

        } catch (error) {
            console.log(
                "PAYMENT UPDATE ERROR:",
                error.response?.data ||
                error.message
            );

            alert(
                error.response?.data?.message ||
                "Payment status update nahi hua"
            );

        } finally {
            setUpdating(null);
        }
    };

    // ==========================================
    // STATUS BADGE
    // ==========================================

    const getStatusClass = (status) => {
        switch (status) {
            case "paid":
                return "bg-green-100 text-green-700";

            case "failed":
                return "bg-red-100 text-red-700";

            case "refunded":
                return "bg-purple-100 text-purple-700";

            case "pending":
            default:
                return "bg-yellow-100 text-yellow-700";
        }
    };

    // ==========================================
    // LOADING
    // ==========================================

    if (loading) {
        return (
            <section className="py-16 bg-gray-50 min-h-screen">

                <div className="max-w-7xl mx-auto px-6">

                    <h1 className="text-3xl font-bold text-gray-800">
                        Loading Payments...
                    </h1>

                </div>

            </section>
        );
    }

    // ==========================================
    // PAGE
    // ==========================================

    return (
        <section className="py-12 bg-gray-50 min-h-screen">

            <div className="max-w-7xl mx-auto px-6">

                {/* ==================================
                    PAGE HEADER
                ================================== */}

                <div className="mb-8">

                    <h1 className="text-4xl font-bold text-gray-800">
                        Manage Payments 💳
                    </h1>

                    <p className="text-gray-600 mt-2">
                        View customer payments and manage payment status.
                    </p>

                </div>

                {/* ==================================
                    PAYMENT COUNT
                ================================== */}

                <div className="bg-white rounded-xl shadow-md p-6 mb-8">

                    <div className="flex items-center justify-between">

                        <div>

                            <p className="text-gray-500">
                                Total Payments
                            </p>

                            <h2 className="text-3xl font-bold text-gray-800 mt-1">
                                {payments.length}
                            </h2>

                        </div>

                        <div className="text-5xl">
                            💳
                        </div>

                    </div>

                </div>

                {/* ==================================
                    NO PAYMENTS
                ================================== */}

                {payments.length === 0 ? (

                    <div className="bg-white rounded-xl shadow-md p-10 text-center">

                        <div className="text-5xl mb-4">
                            💳
                        </div>

                        <h2 className="text-2xl font-semibold text-gray-700">
                            No Payments Found
                        </h2>

                        <p className="text-gray-500 mt-2">
                            There are no payment records yet.
                        </p>

                    </div>

                ) : (

                    /* ==================================
                       PAYMENTS LIST
                    ================================== */

                    <div className="space-y-6">

                        {payments.map((payment) => (

                            <div
                                key={payment.id}
                                className="bg-white rounded-xl shadow-md p-6"
                            >

                                {/* ==================================
                                    PAYMENT HEADER
                                ================================== */}

                                <div className="flex flex-col lg:flex-row lg:justify-between gap-6">

                                    {/* PAYMENT INFORMATION */}

                                    <div>

                                        <h2 className="text-2xl font-bold text-gray-800">
                                            Payment #{payment.id}
                                        </h2>

                                        <div className="mt-4 space-y-2">

                                            <p>
                                                <span className="font-semibold">
                                                    Order ID:
                                                </span>{" "}
                                                {payment.orderId || "N/A"}
                                            </p>

                                            <p>
                                                <span className="font-semibold">
                                                    Payment Method:
                                                </span>{" "}
                                                {payment.paymentMethod || "N/A"}
                                            </p>

                                            <p>
                                                <span className="font-semibold">
                                                    Transaction ID:
                                                </span>{" "}
                                                {payment.transactionId || "N/A"}
                                            </p>

                                            <p>
                                                <span className="font-semibold">
                                                    Current Status:
                                                </span>{" "}

                                                <span
                                                    className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusClass(
                                                        payment.paymentStatus
                                                    )}`}
                                                >
                                                    {payment.paymentStatus ||
                                                        "pending"}
                                                </span>

                                            </p>

                                        </div>

                                    </div>

                                    {/* ==================================
                                        STATUS UPDATE
                                    ================================== */}

                                    <div className="min-w-[220px]">

                                        <label className="font-semibold block mb-2">
                                            Payment Status
                                        </label>

                                        <select
                                            value={
                                                payment.paymentStatus ||
                                                "pending"
                                            }
                                            disabled={
                                                updating === payment.id
                                            }
                                            onChange={(e) =>
                                                updatePaymentStatus(
                                                    payment.id,
                                                    e.target.value
                                                )
                                            }
                                            className="w-full border border-gray-300 rounded-lg px-4 py-2 bg-white outline-none focus:ring-2 focus:ring-orange-500"
                                        >

                                            <option value="pending">
                                                Pending
                                            </option>

                                            <option value="paid">
                                                Paid
                                            </option>

                                            <option value="failed">
                                                Failed
                                            </option>

                                            <option value="refunded">
                                                Refunded
                                            </option>

                                        </select>

                                        {updating === payment.id && (
                                            <p className="text-sm text-gray-500 mt-2">
                                                Updating...
                                            </p>
                                        )}

                                    </div>

                                </div>

                                {/* ==================================
                                    ORDER DETAILS
                                ================================== */}

                                {payment.order && (

                                    <div className="mt-6 bg-gray-50 rounded-lg p-5">

                                        <h3 className="font-bold text-lg mb-4">
                                            Order Details
                                        </h3>

                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                                            <div>

                                                <p className="text-gray-500 text-sm">
                                                    Order Total
                                                </p>

                                                <p className="font-semibold text-lg">
                                                    ₹
                                                    {payment.order.totalAmount ||
                                                        0}
                                                </p>

                                            </div>

                                            <div>

                                                <p className="text-gray-500 text-sm">
                                                    Order Status
                                                </p>

                                                <p className="font-semibold">
                                                    {payment.order.status ||
                                                        "N/A"}
                                                </p>

                                            </div>

                                            <div>

                                                <p className="text-gray-500 text-sm">
                                                    Address
                                                </p>

                                                <p className="font-semibold">
                                                    {payment.order.address ||
                                                        "Not provided"}
                                                </p>

                                            </div>

                                        </div>

                                    </div>

                                )}

                                {/* ==================================
                                    CREATED DATE
                                ================================== */}

                                <div className="mt-5 text-sm text-gray-500">

                                    Created:{" "}

                                    {payment.createdAt
                                        ? new Date(
                                            payment.createdAt
                                        ).toLocaleString("en-IN")
                                        : "N/A"}

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </div>

        </section>
    );
}

export default AdminPayments;
