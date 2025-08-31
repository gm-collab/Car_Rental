const { dbConfig } = require("./DBConfig");

class manageCars {
  //  Create (Save new car with auto-increment _id)
  SaveCars = async (carData) => {
    try {
      const db = await dbConfig();
      const carCollection = db.collection("Vehicle");

      // Check if VehicleNumber already exists
      const existingCar = await carCollection.findOne({
        VehicleNumber: carData.VehicleNumber,
      });

      if (existingCar) {
        return {
          Data: "Vehicle already exists",
          Status: "Fail",
        };
      }

      //  Get max _id using aggregation
      const maxIdResult = await carCollection
        .aggregate([{ $group: { _id: null, maxId: { $max: "$_id" } } }])
        .toArray();

      const newId = maxIdResult.length > 0 ? maxIdResult[0].maxId + 1 : 1;

      // Insert car
      const newCar = {
        _id: newId,
        VehicleNumber: carData.VehicleNumber,
        Brand: carData.Brand,
        Model: carData.Model,
        Year: carData.Year,
        Type: carData.Type,
        FuelType: carData.FuelType,
        SeatingCapacity: carData.SeatingCapacity,
        PricePerDay: carData.PricePerDay,
        PricePerKm: carData.PricePerKm || null,
        Status: "Available",
        Color: carData.Color || null,
        Description: carData.Description || null,
        minimum_rent_km: carData.minimum_rent_km || null,
        CreatedDate: new Date(),
      };

      await carCollection.insertOne(newCar);

      return {
        Data: "Successfully Saved",
        InsertedId: newCar._id,
        Status: "OK",
      };
    } catch (error) {
      console.error("Error saving car:", error);
      return { Data: error.message, Status: "Fail" };
    }
  };

  //  Read (Get all cars)
  GetAllCars = async () => {
    try {
      const db = await dbConfig();
      const carCollection = db.collection("Vehicle");

      const cars = await carCollection.find().toArray();
      return { Data: cars, Status: "OK" };
    } catch (error) {
      return { Data: error.message, Status: "Fail" };
    }
  };

  //  Read (Get car by ID)
  GetCarById = async (id) => {
    try {
      const db = await dbConfig();
      const carCollection = db.collection("Vehicle");

      const car = await carCollection.findOne({ _id: parseInt(id) });

      if (!car) {
        return { Data: "Car not found", Status: "Fail" };
      }
      return { Data: car, Status: "OK" };
    } catch (error) {
      return { Data: error.message, Status: "Fail" };
    }
  };

  //  Update (Update car by ID)
  UpdateCar = async (id, carData) => {
    try {
      const db = await dbConfig();
      const carCollection = db.collection("Vehicle");

      const result = await carCollection.updateOne(
        { _id: parseInt(id) },
        {
          $set: {
            VehicleNumber: carData.VehicleNumber,
            Brand: carData.Brand,
            Model: carData.Model,
            Year: carData.Year,
            Type: carData.Type,
            FuelType: carData.FuelType,
            SeatingCapacity: carData.SeatingCapacity,
            PricePerDay: carData.PricePerDay,
            PricePerKm: carData.PricePerKm || null,
            Status: carData.Status || "Available",
            Color: carData.Color || null,
            Description: carData.Description || null,
            minimum_rent_km: carData.minimum_rent_km || null,
            UpdatedDate: new Date(),
          },
        }
      );

      if (result.matchedCount === 0) {
        return { Data: "Car not found", Status: "Fail" };
      }
      return { Data: "Successfully Updated", Status: "OK" };
    } catch (error) {
      return { Data: error.message, Status: "Fail" };
    }
  };

  //  Delete (Delete car by ID)
  DeleteCar = async (id) => {
    try {
      const db = await dbConfig();
      const carCollection = db.collection("Vehicle");

      const result = await carCollection.deleteOne({ _id: parseInt(id) });

      if (result.deletedCount === 0) {
        return { Data: "Car not found", Status: "Fail" };
      }
      return { Data: "Successfully Deleted", Status: "OK" };
    } catch (error) {
      return { Data: error.message, Status: "Fail" };
    }
  };
}

module.exports = new manageCars();
