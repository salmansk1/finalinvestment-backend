// 📁 routes/auth.js

const express = require("express");
const router = express.Router();
const { register, login } = require("../controllers/authController");

// 🔐 Register Route
router.post("/register", register);

// 🔑 Login Route
router.post("/login", login);

console.log("REGISTER FN:", register);
console.log("LOGIN FN:", login);


module.exports = router;
