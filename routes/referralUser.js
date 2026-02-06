const express = require("express");
const router = express.Router();
const authenticate = require("../middleware/authenticate");
const { myReferrals } = require("../controllers/referralController");

router.get("/my", authenticate, myReferrals);

module.exports = router;