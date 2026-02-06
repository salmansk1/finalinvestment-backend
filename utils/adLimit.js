module.exports = function getDailyAdLimit(amount) {
    if (amount >= 500) return Infinity;
    if (amount >= 400) return 160;
    if (amount >= 300) return 120;
    if (amount >= 200) return 80;
    if (amount >= 100) return 40;
    return 0;
};
