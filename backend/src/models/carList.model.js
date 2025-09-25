const dbPromis = require("../lib/db.js");

const carListmodel = {
  createTableCarList: async () => {
    try {
      const db = await dbPromis;
      await db.query(`
        CREATE TABLE IF NOT EXISTS cars (
          id INT AUTO_INCREMENT PRIMARY KEY,
          driver_id INT NOT NULL,
          brand VARCHAR(255) NOT NULL,
          model VARCHAR(255) NOT NULL,
          type VARCHAR(255) NOT NULL,
          year VARCHAR(255),
          plate VARCHAR(255) UNIQUE NOT NULL,
          status ENUM('Active', 'Inactive') DEFAULT 'Active',
          price_per_km DECIMAL(10,2) NOT NULL,
          capacity INT NOT NULL,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
      `);
      console.log("cars table created successfully.");
    } catch (error) {
      console.error("Failed to create cars table:", error.message);
    }
  },

  addCar: async ({
    driver_id,
    brand,
    model,
    type,
    year,
    plate,
    price_per_km,
    capacity,
  }) => {
    try {
      const db = await dbPromis;
      const [result] = await db.query(
        `INSERT INTO cars (driver_id, brand, model, type, year, plate, price_per_km, capacity) 
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [driver_id, brand, model, type, year, plate, price_per_km, capacity]
      );
      return result.insertId;
    } catch (error) {
      console.error("Failed to insert car:", error.message);
    }
  },

  fetchAllCars: async () => {
    try {
      const db = await dbPromis;
      const [result] = await db.query(`SELECT * FROM cars`);
      return result;
    } catch (error) {
      console.error("Failed to fetch cars:", error.message);
    }
  },

 carByDriverId: async (driver_id) => {
  try {
    const db = await dbPromis;
    const [rows] = await db.query(
      `SELECT * FROM cars WHERE driver_id = ?`,
      [driver_id]
    );
    return rows;
  } catch (error) {
    console.error("Failed to fetch cars by driver_id:", error.message);
    throw error;
  }
},


  updateCarDetails: async ({
    id,
    brand,
    model,
    type,
    year,
    plate,
    price_per_km,
    capacity,
    status,
  }) => {
    try {
      const db = await dbPromis;
      const [result] = await db.query(
        `UPDATE cars 
         SET brand = ?, model = ?, type = ?, year = ?, plate = ?, price_per_km = ?, capacity = ?, status = ? 
         WHERE id = ?`,
        [brand, model, type, year, plate, price_per_km, capacity, status, id]
      );
      return result.affectedRows;
    } catch (error) {
      console.error("Failed to update car:", error.message);
    }
  },

  removeCar: async (id) => {
    try {
      const db = await dbPromis;
      const [result] = await db.query(`DELETE FROM cars WHERE id = ?`, [id]);
      return result.affectedRows;
    } catch (error) {
      console.error("Failed to delete car:", error.message);
      throw error;
    }
  },

  toggleCarStatus: async (id) => {
    try {
      const db = await dbPromis;
      const [result] = await db.query(
        `UPDATE cars 
         SET status = CASE WHEN status = 'Active' THEN 'Inactive' ELSE 'Active' END 
         WHERE id = ?`,
        [id]
      );
      return result.affectedRows;
    } catch (error) {
      console.error("Failed to toggle car status:", error.message);
    }
  },
};

module.exports = carListmodel;
