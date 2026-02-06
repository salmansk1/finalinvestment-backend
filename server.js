// 📁 server.js
console.log("🚀 server.js loaded");

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config(); // 👈 sabse pehle

// 🔥 ROI JOB (CORRECT PATH)
const runDailyROI = require("./utils/roiJob");

const app = express();
const PORT = process.env.PORT || 5000;

// -----------------------------
// Ngrok Warning Fix
// -----------------------------
app.use((req, res, next) => {
    res.setHeader("ngrok-skip-browser-warning", "true");
    next();
});

// -----------------------------
// Middleware
// -----------------------------
app.use(cors({ origin: "*" }));
app.use(express.json({ limit: "10mb" }));

// -----------------------------
// Routes
// -----------------------------
app.use("/api/auth", require("./routes/auth"));
app.use("/api/invest", require("./routes/investment"));
app.use("/api/earnings", require("./routes/earnings"));
app.use("/api/withdraws", require("./routes/withdrawRoutes"));
app.use("/api/pending-investments", require("./routes/pendingInvestment"));
app.use("/api/ads", require("./routes/ads"));
app.use("/api/referral", require("./routes/referral"));
app.use("/api/admin/ads", require("./routes/adminAds"));
app.use("/api/admin/referrals", require("./routes/adminReferral"));
app.use("/api/admin/referral", require("./routes/referralAdmin"));
app.use("/api/admin", require("./routes/adminDashboard"));
app.use("/api/admin-withdrawals", require("./routes/adminWithdraw"));
app.use("/api/admin-charts", require("./routes/adminCharts"));
app.use("/api/admin-users", require("./routes/adminUsers"));
app.use("/api/admin-export", require("./routes/adminExport"));

// -----------------------------
// Test Route
// -----------------------------
app.get("/", (req, res) => {
    res.send("Investment App Backend is running ✅");
});

// -----------------------------
// MongoDB Connect + Server Start
// -----------------------------
console.log("MONGO_URI =", process.env.MONGO_URI); // DEBUG

mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        console.log("✅ MongoDB connected");

        // 🔥 Run ROI once on server start
        runDailyROI();

        // 🔁 Run ROI every 24 hours
        setInterval(runDailyROI, 24 * 60 * 60 * 1000);

        app.listen(PORT, () => {
            console.log(`🚀 Server running on port ${PORT}`);
        });
    })
    .catch((err) => {
        console.error("❌ MongoDB connection error:", err);
    });




