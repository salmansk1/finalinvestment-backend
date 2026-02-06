// ✅ models/Investment.js
const mongoose = require('mongoose');
const investmentSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    amount: Number,
    date: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Investment', investmentSchema);

// ✅ models/Earning.js
const earningSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    amount: Number,
    date: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Earning', earningSchema);

// ✅ models/WithdrawRequest.js
const withdrawSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    amount: Number,
    status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
    walletAddress: String,
    date: { type: Date, default: Date.now }
});
module.exports = mongoose.model('WithdrawRequest', withdrawSchema);