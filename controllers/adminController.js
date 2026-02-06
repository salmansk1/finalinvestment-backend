const Withdraw = require("../models/Withdraw");
const PendingInvestment = require("../models/PendingInvestment");
const User = require("../models/User");

// ✅ Get all pending withdraw requests
exports.getPendingWithdraws = async (req, res) => {
    try {
        const withdraws = await Withdraw.find({ status: "pending" }).populate("user", "email balance");
        return res.json({ withdraws });
    } catch (err) {
        console.error("Get pending withdraws error:", err.message);
        return res.status(500).json({ message: "Server error" });
    }
};

// ✅ Approve withdraw request
exports.approveWithdraw = async (req, res) => {
    try {
        const withdraw = await Withdraw.findById(req.params.id);
        if (!withdraw) return res.status(404).json({ message: "Withdraw request not found" });

        withdraw.status = "approved";
        await withdraw.save();

        return res.json({ message: "Withdraw approved successfully" });
    } catch (err) {
        console.error("Approve withdraw error:", err.message);
        return res.status(500).json({ message: "Server error" });
    }
};

// ✅ Reject withdraw request
exports.rejectWithdraw = async (req, res) => {
    try {
        const withdraw = await Withdraw.findById(req.params.id);
        if (!withdraw) return res.status(404).json({ message: "Withdraw request not found" });

        withdraw.status = "rejected";
        await withdraw.save();

        return res.json({ message: "Withdraw rejected successfully" });
    } catch (err) {
        console.error("Reject withdraw error:", err.message);
        return res.status(500).json({ message: "Server error" });
    }
};

// ✅ Get all pending investments
exports.getPendingInvestments = async (req, res) => {
    try {
        const investments = await PendingInvestment.find({ status: "pending" }).populate("user", "email");
        return res.json({ investments });
    } catch (err) {
        console.error("Get pending investments error:", err.message);
        return res.status(500).json({ message: "Server error" });
    }
};

// ✅ Approve investment
exports.approveInvestment = async (req, res) => {
    try {
        const investment = await PendingInvestment.findById(req.params.id).populate("user");
        if (!investment) return res.status(404).json({ message: "Investment not found" });

        const user = await User.findById(investment.user._id);
        user.investmentAmount += investment.amount; // Update user balance
        await user.save();

        investment.status = "approved";
        await investment.save();

        return res.json({ message: "Investment approved successfully" });
    } catch (err) {
        console.error("Approve investment error:", err.message);
        return res.status(500).json({ message: "Server error" });
    }
};

// ✅ Reject investment
exports.rejectInvestment = async (req, res) => {
    try {
        const investment = await PendingInvestment.findById(req.params.id);
        if (!investment) return res.status(404).json({ message: "Investment not found" });

        investment.status = "rejected";
        await investment.save();

        return res.json({ message: "Investment rejected successfully" });
    } catch (err) {
        console.error("Reject investment error:", err.message);
        return res.status(500).json({ message: "Server error" });
    }
};

