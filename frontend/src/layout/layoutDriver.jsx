import { useState } from "react";
import {
  Bell,
  Car,
  DollarSign,
  MapPin,
  Menu,
  User,
  LogOut,
  X,
  LayoutDashboard,
} from "lucide-react";
import { Link, Outlet } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";
import DriverUser from "../img/Driver-user.svg";

export default function LayoutDriver() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState("dashboard"); // track selected menu
  const { logout } = useAuthStore();

  // function to handle selection
  const handleSelect = (menu) => {
    setActiveMenu(menu);
  };

  // helper to get classes based on selection with smooth transition
  const getLinkClass = (menu) =>
    activeMenu === menu
      ? "flex items-center w-full px-4 py-2 rounded-lg bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow transition-all duration-300"
      : "flex items-center w-full px-4 py-2 rounded-lg hover:bg-gray-100 text-gray-700 transition-all duration-300";

  return (
    <div className="h-screen bg-gray-100 flex">
      {/* Sidebar Overlay (mobile) */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-40 z-30 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-white shadow-lg p-6 flex flex-col z-40 transform transition-transform duration-300
        ${isSidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}
      >
        {/* Close button (mobile only) */}
        <button
          className="absolute top-4 right-4 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        >
          <X className="w-6 h-6 text-gray-700" />
        </button>

        {/* Profile Section */}
        <div className="flex items-center space-x-3 mb-8 mt-6 md:mt-0">
          <img
            src={DriverUser}
            alt="Driver"
            className="w-14 h-14 rounded-full border-2 border-orange-500"
          />
          <div>
            <h2 className="font-semibold text-gray-800">Smith Davis</h2>
            <p className="text-sm text-gray-500 flex items-center">
              <span className="text-orange-500 mr-1">★</span> 4.9
            </p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-2">
          <Link
            to="dashboard"
            onClick={() => handleSelect("dashboard")}
            className={getLinkClass("dashboard")}
          >
            <LayoutDashboard className="mr-2 w-5 h-5" /> Dashboard
          </Link>

          <Link
            to="profile"
            onClick={() => handleSelect("profile")}
            className={getLinkClass("profile")}
          >
            <User className="mr-2 w-5 h-5" /> Profile
          </Link>

          <Link
            to="add-car"
            onClick={() => handleSelect("add-car")}
            className={getLinkClass("add-car")}
          >
            <Car className="mr-2 w-5 h-5" /> Vehicles
          </Link>

          <Link
            to="trips"
            onClick={() => handleSelect("trips")}
            className={getLinkClass("trips")}
          >
            <MapPin className="mr-2 w-5 h-5" /> Trips
          </Link>

          <Link
            to="earnings"
            onClick={() => handleSelect("earnings")}
            className={getLinkClass("earnings")}
          >
            <DollarSign className="mr-2 w-5 h-5" /> Earnings
          </Link>
        </nav>

        {/* Logout */}
        <button
          onClick={() => logout()}
          className="flex items-center w-full px-4 py-2 rounded-lg hover:bg-red-50 text-red-600 mt-auto transition-all duration-300"
        >
          <LogOut className="mr-2 w-5 h-5" /> Logout
        </button>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Topbar */}
        <header className="fixed top-0 left-0 right-0 h-16 flex items-center justify-between bg-white shadow px-6 z-30 md:pl-64">
          <button
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-all duration-300"
            onClick={() => setIsSidebarOpen(true)}
          >
            <Menu />
          </button>
          <h1 className="text-xl font-bold text-gray-800">Driver Panel</h1>
          <div className="flex items-center space-x-4">
            <Bell className="w-6 h-6 text-gray-600" />
          </div>
        </header>

        {/* Scrollable Outlet Area */}
        <main className="flex-1 overflow-y-auto pt-16 md:pl-64 transition-all duration-300">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
