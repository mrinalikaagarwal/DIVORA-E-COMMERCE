
import { Link, useNavigate } from "react-router-dom";
import API from "../api/axios";

function ProductCard({ product }) {

    const navigate = useNavigate();


    // Safety check
    if (!product) {
        return null;
    }


    // ==========================================
    // ADD TO CART
    // ==========================================

    const addToCart = async () => {

        try {

            const token = localStorage.getItem("token");


            // Login check
            if (!token) {

                alert("Please login first");

                navigate("/login");

                return;

            }


            // Stock check
            if (Number(product.stock) <= 0) {

                alert("Product is out of stock");

                return;

            }


            // Add product to cart
            const res = await API.post(
                "/cart/add",
                {
                    productId: product.id,
                    quantity: 1
                }
            );


            console.log(
                "ADD TO CART RESPONSE:",
                res.data
            );


            alert(
                res.data.message ||
                "Product added to cart"
            );


            // Refresh Navbar cart count
            window.dispatchEvent(
                new Event("cartUpdated")
            );


        } catch (error) {

            console.log(
                "ADD TO CART ERROR:",
                error.response?.data ||
                error.message
            );


            // Unauthorized
            if (
                error.response?.status === 401
            ) {

                alert(
                    "Session expired. Please login again"
                );


                localStorage.removeItem(
                    "token"
                );


                navigate("/login");

                return;

            }


            alert(
                error.response?.data?.message ||
                "Product cart mein add nahi hua"
            );

        }

    };


    // ==========================================
    // GO TO CART
    // ==========================================

    const goToCart = () => {

        navigate("/cart");

    };


    return (

        <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition">


            {/* PRODUCT IMAGE */}

            <img
                src={
                    product.image
                        ? `http://localhost:5000/${product.image}`
                        : "https://via.placeholder.com/400"
                }
                alt={product.name || "Product"}
                className="w-full h-60 object-cover"
            />


            {/* PRODUCT INFORMATION */}

            <div className="p-5">


                {/* NAME */}

                <h2 className="text-xl font-bold text-gray-800">

                    {product.name}

                </h2>


                {/* DESCRIPTION */}

                <p className="text-gray-600 mt-2 line-clamp-2">

                    {product.description ||
                        "No description available"}

                </p>


                {/* PRICE */}

                <p className="text-orange-600 font-bold text-xl mt-3">

                    ₹{product.price}

                </p>


                {/* STOCK */}

                <p className="text-gray-600 mt-2">

                    Stock: {product.stock}

                </p>


                {/* BUTTONS */}

                <div className="flex flex-wrap gap-3 mt-5">


                    {/* ADD TO CART */}

                    <button
                        type="button"
                        onClick={addToCart}
                        disabled={
                            Number(product.stock) <= 0
                        }
                        className="bg-green-600 hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white px-5 py-2 rounded-lg font-semibold"
                    >

                        {Number(product.stock) <= 0
                            ? "Out Of Stock"
                            : "Add To Cart 🛒"
                        }

                    </button>


                    {/* VIEW PRODUCT */}

                    <Link
                        to={`/product/${product.id}`}
                        className="bg-orange-600 hover:bg-orange-700 text-white px-5 py-2 rounded-lg font-semibold"
                    >

                        View Product

                    </Link>


                </div>


                {/* GO TO CART */}

                <button
                    type="button"
                    onClick={goToCart}
                    className="mt-3 w-full bg-gray-800 hover:bg-gray-900 text-white px-5 py-2 rounded-lg font-semibold"
                >

                    Go To Cart 🛒

                </button>


            </div>

        </div>

    );

}


export default ProductCard;
