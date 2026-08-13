
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api/axios";

function ProductDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [adding, setAdding] = useState(false);

    useEffect(() => {
        fetchProduct();
    }, [id]);

    const fetchProduct = async () => {
        try {
            setLoading(true);

            const res = await API.get(`/products/${id}`);

            console.log("PRODUCT:", res.data);

            setProduct(res.data);

        } catch (error) {
            console.log(
                "PRODUCT ERROR:",
                error.response?.data || error.message
            );

            setProduct(null);

        } finally {
            setLoading(false);
        }
    };

    const addToCart = async () => {
        try {
            const token = localStorage.getItem("token");

            if (!token) {
                alert("Please login first");
                navigate("/login");
                return;
            }

            if (!product) {
                alert("Product not found");
                return;
            }

            if (Number(product.stock) <= 0) {
                alert("Product is out of stock");
                return;
            }

            setAdding(true);

            const res = await API.post("/cart/add", {
                productId: product.id,
                quantity: 1
            });

            console.log("ADD CART RESPONSE:", res.data);

            alert(
                res.data.message ||
                "Product added to cart successfully"
            );

            window.dispatchEvent(new Event("cartUpdated"));

        } catch (error) {
            console.log(
                "ADD CART ERROR:",
                error.response?.data || error.message
            );

            if (error.response?.status === 401) {
                alert("Session expired. Please login again");

                localStorage.removeItem("token");

                navigate("/login");

                return;
            }

            alert(
                error.response?.data?.message ||
                "Product cart mein add nahi hua"
            );

        } finally {
            setAdding(false);
        }
    };

    if (loading) {
        return (
            <section className="py-20">
                <h2 className="text-center text-xl font-semibold">
                    Loading Product...
                </h2>
            </section>
        );
    }

    if (!product) {
        return (
            <section className="py-20">
                <h2 className="text-center text-2xl font-bold text-red-600">
                    Product Not Found
                </h2>
            </section>
        );
    }

    return (
        <section className="py-16">

            <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10">

                {/* IMAGE */}

                <div>
                    <img
                        src={
                            product.image
                                ? `http://localhost:5000/${product.image}`
                                : "https://via.placeholder.com/600"
                        }
                        alt={product.name}
                        className="rounded-xl shadow-lg w-full"
                    />
                </div>

                {/* DETAILS */}

                <div>

                    <h1 className="text-4xl font-bold text-gray-800">
                        {product.name}
                    </h1>

                    <p className="text-orange-600 text-2xl font-bold mt-4">
                        ₹{product.price}
                    </p>

                    <p className="text-gray-600 mt-5 leading-relaxed">
                        {product.description ||
                            "No description available"}
                    </p>

                    <p className="mt-4 font-semibold">
                        Stock: {product.stock}
                    </p>

                    {/* ACTION BUTTONS */}

                    <div className="flex flex-wrap gap-3 mt-8">

                        {/* ADD TO CART */}

                        <button
                            type="button"
                            onClick={addToCart}
                            disabled={
                                adding ||
                                Number(product.stock) <= 0
                            }
                            className="bg-orange-600 hover:bg-orange-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white px-8 py-3 rounded-lg font-semibold"
                        >
                            {adding
                                ? "Adding..."
                                : Number(product.stock) <= 0
                                    ? "Out Of Stock"
                                    : "Add To Cart 🛒"}
                        </button>

                        {/* GO TO CART */}

                        <button
                            type="button"
                            onClick={() => navigate("/cart")}
                            className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold"
                        >
                            Go To Cart 🛒
                        </button>

                    </div>

                </div>

            </div>

        </section>
    );
}

export default ProductDetails;
