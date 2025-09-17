import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { BiSolidPlaneAlt, BiTrip } from "react-icons/bi";
import { FaPlane } from "react-icons/fa";

export const MyBookings = () => {
    const [upcomingBookings, setUpcomingBookings] = useState([]);
    const [pastBookings, setPastBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    const id = JSON.parse(localStorage.getItem('userInfo')).user.id;

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                const res = await axios.get(`http://localhost:4000/api/getUserBookings/${id}`);
                if (res.data.success) {
                    const today = new Date();
                    const upcoming = [];
                    const past = [];

                    res.data.bookings.forEach((booking) => {
                        const bookingDate = new Date(booking.dateTime);
                        const formattedBooking = {
                            id: booking._id,
                            route: { from: booking.source, to: booking.destination },
                            date: bookingDate.toLocaleDateString(),
                            time: `${bookingDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} (${booking.journeyDuration})`,
                            seats: booking.bookedSeats.join(", "),
                            status: bookingDate >= today ? 'upcoming' : 'completed'
                        };

                        if (bookingDate >= today) {
                            upcoming.push(formattedBooking);
                        } else {
                            past.push(formattedBooking);
                        }
                    });

                    setUpcomingBookings(upcoming);
                    setPastBookings(past);
                }
            } catch (error) {
                console.error("Error fetching bookings:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchBookings();
    }, [id]);

    if (loading) {
        return <div className="text-center mt-5">Loading your bookings...</div>;
    }

    return (
        <div className="dashboard-container">
            <div className="container">

                {/* Upcoming Bookings Section */}
                <section className="mb-5">
                    <h2 className="section-title">Upcoming Bookings</h2>
                    <div className="row">
                        {upcomingBookings.length > 0 ? (
                            upcomingBookings.map((booking) => (
                                <div className="col-md-6 mb-4" key={booking.id}>
                                    <div className="booking-card h-100">
                                        <div className="card-header d-flex justify-content-between align-items-center">
                                            <span className="booking-id">Booking ID: {booking.id}</span>
                                            <div className="flight-icon"><FaPlane color='#2563EB' size={20} /></div>
                                        </div>

                                        <div className="card-body">
                                            <div className="status-badge upcoming">Upcoming</div>
                                            <div className="route-info">
                                                <div className="route-display">
                                                    <BiTrip />
                                                    <span className="location">{booking.route.from}</span>
                                                    <span className="arrow">→</span>
                                                    <span className="location">{booking.route.to}</span>
                                                </div>
                                            </div>
                                            <div className="booking-details">
                                                <div className="detail-item">
                                                    <span className="detail-icon">📅</span>
                                                    <span>{booking.date}</span>
                                                </div>
                                                <div className="detail-item">
                                                    <span className="detail-icon">🕐</span>
                                                    <span>{booking.time}</span>
                                                </div>
                                                <div className="detail-item">
                                                    <span>Seats: {booking.seats}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="card-footer">
                                            <div className="flight-button">
                                                <span className="flight-icon-small"><BiSolidPlaneAlt color='#2563EB' size={30} /></span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p>No upcoming bookings found.</p>
                        )}
                    </div>
                </section>

                {/* Past Bookings Section */}
                <section>
                    <h2 className="section-title">Past Bookings</h2>
                    <div className="row">
                        {pastBookings.length > 0 ? (
                            pastBookings.map((booking) => (
                                <div className="col-md-6 mb-4" key={booking.id}>
                                    <div className="booking-card h-100">
                                        <div className="card-header d-flex justify-content-between align-items-center">
                                            <span className="booking-id">Booking ID: {booking.id}</span>
                                            <div className="flight-icon"><FaPlane color='#2563EB' size={20} /></div>
                                        </div>

                                        <div className="card-body">
                                            <div className="status-badge completed">Completed</div>
                                            <div className="route-info">
                                                <div className="route-display">
                                                    <BiTrip />
                                                    <span className="location">{booking.route.from}</span>
                                                    <span className="arrow">→</span>
                                                    <span className="location">{booking.route.to}</span>
                                                </div>
                                            </div>
                                            <div className="booking-details">
                                                <div className="detail-item">
                                                    <span className="detail-icon">📅</span>
                                                    <span>{booking.date}</span>
                                                </div>
                                                <div className="detail-item">
                                                    <span className="detail-icon">🕐</span>
                                                    <span>{booking.time}</span>
                                                </div>
                                                <div className="detail-item">
                                                    <span>Seats: {booking.seats}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="card-footer">
                                            <div className="flight-button">
                                                <span className="flight-icon-small"><BiSolidPlaneAlt color='#2563EB' size={30} /></span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p>No past bookings found.</p>
                        )}
                    </div>
                </section>

            </div>
        </div>
    );
};
