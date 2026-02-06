const express = require("express");
const router = express.Router();
const User = require("../models/User");
const authenticate = require("../middleware/authenticate");

// 🟢 Investment route
router.post("/invest", authenticate, async (req, res) => {
    try {
        const userId = req.user.id;
        const { amount } = req.body;
        const validPlans = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 1000];

        if (!validPlans.includes(amount)) {
            return res.status(400).json({ message: "❌ Invalid investment amount" });
        }

        user.investmentAmount += amount;
        user.dailyAdsWatched = 0; // reset ads
        await user.save();


        const user = await User.findById(userId);
        if (!user) return res.status(404).json({ message: "User not found" });

        if (user.investmentAmount > 0) {
            return res.status(400).json({ message: "You have already invested" });
        }

        user.investmentAmount = amount;
        await user.save();

        return res.json({
            message: "✅ Investment successful",
            investment: amount,
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
});

module.exports = router;
