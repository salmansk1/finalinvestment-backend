const express = require("express");
const router = express.Router();

const authenticate = require("../middleware/authenticate");
const isAdmin = require("../middleware/isAdmin");

// 📊 Admin Ads Stats
router.get("/ads-stats", authenticate, isAdmin, async (req, res) => {
    try {
        res.json({
            totalAdsWatched: 0,
            totalEarnings: 0
        });
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
});

module.exports = router;

