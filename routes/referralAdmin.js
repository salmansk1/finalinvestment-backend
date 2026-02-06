const express = require("express");
const router = express.Router();
const authenticate = require("../middleware/authenticate");
const isAdmin = require("../middleware/isAdmin");
const { allReferrals, analytics } = require("../controllers/referralController");

router.get("/all", authenticate, isAdmin, allReferrals);
router.get("/analytics", authenticate, isAdmin, analytics);

module.exports = router;