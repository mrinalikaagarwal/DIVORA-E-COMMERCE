
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

function Login() {

    const navigate = useNavigate();


    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const [loading, setLoading] = useState(false);


    const handleLogin = async (e) => {

        e.preventDefault();


        if (!email || !password) {

            alert("Please enter email and password");

            return;

        }


        try {

            setLoading(true);


            // ==================================
            // LOGIN API
            // ==================================

            const res = await API.post(
                "/auth/login",
                {
                    email,
                    password
                }
            );


            console.log(
                "LOGIN RESPONSE:",
                res.data
            );


            const token = res.data.token;


            if (!token) {

                alert("Login successful but token not received");

                return;

            }


            // ==================================
            // SAVE TOKEN
            // ==================================

            localStorage.setItem(
                "token",
                token
            );


            // ==================================
            // VERIFY TOKEN WAS SAVED
            // ==================================

            const savedToken =
                localStorage.getItem("token");


            console.log(
                "TOKEN SAVED:",
                !!savedToken
            );


            if (!savedToken) {

                alert("Token could not be saved");

                return;

            }


            // ==================================
            // NAVBAR UPDATE
            // ==================================

            window.dispatchEvent(
                new Event("login")
            );


            alert(
                res.data.message ||
                "Login successful"
            );


            // ==================================
            // GO HOME
            // ==================================

            navigate("/");


        } catch (error) {

            console.log(
                "LOGIN ERROR:",
                error.response?.data ||
                error.message
            );


            alert(
                error.response?.data?.message ||
                "Login failed"
            );


        } finally {

            setLoading(false);

        }

    };


    return (

        <section className="py-16">

            <div className="max-w-md mx-auto px-6">

                <div className="bg-white shadow-lg rounded-xl p-8">


                    <h1 className="text-3xl font-bold text-center text-gray-800">

                        Login

                    </h1>


                    <p className="text-center text-gray-500 mt-2">

                        Login to your Mehandi Poojan account

                    </p>


                    <form
                        onSubmit={handleLogin}
                        className="mt-6"
                    >


                        {/* EMAIL */}

                        <label className="font-semibold">

                            Email

                        </label>


                        <input

                            type="email"

                            placeholder="Enter your email"

                            value={email}

                            onChange={(e) =>
                                setEmail(e.target.value)
                            }

                            className="w-full mt-2 border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"

                        />


                        {/* PASSWORD */}

                        <label className="font-semibold block mt-5">

                            Password

                        </label>


                        <input

                            type="password"

                            placeholder="Enter your password"

                            value={password}

                            onChange={(e) =>
                                setPassword(e.target.value)
                            }

                            className="w-full mt-2 border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"

                        />


                        {/* LOGIN BUTTON */}

                        <button

                            type="submit"

                            disabled={loading}

                            className="w-full mt-6 bg-orange-600 hover:bg-orange-700 disabled:bg-gray-400 text-white py-3 rounded-lg font-semibold"

                        >

                            {loading
                                ? "Logging in..."
                                : "Login"
                            }

                        </button>


                    </form>


                </div>

            </div>

        </section>

    );

}


export default Login;
