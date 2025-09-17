// src/App.js
import { Routes, Route } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'
import Register from "./pages/Registration";
import Login from "./pages/Login";
import { MainLayout } from "./layout/MainLayout";
import { Home } from "./pages/Home";
import { MyBookings } from "./pages/MyBookings";
import { Profile } from "./pages/Profile";
import { Admin } from "./pages/Admin";
import { BookingPage } from "./pages/BookingPage";
import { Checkout } from "./pages/Checkout";
import { BookingConfirmation } from "./pages/BookingConfirmation";
import { ViewTicket } from "./pages/ViewTicket";
import { RequireAuth } from "./middleware/RequireAuth";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <>
      <ToastContainer />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route element={<RequireAuth><MainLayout /></RequireAuth>}>
          <Route path="/home" element={<Home />} />
          <Route path="/bookings" element={<MyBookings />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/bookingpage/:id" element={<BookingPage />} />
          <Route path="/checkout/:id" element={<Checkout />} />
          <Route path="/booking-confirmation" element={<BookingConfirmation />} />
          <Route path="/view-ticket" element={<ViewTicket />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
