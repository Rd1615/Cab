const dbPromis = require("../lib/db.js");

const driverModule = {
  createTableDriver: async () => {
    try {
      const db = await dbPromis;
      await db.query(`
        CREATE TABLE IF NOT EXISTS driver (
          id INT AUTO_INCREMENT PRIMARY KEY,
          fullName VARCHAR(255) NOT NULL,
          mobile VARCHAR(20) UNIQUE NOT NULL,
          email VARCHAR(255) UNIQUE,
          city VARCHAR(255),
          state VARCHAR(150),
          isActive BOOLEAN DEFAULT TRUE,
          isBlocked BOOLEAN DEFAULT FALSE,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
      `);

      console.log("✅ Driver Table created successfully.");
    } catch (error) {
      console.error("❌ Failed to create driver table:", error.message);
    }
  },

  

};

module.exports = driverModule;
