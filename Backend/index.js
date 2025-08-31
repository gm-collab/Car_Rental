const express = require("express");
const bodyParser = require("body-parser");
const app = express();

//Admin Route Variable
const a_VehicleRoute = require("./Route/AdminRoute/CarRoute");
const a_UserRoute = require("./Route/UserRoute");
const a_bookingRout = require("./Route/BookingRout");
const a_bookingAllocation =require("./Route/BookingAllocationRoute");
const a_VehicleTariffRoute =require("./Route/VehicleTariffRoute");
const a_DriverRoute = require("./Route/DriverRoute");
// Middleware
app.use(bodyParser.json());

// Admin Routes
app.use("/admin/vehicle", a_VehicleRoute);
app.use("/admin/user", a_UserRoute );
app.use("/admin/booking",a_bookingRout);
app.use("/admin/Allocation",a_bookingAllocation);
app.use("/admin/vehicle_tariff",a_VehicleTariffRoute);
app.use("/admin/driver", a_DriverRoute);


//User Route Variable
const u_VehicleRoute = require("./Route/AdminRoute/VehicleRoute");
const u_UserRoute = require("./Route/AdminRoute/UserRoute");
const u_bookingRout = require("./Route/AdminRoute/BookingRout");
const u_bookingAllocation =require("./Route//AdminRoute//BookingAllocationRoute");
const u_VehicleTariffRoute =require("./Route/VehicleTariffRoute");
const u_DriverRoute = require("./Route/DriverRoute");

// Users Routes
app.use("/user/vehicle", u_VehicleRoute);
app.use("/user/user", u_UserRoute);
app.use("/user/booking",u_bookingRout);
app.use("/user/Allocation",u_bookingAllocation);
app.use("/user/vehicle_tariff",u_VehicleTariffRoute);
app.use("/user/driver", u_DriverRoute);
// Server
app.listen(5000, () => {
  console.log(" Server running on port 5000");
});
