const express = require("express");
const router = express.Router();
const authenticate = require("../middleware/authenticate");
const ReferralEarning = require("../models/ReferralEarning");


// 👤 User referral earnings history
router.get("/my-earnings", authenticate, async (req, res) => {
    try {
        const data = await ReferralEarning.find({
            referrer: req.user.id,
        })
            .populate("referredUser", "email")
            .sort({ createdAt: -1 });

        res.json(data);
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
});

module.exports = router;
