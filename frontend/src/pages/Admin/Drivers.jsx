import { useEffect } from "react";
import { useAuthStore } from "../../store/useAuthStore";

export default function DriverList() {
  const {drivers, getDriver,blockDriver} = useAuthStore();

  useEffect(() => {
    getDriver();
  }, [getDriver]);

  
  return (
    <div className="p-4 md:p-6 font-[Poppins]">
      <h1 className="text-2xl md:text-3xl font-bold mb-6">Driver List</h1>

      {/* ✅ Mobile View (Cards) */}
      <div className="grid gap-4 md:hidden">
        {drivers.map((d) => (
          <div
            key={d.id}
            className="bg-base-100 rounded-xl shadow-md p-4 border border-base-300"
          >
            <div className="flex justify-between items-center mb-2">
              <h2 className="font-bold text-lg">{d.fullName}</h2>
              <span
                className={`px-3 py-1 rounded-full text-xs font-medium ${
                  d.isActive === 1
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {d.isActive === 1 ? "Active" : "Blocked"}
              </span>
            </div>
            <p className="text-sm text-base-content/70">
              <strong>ID:</strong> {d.id}
            </p>
            <p className="text-sm text-base-content/70">
              <strong>Mobile:</strong> {d.phone}
            </p>
            <p className="text-sm text-base-content/70">
              <strong>Email:</strong> {d.email || "—"}
            </p>
            <p className="text-sm text-base-content/70">
              <strong>City:</strong> {d.city || "—"}
            </p>
            <p className="text-sm text-base-content/70">
              <strong>State:</strong> {d.state || "—"}
            </p>

            {/* 🚀 Block button */}
            {d.isActive === 1 && (
              <button
                onClick={() => blockDriver(d.id)}
                className="btn btn-sm btn-error mt-3"
              >
                Block Driver
              </button>
            )}
          </div>
        ))}
      </div>

      {/* ✅ Desktop View (Table) */}
      <div className="hidden md:block overflow-x-auto rounded-2xl shadow-md border border-base-300 bg-base-100">
        <table className="table w-full text-sm md:text-base">
          <thead className="bg-base-200 text-base-content/70">
            <tr>
              <th>#</th>
              <th>ID</th>
              <th>Name</th>
              <th>Mobile</th>
              <th>Email</th>
              <th>City</th>
              <th>State</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {drivers.map((d, i) => (
              <tr key={d.id} className="hover:bg-base-200 transition">
                <td>{i + 1}</td>
                <td>{d.id}</td>
                <td className="font-medium">{d.fullName}</td>
                <td>{d.phone}</td>
                <td>{d.email || "—"}</td>
                <td>{d.city || "—"}</td>
                <td>{d.state || "—"}</td>
                <td>
                  <span
                    className={`px-3 py-1 rounded-full text-xs md:text-sm font-medium ${
                      d.isActive === 1
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {d.isActive === 1 ? "Active" : "inActive"}
                  </span>
                </td>
                <td>
                  <input
                    type="checkbox"
                    className="toggle toggle-error"
                    checked={d.isBlocked === 1}
                    onChange={() => blockDriver(d.id)}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
