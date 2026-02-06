const mongoose = require("mongoose");

const referralEarningSchema = new mongoose.Schema({
    referrer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    referredUser: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    investmentAmount: {
        type: Number,
        required: true,
    },
    bonusAmount: {
        type: Number,
        required: true,
    },
    status: {
        type: String,
        enum: ["paid", "pending"],
        default: "paid",
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model("ReferralEarning", referralEarningSchema);