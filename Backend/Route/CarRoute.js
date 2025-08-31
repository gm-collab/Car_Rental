const express = require("express");
const router = express.Router();
const carController = require("../Controller/CarController");

//  Create - Save new car
//router.post("/Save", carController.saveRequest);

//  Read - Get all cars
router.get("/GetAll", carController.getAllCars);

// Read - Get car by ID
router.get("/Get/:id", carController.getCarById);

//  Update - Update car by ID
//router.put("/Update/:id", carController.updateCar);

//  Delete - Delete car by ID
//router.delete("/Delete/:id", carController.deleteCar);

module.exports = router;
