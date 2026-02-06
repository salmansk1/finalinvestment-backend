const express = require("express");
const router = express.Router();
const ReferralEarning = require("../models/ReferralEarning");
const authenticate = require("../middleware/authenticate");
const isAdmin = require("../middleware/isAdmin");

// 👑 Admin: all referral payouts
router.get("/all", authenticate, isAdmin, async (req, res) => {
    try {
        const data = await ReferralEarning.find()
            .populate("referrer", "email")
            .populate("referredUser", "email")
            .sort({ createdAt: -1 });

        res.json(data);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
});

module.exports = router;
