const express = require("express");
const router = express.Router();
const authenticate = require("../middleware/authenticate");
const isAdmin = require("../middleware/isAdmin");
const User = require("../models/User");

router.get("/summary", authenticate, isAdmin, async (req, res) => {
    const users = await User.find();

    let roi = 0, ads = 0, referral = 0;

    users.forEach(u => {
        roi += u.totalRoiEarned || 0;
        ads += u.totalAdsEarned || 0;
        referral += u.totalReferralEarned || 0;
    });

    res.json({
        roi,
        ads,
        referral
    });
});

module.exports = router;