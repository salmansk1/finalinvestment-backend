// models/AdWatch.js
const mongoose = require("mongoose");

const adWatchSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    timestamp: { type: Date, default: Date.now },
});

module.exports = mongoose.model("AdWatch", adWatchSchema);
