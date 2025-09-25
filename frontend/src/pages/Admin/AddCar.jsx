import React, { useState, useEffect } from "react";
import { Edit, Trash2 } from "lucide-react";
import { useCarStore } from "../../store/useCarStore";

const AddCarPage = () => {
  const { carList, getAllCar, addNewCar, updateCar, carStatusChange, deleteCar } =
    useCarStore();
  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    number: "",
    type: "",
    pricePerKm: "",
    isActive: true,
  });

  useEffect(() => {
    getAllCar();
  }, [getAllCar]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.number || !formData.type || !formData.pricePerKm) return;
    editId ? await updateCar(formData) : await addNewCar(formData);
    setFormData({ name: "", number: "", type: "", pricePerKm: "", isActive: true });
    setEditId(null);
  };

  const handleEdit = (car) => {
    setFormData({ ...car });
    setEditId(car.id);
  };

  const handleDelete = (id) => {
    deleteCar(id);
  };

  const handleStatus = (id) => {
    carStatusChange(id);
  };

  const cancelEdit = () => {
    setFormData({ name: "", number: "", type: "", pricePerKm: "", isActive: true });
    setEditId(null);
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 text-primary">Cars</h1>

      {/* Form Card */}
      <div className="card bg-base-100 shadow-lg border border-base-300 mb-8">
        <div className="card-body">
          <h2 className="card-title text-secondary">Add Car</h2>
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end"
          >
            {/* Car Name */}
            <div>
              <label className="label">
                <span className="label-text">Car Name</span>
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Swift Dzire"
                className="input input-bordered w-full"
              />
            </div>

            {/* Car Type */}
            <div>
              <label className="label">
                <span className="label-text">Car Type</span>
              </label>
              <select
                name="type"
                value={formData.type}
                onChange={handleChange}
                className="select select-bordered w-full"
              >
                <option value="">Select Type</option>
                <option value="Sedan">Sedan</option>
                <option value="Hatchback">Hatchback</option>
                <option value="SUV">SUV</option>
                <option value="MUV">MUV</option>
                <option value="Convertible">Convertible</option>
              </select>
            </div>

            {/* Car Number */}
            <div>
              <label className="label">
                <span className="label-text">Car Number</span>
              </label>
              <input
                type="text"
                name="number"
                value={formData.number}
                onChange={handleChange}
                placeholder="e.g. GJ01 AB 1234"
                className="input input-bordered w-full"
              />
            </div>

            {/* Price per KM */}
            <div>
              <label className="label">
                <span className="label-text">Price/KM</span>
              </label>
              <input
                type="number"
                name="pricePerKm"
                value={formData.pricePerKm}
                onChange={handleChange}
                placeholder="e.g. 12"
                className="input input-bordered w-full"
              />
            </div>

            {/* Submit + Cancel */}
            <div className="form-control md:col-span-1 col-span-full flex flex-col md:flex-row items-center gap-4">
              <button type="submit" className="btn btn-primary w-full md:w-auto">
                {editId ? "Update car" : "Add car"}
              </button>
              {editId && (
                <button
                  type="button"
                  onClick={cancelEdit}
                  className="btn btn-outline w-full md:w-auto"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="table table-zebra w-full border border-base-300">
          <thead className="bg-base-200">
            <tr>
              <th>#</th>
              <th>ID</th>
              <th>Car Name</th>
              <th>Car Type</th>
              <th>Car Number</th>
              <th>Price/KM</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {carList.map((car, index) => (
              <tr key={car.id}>
                <td>{index + 1}</td>
                <td>{car.id}</td>
                <td>{car.name}</td>
                <td>{car.type}</td>
                <td>{car.number}</td>
                <td>{car.pricePerKm}</td>
                <td>
                  <input
                    type="checkbox"
                    checked={!!car.isActive}
                    onChange={() => handleStatus(car.id)}
                    className="checkbox checkbox-primary"
                  />
                </td>
                <td className="flex gap-2">
                  <button
                    className="btn btn-ghost btn-xs text-info"
                    onClick={() => handleEdit(car)}
                  >
                    <Edit size={18} />
                  </button>
                  <button
                    className="btn btn-ghost btn-xs text-error"
                    onClick={() => handleDelete(car.id)}
                  >
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
            {carList.length === 0 && (
              <tr>
                <td colSpan="8" className="text-center py-4 text-base-content/60">
                  No cars added yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AddCarPage;
