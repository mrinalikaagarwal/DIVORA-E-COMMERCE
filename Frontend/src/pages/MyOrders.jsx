
import { useEffect, useState } from "react";
import API from "../api/axios";

function MyOrders() {

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");


    // ==========================================
    // FETCH MY ORDERS
    // ==========================================

    const fetchOrders = async () => {

        try {

            setLoading(true);
            setError("");

            const res = await API.get("/orders/my-orders");

            console.log("MY ORDERS:", res.data);

            console.log(
                "ORDERS ARRAY:",
                res.data.orders
            );

            console.log(
                "ORDERS COUNT:",
                res.data.orders?.length
            );

            setOrders(
                res.data.orders || []
            );

        } catch (error) {

            console.log(
                "FETCH ORDERS ERROR:",
                error
            );

            console.log(
                "ERROR RESPONSE:",
                error.response?.data
            );

            setError(
                error.response?.data?.message ||
                "Failed to load orders"
            );

        } finally {

            setLoading(false);

        }

    };


    // ==========================================
    // LOAD ORDERS
    // ==========================================

    useEffect(() => {

        fetchOrders();

    }, []);


    // ==========================================
    // LOADING
    // ==========================================

    if (loading) {

        return (
            <div className="min-h-screen flex items-center justify-center">

                <h2 className="text-xl font-semibold">
                    Loading orders...
                </h2>

            </div>
        );

    }


    // ==========================================
    // ERROR
    // ==========================================

    if (error) {

        return (
            <div className="min-h-screen flex items-center justify-center">

                <div className="text-center">

                    <h2 className="text-xl font-semibold text-red-600">
                        {error}
                    </h2>

                    <button
                        onClick={fetchOrders}
                        className="mt-4 px-5 py-2 bg-black text-white rounded"
                    >
                        Try Again
                    </button>

                </div>

            </div>
        );

    }


    // ==========================================
    // NO ORDERS
    // ==========================================

    if (orders.length === 0) {

        return (
            <div className="min-h-screen flex items-center justify-center">

                <div className="text-center">

                    <h2 className="text-2xl font-bold">
                        No Orders Found
                    </h2>

                    <p className="mt-2 text-gray-600">
                        You have not placed any orders yet.
                    </p>

                </div>

            </div>
        );

    }


    // ==========================================
    // ORDERS PAGE
    // ==========================================

    return (

        <div className="min-h-screen bg-gray-100 py-10 px-4">

            <div className="max-w-5xl mx-auto">

                <h1 className="text-3xl font-bold mb-8">
                    My Orders
                </h1>


                <div className="space-y-6">

                    {orders.map((order) => (

                        <div
                            key={order.id}
                            className="bg-white rounded-xl shadow p-6"
                        >

                            {/* ORDER HEADER */}

                            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-5">

                                <div>

                                    <h2 className="text-lg font-bold">
                                        Order #{order.id}
                                    </h2>

                                    <p className="text-sm text-gray-500">
                                        {order.createdAt
                                            ? new Date(
                                                order.createdAt
                                            ).toLocaleString()
                                            : "Date not available"
                                        }
                                    </p>

                                </div>


                                {/* STATUS */}

                                <span className="px-4 py-2 rounded-full text-sm font-semibold bg-yellow-100 text-yellow-700">

                                    {order.status || "pending"}

                                </span>

                            </div>


                            {/* PRODUCTS */}

                            <div className="space-y-4">

                                {order.items &&
                                order.items.length > 0 ? (

                                    order.items.map((item) => (

                                        <div
                                            key={item.id}
                                            className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b pb-4"
                                        >

                                            <div>

                                                <h3 className="font-semibold">
                                                    {item.product?.name || "Product"}
                                                </h3>

                                                <p className="text-sm text-gray-500">
                                                    Quantity: {item.quantity}
                                                </p>

                                                <p className="text-sm text-gray-500">
                                                    Price: ₹{item.price}
                                                </p>

                                            </div>


                                            <p className="font-semibold">

                                                ₹
                                                {Number(item.price) *
                                                    Number(item.quantity)}

                                            </p>

                                        </div>

                                    ))

                                ) : (

                                    <p className="text-gray-500">
                                        No products found in this order.
                                    </p>

                                )}

                            </div>


                            {/* ADDRESS */}

                            <div className="mt-5">

                                <h3 className="font-semibold">
                                    Delivery Address
                                </h3>

                                <p className="text-gray-600 mt-1">
                                    {order.address || "Address not available"}
                                </p>

                            </div>


                            {/* PAYMENT */}

                            <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4">

                                <div>

                                    <p className="text-sm text-gray-500">
                                        Payment Method
                                    </p>

                                    <p className="font-semibold">
                                        {order.payment?.paymentMethod || "COD"}
                                    </p>

                                </div>


                                <div>

                                    <p className="text-sm text-gray-500">
                                        Payment Status
                                    </p>

                                    <p className="font-semibold">
                                        {order.payment?.paymentStatus || "Pending"}
                                    </p>

                                </div>


                                <div>

                                    <p className="text-sm text-gray-500">
                                        Total Amount
                                    </p>

                                    <p className="text-xl font-bold">
                                        ₹{order.totalAmount}
                                    </p>

                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            </div>

        </div>

    );

}

export default MyOrders;
