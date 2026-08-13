
import { useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

function Checkout() {

    const navigate = useNavigate();

    const [address, setAddress] = useState("");

    const [loading, setLoading] = useState(false);


    const placeOrder = async () => {

        if (!address.trim()) {

            alert("Please enter delivery address");

            return;

        }


        const token = localStorage.getItem("token");

        if (!token) {

            alert("Please login first");

            navigate("/login");

            return;

        }


        try {

            setLoading(true);


            const res = await API.post(
                "/orders/create",
                {
                    address: address,
                    paymentMethod: "COD"
                }
            );


            console.log(
                "ORDER RESPONSE:",
                res.data
            );


            alert(
                res.data.message ||
                "Order Placed Successfully"
            );


            // Go to My Orders
            navigate("/orders");


        } catch (error) {

            console.log(
                "ORDER ERROR:",
                error.response?.data ||
                error.message
            );


            if (error.response?.status === 401) {

                localStorage.removeItem("token");

                alert(
                    "Session expired. Please login again"
                );

                navigate("/login");

                return;

            }


            alert(
                error.response?.data?.message ||
                "Order Failed"
            );


        } finally {

            setLoading(false);

        }

    };


    return (

        <section className="py-16">

            <div className="max-w-3xl mx-auto px-6">

                <h1 className="text-4xl font-bold mb-8">

                    Checkout

                </h1>


                <div className="bg-white shadow-lg rounded-xl p-8">


                    <label className="font-semibold">

                        Delivery Address

                    </label>


                    <textarea

                        className="w-full border rounded-lg p-3 mt-3"

                        rows="5"

                        placeholder="Enter your complete delivery address"

                        value={address}

                        onChange={(e) =>
                            setAddress(e.target.value)
                        }

                    />


                    <div className="mt-6">

                        <p className="font-semibold mb-2">

                            Payment Method

                        </p>


                        <div className="border rounded-lg p-4">

                            <label className="flex items-center gap-3">

                                <input

                                    type="radio"

                                    checked

                                    readOnly

                                />

                                <span>

                                    Cash On Delivery (COD)

                                </span>

                            </label>

                        </div>

                    </div>


                    <button

                        onClick={placeOrder}

                        disabled={loading}

                        className="mt-6 bg-orange-600 hover:bg-orange-700 disabled:bg-gray-400 text-white px-8 py-3 rounded-lg"

                    >

                        {loading
                            ? "Placing Order..."
                            : "Place Order"
                        }

                    </button>


                </div>

            </div>

        </section>

    );

}

export default Checkout;
