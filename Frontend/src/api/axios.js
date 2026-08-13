
import axios from "axios";

const API = axios.create({

    baseURL: "http://localhost:5000/api",

    headers: {
        "Content-Type": "application/json"
    }

});


// ======================================
// REQUEST INTERCEPTOR
// ======================================

API.interceptors.request.use(

    (config) => {

        const token = localStorage.getItem("token");

        console.log(
            "API REQUEST:",
            config.method?.toUpperCase(),
            config.url
        );

        console.log(
            "TOKEN EXISTS:",
            !!token
        );


        if (token) {

            config.headers = config.headers || {};

            config.headers.Authorization =
                `Bearer ${token}`;

        }


        return config;

    },

    (error) => {

        return Promise.reject(error);

    }

);


// ======================================
// RESPONSE INTERCEPTOR
// ======================================

API.interceptors.response.use(

    (response) => {

        return response;

    },

    (error) => {

        console.log(
            "API ERROR:",
            error.response?.status,
            error.response?.data || error.message
        );


        // Token expired / invalid
        if (error.response?.status === 401) {

            console.log(
                "401 Unauthorized - Token may be invalid"
            );

        }


        return Promise.reject(error);

    }

);


export default API;
