const dbPromis = require("../lib/db.js");

const userModule = {
  
  createTableUsers: async () => {
    try {
      const db = await dbPromis;
      await db.query(`
        CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY, 
        fullName VARCHAR(100) NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        phone VARCHAR(20),
        city VARCHAR(150),
        role VARCHAR(255),
        License VARCHAR(255),
        isActive BOOLEAN DEFAULT TRUE,
        isBlocked BOOLEAN DEFAULT FALSE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )`);
      console.log("✅ Table created successfully.");
    } catch (error) {
      console.error("Failed to create table:", error.message);
    }
  },

  createUser: async ({ fullName, email, password, phone, city, role }) => {
    try {
      const db = await dbPromis;
      const [result] = await db.query(
        `INSERT INTO users (fullName, email, password, phone, city, role) VALUES (?, ?, ?, ?, ?, ?)`,
        [fullName, email, password, phone, city, role]
      );
      return result.insertId;
    } catch (error) {
      console.error("Failed to create user:", error.message);
    }
  },

  getAllDriver: async () => {
    try {
      const db = await dbPromis;
      const [result] = await db.query(
        `SELECT * FROM users WHERE role = "driver"`
      );
      return result; // ✅ return data to controller
    } catch (error) {
      console.error("Failed to get driver in Users Module:", error.message);
      throw error; // ✅ rethrow so controller can handle error
    }
  },

  editUserByID: async ({ id, fullName, email, phone, city }) => {
    try {
      const db = await dbPromis;
      const [rows] = await db.query(
        'UPDATE users SET fullName = ?, email = ?, phone = ?, city = ? WHERE id = ?',
        [fullName, email, phone, city, id]
      );
      return rows;
    } catch (error) {
      console.error("Failed to Edit User By ID:", error.message);
      throw error;
    }
  },

  getUserByEmail: async (email) => {
    try {
      const db = await dbPromis;
      const [rows] = await db.query(`SELECT * FROM users WHERE email = ?`, [email]);
      return rows[0];
    } catch (error) {
      console.error(" Failed to fetch user by email:", error.message);
      throw error;
    }
  },

  getUserById: async (id) => {
    try {
      const db = await dbPromis;
      const [rows] = await db.query(`SELECT * FROM users WHERE id = ?`, [id]);
      return rows[0];
    } catch (error) {
      console.error("Failed to fetch user by ID:", error.message);
      throw error;
    }
  },

  addLicense: async (id, license) => {
    try {
      const db = await dbPromis;
      const [result] = await db.query(
        `UPDATE users SET license = ? WHERE id = ?`,
        [license, id]
      );
      return result;
    } catch (error) {
      console.error("Failed to add License:", error.message);
      throw error;
    }
  },

  DriverBlock: async (id) => {
  try {
    const db = await dbPromis;
    const [result] = await db.query(
      "UPDATE users SET isBlocked = NOT isBlocked WHERE id = ? AND role = 'driver'",
      [id]
    );
    return result.affectedRows;
  } catch (error) {
    console.log("Error Block driver:", error.message);
    return 0;
  }
},
};

module.exports = userModule;
