import React,{useState} from "react";
import {
  BarChart,
  Bar,
  XAxis,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import DocumentUploadForm from "../../components/driver/DocumentUpload";

export default function DriverAnalyticsDashboard() {

  const [isVerified, setIsVerified] = useState(false);
  const barData = [
    { day: "Mon", value: 20 },
    { day: "Tue", value: 35 },
    { day: "Wed", value: 28 },
    { day: "Thu", value: 40 },
    { day: "Fri", value: 30 },
  ];

  const lineData = [
    { day: "Mon", value: 20 },
    { day: "Tue", value: 25 },
    { day: "Wed", value: 30 },
    { day: "Thu", value: 22 },
    { day: "Fri", value: 35 },
  ];

  const pieData = [
    { name: "Day", value: 9 },
    { name: "Night", value: 6 },
  ];
  const COLORS = ["#4F46E5", "#F97316"];

  const rideRequests = [
    {
      id: 1,
      pickup: "Times Square",
      drop: "Central Park",
      distance: 5.2, // in km
      price: 120, // in ₹
      time: 12, // in minutes
    },
  ];

  return (
    <div className="p-6  ">
      {/* Ride Requests */}
      <div className="bg-white p-5 rounded-xl shadow mb-8">
        <h3 className="font-semibold mb-3 text-lg text-gray-800">
          Ride Requests
        </h3>
        {rideRequests?.length > 0 ? (
          <div
            className="space-y-3 max-h-44 overflow-y-auto pr-2 
             scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100"
          >
            {rideRequests.map((req) => (
              <div
                key={req.id}
                className="flex flex-col sm:flex-row sm:items-center sm:justify-between 
                 gap-3 p-3 bg-white rounded-xl border border-gray-200 
                 shadow-sm hover:shadow-md transition"
              >
                {/* Ride Info */}
                <div className="flex-1">
                  <p className="text-sm font-semibold text-gray-800">
                    Pickup:{" "}
                    <span className="text-indigo-600">{req.pickup}</span>
                  </p>
                  <p className="text-sm text-gray-600">
                    Drop: <span className="text-orange-500">{req.drop}</span>
                  </p>

                  {/* Distance, Price, Time with labels */}
                  <div className="flex flex-wrap gap-2 mt-1">
                    <span className="px-2 py-0.5 text-xs font-medium text-gray-700 bg-gray-100 rounded-full">
                      Distance:{" "}
                      <span className="font-semibold">{req.distance} km</span>
                    </span>
                    <span className="px-2 py-0.5 text-xs font-medium text-green-700 bg-green-100 rounded-full">
                      Price: <span className="font-semibold">₹{req.price}</span>
                    </span>
                    <span className="px-2 py-0.5 text-xs font-medium text-blue-700 bg-blue-100 rounded-full">
                      Time:{" "}
                      <span className="font-semibold">{req.time} mins</span>
                    </span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-2 sm:gap-3">
                  <button
                    className="px-4 py-2 bg-green-500 text-white text-sm font-medium rounded-lg 
                           hover:bg-green-600 shadow transition w-full sm:w-auto"
                  >
                    Accept
                  </button>
                  <button
                    className="px-4 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-lg 
                           hover:bg-red-500 hover:text-white shadow transition w-full sm:w-auto"
                  >
                    Decline
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-8 text-gray-400">
            <p className="text-sm">No ride requests right now </p>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-1 gap-6 mb-8">
        {/* Map spans 2 columns */}
        <div className="bg-white p-5 rounded-xl shadow flex flex-col items-center justify-center text-gray-500 lg:col-span-2">
          <h3 className="font-semibold mb-2">Active Ride Zones</h3>
          <div className="w-full h-72 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden">
            <iframe
              title="Map"
              className="w-full h-full border-0 rounded-2xl"
              src="https://www.openstreetmap.org/export/embed.html?bbox=77.5946%2C12.9716%2C77.5946%2C12.9716&layer=mapnik"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {/* Total Trips */}
        <div className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition">
          <h3 className="text-gray-500 text-sm">Total Trips</h3>
          <p className="text-2xl font-bold mt-1">99</p>
          <span className="text-xs text-red-500">▼ 3.4% this week</span>
          <div className="h-20 mt-3">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData}>
                <Bar dataKey="value" fill="#4F46E5" radius={[4, 4, 0, 0]} />
                <XAxis dataKey="day" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Distance Driven */}
        <div className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition">
          <h3 className="text-gray-500 text-sm">Distance Driven</h3>
          <p className="text-2xl font-bold mt-1">1407 km</p>
          <div className="h-20 mt-3">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData}>
                <Bar dataKey="value" fill="#F97316" radius={[4, 4, 0, 0]} />
                <XAxis dataKey="day" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Driving Hours */}
        <div className="bg-white p-5 rounded-xl shadow flex flex-col items-center hover:shadow-lg transition">
          <h3 className="text-gray-500 text-sm">Driving Hours</h3>
          <p className="text-2xl font-bold mt-1">14h 56m</p>
          <PieChart width={120} height={120}>
            <Pie
              data={pieData}
              cx={60}
              cy={60}
              innerRadius={30}
              outerRadius={50}
              dataKey="value"
            >
              {pieData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index]} />
              ))}
            </Pie>
          </PieChart>
        </div>

        {/* On-time Delivery */}
        <div className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition">
          <h3 className="text-gray-500 text-sm">On-time Delivery Rate</h3>
          <p className="text-2xl font-bold mt-1">47%</p>
          <div className="h-20 mt-3">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={lineData}>
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#4F46E5"
                  strokeWidth={2}
                />
                <XAxis dataKey="day" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      {/* Overlay - Document Upload */}
      {!isVerified && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-50">
          <DocumentUploadForm onVerified={() => setIsVerified(true)} />
        </div>
      )}
    </div>
  );
}
