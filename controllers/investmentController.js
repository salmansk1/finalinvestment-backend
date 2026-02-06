// 📁 controllers/investmentController.js

const User = require("../models/User");

exports.invest = async (req, res) => {
    try {
        const userId = req.user.id;
        const { amount } = req.body;

        const validPlans = [100, 200, 300, 400, 500, 600, 700, 800, 900, 1000];
        if (!validPlans.includes(amount)) {
            return res.status(400).json({ message: "Invalid investment amount" });
        }

        const user = await User.findById(userId);
        if (!user) return res.status(404).json({ message: "User not found" });

        if (user.investmentAmount > 0) {
            return res.status(400).json({ message: "You have already invested" });
        }

        user.investmentAmount = amount;
        await user.save();

        res.json({ message: "Investment successful", amount });
    } catch (error) {
        console.error("Investment Error:", error);
        res.status(500).json({ message: "Server Error" });
    }
};
