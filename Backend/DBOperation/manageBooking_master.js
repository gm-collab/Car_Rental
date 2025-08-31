const { dbConfig } = require("./DBConfig");
// DBOperation/BookingService.js
//const { dbConfig } = require("./DB");

const getBookingsWithDetails = async () => {
  const db = await dbConfig();
  const bookingCollection = db.collection("booking");

  return await bookingCollection.aggregate([
    {
      $lookup: {
        from: "Vehicle",
        localField: "VehicleId",
        foreignField: "_id",
        as: "vehicleDetails"
      }
    },
    { $unwind: "$vehicleDetails" },
    {
      $lookup: {
        from: "Users",
        localField: "CustomerId",
        foreignField: "_id",
        as: "customerDetails"
      }
    },
    { $unwind: "$customerDetails" }
  ]).toArray();
};

//module.exports = { saveBooking, getBookingsWithDetails };


class manageBooking {
  //  Helper: Get Next Auto Increment ID
  async getNextSequence(db, name) {
    const counters = db.collection("counters");

    const counter = await counters.findOneAndUpdate(
      { _id: name },
      { $inc: { seq: 1 } },
      { returnDocument: "after", upsert: true }
    );

    // Agar naya document insert hua aur value null aayi to initialize karo
    if (!counter.value) {
      await counters.updateOne(
        { _id: name },
        { $set: { seq: 1 } },
        { upsert: true }
      );
      return 1;
    }

    return counter.value.seq;
  }

  //  CREATE (Save Booking with auto-increment ID)
  saveBooking = async (bookingData) => {
  try {
    const db = await dbConfig();
    const bookingCollection = db.collection("booking");
    const vehicleCollection = db.collection("Vehicle");
    const userCollection = db.collection("Users");

    // Convert to integer IDs
    
    const vehicleId = parseInt(bookingData.VehicleId);
    const customerId = parseInt(bookingData.CustomerId);

    // 1. Verify Customer exists
    const customer = await userCollection.findOne({ _id: customerId });
    if (!customer) {
      return { Status: "Fail", Data: "CustomerId does not exist" };
    }

    // 2. Verify Vehicle exists
    const vehicle = await vehicleCollection.findOne({ _id: vehicleId });
    if (!vehicle) {
      return { Status: "Fail", Data: "VehicleId does not exist" };
    }

    // 3. Get next auto-increment bookingId
    const nextId = await this.getNextSequence(db, "bookingId");


    // 4. Save booking with VehicleNumber also stored
    const newBooking = {
      _id: nextId,
      CustomerId: customerId,
      VehicleId: vehicleId,
      VehicleNumber: vehicle.VehicleNumber,   // 👈 auto-fetched and saved
      SeatingCapacity: vehicle.SeatingCapacity, // optional
      bookingDate: new Date(),
      pick_date: bookingData.pick_date,
      Pic_address: bookingData.Pic_address || "",
      payment_status: bookingData.payment_status || "Pending",
      remark: bookingData.remark || null,
      CreatedDate: new Date(),
    };

    await bookingCollection.insertOne(newBooking);

    return {
      Status: "OK",
      Data: "Booking Successfully Saved",
      Booking: newBooking
    };
  } catch (error) {
    return { Status: "Fail", Data: error.message };
  }
};


  //  READ ALL BOOKINGS
  getAllBookings = async () => {
    try {
      const db = await dbConfig();
      const bookingCollection = db.collection("booking");

      const bookings = await bookingCollection
        .aggregate([
          {
            $lookup: {
              from: "Vehicle",
              localField: "VehicleId",
              foreignField: "_id",
              as: "CarDetails",
            },
          },
          {
            $lookup: {
              from: "Users",
              localField: "CustomerId",
              foreignField: "_id",
              as: "UserDetails",
            },
          },
        ])
        .toArray();

      return { Status: "OK", Data: bookings };
    } catch (error) {
      return { Status: "Fail", Data: error.message };
    }
  };

  //  READ SINGLE BOOKING
  getBookingById = async (id) => {
    try {
      const db = await dbConfig();
      const bookingCollection = db.collection("booking");

      const booking = await bookingCollection
        .aggregate([
          { $match: { _id: parseInt(id) } },
          {
            $lookup: {
              from: "Vehicle",
              localField: "VehicleId",
              foreignField: "_id",
              as: "CarDetails",
            },
          },
          {
            $lookup: {
              from: "Users",
              localField: "CustomerId",
              foreignField: "_id",
              as: "UserDetails",
            },
          },
        ])
        .toArray();

      if (!booking.length) {
        return { Status: "Fail", Data: "Booking not found" };
      }

      return { Status: "OK", Data: booking[0] };
    } catch (error) {
      return { Status: "Fail", Data: error.message };
    }
  };

  //  UPDATE BOOKING
  updateBooking = async (id, bookingData) => {
    try {
      const db = await dbConfig();
      const bookingCollection = db.collection("booking");

      const result = await bookingCollection.updateOne(
        { _id: parseInt(id) },
        {
          $set: {
            VehicleId: parseInt(bookingData.VehicleId),
            CustomerId: parseInt(bookingData.CustomerId),
            pick_date: bookingData.pick_date,
            Pic_address: bookingData.Pic_address,
            VehicleId_tarife: bookingData.VehicleId_tarife,
            payment_status: bookingData.payment_status,
            remark: bookingData.remark,
            UpdatedDate: new Date(),
          },
        }
      );

      if (result.matchedCount === 0) {
        return { Status: "Fail", Data: "Booking not found" };
      }

      return { Status: "OK", Data: "Booking Successfully Updated" };
    } catch (error) {
      return { Status: "Fail", Data: error.message };
    }
  };

  //  DELETE BOOKING
  deleteBooking = async (id) => {
    try {
      const db = await dbConfig();
      const bookingCollection = db.collection("booking");

      const result = await bookingCollection.deleteOne({
        _id: parseInt(id),
      });

      if (result.deletedCount === 0) {
        return { Status: "Fail", Data: "Booking not found" };
      }

      return { Status: "OK", Data: "Booking Successfully Deleted" };
    } catch (error) {
      return { Status: "Fail", Data: error.message };
    }
  };
}

module.exports = new manageBooking();
