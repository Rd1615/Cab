const express = require("express");
const router = express.Router();
const bookingController = require("../controller/tempBookingDetails.controoler");

router.post("/add", bookingController.addBookingDetails);
router.get("/getBookingDetails", bookingController.getBookingDetails);

module.exports = router;
