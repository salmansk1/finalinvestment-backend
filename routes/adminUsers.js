const express = require("express");
const router = express.Router();
const authenticate = require("../middleware/authenticate");
const isAdmin = require("../middleware/isAdmin");
const User = require("../models/User");

router.post("/block/:id", authenticate, isAdmin, async (req, res) => {
    await User.findByIdAndUpdate(req.params.id, { blocked: true });
    res.json({ message: "User blocked" });
});

router.post("/reset/:id", authenticate, isAdmin, async (req, res) => {
    await User.findByIdAndUpdate(req.params.id, {
        balance: 0,
        investmentAmount: 0
    });
    res.json({ message: "User reset" });
});

module.exports = router;