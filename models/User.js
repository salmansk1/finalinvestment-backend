// 📁 models/User.js

const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    resetPasswordToken: String,
    resetPasswordExpire: Date,

    investmentAmount: { type: Number, default: 0 },
    balance: { type: Number, default: 0 },
    investmentAmount: { type: Number, default: 0 },
    dailyAdsWatched: { type: Number, default: 0 },
    lastDailyIncomeDate: { type: String },

    referralCode: { type: String, unique: true },   // ✅ FIXED
    referredBy: { type: String },                   // ok

    referralBonus: { type: Number, default: 0 },
    earnings: { type: Number, default: 0 },
    role: { type: String, default: "user" },

    role: { type: String, default: "user" }
});



module.exports = mongoose.model("User", userSchema);



