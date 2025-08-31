const manageBooking = require("../DBOperation/manageBooking_master.js");

class bookingController {
  //  CREATE Booking
  saveBooking = async (req, res) => {
    try {
      const result = await manageBooking.saveBooking(req.body);

      if (result.Status === "OK") {
        res.status(201).json(result);
      } else {
        res.status(400).json(result);
      }
    } catch (error) {
      res.status(500).json({
        Data: "error: " + error.message,
        Status: "Fail",
      });
    }
  };

  //  READ All Bookings
  getAllBookings = async (req, res) => {
    try {
      const result = await manageBooking.getAllBookings();

      if (result.Status === "OK") {
        res.status(200).json(result);
      } else {
        res.status(400).json(result);
      }
    } catch (error) {
      res.status(500).json({
        Data: "error: " + error.message,
        Status: "Fail",
      });
    }
  };

  //  READ Single Booking
  getBookingById = async (req, res) => {
    try {
      const result = await manageBooking.getBookingById(req.params.id);

      if (result.Status === "OK") {
        res.status(200).json(result);
      } else {
        res.status(404).json(result);
      }
    } catch (error) {
      res.status(500).json({
        Data: "error: " + error.message,
        Status: "Fail",
      });
    }
  };

  //  UPDATE Booking
  updateBooking = async (req, res) => {
    try {
      const result = await manageBooking.updateBooking(req.params.id, req.body);

      if (result.Status === "OK") {
        res.status(200).json(result);
      } else {
        res.status(400).json(result);
      }
    } catch (error) {
      res.status(500).json({
        Data: "error: " + error.message,
        Status: "Fail",
      });
    }
  };

  //  DELETE Booking
  deleteBooking = async (req, res) => {
    try {
      const result = await manageBooking.deleteBooking(req.params.id);

      if (result.Status === "OK") {
        res.status(200).json(result);
      } else {
        res.status(404).json(result);
      }
    } catch (error) {
      res.status(500).json({
        Data: "error: " + error.message,
        Status: "Fail",
      });
    }
  };
}

module.exports = new bookingController();
