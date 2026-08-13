
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../../api/axios";

function AdminDashboard() {

    const [stats, setStats] = useState({
        totalUsers: 0,
        totalProducts: 0,
        totalOrders: 0,
        totalSales: 0,
        pendingOrders: 0,
        confirmedOrders: 0,
        shippedOrders: 0,
        deliveredOrders: 0,
        cancelledOrders: 0
    });

    const [loading, setLoading] = useState(true);


    // ==========================================
    // FETCH DASHBOARD STATS
    // ==========================================

    useEffect(() => {

        fetchStats();

    }, []);


    const fetchStats = async () => {

        try {

            setLoading(true);

            const res = await API.get("/admin/stats");

            console.log(
                "DASHBOARD STATS:",
                res.data
            );

            setStats(
                res.data.stats || {}
            );

        } catch (error) {

            console.log(
                "DASHBOARD STATS ERROR:",
                error.response?.data ||
                error.message
            );

        } finally {

            setLoading(false);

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

                        Loading Dashboard...

                    </h1>

                </div>

            </section>

        );

    }


    return (

        <section className="py-12 bg-gray-50 min-h-screen">

            <div className="max-w-7xl mx-auto px-6">


                {/* ==================================
                    HEADER
                ================================== */}

                <div className="mb-10">

                    <h1 className="text-4xl font-bold text-gray-800">

                        Admin Dashboard

                    </h1>

                    <p className="text-gray-600 mt-2">

                        Welcome to Mehandi Poojan Admin Panel

                    </p>

                </div>


                {/* ==================================
                    MAIN STATISTICS
                ================================== */}

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">


                    {/* USERS */}

                    <div className="bg-white rounded-xl shadow-md p-6">

                        <div className="flex justify-between items-center">

                            <div>

                                <p className="text-gray-500">

                                    Total Users

                                </p>

                                <h2 className="text-3xl font-bold text-gray-800 mt-2">

                                    {stats.totalUsers || 0}

                                </h2>

                            </div>

                            <div className="text-4xl">

                                👥

                            </div>

                        </div>

                    </div>


                    {/* PRODUCTS */}

                    <div className="bg-white rounded-xl shadow-md p-6">

                        <div className="flex justify-between items-center">

                            <div>

                                <p className="text-gray-500">

                                    Total Products

                                </p>

                                <h2 className="text-3xl font-bold text-gray-800 mt-2">

                                    {stats.totalProducts || 0}

                                </h2>

                            </div>

                            <div className="text-4xl">

                                📦

                            </div>

                        </div>

                    </div>


                    {/* ORDERS */}

                    <div className="bg-white rounded-xl shadow-md p-6">

                        <div className="flex justify-between items-center">

                            <div>

                                <p className="text-gray-500">

                                    Total Orders

                                </p>

                                <h2 className="text-3xl font-bold text-gray-800 mt-2">

                                    {stats.totalOrders || 0}

                                </h2>

                            </div>

                            <div className="text-4xl">

                                🛒

                            </div>

                        </div>

                    </div>


                    {/* SALES */}

                    <div className="bg-white rounded-xl shadow-md p-6">

                        <div className="flex justify-between items-center">

                            <div>

                                <p className="text-gray-500">

                                    Total Sales

                                </p>

                                <h2 className="text-3xl font-bold text-gray-800 mt-2">

                                    ₹
                                    {Number(
                                        stats.totalSales || 0
                                    ).toLocaleString("en-IN")}

                                </h2>

                            </div>

                            <div className="text-4xl">

                                💰

                            </div>

                        </div>

                    </div>

                </div>


                {/* ==================================
                    ORDER STATUS
                ================================== */}

                <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5 mb-10">


                    {/* PENDING */}

                    <div className="bg-white rounded-xl shadow p-5 border-l-4 border-yellow-500">

                        <p className="text-gray-500">

                            Pending

                        </p>

                        <h2 className="text-2xl font-bold text-yellow-600 mt-1">

                            {stats.pendingOrders || 0}

                        </h2>

                    </div>


                    {/* CONFIRMED */}

                    <div className="bg-white rounded-xl shadow p-5 border-l-4 border-blue-500">

                        <p className="text-gray-500">

                            Confirmed

                        </p>

                        <h2 className="text-2xl font-bold text-blue-600 mt-1">

                            {stats.confirmedOrders || 0}

                        </h2>

                    </div>


                    {/* SHIPPED */}

                    <div className="bg-white rounded-xl shadow p-5 border-l-4 border-purple-500">

                        <p className="text-gray-500">

                            Shipped

                        </p>

                        <h2 className="text-2xl font-bold text-purple-600 mt-1">

                            {stats.shippedOrders || 0}

                        </h2>

                    </div>


                    {/* DELIVERED */}

                    <div className="bg-white rounded-xl shadow p-5 border-l-4 border-green-500">

                        <p className="text-gray-500">

                            Delivered

                        </p>

                        <h2 className="text-2xl font-bold text-green-600 mt-1">

                            {stats.deliveredOrders || 0}

                        </h2>

                    </div>


                    {/* CANCELLED */}

                    <div className="bg-white rounded-xl shadow p-5 border-l-4 border-red-500">

                        <p className="text-gray-500">

                            Cancelled

                        </p>

                        <h2 className="text-2xl font-bold text-red-600 mt-1">

                            {stats.cancelledOrders || 0}

                        </h2>

                    </div>

                </div>


                {/* ==================================
                    MANAGEMENT CARDS
                ================================== */}

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">


                    {/* PRODUCTS */}

                    <div className="bg-white rounded-xl shadow-md p-6">

                        <div className="text-4xl mb-4">

                            📦

                        </div>

                        <h2 className="text-2xl font-bold text-gray-800">

                            Products

                        </h2>

                        <p className="text-gray-600 mt-2">

                            Manage products, prices, stock and product details.

                        </p>

                        <Link
                            to="/admin/products"
                            className="inline-block mt-5 bg-orange-600 hover:bg-orange-700 text-white px-5 py-2 rounded-lg"
                        >

                            Manage Products

                        </Link>

                    </div>


                    {/* ORDERS */}

                    <div className="bg-white rounded-xl shadow-md p-6">

                        <div className="text-4xl mb-4">

                            🛒

                        </div>

                        <h2 className="text-2xl font-bold text-gray-800">

                            Orders

                        </h2>

                        <p className="text-gray-600 mt-2">

                            View customer orders and update order status.

                        </p>

                        <Link
                            to="/admin/orders"
                            className="inline-block mt-5 bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg"
                        >

                            Manage Orders

                        </Link>

                    </div>


                    {/* USERS */}

                    <div className="bg-white rounded-xl shadow-md p-6">

                        <div className="text-4xl mb-4">

                            👥

                        </div>

                        <h2 className="text-2xl font-bold text-gray-800">

                            Users

                        </h2>

                        <p className="text-gray-600 mt-2">

                            Manage registered customers and user accounts.

                        </p>

                        <Link
                            to="/admin/users"
                            className="inline-block mt-5 bg-purple-600 hover:bg-purple-700 text-white px-5 py-2 rounded-lg"
                        >

                            Manage Users

                        </Link>

                    </div>


                    {/* PAYMENTS */}

                    <div className="bg-white rounded-xl shadow-md p-6">

                        <div className="text-4xl mb-4">

                            💳

                        </div>

                        <h2 className="text-2xl font-bold text-gray-800">

                            Payments

                        </h2>

                        <p className="text-gray-600 mt-2">

                            View customer payments and update payment status.

                        </p>

                        <Link
                            to="/admin/payments"
                            className="inline-block mt-5 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
                        >

                            Manage Payments

                        </Link>

                    </div>

                </div>


                {/* ==================================
                    QUICK ACTIONS
                ================================== */}

                <div className="mt-10 bg-white rounded-xl shadow-md p-6">

                    <h2 className="text-2xl font-bold text-gray-800 mb-5">

                        Quick Actions

                    </h2>


                    <div className="flex flex-wrap gap-4">


                        {/* PRODUCTS */}

                        <Link
                            to="/admin/products"
                            className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-lg"
                        >

                            📦 Manage Products

                        </Link>


                        {/* ORDERS */}

                        <Link
                            to="/admin/orders"
                            className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg"
                        >

                            🛒 Manage Orders

                        </Link>


                        {/* USERS */}

                        <Link
                            to="/admin/users"
                            className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg"
                        >

                            👥 Manage Users

                        </Link>


                        {/* PAYMENTS */}

                        <Link
                            to="/admin/payments"
                            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
                        >

                            💳 Manage Payments

                        </Link>


                        {/* STORE */}

                        <Link
                            to="/products"
                            className="bg-gray-700 hover:bg-gray-800 text-white px-6 py-3 rounded-lg"
                        >

                            👀 View Store

                        </Link>

                    </div>

                </div>

            </div>

        </section>

    );

}

export default AdminDashboard;
