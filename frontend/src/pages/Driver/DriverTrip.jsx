import { useState } from "react";
import { MapPin, DollarSign, Clock, CheckCircle2, XCircle, Loader2 } from "lucide-react";

export default function DriverTripsPage() {
  const [trips] = useState([
    {
      id: "TRP-1001",
      pickup: "Times Square, NYC",
      drop: "Central Park, NYC",
      date: "2025-09-01 14:30",
      fare: 25,
      status: "Completed",
    },
    {
      id: "TRP-1002",
      pickup: "Broadway, NYC",
      drop: "Wall Street, NYC",
      date: "2025-09-05 10:00",
      fare: 18,
      status: "Ongoing",
    },
    {
      id: "TRP-1003",
      pickup: "5th Avenue, NYC",
      drop: "JFK Airport, NYC",
      date: "2025-09-07 07:45",
      fare: 45,
      status: "Cancelled",
    },
  ]);

  const getStatusBadge = (status) => {
    switch (status) {
      case "Completed":
        return (
          <span className="flex items-center gap-1 text-green-600 bg-green-100 px-3 py-1 rounded-full text-xs font-medium">
            <CheckCircle2 size={14} /> Completed
          </span>
        );
      case "Ongoing":
        return (
          <span className="flex items-center gap-1 text-blue-600 bg-blue-100 px-3 py-1 rounded-full text-xs font-medium">
            <Loader2 size={14} className="animate-spin" /> Ongoing
          </span>
        );
      case "Cancelled":
        return (
          <span className="flex items-center gap-1 text-red-600 bg-red-100 px-3 py-1 rounded-full text-xs font-medium">
            <XCircle size={14} /> Cancelled
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="p-6 ">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
         My Trips
        </h1>
      </div>

      {/* Trip List */}
      <div className="space-y-4">
        {trips.map((trip) => (
          <div
            key={trip.id}
            className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition"
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              {/* Trip Info */}
              <div className="flex-1">
                <p className="text-xs text-gray-400 font-medium">{trip.id}</p>

                {/* Pickup & Drop */}
                <div className="mt-2 flex flex-col gap-2">
                  <div className="flex items-center gap-2 text-gray-700">
                    <MapPin className="w-4 h-4 text-green-500" />
                    <span>{trip.pickup}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-700">
                    <MapPin className="w-4 h-4 text-red-500" />
                    <span>{trip.drop}</span>
                  </div>
                </div>
              </div>

              {/* Date, Fare & Status */}
              <div className="flex flex-col md:items-end gap-2">
                <p className="text-sm text-gray-500">{trip.date}</p>
                <p className="flex items-center gap-1 font-semibold text-indigo-600">
                  <DollarSign className="w-4 h-4" /> {trip.fare}
                </p>
                {getStatusBadge(trip.status)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
