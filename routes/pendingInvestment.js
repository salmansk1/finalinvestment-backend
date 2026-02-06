const express = require("express");
const router = express.Router();
const auth = require('../middleware/authenticate');
const PendingInvestment = require("../models/PendingInvestment");

router.post("/create", auth, async (req, res) => {
    const { amount, txId } = req.body;
    try {
        const pending = new PendingInvestment({
            user: req.user.id,
            amount,
            txId
        });
        await pending.save();
        res.json({ success: true, message: "Pending investment saved. Awaiting approval." });
    } catch (err) {
        res.status(500).json({ error: "Server error" });
    }
});

router.get("/my", auth, async (req, res) => {
    try {
        const list = await PendingInvestment.find({ user: req.user.id }).sort({ createdAt: -1 });
        res.json(list);
    } catch (err) {
        res.status(500).json({ error: "Server error" });
    }
});

module.exports = router;


