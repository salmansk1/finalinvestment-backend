// 📁 controllers/withdrawController.js
const Withdraw = require("../models/Withdraw");
const User = require("../models/User");

// ✅ Create withdraw request
exports.createWithdrawRequest = async (req, res) => {
    try {
        const { amount, walletAddress } = req.body;
        const user = await User.findById(req.user.id);

        if (!user) return res.status(404).json({ message: "User not found" });
        if (!amount || amount <= 0) return res.status(400).json({ message: "Invalid amount" });
        if (user.balance < amount) return res.status(400).json({ message: "Insufficient balance" });

        const withdraw = await Withdraw.create({
            user: user._id,
            amount,
            walletAddress,
            status: "pending",
        });

        user.balance -= amount;
        await user.save();

        return res.json({ message: "Withdraw request submitted", withdraw });
    } catch (err) {
        console.error("Withdraw Error:", err.message);
        res.status(500).json({ message: "Server error" });
    }
};

// ✅ Get user withdraw history
exports.getUserWithdrawHistory = async (req, res) => {
    try {
        const withdraws = await Withdraw.find({ user: req.user.id }).sort({ createdAt: -1 });
        res.json({ withdraws });
    } catch (err) {
        console.error("Withdraw history error:", err.message);
        res.status(500).json({ message: "Server error" });
    }
};


