const express = require("express");

const router = express.Router({ mergeParams: true });

router.use("/auth", require("./auth"));
router.use("/zones", require("./zones"));
router.use("/bookings", require("./bookings"));

module.exports = router;
