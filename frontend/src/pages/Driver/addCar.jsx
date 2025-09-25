import { useState, useEffect } from "react";
import { Plus, Trash2, Edit, X } from "lucide-react";
import { useCarStore } from "../../store/useCarStore";
import { useAuthStore } from "../../store/useAuthStore";

export default function DriverCarsPage() {
  const { carList,getcarByDriverId, getAllCar,driverCars, addNewCar, updateCar, deleteCar, carStatusChange } = useCarStore();
  const {authUser} = useAuthStore();

  
  const driver_id = authUser.id;
  const [form, setForm] = useState({
    brand: "",
    model: "",
    type: "",
    year: "",
    plate: "",
    status: "Active",
    price_per_km: "",
    capacity: "",
  });


  const [editingCar, setEditingCar] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Load cars from backend
  useEffect(() => {
    getcarByDriverId();
  }, [getcarByDriverId]);

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    if (editingCar) {
      await updateCar({ ...form, id: editingCar.id });
    } else {
      // ✅ No need to pass driver_id, store handles it
      await addNewCar({ car: form });
    }

    resetForm();
  } catch (error) {
    console.error("Car submission failed:", error);
  }
};


  const handleEdit = (car) => {
    setEditingCar(car);
    setForm(car);
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    await deleteCar(id);
  };

  const resetForm = () => {
    setForm({
      brand: "",
      model: "",
      type: "",
      year: "",
      plate: "",
      status: "Active",
      price_per_km: "",
      capacity: "",
    });
    setEditingCar(null);
    setIsModalOpen(false);
  };

  return (
    <div className="p-4 sm:p-6">
      {/* Header */}
      <div className="flex flex-wrap justify-between items-center mb-6 gap-2">
        <h1 className="text-2xl font-bold text-gray-800">My Vehicles</h1>
       {driverCars.length === 0 && (
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 transition w-full sm:w-auto justify-center"
        >
          <Plus size={18} /> Add Car
        </button>
      )}
      </div>

      {/* Cars List Responsive */}
      <div className="rounded-lg border">
        {/* Desktop / Tablet View */}
        <div className="hidden sm:block overflow-x-auto">
          <table className="min-w-full border-collapse">
            <thead className="text-gray-700 text-sm bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left">Car</th>
                <th className="px-6 py-3 text-left">Type</th>
                <th className="px-6 py-3 text-left">Year</th>
                <th className="px-6 py-3 text-left">Plate</th>
                <th className="px-6 py-3 text-left">Price/km</th>
                <th className="px-6 py-3 text-left">Capacity</th>
                <th className="px-6 py-3 text-left">Status</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="text-sm text-gray-700 divide-y">
              {driverCars.map((car) => (
                <tr key={car.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-semibold">
                    {car.brand} {car.model}
                  </td>
                  <td className="px-6 py-4">{car.type}</td>
                  <td className="px-6 py-4">{car.year}</td>
                  <td className="px-6 py-4 font-mono text-gray-600">
                    {car.plate}
                  </td>
                  <td className="px-6 py-4">₹{car.price_per_km}</td>
                  <td className="px-6 py-4">{car.capacity} seats</td>
                  <td className="px-6 py-4">
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        className="sr-only peer"
                        checked={car.status === "Active"}
                        onChange={() => carStatusChange(car.id)}
                      />
                      <div className="w-12 h-6 bg-gray-300 rounded-full peer-checked:bg-green-500 transition-colors duration-300"></div>
                      <div className="absolute left-0.5 top-0.5 w-5 h-5 bg-white rounded-full shadow-md transition-all duration-300 peer-checked:translate-x-6"></div>
                    </label>
                  </td>
                  <td className="px-6 py-4 flex justify-end gap-2">
                    <button
                      onClick={() => handleEdit(car)}
                      className="p-2 text-yellow-500 hover:bg-yellow-50 rounded-lg"
                    >
                      <Edit size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete(car.id)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile View (Cards) */}
        <div className="sm:hidden divide-y">
          {driverCars.map((car) => (
            <div key={car.id} className="p-4 space-y-2">
              <div className="font-semibold text-gray-800">
                {car.brand} {car.model}
              </div>
              <p className="text-sm text-gray-600">Type: {car.type}</p>
              <p className="text-sm text-gray-600">Year: {car.year}</p>
              <p className="text-sm text-gray-600">Plate: {car.plate}</p>
              <p className="text-sm text-gray-600">
                Price/km: ₹{car.price_per_km}
              </p>
              <p className="text-sm text-gray-600">
                Capacity: {car.capacity} seats
              </p>
              <div className="flex items-center justify-between pt-2">
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    className="sr-only peer"
                    checked={car.status === "Active"}
                    onChange={() => carStatusChange(car.id)}
                  />
                  <div className="w-12 h-6 bg-gray-300 rounded-full peer-checked:bg-green-500 transition-colors duration-300"></div>
                  <div className="absolute left-0.5 top-0.5 w-5 h-5 bg-white rounded-full shadow-md transition-all duration-300 peer-checked:translate-x-6"></div>
                </label>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(car)}
                    className="p-2 text-yellow-500 hover:bg-yellow-50 rounded-lg"
                  >
                    <Edit size={16} />
                  </button>
                  <button
                    onClick={() => handleDelete(car.id)}
                    className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal for Add/Edit Car */}
      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/50 backdrop-blur-sm p-2">
          <div className="bg-white rounded-xl shadow-xl w-full sm:max-w-lg p-4 sm:p-6 relative max-h-[90vh] overflow-y-auto">
            {/* Close Button */}
            <button
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
              onClick={resetForm}
            >
              <X size={20} />
            </button>

            {/* Title */}
            <h2 className="text-lg sm:text-xl font-bold mb-4">
              {editingCar ? "Edit Vehicle" : "Add Vehicle"}
            </h2>

            {/* Form */}
            <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4">
              {/* Brand */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Brand
                </label>
                <input
                  type="text"
                  placeholder="Brand"
                  className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-400 outline-none"
                  value={form.brand}
                  onChange={(e) => setForm({ ...form, brand: e.target.value })}
                  required
                />
              </div>

              {/* Model */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Model
                </label>
                <input
                  type="text"
                  placeholder="Model"
                  className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-400 outline-none"
                  value={form.model}
                  onChange={(e) => setForm({ ...form, model: e.target.value })}
                  required
                />
              </div>

              {/* Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Vehicle Type
                </label>
                <select
                  className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-400 outline-none"
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                  required
                >
                  <option value="">Select Type</option>
                  <option value="Sedan">Sedan</option>
                  <option value="SUV">SUV</option>
                  <option value="Hatchback">Hatchback</option>
                  <option value="Van">Van</option>
                  <option value="Luxury">Luxury</option>
                </select>
              </div>

              {/* Year */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Year
                </label>
                <input
                  type="text"
                  placeholder="Year"
                  className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-400 outline-none"
                  value={form.year}
                  onChange={(e) => setForm({ ...form, year: e.target.value })}
                  required
                />
              </div>

              {/* Plate */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  License Plate
                </label>
                <input
                  type="text"
                  placeholder="License Plate"
                  className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-400 outline-none"
                  value={form.plate}
                  onChange={(e) => setForm({ ...form, plate: e.target.value })}
                  required
                />
              </div>

              {/* Price per KM */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Price per KM (₹)
                </label>
                <input
                  type="number"
                  placeholder="Price per KM"
                  className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-400 outline-none"
                  value={form.price_per_km}
                  onChange={(e) =>
                    setForm({ ...form, price_per_km: e.target.value })
                  }
                  required
                />
              </div>

              {/* Capacity */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Capacity
                </label>
                <input
                  type="number"
                  placeholder="Capacity"
                  className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-400 outline-none"
                  value={form.capacity}
                  onChange={(e) =>
                    setForm({ ...form, capacity: e.target.value })
                  }
                  required
                />
              </div>

              {/* Status Dropdown */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Status
                </label>
                <select
                  className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-400 outline-none"
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                >
                  <option>Active</option>
                  <option>Inactive</option>
                </select>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="mt-2 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition w-full"
              >
                {editingCar ? "Update Car" : "Add Car"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
