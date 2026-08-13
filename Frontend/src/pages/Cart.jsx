
import { useEffect, useState } from "react";
import API from "../api/axios";

function Cart() {

    const [cart, setCart] = useState(null);
    const [loading, setLoading] = useState(true);


    useEffect(() => {

        fetchCart();

    }, []);


    const fetchCart = async () => {

        try {

            setLoading(true);


            const res = await API.get("/cart");


            console.log(
                "CART DATA:",
                res.data
            );


            setCart(res.data);


        } catch (error) {

            console.log(
                "CART ERROR:",
                error.response?.data || error.message
            );


            setCart(null);


        } finally {

            setLoading(false);

        }

    };


    const updateQuantity = async (id, quantity) => {

        if (quantity < 1) {
            return;
        }


        try {

            await API.put(
                `/cart/item/${id}`,
                {
                    quantity: quantity
                }
            );


            fetchCart();


        } catch (error) {

            console.log(
                "UPDATE ERROR:",
                error.response?.data || error.message
            );

        }

    };


    const removeItem = async (id) => {

        try {

            await API.delete(
                `/cart/item/${id}`
            );


            fetchCart();


        } catch (error) {

            console.log(
                "REMOVE ERROR:",
                error.response?.data || error.message
            );

        }

    };


    if (loading) {

        return (

            <h2 className="text-center mt-10 text-xl">

                Loading Cart...

            </h2>

        );

    }


    if (!cart || !cart.items || cart.items.length === 0) {

        return (

            <div className="text-center mt-10">

                <h2 className="text-2xl font-bold">

                    Cart is empty 🛒

                </h2>

                <p className="text-gray-500 mt-2">

                    Add some products to your cart.

                </p>

            </div>

        );

    }


    const total = cart.items.reduce(
        (sum, item) => {

            return sum + (
                Number(item.price) *
                Number(item.quantity)
            );

        },
        0
    );


    return (

        <div className="max-w-6xl mx-auto px-6 py-10">


            <h1 className="text-3xl font-bold mb-8">

                My Cart 🛒

            </h1>


            {
                cart.items.map((item) => (

                    <div
                        key={item.id}
                        className="flex justify-between items-center bg-white shadow-md rounded-lg p-5 mb-4"
                    >


                        <div>


                            <h2 className="text-xl font-bold">

                                {item.product?.name || "Product"}

                            </h2>


                            <p className="text-gray-600 mt-1">

                                {item.product?.description || ""}

                            </p>


                            <p className="text-orange-600 font-bold mt-2">

                                ₹{item.price}

                            </p>


                            <div className="flex items-center gap-3 mt-3">


                                <button
                                    onClick={() =>
                                        updateQuantity(
                                            item.id,
                                            item.quantity - 1
                                        )
                                    }
                                    disabled={item.quantity <= 1}
                                    className="bg-gray-300 px-3 py-1 rounded disabled:opacity-50"
                                >

                                    -

                                </button>


                                <span className="font-bold">

                                    {item.quantity}

                                </span>


                                <button
                                    onClick={() =>
                                        updateQuantity(
                                            item.id,
                                            item.quantity + 1
                                        )
                                    }
                                    className="bg-gray-300 px-3 py-1 rounded"
                                >

                                    +

                                </button>


                            </div>


                            <p className="font-semibold mt-3">

                                Subtotal: ₹
                                {Number(item.price) *
                                    Number(item.quantity)}

                            </p>


                        </div>


                        <button
                            onClick={() =>
                                removeItem(item.id)
                            }
                            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
                        >

                            Remove

                        </button>


                    </div>

                ))
            }


            <div className="mt-8 bg-gray-100 p-5 rounded-lg">


                <h2 className="text-2xl font-bold">

                    Total: ₹{total}

                </h2>


            </div>


        </div>

    );

}


export default Cart;

