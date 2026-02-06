const express = require("express");
const router = express.Router();
const authenticate = require("../middleware/authenticate");

const Withdrawal = require("../models/Withdrawal");
const User = require("../models/User");

// 🟢 User creates withdrawal request
router.post("/", authenticate, async (req, res) => {
    try {
        const { amount, address } = req.body;

        if (!amount || amount <= 0) {
            return res.status(400).json({ message: "Invalid amount" });
        }

        const user = await User.findById(req.user.id);
        if (!user) return res.status(404).json({ message: "User not found" });

        if (user.balance < amount) {
            return res.status(400).json({ message: "Insufficient balance" });
        }

        // 🔐 Deduct balance immediately
        user.balance -= amount;
        await user.save();

        const wd = await Withdrawal.create({
            user: user._id,
            amount,
            address,
        });

        res.json({
            message: "Withdrawal request submitted",
            withdrawal: wd,
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
});

module.exports = router;



