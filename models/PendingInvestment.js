const mongoose = require("mongoose");

const pendingInvestmentSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    amount: Number,
    status: { type: String, default: "pending" }, // pending / approved / rejected
    txId: String, // optional - if user provides
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("PendingInvestment", pendingInvestmentSchema);
