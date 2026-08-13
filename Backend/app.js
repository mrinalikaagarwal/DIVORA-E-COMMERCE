
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");


// ==========================================
// ROUTES
// ==========================================

const authRoutes = require("./routes/authRoutes");
const categoryRoutes = require("./routes/categoryRoutes");
const productRoutes = require("./routes/productRoutes");
const cartRoutes = require("./routes/cartRoutes");
const orderRoutes = require("./routes/orderRoutes");
const reviewRoutes = require("./routes/reviewRoutes");
const paymentRoutes = require("./routes/paymentRoutes");
const adminDashboardRoutes = require("./routes/adminDashboardRoutes");
const adminUserRoutes = require("./routes/adminUserRoutes");


// ==========================================
// EXPRESS APP
// ==========================================

const app = express();


// ==========================================
// CORS
// ==========================================

app.use(
    cors({
        origin: "http://localhost:5173",
        credentials: true
    })
);


// ==========================================
// MIDDLEWARE
// ==========================================

app.use(express.json());

app.use(cookieParser());


// ==========================================
// API ROUTES
// ==========================================

app.use("/api/auth", authRoutes);

app.use("/api/categories", categoryRoutes);

app.use("/api/products", productRoutes);

app.use("/api/cart", cartRoutes);

app.use("/api/orders", orderRoutes);

app.use("/api/reviews", reviewRoutes);

app.use("/api/payments", paymentRoutes);

app.use("/api/admin", adminDashboardRoutes);

app.use("/api/admin/users", adminUserRoutes);


// ==========================================
// HOME ROUTE
// ==========================================

app.get("/", (req, res) => {

    res.json({
        success: true,
        message: "Mehandi Poojan Backend Running"
    });

});


// ==========================================
// TEST ROUTE
// ==========================================

app.get("/test", (req, res) => {

    res.send("Server is working");

});


module.exports = app;
