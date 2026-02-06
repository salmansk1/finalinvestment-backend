// 📁 controllers/earningController.js

const User = require("../models/User");

exports.giveDailyIncome = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        if (!user) return res.status(404).json({ message: "User not found" });

        const allowedWithoutInvestment = ["email1@gmail.com", "email2@gmail.com", "email3@gmail.com"];
        if (user.investmentAmount <= 0 && !allowedWithoutInvestment.includes(user.email)) {
            return res.status(403).json({ message: "Please invest to earn income" });
        }

        user.earnings += 0.5; // ad per earning
        user.balance += 0.5;

        await user.save();

        res.json({ message: "Income added successfully" });
    } catch (err) {
        console.error("Earning Error:", err);
        res.status(500).json({ message: "Server Error" });
    }
};
