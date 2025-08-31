const { dbConfig } = require("./DBConfig");

class manageUsers {
  //  CREATE: Register User with auto-increment ID
  RegisterUser = async (userData) => {
    const db = await dbConfig();
    const users = db.collection("Users");

    // Check if email already exists
    if (await users.findOne({ Email: userData.Email })) {
      return { Data: "Email already registered", Status: "Fail" };
    }

    // Get max _id using aggregation
    const maxIdResult = await users
      .aggregate([{ $group: { _id: null, maxId: { $max: "$_id" } } }])
      .toArray();

    const newId = maxIdResult.length > 0 ? maxIdResult[0].maxId + 1 : 1;

    // User object ( password saved directly as plain text)
    const newUser =[ {
      _id: newId,
      Name: userData.Name,
      Email: userData.Email,
      Password: userData.Password, // no hashing
      Phone: userData.Phone || null,
      Role: userData.Role || "user",
      Address: userData.Address || null,
      CreatedDate: new Date(),
    }];

    // Insert
    await users.insertMany(newUser);

    return {
      Data: "Registration Successful",
      UserId: newUser._id,
      Status: "OK",
    };
  };

  //  LOGIN: Authenticate User
  LoginUser = async (loginData) => {
    const db = await dbConfig();
    const users = db.collection("Users");

    // Find user by email
    const user = await users.findOne({ Email: loginData.Email });
    if (!user) {
      return { Data: "Invalid Email or Password", Status: "Fail" };
    }

    // Compare password directly
    if (user.Password !== loginData.Password) {
      return { Data: "Invalid Email or Password", Status: "Fail" };
    }

    // Success Response
    return {
      Data: "Login Successful",
      UserId: user._id,
      Name: user.Name,
      Role: user.Role,
      Status: "OK",
    };
  };

  //  READ: Get All Users
  GetAllUsers = async () => {
    const db = await dbConfig();
    const users = await db.collection("Users").find().toArray();
    return { Data: users, Status: "OK" };
  };

  //  READ: Get User By ID
  GetUserById = async (id) => {
    const db = await dbConfig();
    const user = await db.collection("Users").findOne({ _id: parseInt(id) });
    if (!user) return { Data: "User Not Found", Status: "Fail" };
    return { Data: user, Status: "OK" };
  };

  //  UPDATE: Update User
  UpdateUser = async (id, userData) => {
    const db = await dbConfig();
    const users = db.collection("Users");

    // Directly update password if provided (plain text)
    const result = await users.updateOne(
      { _id: parseInt(id) },
      { $set: userData }
    );

    if (result.modifiedCount === 0) {
      return { Data: "User Not Found or No Changes", Status: "Fail" };
    }

    return { Data: "User Updated Successfully", Status: "OK" };
  };

  //  DELETE: Delete User
  DeleteUser = async (id) => {
    const db = await dbConfig();
    const users = db.collection("Users");

    const result = await users.deleteOne({ _id: parseInt(id) });

    if (result.deletedCount === 0) {
      return { Data: "User Not Found", Status: "Fail" };
    }

    return { Data: "User Deleted Successfully", Status: "OK" };
  };
}

module.exports = new manageUsers();
