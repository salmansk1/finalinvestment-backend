// controllers/referralController.js
const ReferralEarning = require("../models/ReferralEarning");
const User = require("../models/User");

// 🧮 bonus map
const bonusMap = {
    100: 10, 200: 20, 300: 30, 400: 40,
    500: 50, 600: 60, 700: 70,
    800: 80, 900: 90, 1000: 100,
};

// 👤 USER: referral history
exports.myReferrals = async (req, res) => {
    const data = await ReferralEarning
        .find({ toUser: req.user.id })
        .populate("fromUser", "name email");
    res.json(data);
};

// 👑 ADMIN: all referral payouts
exports.allReferrals = async (req, res) => {
    const data = await ReferralEarning
        .find()
        .populate("fromUser toUser", "name email");
    res.json(data);
};

// 📊 ANALYTICS
exports.analytics = async (req, res) => {
    const total = await ReferralEarning.aggregate([
        { $group: { _id: null, total: { $sum: "$bonusAmount" } } }
    ]);
    res.json({ totalReferralPaid: total[0]?.total || 0 });
};




