const manageCars = require("../DBOperation/manageCars");

class carController {
  //  Create
  saveRequest = async (req, res) => {
    try {
      const result = await manageCars.SaveCars(req.body);

      if (result.Status === "OK") {
        // If later you want to handle file upload, add code here
        res.status(201).json(result);
      } else {
        res.status(400).json(result);
      }
    } catch (error) {
      res.status(500).json({
        Data: "error:" + error.message,
        Status: "Fail",
      });
    }
  };

  // Read all cars
  getAllCars = async (req, res) => {
    try {
      const result = await manageCars.GetAllCars();
      if (result.Status === "OK") {
        res.status(200).json(result);
      } else {
        res.status(400).json(result);
      }
    } catch (error) {
      res.status(500).json({
        Data: "error:" + error.message,
        Status: "Fail",
      });
    }
  };

  //  Read car by ID
  getCarById = async (req, res) => {
    try {
      const result = await manageCars.GetCarById(req.params.id);
      if (result.Status === "OK") {
        res.status(200).json(result);
      } else {
        res.status(404).json(result);
      }
    } catch (error) {
      res.status(500).json({
        Data: "error:" + error.message,
        Status: "Fail",
      });
    }
  };

  //  Update car by ID
  updateCar = async (req, res) => {
    try {
      const result = await manageCars.UpdateCar(req.params.id, req.body);
      if (result.Status === "OK") {
        res.status(200).json(result);
      } else {
        res.status(404).json(result);
      }
    } catch (error) {
      res.status(500).json({
        Data: "error:" + error.message,
        Status: "Fail",
      });
    }
  };

  //  Delete car by ID
  deleteCar = async (req, res) => {
    try {
      const result = await manageCars.DeleteCar(req.params.id);
      if (result.Status === "OK") {
        res.status(200).json(result);
      } else {
        res.status(404).json(result);
      }
    } catch (error) {
      res.status(500).json({
        Data: "error:" + error.message,
        Status: "Fail",
      });
    }
  };
}

module.exports = new carController();
