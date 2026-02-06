const mongoose = require("mongoose");

const referralBonusHistorySchema = new mongoose.Schema({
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
    bonusAmount: {
        type: Number,
        required: true,
    },
    planAmount: {
        type: Number,
        required: true,
    },
    date: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model("ReferralBonusHistory", referralBonusHistorySchema);
