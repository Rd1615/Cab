const userModule = require("../models/user.model.js");
const {generateToken}  = require("../lib/utils.js");

exports.checkAuth = async (req, res) => {
  try {
    res.status(200).json(req.user); // req.user is full user object from DB
  } catch (error) {
    console.error("CheckAuth Error:", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};

exports.signup = async (req, res) => {
  const { fullName, email, password, phone, city, role } = req.body;

  try {
    if (!fullName || !email || !password || !phone || !city || !role) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters" });
    }

    const existingUser = await userModule.getUserByEmail(email);
    if (existingUser) {
      return res.status(409).json({ message: "User already exists" });
    }

    const userId = await userModule.createUser({ fullName, email, password, phone, city, role });
    console.log("New User Created ID:", userId);

    generateToken(userId, res);

    // ✅ Get full user including role
    const user = await userModule.getUserById(userId);

    return res.status(201).json({
      message: "User registered successfully",
      user, // send back full user
    });

  } catch (error) {
    console.error("Signup error:", error.message);
    return res.status(500).json({ message: "Internal server error" });
  }
};

exports.login = async (req, res) => {
  const { email, password } = req.body;

  try {
    if (!email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const user = await userModule.getUserByEmail(email);
    if (!user) {
      return res.status(401).json({ message: "Invalid email" });
    }

    if (password !== user.password) {
      return res.status(401).json({ message: "Invalid password" });
    }

    generateToken(user.id, res);

    return res.status(200).json({
      message: "Login successful",
      user, // ✅ include full user object
    });

  } catch (error) {
    console.error("Login error:", error.message);
    return res.status(500).json({ message: "Internal server error" });
  }
};

exports.logout = (req, res) => {
  try {
    // Clear the JWT cookie by setting it to empty with maxAge 0
    res.cookie("jwt", "", {
      httpOnly: true,
      sameSite: "strict",
      secure: process.env.NODE_ENV !== "development",
      maxAge: 0,
    });

    res.status(200).json({ message: "Logged out successfully" });
  } catch (error) {
    console.log("Error in logout controller:", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};

exports.getDriver = async (req,res) => {
  try {
    const Driver = await userModule.getAllDriver()
    return res.status(200).json(Driver);
  } catch (error) {
    console.error("❌ getDriver controller error:", error.message);
    return res.status(500).json({ message: "Internal server error" });
  }
}

exports.BlockDriver = async (req, res) => {
  const { id } = req.body;

  try {
    if (!id) {
      return res.status(400).json({ message: "Driver ID is required" });
    }

    // Toggle block status
    const updated = await userModule.DriverBlock(id);

    if (!updated) {
      return res.status(404).json({ message: "Driver not found" });
    }

    // ✅ Get updated driver record
    const driver = await userModule.getUserById (id);

    if (!driver) {
      return res.status(404).json({ message: "Driver not found after update" });
    }

    const message =
      driver.isBlocked === 1
        ? "Driver blocked successfully"
        : "Driver unblocked successfully";

    return res.status(200).json({
      message,
      isBlocked: driver.isBlocked, // ✅ also include status
    });

  } catch (error) {
    console.error("BlockDriver controller error:", error.message);
    return res.status(500).json({
      message: "Internal server error while blocking driver",
    });
  }
};  

exports.updateLicense = async (req, res) => {
  const { license, id } = req.body;

  try {
    // Validate inputs
    if (!id) {
      return res.status(400).json({ message: "Driver ID is required" });
    }

    if (!license) {
      return res.status(400).json({ message: "License number is required" });
    }

    // Call model function
    const update = await userModule.addLicense(id, license);

    // Check if any row was updated
    if (update.affectedRows === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({
      message: "License updated successfully",
      license,
      id,
    });
  } catch (error) {
    console.error("updateLicense controller error:", error.message);
    return res.status(500).json({
      message: "Internal server error while adding Driving License",
    });
  }
};

exports.UpdateUser = async (req, res) => {
  const { id, fullName, email, phone, city } = req.body; // get id from body

  try {
    if (!id || !fullName || !email || !phone || !city) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const update = await userModule.editUserByID({ id, fullName, email, phone, city });

    return res.status(200).json({ message: "User updated successfully", update });
  } catch (error) {
    console.error("UpdateUser controller error:", error.message);
    return res.status(500).json({
      message: "Internal server error while updating user",
    });
  }
};



