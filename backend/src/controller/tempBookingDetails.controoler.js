const TempBookingDetailsModule = require("../models/tempBookingDetails.model.js");

exports.addBookingDetails = async (req, res) => {
  const { tripType, pickupLocation, dropLocation, pickupDate, returnDate, pickupTime, tripHour } = req.body;

  try {
    if (!tripType || !pickupLocation || !dropLocation) {
      return res.status(400).json({ message: "Required fields missing" });
    }

    // 🔥 Delete all old records before inserting new one
    await TempBookingDetailsModule.deleteAll();

    // Insert the new one
    const bookingId = await TempBookingDetailsModule.insertTempBookingDetails({
      tripType,
      pickupLocation,
      dropLocation,
      pickupDate,
      returnDate,
      pickupTime,
      tripHour,
    });

    return res.status(201).json({
      message: "Booking details added successfully (replaced old one)",
      bookingId,
    });
  } catch (error) {
    console.error("Error adding booking details:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};


exports.getBookingDetails = async (req, res) => {
    try {
        const bookingDetails = await TempBookingDetailsModule.getTempBookingDetails();
        return res.status(200).json({ data: bookingDetails });
    } catch (error) {
        console.error("Error fetching booking details:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
}
