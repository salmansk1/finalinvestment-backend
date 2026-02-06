// utils/roiJob.js
console.log("🔥 roiJob loaded");
const User = require("../models/User");

// 🕒 Run daily ROI credit
const runDailyROI = async () => {
    console.log("🔄 Running Daily ROI Job...");

    const users = await User.find({
        investmentAmount: { $gt: 0 },
    });

    for (let user of users) {
        // Skip if already credited today
        const today = new Date().toISOString().split("T")[0];
        if (user.lastRoiDate === today) continue;

        // 📊 ROI % map (weekly → daily)
        const roiMap = {

            100: 0.8,
            200: 1,
            300: 1.2,
            400: 1.4,
            500: 1.6,
            600: 1.8,
            700: 2,
            800: 2.2,
            900: 2.4,
            1000: 2.6,
        };

        const dailyROI = roiMap[user.investmentAmount] || 0;

        user.balance += dailyROI;
        user.totalRoiEarned = (user.totalRoiEarned || 0) + dailyROI;
        user.lastRoiDate = today;

        await user.save();
    }

    console.log("✅ Daily ROI Job Completed");
};

module.exports = runDailyROI;
