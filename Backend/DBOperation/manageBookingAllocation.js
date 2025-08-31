// DBOperation/manageBookingAllocation.js
const { dbConfig } = require("./DBConfig");

class manageBookingAllocation {
  //  CREATE Allocation
  SaveBookingAllocation = async (data) => {
    try {
      const db = await dbConfig();
      const bookingAllocation = db.collection("BookingAllocation");
      const bookingCollection = db.collection("booking");
      const vehicleCollection = db.collection("Vehicle");

      const bookingId = parseInt(data.BookingId);
      const vehicleId = parseInt(data.VehicleId);

      //  Check if Booking exists
      const booking = await bookingCollection.findOne({ _id: bookingId });
      if (!booking) {
        return { Status: "Fail", Data: "BookingId does not exist" };
      }

      //  Check if Vehicle exists
      const vehicle = await vehicleCollection.findOne({ _id: vehicleId });
      if (!vehicle) {
        return { Status: "Fail", Data: "VehicleId does not exist" };
      }

      //  Auto-increment Allocation Id
      const lastAllocation = await bookingAllocation.find().sort({ _id: -1 }).limit(1).toArray();
      let newId = 1;
      if (lastAllocation.length > 0) {
        newId = lastAllocation[0]._id + 1;
      }

      const newAllocation = {
        _id: newId,
        BookingId: bookingId,
        VehicleId: vehicleId,
        CreatedDate: new Date(),
      };

      const result = await bookingAllocation.insertOne(newAllocation);

      return { Status: "OK", Data: "Allocation Saved", InsertedId: result.insertedId };
    } catch (error) {
      console.error("Error saving allocation:", error);
      return { Status: "Fail", Data: error.message };
    }
  };

  //  READ - Get All Allocations (with booking & vehicle details)
  GetAllocations = async () => {
    try {
      const db = await dbConfig();
      const bookingAllocation = db.collection("BookingAllocation");

      const result = await bookingAllocation.aggregate([
        {
          $lookup: {
            from: "booking",
            localField: "BookingId",
            foreignField: "_id",
            as: "BookingDetails",
          },
        },
        {
          $lookup: {
            from: "Vehicle",
            localField: "VehicleId",
            foreignField: "_id",
            as: "VehicleDetails",
          },
        },
      ]).toArray();

      return { Status: "OK", Data: result };
    } catch (error) {
      return { Status: "Fail", Data: error.message };
    }
  };

  //  UPDATE Allocation
  UpdateBookingAllocation = async (id, updateData) => {
    try {
      const db = await dbConfig();
      const bookingAllocation = db.collection("BookingAllocation");
      const bookingCollection = db.collection("booking");
      const vehicleCollection = db.collection("Vehicle");

      const allocationId = parseInt(id);

      //  Check if Allocation exists
      const existingAllocation = await bookingAllocation.findOne({ _id: allocationId });
      if (!existingAllocation) {
        return { Status: "Fail", Data: "AllocationId does not exist" };
      }

      //  Validate Booking if provided
      if (updateData.BookingId) {
        const booking = await bookingCollection.findOne({ _id: parseInt(updateData.BookingId) });
        if (!booking) {
          return { Status: "Fail", Data: "BookingId does not exist" };
        }
        updateData.BookingId = parseInt(updateData.BookingId);
      }

      //  Validate Vehicle if provided
      if (updateData.VehicleId) {
        const vehicle = await vehicleCollection.findOne({ _id: parseInt(updateData.VehicleId) });
        if (!vehicle) {
          return { Status: "Fail", Data: "VehicleId does not exist" };
        }
        updateData.VehicleId = parseInt(updateData.VehicleId);
      }

      const result = await bookingAllocation.updateOne(
        { _id: allocationId },
        { $set: updateData }
      );

      return { Status: "OK", Data: "Allocation Updated", ModifiedCount: result.modifiedCount };
    } catch (error) {
      console.error("Error updating allocation:", error);
      return { Status: "Fail", Data: error.message };
    }
  };

  //  DELETE Allocation
  DeleteBookingAllocation = async (id) => {
    try {
      const db = await dbConfig();
      const bookingAllocation = db.collection("BookingAllocation");

      const allocationId = parseInt(id);

      //  Check if Allocation exists
      const allocation = await bookingAllocation.findOne({ _id: allocationId });
      if (!allocation) {
        return { Status: "Fail", Data: "AllocationId does not exist" };
      }

      const result = await bookingAllocation.deleteOne({ _id: allocationId });

      return { Status: "OK", Data: "Allocation Deleted", DeletedCount: result.deletedCount };
    } catch (error) {
      console.error("Error deleting allocation:", error);
      return { Status: "Fail", Data: error.message };
    }
  };
}

module.exports = new manageBookingAllocation();
