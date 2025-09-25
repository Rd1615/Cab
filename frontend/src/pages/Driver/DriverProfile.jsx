import { useState, useEffect } from "react";
import {
  Star,
  Phone,
  Mail,
  Car,
  MapPin,
  Edit,
  Map,
  Clock,
  X,
} from "lucide-react";
import DriverUser from "../../img/Driver-user.svg";
import { useAuthStore } from "../../store/useAuthStore";
import { useCarStore } from "../../store/useCarStore";

export default function DriverProfilePage() {
  const { authUser,edituserById } = useAuthStore();
  const { getcarByDriverId, driverCars } = useCarStore();

  console.log("Driver Cars: -", driverCars);

  const [driver, setDriver] = useState({
    fullName: authUser.fullName,
    rating: authUser.rating,
    isActive: authUser.isActive,
    phone: authUser.phone,
    email: authUser.email,
    city: authUser.city,
    license: authUser.license,
    vehicle: "Toyota Prius - AB12CD3456",
    stats: {
      trips: 120,
      distance: "12,340 km",
      onTime: 92,
    },
  });

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    fullName: authUser.fullName,
    phone: authUser.phone,
    email: authUser.email,
    city: authUser.city,
  });

  useEffect(() => {
    const fetchCar = async () => {
      if (!authUser?.id) return;
      await getcarByDriverId(authUser.id);
    };
    fetchCar();
  }, [authUser?.id, getcarByDriverId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
  try {
    // Call the store function with updated fields
    await edituserById(
      formData.fullName,
      formData.email,
      formData.phone,
      formData.city
    );

    // Update local driver state after successful update
    setDriver((prev) => ({
      ...prev,
      fullName: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      city: formData.city,
    }));

    setIsEditing(false);
  } catch (error) {
    console.error("Failed to update profile:", error);
  }
};


  const recentTrips = [
    { id: 1, pickup: "Times Square", drop: "Central Park", fare: "$18.50", status: "Completed" },
    { id: 2, pickup: "Brooklyn", drop: "Manhattan", fare: "$25.40", status: "Completed" },
    { id: 3, pickup: "Queens", drop: "JFK Airport", fare: "$32.00", status: "Cancelled" },
  ];

  return (
    <div className="bg-gray-50 flex flex-col relative">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-amber-600 via-orange-600 to-red-500 h-44 relative rounded-b-3xl">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2">
          <img
            src={DriverUser}
            alt="Driver"
            className="w-36 h-36 rounded-full border-4 border-white shadow-xl object-cover"
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6 max-w-6xl mx-auto mt-24 w-full">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-center md:justify-between mb-10">
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-bold text-gray-800">{driver.fullName}</h2>
            <div className="flex items-center justify-center md:justify-start gap-1 text-yellow-500 mt-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={18}
                  fill={i < Math.floor(driver.rating) ? "currentColor" : "none"}
                />
              ))}
              <span className="text-gray-600 text-sm ml-2">{driver.rating}</span>
            </div>
            <span
              className={`inline-block mt-3 px-4 py-1 text-xs font-medium rounded-full ${
                driver.isActive === 1
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {driver.isActive === 1 ? "Active" : "inActive"}
            </span>
          </div>

          <button
            onClick={() => setIsEditing(true)}
            className="mt-6 md:mt-0 flex items-center gap-2 px-5 py-2 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700"
          >
            <Edit size={16} /> Edit Profile
          </button>
        </div>

        {/* Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Driver Info */}
          <div className="bg-white rounded-xl shadow p-6 space-y-3">
            <h3 className="font-semibold text-lg text-gray-800 mb-3">
              Driver Info
            </h3>
            <p className="flex items-center gap-2 text-gray-700 text-sm">
              <Phone size={18} className="text-indigo-500" /> {driver.phone}
            </p>
            <p className="flex items-center gap-2 text-gray-700 text-sm">
              <Mail size={18} className="text-indigo-500" /> {driver.email}
            </p>
            <p className="flex items-center gap-2 text-gray-700 text-sm">
              <MapPin size={18} className="text-indigo-500" /> {driver.city}
            </p>
            <hr />
            <p className="flex items-center gap-2 text-gray-700 text-sm">
              <Car size={18} className="text-indigo-500" />{" "}
              {driverCars.length > 0 ? driverCars[0].plate : "N/A"}
            </p>
            <p className="flex items-center gap-2 text-gray-700 text-sm">
              🪪 License: {driver.license}
            </p>
          </div>

          {/* Stats + Trips */}
          <div className="md:col-span-2 space-y-8">
            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-xl shadow text-center">
                <h4 className="text-sm text-gray-500">Trips</h4>
                <p className="text-3xl font-bold text-indigo-600">
                  {driver.stats.trips}
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow text-center">
                <h4 className="text-sm text-gray-500">Distance</h4>
                <p className="text-3xl font-bold text-orange-500">
                  {driver.stats.distance}
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow text-center">
                <h4 className="text-sm text-gray-500">On-Time</h4>
                <p className="text-3xl font-bold text-emerald-500">
                  {driver.stats.onTime}%
                </p>
                <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-emerald-500 h-2 rounded-full"
                    style={{ width: `${driver.stats.onTime}%` }}
                  ></div>
                </div>
              </div>
            </div>

            {/* Recent Trips */}
            <div className="bg-white p-6 rounded-xl shadow">
              <h3 className="font-semibold text-lg text-gray-800 mb-6">
                Recent Trips
              </h3>
              <div className="space-y-5">
                {recentTrips.map((trip) => (
                  <div
                    key={trip.id}
                    className="flex items-center gap-4 border-l-4 border-indigo-500 pl-4"
                  >
                    <div className="bg-indigo-100 p-2 rounded-full">
                      <Map size={18} className="text-indigo-600" />
                    </div>
                    <div className="flex-1">
                      <p className="text-gray-800 font-medium">
                        {trip.pickup} → {trip.drop}
                      </p>
                      <p className="text-sm text-gray-500 flex items-center gap-1">
                        <Clock size={14} /> {trip.fare}
                      </p>
                    </div>
                    <span
                      className={`text-xs font-semibold px-3 py-1 rounded-full ${
                        trip.status === "Completed"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {trip.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Centered Modal with Blur */}
      {isEditing && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-50">
          <form
            onSubmit={(e) => {
              e.preventDefault(); // prevent default form submission
              handleSave();       // call your save handler
            }}
            className="bg-white p-6 rounded-2xl shadow-lg w-full max-w-lg relative"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
            >
              <X size={20} />
            </button>

            <h3 className="text-lg font-semibold mb-4">Edit Driver Profile</h3>
            <div className="space-y-3">
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Full Name"
                className="border rounded-lg px-3 py-2 w-full"
              />
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Phone"
                className="border rounded-lg px-3 py-2 w-full"
              />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email"
                className="border rounded-lg px-3 py-2 w-full"
              />
              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder="City"
                className="border rounded-lg px-3 py-2 w-full"
              />
            </div>
            <div className="mt-5 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
              >
                Save
              </button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
}
