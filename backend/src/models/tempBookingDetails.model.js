const dbPromise = require("../lib/db.js");

const TempBookingDetailsModule = {
    createTableTempBookingDetails: async () => {
       try {
           const db = await dbPromise;
           await db.query(
               `CREATE TABLE IF NOT EXISTS temp_Booking_Details (
                   tripType VARCHAR(50),
                   pickupLocation VARCHAR(255),
                   dropLocation VARCHAR(255),
                   pickupDate VARCHAR(255),
                   returnDate VARCHAR(255),
                   pickupTime VARCHAR(255),
                   tripHour VARCHAR(255),
                   createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
               )`
           );
           console.log("temp_Booking_Details table created or already exists.");
       } catch (error) {
           console.error("Error creating temp_Booking_Details table:", error);
       }
   },


    insertTempBookingDetails: async (details) => {  
        try {
            const db = await dbPromise;
            const { tripType, pickupLocation, dropLocation, pickupDate, returnDate, pickupTime, tripHour } = details;
            const [result] = await db.query(
                `INSERT INTO temp_Booking_Details (tripType, pickupLocation, dropLocation, pickupDate, returnDate, pickupTime, tripHour) 
                 VALUES (?, ?, ?, ?, ?, ?, ?)`,
                [tripType, pickupLocation, dropLocation, pickupDate, returnDate, pickupTime, tripHour]
            );
            return result.insertId;
        } catch (error) {
            console.error("Error inserting temp booking details:", error);
        }
   },

    getTempBookingDetails: async () => {
    try {
        const db = await dbPromise;
        const [rows] = await db.query(
            `SELECT * FROM temp_Booking_Details ORDER BY createdAt DESC LIMIT 1`
        );
        return rows[0];
    } catch (error) {
        console.error("Error fetching temp booking details:", error);
    }
},


    deleteAll: async () => {
        try {
            const db = await dbPromise;
            await db.query(`DELETE FROM temp_booking_details`)
        } catch (error) {
            console.error("Error deleting temp booking details:", error);
        }
   }
}

module.exports = TempBookingDetailsModule;