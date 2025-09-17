import React, { useState, useEffect } from "react";
import { FaUsers, FaQrcode, FaPenToSquare } from "react-icons/fa6";
import { GoClockFill } from "react-icons/go";
import { IoPinSharp } from "react-icons/io5";
import { MdDelete } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export const Admin = () => {
    const navigate = useNavigate();

    useEffect(() => {
        if (JSON.parse(localStorage.getItem("userInfo")).user.role !== "admin") {
            navigate("/home");
        }
    }, [navigate]);

    // States
    const [stats, setStats] = useState({ tripCount: 0, totalBookings: 0, upcomingDepartures: 0 });
    const [trips, setTrips] = useState([]);
    const [bookings, setBookings] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [newTrip, setNewTrip] = useState({
        flightNumber: "",
        source: "",
        destination: "",
        dateTime: "",
        journeyDuration: "",
        noOfSeats: "",
        price: "",
    });

    // Fetch data
    useEffect(() => {
        fetchStats();
        fetchTrips();
        fetchBookings();
    }, []);

    const fetchStats = async () => {
        const res = await axios.get(`${import.meta.env.VITE_API_URL}/getDashboardStats`);
        setStats(res.data);
    };

    const fetchTrips = async () => {
        const res = await axios.get(`${import.meta.env.VITE_API_URL}/tickets`);
        setTrips(res.data);
    };

    const fetchBookings = async () => {
        const res = await axios.get(`${import.meta.env.VITE_API_URL}/users`);
        setBookings(res.data);
    };

    // Add Trip
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setNewTrip((prev) => ({ ...prev, [name]: value }));
    };

    const handleAddTrip = async () => {
        try {
            await axios.post("http://localhost:4000/api/tickets", newTrip);
            fetchTrips();
            fetchStats();
            setNewTrip({
                flightNumber: "",
                source: "",
                destination: "",
                dateTime: "",
                journeyDuration: "",
                noOfSeats: "",
                price: "",
            });
            setShowModal(false);
        } catch (err) {
            console.error(err);
            alert("Failed to add trip");
        }
    };

    // Delete Trip
    const handleDeleteTrip = async (tripId) => {
        try {
            await axios.delete(`http://localhost:4000/api/tickets/${tripId}`);
            fetchTrips();
            fetchStats();
        } catch (err) {
            console.error(err);
            alert("Failed to delete trip");
        }
    };

    // Toggle QR Verification (local only)
    const toggleQRVerification = (bookingId) => {
        setBookings((prev) =>
            prev.map((booking) =>
                booking._id === bookingId ? { ...booking, qrVerified: !booking.qrVerified } : booking
            )
        );
    };

    return (
        <div className="admin-dashboard container-fluid">
            <h1 className="dashboard-title">Admin Dashboard</h1>

            {/* Stats Overview */}
            <h2 className="section-title">Admin Overview</h2>
            <div className="row mb-4">
                <div className="col-md-4">
                    <div className="stats-card">
                        <div className="stat-icon icon-blue">
                            <IoPinSharp />
                        </div>
                        <div className="stat">
                            <div className="stat-number">{stats.tripCount}</div>
                            <div className="stat-label">Total Trips</div>
                        </div>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="stats-card">
                        <div className="stat-icon icon-green">
                            <FaUsers />
                        </div>
                        <div className="stat">
                            <div className="stat-number">{stats.totalBookings}</div>
                            <div className="stat-label">Total Bookings</div>
                        </div>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="stats-card">
                        <div className="stat-icon icon-yellow">
                            <GoClockFill />
                        </div>
                        <div className="stat">
                            <div className="stat-number">{stats.upcomingDepartures}</div>
                            <div className="stat-label">Upcoming Departures</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Trip Management */}
            <div className="management-section">
                <div className="section-header d-flex justify-content-between align-items-center">
                    <h2 className="section-title mb-0">Trip Management</h2>
                    <button className="btn btn-primary-custom" onClick={() => setShowModal(true)}>
                        + Add New Trip
                    </button>
                </div>

                <div className="table-responsive">
                    <table className="table">
                        <thead>
                            <tr>
                                <th>Flight</th>
                                <th>Route</th>
                                <th>Date/Time</th>
                                <th>Duration</th>
                                <th>Seats</th>
                                <th>Price</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {trips.map((trip) => (
                                <tr key={trip._id}>
                                    <td>{trip.flightNumber}</td>
                                    <td>
                                        {trip.source} → {trip.destination}
                                    </td>
                                    <td>{new Date(trip.dateTime).toLocaleString()}</td>
                                    <td>{trip.journeyDuration}</td>
                                    <td>{trip.noOfSeats}</td>
                                    <td>${trip.price}</td>
                                    <td>
                                        <button
                                            className="action-btn delete-btn"
                                            onClick={() => handleDeleteTrip(trip._id)}
                                        >
                                            <MdDelete />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Booking Management */}
            <div className="management-section">
                <div className="section-header d-flex justify-content-between align-items-center">
                    <h2 className="section-title mb-0">Booking Management</h2>
                </div>

                <div className="table-responsive">
                    <table className="table">
                        <thead>
                            <tr>
                                <th>Booking ID</th>
                                <th>User</th>
                                <th>Route</th>
                                <th>Email</th>
                                <th>Flight</th>
                                <th>Seats</th>
                                <th>Date</th>
                                <th>Status</th>
                                <th>QR Verified</th>
                            </tr>
                        </thead>
                        <tbody>
                            {bookings.map((booking) =>
                                booking.ticketsBooked &&
                                booking.ticketsBooked.map((ticket, index) => (
                                    <tr key={`${booking._id}-${index}`}>
                                        <td>{ticket._id}</td>
                                        <td>{booking.fullName}</td>
                                        <td>
                                            {ticket.source} to {ticket.destination}
                                        </td>
                                        <td>{booking.email}</td>
                                        <td>{ticket.flightNumber}</td>
                                        <td>{Array.isArray(ticket.bookedSeats) ? ticket.bookedSeats.join(", ") : ""}</td>
                                        <td>{new Date(ticket.dateTime).toLocaleString()}</td>
                                        <td>{ticket.status}</td>
                                        <td>
                                            <button
                                                className={`action-btn ${booking.qrVerified ? "qr-verified" : "qr-not-verified"}`}
                                                onClick={() => toggleQRVerification(booking._id)}
                                            >
                                                {booking.qrVerified ? "✅" : "⭕"}
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Add Trip Modal */}
            {showModal && (
                <div className="modal show d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
                    <div className="modal-dialog modal-lg">
                        <div className="modal-content rounded-4 shadow">
                            <div className="modal-header border-0">
                                <h5 className="modal-title fw-bold">Trip Details</h5>
                                <button
                                    type="button"
                                    className="btn-close"
                                    onClick={() => setShowModal(false)}
                                ></button>
                            </div>

                            <div className="modal-body">
                                <div className="row">
                                    {/* From */}
                                    <div className="col-md-6 mb-3">
                                        <label className="form-label">From</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            name="source"
                                            placeholder="New York"
                                            value={newTrip.source}
                                            onChange={handleInputChange}
                                            required
                                        />
                                    </div>

                                    {/* To */}
                                    <div className="col-md-6 mb-3">
                                        <label className="form-label">To</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            name="destination"
                                            placeholder="Boston"
                                            value={newTrip.destination}
                                            onChange={handleInputChange}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="row">
                                    {/* Date & Time */}
                                    <div className="col-md-6 mb-3">
                                        <label className="form-label">Date & Time</label>
                                        <input
                                            type="date"
                                            className="form-control"
                                            name="dateTime"
                                            value={newTrip.dateTime}
                                            onChange={handleInputChange}
                                            required
                                        />
                                    </div>

                                    {/* Price */}
                                    <div className="col-md-6 mb-3">
                                        <label className="form-label">Price</label>
                                        <input
                                            type="number"
                                            className="form-control"
                                            name="price"
                                            placeholder="$95"
                                            value={newTrip.price}
                                            onChange={handleInputChange}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="row">
                                    {/* Flight Number */}
                                    <div className="col-md-6 mb-3">
                                        <label className="form-label">Flight Number</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            name="flightNumber"
                                            placeholder="e.g., AI-202"
                                            value={newTrip.flightNumber}
                                            onChange={handleInputChange}
                                            required
                                        />
                                    </div>

                                    {/* Duration */}
                                    <div className="col-md-6 mb-3">
                                        <label className="form-label">Duration</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            name="journeyDuration"
                                            placeholder="4h 30min"
                                            value={newTrip.journeyDuration}
                                            onChange={handleInputChange}
                                            required
                                        />
                                    </div>
                                </div>

                                {/* Total Seats */}
                                <div className="mb-3">
                                    <label className="form-label">Total Seats</label>
                                    <input
                                        type="number"
                                        className="form-control"
                                        name="noOfSeats"
                                        placeholder="50"
                                        value={newTrip.noOfSeats}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="modal-footer border-0 d-flex justify-content-center">
                                <button
                                    type="button"
                                    className="btn btn-primary px-5"
                                    onClick={handleAddTrip}
                                >
                                    Submit
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
