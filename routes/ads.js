// routes/ads.js
const express = require("express");
const router = express.Router();
const authenticate = require("../middleware/auth");  // ✅ Correct import
const AdWatch = require("../models/AdWatch");
const User = require("../models/User");

// Special 3 accounts allowed without investment
const specialEmails = ["a1@gmail.com", "a2@gmail.com", "a3@gmail.com"];

// ✅ User watches Ad and gets income
router.post("/watch", authenticate, async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        if (!user) return res.status(404).json({ message: "User not found" });

        // Investment check (except 3 special accounts)
        if (user.investmentAmount <= 0 && !specialEmails.includes(user.email)) {
            return res.status(403).json({ message: "Please invest to earn from ads." });
        }

        // Save ad watch entry
        await AdWatch.create({ user: user._id });

        // Reward based on plan
        let reward = 0.1;
        if (user.investmentAmount >= 1000) reward = 0.4;
        else if (user.investmentAmount >= 500) reward = 0.2;

        user.earnings += reward;
        user.balance += reward;
        await user.save();

        res.json({ message: `Ad watched successfully. $${reward} added to your account.` });
    } catch (err) {
        console.error("Ad watch error:", err);
        res.status(500).json({ message: "Server error" });
    }
});

module.exports = router;

