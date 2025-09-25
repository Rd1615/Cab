import { useEffect } from "react";
import { Routes, Route, BrowserRouter, Navigate } from "react-router-dom";
import { Loader } from "lucide-react";
import { Toaster } from "react-hot-toast";
import { useAuthStore } from "./store/useAuthStore";
import { useThemeStore } from "./store/useThemeStore";

// Pages Dashboard (Admin)
import LoginPage from "./pages/LoginPage";
import SignUpPage from "./pages/SignUpPage";
import Dashboard from "./pages/Admin/Dashboard";
import Profile from "./pages/Admin/Profile";
import CancelBooking from "./pages/Admin/Cancel";
import PaymentHistory from "./pages/Admin/Payments";
import AddCarRoute from "./pages/Admin/CarRoutes";
import SettingsPage from "./pages/Admin/setting";
import Drivers from "./pages/Admin/Drivers";
import Faq from "./pages/Admin/FAQ";
import AddPrice from "./pages/Admin/AddPrice";
import AllOrder from "./pages/Admin/Bookings/AllOrder";
import OneWayBooking from "./pages/Admin/Bookings/OneWayBooking";
import RoundTripBooking from "./pages/Admin/Bookings/RoundTrip";
import AirportBookings from "./pages/Admin/Bookings/AirportBookings";
import HourlyBooking from "./pages/Admin/Bookings/HourlyBooking";
import AddCar from "./pages/Admin/AddCar";

// User Panel
import RideEaseLanding from "./pages/User/Home";
import ForgotPassword from "./pages/forgot-password";
import Booking from "./pages/User/Booking";
import CarSearchResult from "./pages/User/CarSearchResult";
import Payment from "./pages/User/Payment";
import CabCheckoutPage from "./pages/User/CheckOut";
import PaymentComplete from "./pages/User/paymentCompletepage";
import CabReceiptPage from "./pages/User/receipt";

// Layouts
import Home from "./layout/Home";
import LayoutDriver from "./layout/layoutDriver";
import NotFound from "./pages/NotFound";

// Driver Panel
import DriverDashboard from "./pages/Driver/Dashboard";
import DriverProfile from "./pages/Driver/DriverProfile";
import DriverAddCar from "./pages/Driver/addCar";
import DriverTrip from "./pages/Driver/DriverTrip";
import DriverEarnings from "./pages/Driver/DriverEarnings";
import DocumentUploadPage from "./components/driver/DocumentUpload";

// 🔒 Route Guards
const Protected = ({ authUser, children }) =>
  authUser ? children : <Navigate to="/login" replace />;

const AdminOnly = ({ authUser, children }) =>
  authUser?.role === "admin" ? children : <Navigate to="/login" replace />;

const DriverOnly = ({ authUser, children }) =>
  authUser?.role === "driver" ? children : <Navigate to="/login" replace />;

const RoleRedirect = ({ authUser }) => {
  if (!authUser) return <Navigate to="/login" replace />;
  if (authUser.role === "admin") return <Navigate to="/admin/dashboard" replace />;
  if (authUser.role === "driver") return <Navigate to="/driver/dashboard" replace />;
  if (authUser.role === "user") return <Navigate to="/" replace />;
  return <Navigate to="/login" replace />;
};

function App() {
  const { authUser, loading, checkAuth } = useAuthStore();
  const { theme } = useThemeStore();

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    checkAuth();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-base-100">
        <Loader className="size-10 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-100 text-base-content">
      <BrowserRouter>
        <Routes>
          {/* 🌍 Public Routes (Guests can see these) */}
          <Route path="/" element={<RideEaseLanding />} />
          <Route path="/car-search-result" element={<CarSearchResult />} />
          <Route path="/verification" element={<DocumentUploadPage/> } />

          {/* Auth Pages */}
          <Route
            path="/login"
            element={!authUser ? <LoginPage /> : <RoleRedirect authUser={authUser} />}
          />
          <Route
            path="/signup"
            element={!authUser ? <SignUpPage /> : <RoleRedirect authUser={authUser} />}
          />
          <Route
            path="/forgot-password"
            element={!authUser ? <ForgotPassword /> : <RoleRedirect authUser={authUser} />}
          />

          {/* 👤 User Protected Routes */}
          <Route
            path="/checkout"
            element={
              <Protected authUser={authUser}>
                <CabCheckoutPage />
              </Protected>
            }
          />
          <Route
            path="/payment"
            element={
              <Protected authUser={authUser}>
                <Payment />
              </Protected>
            }
          />
          <Route
            path="/payment-complete"
            element={
              <Protected authUser={authUser}>
                <PaymentComplete />
              </Protected>
            }
          />
          <Route
            path="/cab-receipt"
            element={
              <Protected authUser={authUser}>
                <CabReceiptPage />
              </Protected>
            }
          />
          <Route
            path="/mybooking"
            element={
              <Protected authUser={authUser}>
                <Booking />
              </Protected>
            }
          />

          {/* 🛠 Admin Routes */}
          <Route
            path="/admin"
            element={
              <AdminOnly authUser={authUser}>
                <Home />
              </AdminOnly>
            }
          >
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="profile" element={<Profile />} />
            <Route path="cancel-booking" element={<CancelBooking />} />
            <Route path="payment-history" element={<PaymentHistory />} />
            <Route path="add-car-route" element={<AddCarRoute />} />
            <Route path="settings" element={<SettingsPage />} />
            <Route path="drivers" element={<Drivers />} />
            <Route path="faq" element={<Faq />} />
            <Route path="add-price" element={<AddPrice />} />
            <Route path="add-car" element={<AddCar />} />

            {/* Booking Sub-Routes */}
            <Route path="bookings/all" element={<AllOrder />} />
            <Route path="bookings/one-way" element={<OneWayBooking />} />
            <Route path="bookings/round-trip" element={<RoundTripBooking />} />
            <Route path="bookings/airport-bookings" element={<AirportBookings />} />
            <Route path="bookings/hourly-booking" element={<HourlyBooking />} />
          </Route>

          {/* 🚗 Driver Routes */}
          <Route
            path="/driver"
            element={
              <DriverOnly authUser={authUser}>
                <LayoutDriver />
              </DriverOnly>
            }
          >
            <Route path="dashboard" element={<DriverDashboard />} />
            <Route path="profile" element={<DriverProfile />} />
            <Route path="add-car" element={<DriverAddCar />} />
            <Route path="trips" element={<DriverTrip />} />
            <Route path="earnings" element={<DriverEarnings />} />
          </Route>

          {/* 404 fallback */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
      <Toaster />
    </div>
  );
}

export default App;
