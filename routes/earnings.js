const express = require("express");
const router = express.Router();
const authenticate = require("../middleware/authenticate");
const User = require("../models/User");

// 🔢 Ad limit logic
const getDailyAdLimit = (amount) => {
    if (amount >= 500) return Infinity;
    if (amount >= 300) return 40;
    if (amount >= 200) return 30;
    if (amount >= 100) return 20;
    if (amount >= 50) return 10;
    return 0;
};

// 🎬 WATCH AD → EARN
router.post("/give-daily-income", authenticate, async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        if (!user) return res.status(404).json({ message: "User not found" });

        // ❌ No investment → no ads
        if (user.investmentAmount < 50) {
            return res.status(403).json({
                message: "❌ Investment required to earn from ads",
            });
        }

        const today = new Date().toDateString();

        // 🔄 New day reset
        if (user.lastAdDate !== today) {
            user.dailyAdsWatched = 0;
            user.lastAdDate = today;
        }

        const limit = getDailyAdLimit(user.investmentAmount);

        // 🚫 Limit reached
        if (limit !== Infinity && user.dailyAdsWatched >= limit) {
            return res.status(403).json({
                message: "❌ Daily ad limit reached",
            });
        }

        // ✅ Reward
        user.dailyAdsWatched += 1;
        user.balance += 1; // 💰 per ad earning

        await user.save();

        res.json({
            message: "✅ Ad reward credited",
            adsWatchedToday: user.dailyAdsWatched,
            dailyLimit: limit,
            balance: user.balance,
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
});

module.exports = router;

