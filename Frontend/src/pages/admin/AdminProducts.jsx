
import { useEffect, useState } from "react";
import API from "../../api/axios";

function AdminProducts() {

    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [deleting, setDeleting] = useState(null);

    const [editingId, setEditingId] = useState(null);

    const [form, setForm] = useState({
        name: "",
        description: "",
        price: "",
        image: "",
        stock: "",
        status: "active",
        categoryId: ""
    });


    // ==========================================
    // FETCH PRODUCTS
    // ==========================================

    const fetchProducts = async () => {

        try {

            const res = await API.get("/products");

            console.log(
                "ADMIN PRODUCTS:",
                res.data
            );

            if (Array.isArray(res.data)) {

                setProducts(res.data);

            } else {

                setProducts(
                    res.data.products || []
                );

            }

        } catch (error) {

            console.log(
                "PRODUCT FETCH ERROR:",
                error.response?.data ||
                error.message
            );

            alert(
                error.response?.data?.message ||
                "Products load nahi hue"
            );

        }

    };


    // ==========================================
    // FETCH CATEGORIES
    // ==========================================

    const fetchCategories = async () => {

        try {

            const res =
                await API.get("/categories");

            console.log(
                "CATEGORIES:",
                res.data
            );


            if (Array.isArray(res.data)) {

                setCategories(res.data);

            } else {

                setCategories(
                    res.data.categories || []
                );

            }

        } catch (error) {

            console.log(
                "CATEGORY FETCH ERROR:",
                error.response?.data ||
                error.message
            );

            setCategories([]);

        }

    };


    // ==========================================
    // INITIAL LOAD
    // ==========================================

    useEffect(() => {

        const loadData = async () => {

            try {

                setLoading(true);

                await Promise.all([
                    fetchProducts(),
                    fetchCategories()
                ]);

            } finally {

                setLoading(false);

            }

        };

        loadData();

    }, []);


    // ==========================================
    // FORM CHANGE
    // ==========================================

    const handleChange = (e) => {

        const {
            name,
            value
        } = e.target;


        setForm((previous) => ({

            ...previous,

            [name]: value

        }));

    };


    // ==========================================
    // RESET FORM
    // ==========================================

    const resetForm = () => {

        setForm({

            name: "",
            description: "",
            price: "",
            image: "",
            stock: "",
            status: "active",
            categoryId: ""

        });

        setEditingId(null);

    };


    // ==========================================
    // ADD / UPDATE PRODUCT
    // ==========================================

    const handleSubmit = async (e) => {

        e.preventDefault();


        // ==========================================
        // BASIC VALIDATION
        // ==========================================

        if (!form.name.trim()) {

            alert("Product name required");

            return;

        }


        if (
            form.price === "" ||
            Number(form.price) < 0
        ) {

            alert("Valid product price enter karo");

            return;

        }


        if (
            form.stock === "" ||
            Number(form.stock) < 0
        ) {

            alert("Valid stock enter karo");

            return;

        }


        try {

            setSaving(true);


            const data = {

                name: form.name.trim(),

                description:
                    form.description.trim(),

                price:
                    Number(form.price),

                image:
                    form.image.trim(),

                stock:
                    Number(form.stock),

                status:
                    form.status,

                categoryId:
                    form.categoryId
                        ? Number(form.categoryId)
                        : null

            };


            // ==========================================
            // UPDATE
            // ==========================================

            if (editingId) {

                const res =
                    await API.put(
                        `/products/${editingId}`,
                        data
                    );


                console.log(
                    "UPDATE PRODUCT:",
                    res.data
                );


                alert(
                    "Product updated successfully"
                );

            }

            // ==========================================
            // CREATE
            // ==========================================

            else {

                const res =
                    await API.post(
                        "/products",
                        data
                    );


                console.log(
                    "CREATE PRODUCT:",
                    res.data
                );


                alert(
                    "Product created successfully"
                );

            }


            resetForm();

            await fetchProducts();

        } catch (error) {

            console.log(
                "PRODUCT SAVE ERROR:",
                error.response?.data ||
                error.message
            );


            if (
                error.response?.status === 401
            ) {

                alert(
                    "Please login first"
                );

            } else if (
                error.response?.status === 403
            ) {

                alert(
                    "Admin access required"
                );

            } else {

                alert(
                    error.response?.data?.message ||
                    "Product save failed"
                );

            }

        } finally {

            setSaving(false);

        }

    };


    // ==========================================
    // EDIT PRODUCT
    // ==========================================

    const editProduct = (product) => {

        setEditingId(product.id);


        setForm({

            name:
                product.name || "",

            description:
                product.description || "",

            price:
                product.price ?? "",

            image:
                product.image || "",

            stock:
                product.stock ?? "",

            status:
                product.status || "active",

            categoryId:
                product.categoryId || ""

        });


        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    };


    // ==========================================
    // DELETE PRODUCT
    // ==========================================

    const deleteProduct = async (id) => {

        const confirmDelete =
            window.confirm(
                "Are you sure you want to delete this product?"
            );


        if (!confirmDelete) {

            return;

        }


        try {

            setDeleting(id);


            const res =
                await API.delete(
                    `/products/${id}`
                );


            console.log(
                "DELETE PRODUCT:",
                res.data
            );


            alert(
                "Product deleted successfully"
            );


            await fetchProducts();


        } catch (error) {

            console.log(
                "DELETE ERROR:",
                error.response?.data ||
                error.message
            );


            if (
                error.response?.status === 403
            ) {

                alert(
                    "Admin access required"
                );

            } else {

                alert(
                    error.response?.data?.message ||
                    "Product delete failed"
                );

            }

        } finally {

            setDeleting(null);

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

                        Loading Products...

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

                <div className="mb-8">

                    <h1 className="text-4xl font-bold text-gray-800">

                        Manage Products 📦

                    </h1>

                    <p className="text-gray-600 mt-2">

                        Add, edit, delete and manage your products.

                    </p>

                </div>


                {/* ==================================
                    PRODUCT FORM
                ================================== */}

                <div className="bg-white shadow-lg rounded-xl p-6 mb-10">

                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">

                        <h2 className="text-2xl font-bold text-gray-800">

                            {editingId
                                ? "Edit Product"
                                : "Add New Product"
                            }

                        </h2>


                        {editingId && (

                            <span className="mt-2 md:mt-0 text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded-full">

                                Editing Product #{editingId}

                            </span>

                        )}

                    </div>


                    <form
                        onSubmit={handleSubmit}
                        className="grid md:grid-cols-2 gap-5"
                    >


                        {/* PRODUCT NAME */}

                        <div>

                            <label className="font-semibold text-gray-700">

                                Product Name

                            </label>

                            <input
                                type="text"
                                name="name"
                                value={form.name}
                                onChange={handleChange}
                                required
                                className="w-full border rounded-lg p-3 mt-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
                                placeholder="Premium Bridal Cone"
                            />

                        </div>


                        {/* PRICE */}

                        <div>

                            <label className="font-semibold text-gray-700">

                                Price (₹)

                            </label>

                            <input
                                type="number"
                                name="price"
                                value={form.price}
                                onChange={handleChange}
                                required
                                min="0"
                                step="0.01"
                                className="w-full border rounded-lg p-3 mt-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
                                placeholder="250"
                            />

                        </div>


                        {/* STOCK */}

                        <div>

                            <label className="font-semibold text-gray-700">

                                Stock

                            </label>

                            <input
                                type="number"
                                name="stock"
                                value={form.stock}
                                onChange={handleChange}
                                required
                                min="0"
                                className="w-full border rounded-lg p-3 mt-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
                                placeholder="100"
                            />

                        </div>


                        {/* CATEGORY */}

                        <div>

                            <label className="font-semibold text-gray-700">

                                Category

                            </label>

                            <select
                                name="categoryId"
                                value={form.categoryId}
                                onChange={handleChange}
                                className="w-full border rounded-lg p-3 mt-2 bg-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                            >

                                <option value="">

                                    Select Category

                                </option>


                                {categories.map((category) => (

                                    <option
                                        key={category.id}
                                        value={category.id}
                                    >

                                        {category.name}

                                    </option>

                                ))}

                            </select>

                        </div>


                        {/* STATUS */}

                        <div>

                            <label className="font-semibold text-gray-700">

                                Status

                            </label>

                            <select
                                name="status"
                                value={form.status}
                                onChange={handleChange}
                                className="w-full border rounded-lg p-3 mt-2 bg-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                            >

                                <option value="active">

                                    Active

                                </option>

                                <option value="inactive">

                                    Inactive

                                </option>

                            </select>

                        </div>


                        {/* IMAGE */}

                        <div>

                            <label className="font-semibold text-gray-700">

                                Image URL / Path

                            </label>

                            <input
                                type="text"
                                name="image"
                                value={form.image}
                                onChange={handleChange}
                                className="w-full border rounded-lg p-3 mt-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
                                placeholder="images/product.jpg"
                            />

                        </div>


                        {/* DESCRIPTION */}

                        <div className="md:col-span-2">

                            <label className="font-semibold text-gray-700">

                                Description

                            </label>

                            <textarea
                                name="description"
                                value={form.description}
                                onChange={handleChange}
                                rows="4"
                                className="w-full border rounded-lg p-3 mt-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
                                placeholder="Product description"
                            />

                        </div>


                        {/* BUTTONS */}

                        <div className="md:col-span-2 flex flex-wrap gap-3">

                            <button
                                type="submit"
                                disabled={saving}
                                className={`px-6 py-3 rounded-lg font-semibold text-white ${
                                    saving
                                        ? "bg-gray-400 cursor-not-allowed"
                                        : "bg-orange-600 hover:bg-orange-700"
                                }`}
                            >

                                {saving
                                    ? "Saving..."
                                    : editingId
                                    ? "Update Product"
                                    : "Add Product"
                                }

                            </button>


                            {editingId && (

                                <button
                                    type="button"
                                    onClick={resetForm}
                                    disabled={saving}
                                    className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-lg font-semibold"
                                >

                                    Cancel

                                </button>

                            )}

                        </div>

                    </form>

                </div>


                {/* ==================================
                    PRODUCT SUMMARY
                ================================== */}

                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5 mb-8">


                    <div className="bg-white rounded-xl shadow p-5">

                        <p className="text-gray-500">

                            Total Products

                        </p>

                        <h2 className="text-3xl font-bold text-gray-800 mt-1">

                            {products.length}

                        </h2>

                    </div>


                    <div className="bg-white rounded-xl shadow p-5">

                        <p className="text-gray-500">

                            Active Products

                        </p>

                        <h2 className="text-3xl font-bold text-green-600 mt-1">

                            {
                                products.filter(
                                    (product) =>
                                        product.status === "active"
                                ).length
                            }

                        </h2>

                    </div>


                    <div className="bg-white rounded-xl shadow p-5">

                        <p className="text-gray-500">

                            Low Stock

                        </p>

                        <h2 className="text-3xl font-bold text-red-600 mt-1">

                            {
                                products.filter(
                                    (product) =>
                                        Number(product.stock || 0) <= 10
                                ).length
                            }

                        </h2>

                    </div>

                </div>


                {/* ==================================
                    PRODUCT LIST
                ================================== */}

                <div>

                    <h2 className="text-2xl font-bold mb-5 text-gray-800">

                        All Products

                    </h2>


                    {products.length === 0 ? (

                        <div className="bg-white p-8 rounded-xl shadow text-center">

                            <div className="text-5xl mb-4">

                                📦

                            </div>

                            <h3 className="text-xl font-semibold">

                                No Products Found

                            </h3>

                            <p className="text-gray-500 mt-2">

                                Add your first product using the form above.

                            </p>

                        </div>

                    ) : (

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">


                            {products.map((product) => (

                                <div
                                    key={product.id}
                                    className="bg-white shadow-md rounded-xl overflow-hidden"
                                >


                                    {/* IMAGE */}

                                    <img
                                        src={
                                            product.image
                                                ? `http://localhost:5000/${product.image}`
                                                : "https://via.placeholder.com/400"
                                        }
                                        alt={product.name}
                                        className="w-full h-52 object-cover"
                                    />


                                    <div className="p-5">


                                        {/* PRODUCT NAME */}

                                        <div className="flex justify-between gap-3">

                                            <h3 className="text-xl font-bold text-gray-800">

                                                {product.name}

                                            </h3>


                                            <span className="text-xs text-gray-400">

                                                #{product.id}

                                            </span>

                                        </div>


                                        {/* DESCRIPTION */}

                                        <p className="text-gray-600 mt-2 line-clamp-3">

                                            {product.description ||
                                                "No description available"}

                                        </p>


                                        {/* PRICE */}

                                        <p className="text-orange-600 font-bold text-xl mt-3">

                                            ₹
                                            {Number(
                                                product.price || 0
                                            ).toLocaleString("en-IN")}

                                        </p>


                                        {/* STOCK */}

                                        <div className="flex justify-between items-center mt-3">

                                            <span className="font-medium">

                                                Stock:

                                            </span>


                                            <span
                                                className={`font-bold ${
                                                    Number(
                                                        product.stock || 0
                                                    ) <= 10
                                                        ? "text-red-600"
                                                        : "text-green-600"
                                                }`}
                                            >

                                                {product.stock}

                                            </span>

                                        </div>


                                        {/* STATUS */}

                                        <div className="mt-3">

                                            {product.status === "active" ? (

                                                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">

                                                    Active

                                                </span>

                                            ) : (

                                                <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-semibold">

                                                    Inactive

                                                </span>

                                            )}

                                        </div>


                                        {/* CATEGORY */}

                                        {product.categoryId && (

                                            <p className="text-sm text-gray-500 mt-3">

                                                Category ID:{" "}

                                                {product.categoryId}

                                            </p>

                                        )}


                                        {/* ACTIONS */}

                                        <div className="flex gap-3 mt-5">


                                            <button
                                                onClick={() =>
                                                    editProduct(product)
                                                }
                                                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium"
                                            >

                                                ✏️ Edit

                                            </button>


                                            <button
                                                onClick={() =>
                                                    deleteProduct(
                                                        product.id
                                                    )
                                                }
                                                disabled={
                                                    deleting === product.id
                                                }
                                                className={`text-white px-4 py-2 rounded-lg font-medium ${
                                                    deleting === product.id
                                                        ? "bg-gray-400 cursor-not-allowed"
                                                        : "bg-red-600 hover:bg-red-700"
                                                }`}
                                            >

                                                {deleting === product.id
                                                    ? "Deleting..."
                                                    : "🗑️ Delete"}

                                            </button>

                                        </div>

                                    </div>

                                </div>

                            ))}

                        </div>

                    )}

                </div>

            </div>

        </section>

    );

}

export default AdminProducts;
