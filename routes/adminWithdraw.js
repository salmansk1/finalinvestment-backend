const express = require("express");
const router = express.Router();

const authenticate = require("../middleware/authenticate");
const isAdmin = require("../middleware/isAdmin");

const Withdrawal = require("../models/Withdrawal");
const User = require("../models/User");

// 🔹 All pending withdrawals
router.get("/pending", authenticate, isAdmin, async (req, res) => {
    const data = await Withdrawal.find({ status: "pending" }).populate("user", "email balance");
    res.json(data);
});

// 🔹 Approve withdrawal
router.post("/approve/:id", authenticate, isAdmin, async (req, res) => {
    const wd = await Withdrawal.findById(req.params.id);
    if (!wd || wd.status !== "pending") {
        return res.status(400).json({ message: "Invalid withdrawal" });
    }

    const user = await User.findById(wd.user);
    if (!user || user.balance < wd.amount) {
        return res.status(400).json({ message: "Insufficient balance" });
    }

    user.balance -= wd.amount;
    wd.status = "approved";

    await user.save();
    await wd.save();

    res.json({ message: "Withdrawal approved" });
});

// 🔹 Reject withdrawal
router.post("/reject/:id", authenticate, isAdmin, async (req, res) => {
    const { note } = req.body;

    const wd = await Withdrawal.findById(req.params.id);
    if (!wd || wd.status !== "pending") {
        return res.status(400).json({ message: "Invalid withdrawal" });
    }

    wd.status = "rejected";
    wd.adminNote = note || "Rejected by admin";
    await wd.save();

    res.json({ message: "Withdrawal rejected" });
});

module.exports = router;