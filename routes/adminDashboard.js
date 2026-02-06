const express = require("express");
const router = express.Router();
const authenticate = require("../middleware/authenticate");
const isAdmin = require("../middleware/isAdmin");

const User = require("../models/User");
const Withdrawal = require("../models/Withdrawal");

router.get("/stats", authenticate, isAdmin, async (req, res) => {
    const totalUsers = await User.countDocuments();
    const totalInvestment = await User.aggregate([
        { $group: { _id: null, total: { $sum: "$investmentAmount" } } }
    ]);

    const totalROI = await User.aggregate([
        { $group: { _id: null, total: { $sum: "$totalRoiEarned" } } }
    ]);

    const totalAds = await User.aggregate([
        { $group: { _id: null, total: { $sum: "$totalAdsEarned" } } }
    ]);

    const pendingWithdrawals = await Withdrawal.countDocuments({ status: "pending" });

    res.json({
        totalUsers,
        totalInvestment: totalInvestment[0]?.total || 0,
        totalROI: totalROI[0]?.total || 0,
        totalAds: totalAds[0]?.total || 0,
        pendingWithdrawals
    });
});

module.exports = router;