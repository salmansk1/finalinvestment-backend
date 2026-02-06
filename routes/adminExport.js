const express = require("express");
const router = express.Router();
const authenticate = require("../middleware/authenticate");
const isAdmin = require("../middleware/isAdmin");
const User = require("../models/User");

router.get("/users", authenticate, isAdmin, async (req, res) => {
    const users = await User.find();

    let csv = "Email,Balance,Investment\n";
    users.forEach(u => {
        csv += `${u.email},${u.balance},${u.investmentAmount}\n`;
    });

    res.header("Content-Type", "text/csv");
    res.attachment("users.csv");
    res.send(csv);
});

module.exports = router;