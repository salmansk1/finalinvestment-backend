const mongoose = require('mongoose');

const AdminWithdrawSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
    },
    amount: Number,
    usdtAddress: String,
    status: {
        type: String,
        enum: ['pending', 'approved', 'rejected'],
        default: 'pending',
    },
    requestedAt: {
        type: Date,
        default: Date.now,
    },
    actionAt: Date,
});

module.exports = mongoose.model('AdminWithdraw', AdminWithdrawSchema);
