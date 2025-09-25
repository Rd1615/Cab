import React, { useState, useEffect } from "react";
import { useAuthStore } from "../../store/useAuthStore";

export default function DocumentUploadForm({ onVerified }) {
  const { addLicense, authUser } = useAuthStore();
  const [licenseNumber, setLicenseNumber] = useState("");

  useEffect(() => {
    // ✅ If user already has license, auto-verify
    if (authUser?.license !== null) {
      onVerified();
    }
  }, [authUser, onVerified]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("License number :- ", licenseNumber);

    await addLicense({ license: licenseNumber }); // 👈 send as license

    onVerified(); // notify dashboard
  };

  // ✅ If already verified, don't show form
  if (authUser?.license !== null) {
    return (
      <div className="p-6 bg-green-100 rounded-xl text-green-700">
        ✅ License already verified
      </div>
    );
  }

  return (
    <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-lg">
      <h2 className="text-2xl font-semibold text-purple-700 mb-2">
        Verify Your License
      </h2>
      <p className="text-gray-500 text-sm mb-6">
        Please enter your Driving License number to continue.
      </p>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* License Number */}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            License Number
          </label>
          <input
            type="text"
            name="licenseNumber"
            value={licenseNumber}
            onChange={(e) => setLicenseNumber(e.target.value)}
            placeholder="Enter license number"
            required
            className="w-full border-b border-gray-300 focus:border-purple-500 bg-transparent outline-none py-2"
          />
        </div>

        <button
          type="submit"
          className="mt-4 w-full bg-purple-600 text-white px-8 py-3 rounded-full shadow-md hover:bg-purple-700 transition"
        >
          Save & Continue
        </button>
      </form>
    </div>
  );
}
