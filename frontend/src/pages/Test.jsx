import React, { useState } from 'react';
import { FaUsers } from "react-icons/fa6";
import { GoClockFill } from "react-icons/go";
import { IoPinSharp } from "react-icons/io5";
import { MdDelete } from "react-icons/md";
import { FaPenToSquare } from "react-icons/fa6";
import { FaQrcode } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';

export const Admin = () => {
    const navigate = useNavigate()

    useEffect(() => {
        if (JSON.parse(localStorage.getItem('userInfo')).user.role !== "admin") {
            navigate('/home')
        }
    })

    const [trips, setTrips] = useState([
        {
            id: 'T001',
            route: 'London to Paris',
            departure: '06:00 AM',
            arrival: '04:00 PM',
            price: 70.00,
            totalSeats: 50
        },
        {
            id: 'T002',
            route: 'Berlin to Munich',
            departure: '08:30 AM',
            arrival: '03:00 PM',
            price: 120.00,
            totalSeats: 50
        },
        {
            id: 'T003',
            route: 'Rome to Florence',
            departure: '10:00 AM',
            arrival: '01:00 PM',
            price: 45.00,
            totalSeats: 60
        }
    ]);

    const [bookings, setBookings] = useState([
        {
            id: 'B1001',
            user: 'Alice Smith',
            tripRoute: 'London to Paris',
            date: '2024-07-26',
            seats: 'A1, A2',
            status: 'Confirmed',
            qrVerified: true
        },
        {
            id: 'B1002',
            user: 'Bob Johnson',
            tripRoute: 'Rome to Florence',
            date: '2024-07-24',
            seats: 'C5',
            status: 'Pending',
            qrVerified: false
        },
        {
            id: 'B1003',
            user: 'Charlie Brown',
            tripRoute: 'Berlin to Munich',
            date: '2024-07-30',
            seats: 'F13, F14, F15',
            status: 'Confirmed',
            qrVerified: true
        }
    ]);

    const [showModal, setShowModal] = useState(false);
    const [newTrip, setNewTrip] = useState({
        route: '',
        departure: '',
        arrival: '',
        price: '',
        totalSeats: ''
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setNewTrip(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleAddTrip = () => {
        if (!newTrip.route || !newTrip.departure || !newTrip.arrival || !newTrip.price || !newTrip.totalSeats) {
            alert('Please fill in all fields');
            return;
        }

        const tripId = `T${String(trips.length + 1).padStart(3, '0')}`;
        const trip = {
            id: tripId,
            route: newTrip.route,
            departure: newTrip.departure,
            arrival: newTrip.arrival,
            price: parseFloat(newTrip.price),
            totalSeats: parseInt(newTrip.totalSeats)
        };
        setTrips([...trips, trip]);
        setNewTrip({
            route: '',
            departure: '',
            arrival: '',
            price: '',
            totalSeats: ''
        });
        setShowModal(false);
    };

    const handleDeleteTrip = (tripId) => {
        setTrips(trips.filter(trip => trip.id !== tripId));
    };

    const handleDeleteBooking = (bookingId) => {
        setBookings(bookings.filter(booking => booking.id !== bookingId));
    };

    const toggleQRVerification = (bookingId) => {
        setBookings(bookings.map(booking =>
            booking.id === bookingId
                ? { ...booking, qrVerified: !booking.qrVerified }
                : booking
        ));
    };

    const totalBookings = bookings.length;
    const upcomingDepartures = trips.length;

    return (
        <div className="admin-dashboard">
            <div className="container-fluid">
                <h1 className="dashboard-title">Admin Dashboard</h1>

                {/* Stats Overview */}
                <h2 className="section-title">Admin Overview</h2>
                <div className="row mb-4">
                    <div className="col-md-4">
                        <div className="stats-card">
                            <div className="stat-icon icon-blue"><IoPinSharp /></div>
                            <div className='stat'>
                                <div className="stat-number">{trips.length}</div>
                                <div className="stat-label">Total Trips</div>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="stats-card">
                            <div className="stat-icon icon-green"><FaUsers /></div>
                            <div className='stat'>
                                <div className="stat-number">{totalBookings}</div>
                                <div className="stat-label">Total Bookings</div>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="stats-card">
                            <div className="stat-icon icon-yellow"><GoClockFill /></div>
                            <div className="stat">
                                <div className="stat-number">{upcomingDepartures}</div>
                                <div className="py-1 p-md-0 stat-label">Upcoming Departures</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Trip Management */}
                <div className="management-section">
                    <div className="section-header d-flex justify-content-between align-items-center">
                        <h2 className="section-title mb-0">Trip Management</h2>
                        <div>
                            <button className="btn btn-outline-custom me-2">All Trips</button>
                            <button
                                className="btn btn-primary-custom"
                                onClick={() => setShowModal(true)}
                            >
                                + Add New Trip
                            </button>
                        </div>
                    </div>

                    <div className="table-responsive">
                        <table className="table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Route</th>
                                    <th>Departure</th>
                                    <th>Arrival</th>
                                    <th>Price</th>
                                    <th>Total Seats</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {trips.map(trip => (
                                    <tr key={trip.id}>
                                        <td>{trip.id}</td>
                                        <td>{trip.route}</td>
                                        <td>{trip.departure}</td>
                                        <td>{trip.arrival}</td>
                                        <td>${trip.price.toFixed(2)}</td>
                                        <td>{trip.totalSeats}</td>
                                        <td>
                                            <button className="action-btn edit-btn" title="Edit">
                                                <FaPenToSquare />
                                            </button>
                                            <button
                                                className="action-btn delete-btn"
                                                title="Delete"
                                                onClick={() => handleDeleteTrip(trip.id)}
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
                        <div>
                            <button className="btn btn-primary-custom me-2">All Bookings</button>
                            <button className="btn btn-outline-custom"><FaQrcode /> Verify QR</button>
                        </div>
                    </div>

                    <div className="table-responsive">
                        <table className="table">
                            <thead>
                                <tr>
                                    <th>Booking ID</th>
                                    <th>User</th>
                                    <th>Trip Route</th>
                                    <th>Date</th>
                                    <th>Seats</th>
                                    <th>Status</th>
                                    <th>QR Verified</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {bookings.map(booking => (
                                    <tr key={booking.id}>
                                        <td>{booking.id}</td>
                                        <td>{booking.user}</td>
                                        <td>{booking.tripRoute}</td>
                                        <td>{booking.date}</td>
                                        <td>{booking.seats}</td>
                                        <td>
                                            <span className={`status-badge ${booking.status === 'Confirmed' ? 'status-confirmed' : 'status-pending'}`}>
                                                {booking.status}
                                            </span>
                                        </td>
                                        <td>
                                            <button
                                                className={`action-btn ${booking.qrVerified ? 'qr-verified' : 'qr-not-verified'}`}
                                                onClick={() => toggleQRVerification(booking.id)}
                                                title={booking.qrVerified ? 'QR Verified' : 'QR Not Verified'}
                                            >
                                                {booking.qrVerified ? '✅' : '⭕'}
                                            </button>
                                        </td>
                                        <td>
                                            <button className="action-btn edit-btn" title="Edit">
                                                <FaPenToSquare />
                                            </button>
                                            <button
                                                className="action-btn delete-btn"
                                                title="Delete"
                                                onClick={() => handleDeleteBooking(booking.id)}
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
            </div>


        </div>
    );
};