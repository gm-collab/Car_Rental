const express = require("express");
const router = express.Router();
const bookingController = require("../Controller/BookingController");

// CREATE
router.post("/save", bookingController.saveBooking);

// READ
//router.get("/all", bookingController.getAllBookings);
router.get("/:id", bookingController.getBookingById);

// UPDATE
router.put("/:id", bookingController.updateBooking);

// DELETE
router.delete("/:id", bookingController.deleteBooking);

module.exports = router;
