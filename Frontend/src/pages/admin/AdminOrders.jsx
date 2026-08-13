
import { useEffect, useState } from "react";
import API from "../../api/axios";

function AdminOrders() {

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState(null);


    // ==========================================
    // FETCH ALL ORDERS
    // ==========================================

    const fetchOrders = async () => {

        try {

            setLoading(true);

            const res = await API.get("/orders/all");

            console.log("ADMIN ORDERS:", res.data);

            const orderList = res.data.orders || [];

            // Latest order first
            orderList.sort(
                (a, b) =>
                    new Date(b.createdAt) -
                    new Date(a.createdAt)
            );

            setOrders(orderList);

        } catch (error) {

            console.log(
                "ADMIN ORDERS ERROR:",
                error.response?.data ||
                error.message
            );

            if (error.response?.status === 401) {

                alert(
                    "Session expired. Please login again."
                );

                localStorage.removeItem("token");

                window.location.href = "/login";

                return;

            }

            if (error.response?.status === 403) {

                alert(
                    "Admin access required."
                );

                window.location.href = "/";

                return;

            }

            alert(
                error.response?.data?.message ||
                "Orders load nahi hue"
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
    // UPDATE ORDER STATUS
    // ==========================================

    const updateStatus = async (
        orderId,
        status
    ) => {

        try {

            setUpdating(orderId);

            console.log(
                "UPDATING ORDER:",
                orderId,
                status
            );


            const res = await API.put(

                `/orders/status/${orderId}`,

                {
                    status: status
                }

            );


            console.log(
                "STATUS UPDATE RESPONSE:",
                res.data
            );


            alert(
                res.data.message ||
                "Order status updated successfully"
            );


            await fetchOrders();


        } catch (error) {

            console.log(
                "STATUS UPDATE ERROR:",
                error.response?.data ||
                error.message
            );


            if (error.response?.status === 401) {

                alert(
                    "Session expired. Please login again."
                );

                localStorage.removeItem("token");

                window.location.href = "/login";

                return;

            }


            if (error.response?.status === 403) {

                alert(
                    "Only admin can update order status."
                );

                return;

            }


            alert(
                error.response?.data?.message ||
                "Order status update nahi hua"
            );


        } finally {

            setUpdating(null);

        }

    };


    // ==========================================
    // STATUS STYLE
    // ==========================================

    const getStatusClass = (status) => {

        switch (status) {

            case "confirmed":
                return "bg-blue-100 text-blue-700";

            case "shipped":
                return "bg-purple-100 text-purple-700";

            case "delivered":
                return "bg-green-100 text-green-700";

            case "cancelled":
                return "bg-red-100 text-red-700";

            default:
                return "bg-yellow-100 text-yellow-700";

        }

    };


    // ==========================================
    // LOADING
    // ==========================================

    if (loading) {

        return (

            <section className="py-16 min-h-screen bg-gray-50">

                <div className="max-w-6xl mx-auto px-6">

                    <div className="bg-white rounded-xl shadow p-8 text-center">

                        <h1 className="text-2xl font-bold text-gray-800">

                            Loading Orders...

                        </h1>

                        <p className="text-gray-500 mt-2">

                            Please wait.

                        </p>

                    </div>

                </div>

            </section>

        );

    }


    // ==========================================
    // PAGE
    // ==========================================

    return (

        <section className="py-12 bg-gray-50 min-h-screen">

            <div className="max-w-6xl mx-auto px-6">


                {/* PAGE HEADER */}

                <div className="mb-8">

                    <h1 className="text-4xl font-bold text-gray-800">

                        Admin Orders 📋

                    </h1>

                    <p className="text-gray-600 mt-2">

                        View customer orders and manage order status.

                    </p>

                </div>


                {/* SUMMARY */}

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">


                    <div className="bg-white rounded-xl shadow p-5">

                        <p className="text-gray-500">

                            Total Orders

                        </p>

                        <p className="text-3xl font-bold text-gray-800 mt-2">

                            {orders.length}

                        </p>

                    </div>


                    <div className="bg-yellow-50 rounded-xl shadow p-5">

                        <p className="text-yellow-700">

                            Pending

                        </p>

                        <p className="text-3xl font-bold text-yellow-700 mt-2">

                            {
                                orders.filter(
                                    order =>
                                        order.status === "pending"
                                ).length
                            }

                        </p>

                    </div>


                    <div className="bg-blue-50 rounded-xl shadow p-5">

                        <p className="text-blue-700">

                            Confirmed

                        </p>

                        <p className="text-3xl font-bold text-blue-700 mt-2">

                            {
                                orders.filter(
                                    order =>
                                        order.status === "confirmed"
                                ).length
                            }

                        </p>

                    </div>


                    <div className="bg-green-50 rounded-xl shadow p-5">

                        <p className="text-green-700">

                            Delivered

                        </p>

                        <p className="text-3xl font-bold text-green-700 mt-2">

                            {
                                orders.filter(
                                    order =>
                                        order.status === "delivered"
                                ).length
                            }

                        </p>

                    </div>

                </div>


                {/* NO ORDERS */}

                {orders.length === 0 ? (

                    <div className="bg-white rounded-xl shadow p-10 text-center">

                        <div className="text-5xl">

                            📦

                        </div>

                        <h2 className="text-2xl font-bold mt-4">

                            No Orders Found

                        </h2>

                        <p className="text-gray-500 mt-2">

                            Customer orders will appear here.

                        </p>

                    </div>

                ) : (


                    <div className="space-y-6">


                        {orders.map((order) => (

                            <div
                                key={order.id}
                                className="bg-white rounded-xl shadow-md p-6"
                            >


                                {/* ORDER HEADER */}

                                <div className="flex flex-col lg:flex-row lg:justify-between gap-6">


                                    <div>

                                        <div className="flex flex-wrap items-center gap-3">

                                            <h2 className="text-2xl font-bold text-gray-800">

                                                Order #{order.id}

                                            </h2>


                                            <span
                                                className={`px-3 py-1 rounded-full text-sm font-semibold capitalize ${getStatusClass(
                                                    order.status
                                                )}`}
                                            >

                                                {order.status || "pending"}

                                            </span>

                                        </div>


                                        <p className="text-sm text-gray-500 mt-2">

                                            {
                                                order.createdAt
                                                    ? new Date(
                                                        order.createdAt
                                                    ).toLocaleString()
                                                    : "Date not available"
                                            }

                                        </p>


                                        <div className="mt-4 space-y-2">


                                            <p>

                                                <span className="font-semibold">

                                                    User ID:

                                                </span>{" "}

                                                {order.userId}

                                            </p>


                                            <p>

                                                <span className="font-semibold">

                                                    Total Amount:

                                                </span>{" "}

                                                <span className="text-orange-600 font-bold">

                                                    ₹{order.totalAmount}

                                                </span>

                                            </p>


                                            <p>

                                                <span className="font-semibold">

                                                    Delivery Address:

                                                </span>{" "}

                                                {order.address ||
                                                    "Not provided"}

                                            </p>

                                        </div>

                                    </div>


                                    {/* STATUS UPDATE */}

                                    <div className="min-w-[220px]">

                                        <label className="font-semibold block mb-2">

                                            Update Status

                                        </label>


                                        <select

                                            value={
                                                order.status ||
                                                "pending"
                                            }

                                            disabled={
                                                updating === order.id
                                            }

                                            onChange={(e) => {

                                                updateStatus(
                                                    order.id,
                                                    e.target.value
                                                );

                                            }}

                                            className="w-full border border-gray-300 rounded-lg px-4 py-3 bg-white focus:outline-none focus:ring-2 focus:ring-orange-500"

                                        >

                                            <option value="pending">

                                                Pending

                                            </option>

                                            <option value="confirmed">

                                                Confirmed

                                            </option>

                                            <option value="shipped">

                                                Shipped

                                            </option>

                                            <option value="delivered">

                                                Delivered

                                            </option>

                                            <option value="cancelled">

                                                Cancelled

                                            </option>

                                        </select>


                                        {updating === order.id && (

                                            <p className="text-sm text-gray-500 mt-2">

                                                Updating...

                                            </p>

                                        )}

                                    </div>

                                </div>


                                <hr className="my-6" />


                                {/* ORDER ITEMS */}

                                <h3 className="text-xl font-bold text-gray-800 mb-4">

                                    Order Items

                                </h3>


                                {order.items &&
                                order.items.length > 0 ? (

                                    <div className="space-y-3">


                                        {order.items.map((item) => (

                                            <div
                                                key={item.id}
                                                className="border rounded-lg p-4 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3"
                                            >


                                                <div>

                                                    <p className="font-semibold text-gray-800">

                                                        {
                                                            item.product?.name ||
                                                            `Product #${item.productId}`
                                                        }

                                                    </p>


                                                    <p className="text-gray-600">

                                                        Quantity:{" "}

                                                        {item.quantity}

                                                    </p>


                                                    <p className="text-gray-600">

                                                        Price: ₹
                                                        {item.price}

                                                    </p>

                                                </div>


                                                <p className="font-bold text-lg text-orange-600">

                                                    ₹
                                                    {
                                                        Number(
                                                            item.price || 0
                                                        ) *
                                                        Number(
                                                            item.quantity || 0
                                                        )
                                                    }

                                                </p>

                                            </div>

                                        ))}

                                    </div>

                                ) : (

                                    <p className="text-gray-500">

                                        No order items found.

                                    </p>

                                )}


                                {/* PAYMENT */}

                                {order.payment && (

                                    <div className="mt-6 bg-gray-50 rounded-lg p-5">

                                        <h3 className="font-bold text-gray-800 mb-4">

                                            Payment Details 💳

                                        </h3>


                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">


                                            <div>

                                                <p className="text-gray-500 text-sm">

                                                    Payment Method

                                                </p>

                                                <p className="font-semibold mt-1">

                                                    {
                                                        order.payment.paymentMethod ||
                                                        "N/A"
                                                    }

                                                </p>

                                            </div>


                                            <div>

                                                <p className="text-gray-500 text-sm">

                                                    Payment Status

                                                </p>

                                                <p className="font-semibold mt-1">

                                                    {
                                                        order.payment.paymentStatus ||
                                                        "N/A"
                                                    }

                                                </p>

                                            </div>


                                            <div>

                                                <p className="text-gray-500 text-sm">

                                                    Transaction ID

                                                </p>

                                                <p className="font-semibold mt-1 break-all">

                                                    {
                                                        order.payment.transactionId ||
                                                        "N/A"
                                                    }

                                                </p>

                                            </div>

                                        </div>

                                    </div>

                                )}

                            </div>

                        ))}

                    </div>

                )}

            </div>

        </section>

    );

}

export default AdminOrders;
