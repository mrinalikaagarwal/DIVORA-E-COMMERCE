
import { useState } from "react";
import API from "../api/axios";

function Register() {
    const [formData, setFormData] = useState({
        full_name: "",
        email: "",
        phone: "",
        password: "",
    });

    const [loading, setLoading] = useState(false);

    // ==========================================
    // HANDLE INPUT
    // ==========================================

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    // ==========================================
    // REGISTER USER
    // ==========================================

    const registerUser = async (e) => {
        e.preventDefault();

        // Basic validation
        if (
            !formData.full_name ||
            !formData.email ||
            !formData.phone ||
            !formData.password
        ) {
            alert("Please fill all fields");
            return;
        }

        try {
            setLoading(true);

            console.log(
                "REGISTER DATA:",
                formData
            );

            const res = await API.post(
                "/auth/register",
                formData
            );

            console.log(
                "REGISTER RESPONSE:",
                res.data
            );

            alert(
                res.data.message ||
                "Register Successful"
            );

            // Clear form
            setFormData({
                full_name: "",
                email: "",
                phone: "",
                password: "",
            });

        } catch (error) {
            console.log(
                "REGISTER ERROR:",
                error.response?.data ||
                error.message
            );

            alert(
                error.response?.data?.message ||
                "Register Failed"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="py-16 bg-gray-50 min-h-screen">

            <div className="max-w-md mx-auto bg-white shadow-lg rounded-xl p-8">

                {/* ==================================
                    HEADING
                ================================== */}

                <h1 className="text-3xl font-bold text-center text-gray-800">
                    Create Account
                </h1>

                <p className="text-center text-gray-500 mt-2 mb-8">
                    Register as a customer
                </p>

                <form onSubmit={registerUser}>

                    {/* ==================================
                        FULL NAME
                    ================================== */}

                    <input
                        type="text"
                        name="full_name"
                        placeholder="Full Name"
                        value={formData.full_name}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 mb-4 outline-none focus:ring-2 focus:ring-orange-500"
                    />

                    {/* ==================================
                        EMAIL
                    ================================== */}

                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 mb-4 outline-none focus:ring-2 focus:ring-orange-500"
                    />

                    {/* ==================================
                        PHONE
                    ================================== */}

                    <input
                        type="tel"
                        name="phone"
                        placeholder="Phone Number"
                        value={formData.phone}
                        onChange={handleChange}
                        maxLength="10"
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 mb-4 outline-none focus:ring-2 focus:ring-orange-500"
                    />

                    {/* ==================================
                        PASSWORD
                    ================================== */}

                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={formData.password}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 mb-6 outline-none focus:ring-2 focus:ring-orange-500"
                    />

                    {/* ==================================
                        REGISTER BUTTON
                    ================================== */}

                    <button
                        type="submit"
                        disabled={loading}
                        className={`w-full bg-orange-600 hover:bg-orange-700 text-white py-3 rounded-lg font-semibold ${
                            loading
                                ? "opacity-50 cursor-not-allowed"
                                : ""
                        }`}
                    >
                        {loading
                            ? "Registering..."
                            : "Register"}
                    </button>

                </form>

            </div>

        </section>
    );
}

export default Register;
