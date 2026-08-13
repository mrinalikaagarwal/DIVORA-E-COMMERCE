
import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import API from "../api/axios";

function Products() {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // ==========================================
    // FETCH PRODUCTS
    // ==========================================

    const fetchProducts = async () => {

        try {

            setLoading(true);
            setError("");

            const res = await API.get("/products");

            console.log(
                "PRODUCTS RESPONSE:",
                res.data
            );

            // Backend directly array return kar raha hai
            if (Array.isArray(res.data)) {

                setProducts(res.data);

            } else if (Array.isArray(res.data.products)) {

                setProducts(res.data.products);

            } else {

                setProducts([]);

            }

        } catch (error) {

            console.log(
                "PRODUCTS ERROR:",
                error.response?.data ||
                error.message
            );

            setError(
                error.response?.data?.message ||
                "Products load nahi ho rahe"
            );

            setProducts([]);

        } finally {

            setLoading(false);

        }

    };


    // ==========================================
    // LOAD PRODUCTS ON PAGE LOAD
    // ==========================================

    useEffect(() => {

        fetchProducts();

    }, []);


    // ==========================================
    // LOADING
    // ==========================================

    if (loading) {

        return (

            <section className="py-16">

                <div className="max-w-7xl mx-auto px-6">

                    <h1 className="text-3xl font-bold text-center text-gray-800">
                        Our Products
                    </h1>

                    <p className="text-center text-gray-500 mt-2">
                        Loading products...
                    </p>

                </div>

            </section>

        );

    }


    // ==========================================
    // ERROR
    // ==========================================

    if (error) {

        return (

            <section className="py-16">

                <div className="max-w-7xl mx-auto px-6">

                    <h1 className="text-3xl font-bold text-center text-gray-800">
                        Our Products
                    </h1>

                    <div className="mt-8 text-center">

                        <p className="text-red-600 font-semibold">
                            {error}
                        </p>

                        <button
                            onClick={fetchProducts}
                            className="mt-4 bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-lg font-semibold"
                        >
                            Try Again
                        </button>

                    </div>

                </div>

            </section>

        );

    }


    // ==========================================
    // PRODUCTS PAGE
    // ==========================================

    return (

        <section className="py-12 bg-gray-50 min-h-screen">

            <div className="max-w-7xl mx-auto px-6">

                {/* PAGE HEADER */}

                <div className="text-center mb-10">

                    <h1 className="text-4xl font-bold text-gray-800">
                        Our Products
                    </h1>

                    <p className="text-gray-600 mt-2">
                        Choose the best products for your pooja needs.
                    </p>

                </div>


                {/* NO PRODUCTS */}

                {products.length === 0 ? (

                    <div className="text-center py-16">

                        <div className="text-6xl mb-4">
                            📦
                        </div>

                        <h2 className="text-2xl font-bold text-gray-700">
                            No Products Found
                        </h2>

                        <p className="text-gray-500 mt-2">
                            Currently there are no products available.
                        </p>

                    </div>

                ) : (

                    /* PRODUCT GRID */

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

                        {products.map((product) => (

                            <ProductCard
                                key={product.id}
                                product={product}
                            />

                        ))}

                    </div>

                )}

            </div>

        </section>

    );

}

export default Products;
