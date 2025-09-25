const carListmodel = require('../models/carList.model');


// Create a new car
exports.createNewCar = async (req, res) => {
  // ✅ driver_id can come from params OR body
  const { driver_id,brand, model, type, year, plate, price_per_km, capacity } = req.body;

  try {
    // ✅ Validation
    if (!driver_id) {
      console.error("❌ Missing field: driver_id",console.log(driver_id));
      return res.status(400).json({ message: "Driver ID is required" });
    } else if (!brand) {
      console.error("❌ Missing field: brand");
      return res.status(400).json({ message: "Brand is required" });
    } else if (!model) {
      console.error("❌ Missing field: model");
      return res.status(400).json({ message: "Model is required" });
    } else if (!type) {
      console.error("❌ Missing field: type");
      return res.status(400).json({ message: "Type is required" });
    } else if (!plate) {
      console.error("❌ Missing field: plate");
      return res.status(400).json({ message: "Plate is required" });
    } else if (!price_per_km) {
      console.error("❌ Missing field: price_per_km");
      return res.status(400).json({ message: "Price per KM is required" });
    } else if (!capacity) {
      console.error("❌ Missing field: capacity");
      return res.status(400).json({ message: "Capacity is required" });
    }

    // ✅ Insert into DB
    const id = await carListmodel.addCar({
      driver_id,
      brand,
      model,
      type,
      year,
      plate,
      price_per_km,
      capacity,
    });

    return res.status(201).json({ message: "Car added successfully", id });
  } catch (error) {
    console.error("❌ create car controller error:", error.message);
    return res.status(500).json({ message: "Internal server error" });
  }
};


// Get all cars
exports.getCarListData = async (req, res) => {
  try {
    const result = await carListmodel.fetchAllCars();
    return res.status(200).json(result);
  } catch (error) {
    console.error("get CarList controller error:", error.message);
    return res.status(500).json({ message: "Internal server error" });
  }
};

exports.getcarByDriverId = async (req,res) => {
  const {driver_id} = req.body;
  try {
    const result = await carListmodel.carByDriverId(driver_id);
    return res.status(200).json(result);
  } catch (error) {
    console.error("getcarByDriverId controller error:", error.message);
    return res.status(500).json({ message: "Internal server error" });
  }
}

// Update car info
exports.updateCarInfo = async (req, res) => {
  const { id, brand, model, type, year, plate, price_per_km, capacity, status } = req.body;
  try {
    if (!id || !brand || !model || !type || !plate || !price_per_km || !capacity) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const result = await carListmodel.updateCarDetails({
      id, brand, model, type, year, plate, price_per_km, capacity, status
    });

    return res.status(200).json({ message: "Car updated successfully", result });
  } catch (error) {
    console.error("update CarList controller error:", error.message);
    return res.status(500).json({ message: "Internal server error" });
  }
};

// Delete car by ID
exports.deleteCarById = async (req, res) => {
  const { id } = req.body;
  try {
    if (!id) {
      return res.status(400).json({ message: "Car id is required" });
    }
    const result = await carListmodel.removeCar(id);
    return res.status(200).json(result);
  } catch (error) {
    console.error("delete car controller error:", error.message);
    return res.status(500).json({ message: "Internal server error" });
  }
};

// Toggle car status
exports.changeCarStatus = async (req, res) => {
  const { id } = req.body;
  try {
    if (!id) {
      return res.status(400).json({ message: "ID is required" });
    }
    const updated = await carListmodel.toggleCarStatus(id);

    if (!updated) {
      return res.status(404).json({ message: "Car not found" });
    }

    return res.status(200).json({ message: "Car status toggled successfully" });
  } catch (error) {
    console.error("update car Status controller error:", error.message);
    return res.status(500).json({ message: "Internal server error" });
  }
};
