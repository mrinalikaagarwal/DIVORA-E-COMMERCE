
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api/axios";


function Navbar() {

    const navigate = useNavigate();

    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [isAdmin, setIsAdmin] = useState(false);
    const [cartCount, setCartCount] = useState(0);


    // ==========================================
    // CHECK LOGIN
    // ==========================================

    useEffect(() => {

        checkLogin();

        window.addEventListener(
            "login",
            checkLogin
        );

        window.addEventListener(
            "logout",
            checkLogin
        );


        return () => {

            window.removeEventListener(
                "login",
                checkLogin
            );

            window.removeEventListener(
                "logout",
                checkLogin
            );

        };

    }, []);


    // ==========================================
    // CHECK LOGIN
    // ==========================================

    const checkLogin = () => {

        const token =
            localStorage.getItem("token");


        if (!token) {

            setIsLoggedIn(false);
            setIsAdmin(false);
            setCartCount(0);

            return;

        }


        setIsLoggedIn(true);


        try {

            const payload = JSON.parse(
                atob(token.split(".")[1])
            );


            console.log(
                "JWT USER:",
                payload
            );


            if (
                payload.role === "admin"
            ) {

                setIsAdmin(true);

            } else {

                setIsAdmin(false);

            }


            fetchCartCount();


        } catch (error) {

            console.log(
                "TOKEN ERROR:",
                error
            );


            localStorage.removeItem(
                "token"
            );


            setIsLoggedIn(false);
            setIsAdmin(false);
            setCartCount(0);

        }

    };


    // ==========================================
    // FETCH CART COUNT
    // ==========================================

    const fetchCartCount = async () => {

        try {

            const res = await API.get(
                "/cart"
            );


            console.log(
                "NAVBAR CART:",
                res.data
            );


            const items =
                res.data.items || [];


            const count =
                items.reduce(
                    (total, item) =>
                        total +
                        Number(
                            item.quantity || 0
                        ),
                    0
                );


            setCartCount(count);


        } catch (error) {

            console.log(
                "NAVBAR CART ERROR:",
                error.response?.data ||
                error.message
            );


            setCartCount(0);

        }

    };


    // ==========================================
    // LOGOUT
    // ==========================================

    const logout = () => {

        localStorage.removeItem(
            "token"
        );


        setIsLoggedIn(false);
        setIsAdmin(false);
        setCartCount(0);


        window.dispatchEvent(
            new Event("logout")
        );


        alert(
            "Logged out successfully"
        );


        navigate("/");

    };


    // ==========================================
    // NAVBAR
    // ==========================================

    return (

        <nav className="bg-white shadow-md">

            <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">


                {/* LOGO */}

                <Link
                    to="/"
                    className="text-2xl font-bold text-orange-600"
                >
                    Mehandi Poojan
                </Link>


                {/* MENU */}

                <div className="flex items-center gap-6 text-gray-700">


                    {/* HOME */}

                    <Link
                        to="/"
                        className="hover:text-orange-600"
                    >
                        Home
                    </Link>


                    {/* PRODUCTS */}

                    <Link
                        to="/products"
                        className="hover:text-orange-600"
                    >
                        Products
                    </Link>


                    {/* CART */}

                    {isLoggedIn && (

                        <Link
                            to="/cart"
                            className="hover:text-orange-600 font-medium"
                        >

                            🛒 Cart

                            {cartCount > 0 && (

                                <span className="ml-1 bg-orange-600 text-white text-xs font-bold px-2 py-1 rounded-full">

                                    {cartCount}

                                </span>

                            )}

                        </Link>

                    )}


                    {/* CHECKOUT */}

                    {isLoggedIn && (

                        <Link
                            to="/checkout"
                            className="hover:text-orange-600"
                        >
                            Checkout
                        </Link>

                    )}


                    {/* MY ORDERS */}

                    {isLoggedIn && (

                        <Link
                            to="/orders"
                            className="hover:text-orange-600"
                        >
                            📦 My Orders
                        </Link>

                    )}


                    {/* ADMIN MENU */}

                    {isLoggedIn && isAdmin && (

                        <>

                            <Link
                                to="/admin"
                                className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg font-semibold"
                            >
                                ⚙️ Admin Dashboard
                            </Link>


                            <Link
                                to="/admin/orders"
                                className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg font-semibold"
                            >
                                📋 Admin Orders
                            </Link>

                        </>

                    )}


                    {/* LOGIN / REGISTER */}

                    {!isLoggedIn ? (

                        <>

                            <Link
                                to="/login"
                                className="hover:text-orange-600"
                            >
                                Login
                            </Link>


                            <Link
                                to="/register"
                                className="hover:text-orange-600"
                            >
                                Register
                            </Link>

                        </>

                    ) : (

                        <button
                            onClick={logout}
                            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
                        >
                            Logout
                        </button>

                    )}

                </div>

            </div>

        </nav>

    );

}


export default Navbar;
