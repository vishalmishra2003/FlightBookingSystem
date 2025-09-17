import React, { useEffect, useState } from "react";
import { FaMapMarkerAlt } from "react-icons/fa";
import { Link } from "react-router-dom";
import axios from "axios";

export const Home = () => {
    const [trips, setTrips] = useState([]);
    const [filteredTrips, setFilteredTrips] = useState([]);

    const [from, setFrom] = useState("");
    const [to, setTo] = useState("");
    const [date, setDate] = useState("");

    useEffect(() => {
        const fetchTickets = async () => {
            try {
                const { data } = await axios.get(`${import.meta.env.VITE_API_URL}/tickets`);

                const tripsWithImages = data.map((item, index) => ({
                    ...item,
                    image: `https://picsum.photos/seed/${item._id || index}/600/400`,
                }));

                setTrips(tripsWithImages);
                setFilteredTrips(tripsWithImages); // initial load
            } catch (error) {
                console.error("Error fetching trips:", error);
            }
        };

        fetchTickets();
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();

        let results = trips;

        if (from.trim()) {
            results = results.filter((trip) =>
                trip.source.toLowerCase().includes(from.toLowerCase())
            );
        }

        if (to.trim()) {
            results = results.filter((trip) =>
                trip.destination.toLowerCase().includes(to.toLowerCase())
            );
        }

        if (date) {
            results = results.filter(
                (trip) =>
                    new Date(trip.dateTime).toISOString().split("T")[0] === date
            );
        }

        setFilteredTrips(results);
    };

    return (
        <div className="main-content">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-content">
                    <h2 className="hero-title">Find Your Next Journey</h2>
                    <p className="hero-subtext">
                        Discover available trips and book your seats with ease.
                    </p>
                    <form className="search-form" onSubmit={handleSearch}>
                        <div className="form-group">
                            <label className="form-label">From</label>
                            <div className="input-wrapper">
                                <input
                                    type="text"
                                    placeholder="Departure Location"
                                    className="form-input"
                                    value={from}
                                    onChange={(e) => setFrom(e.target.value)}
                                />
                                <FaMapMarkerAlt className="input-icon" />
                            </div>
                        </div>
                        <div className="form-group">
                            <label className="form-label">To</label>
                            <div className="input-wrapper">
                                <input
                                    type="text"
                                    placeholder="Arrival Location"
                                    className="form-input"
                                    value={to}
                                    onChange={(e) => setTo(e.target.value)}
                                />
                                <FaMapMarkerAlt className="input-icon" />
                            </div>
                        </div>
                        <div className="form-group">
                            <label className="form-label">Date</label>
                            <div className="input-wrapper">
                                <input
                                    type="date"
                                    className="form-input"
                                    value={date}
                                    onChange={(e) => setDate(e.target.value)}
                                    style={{
                                        marginRight: "15px",
                                        border: "1px solid #E5E7EB",
                                        borderRadius: "8px",
                                    }}
                                />
                            </div>
                        </div>
                        <button type="submit" className="search-btn">
                            Search Trips
                        </button>
                    </form>
                </div>
            </section>

            {/* Available Trips Section */}
            <section className="available-trips">
                <div className="container available-trips-inner">
                    <h3 className="available-trips-title">Available Trips</h3>
                    <p className="available-trips-desc">
                        Browse available trips for your selected dates. Use filters
                        to refine by destination type, price range, or amenities.
                    </p>
                </div>
            </section>

            {/* Card Grid Section */}
            <section className="card-grid-section">
                <div className="container card-grid">
                    {filteredTrips.length === 0 ? (
                        <p>No trips found</p>
                    ) : (
                        filteredTrips.map((item) => (
                            <article key={item._id} className="card">
                                <div className="card-image">
                                    <img src={item.image} alt={item.flightNumber} />
                                </div>
                                <div className="card-body">
                                    <h3 className="card-title">
                                        {item.source} → {item.destination}
                                    </h3>
                                    <p className="card-duration">⏱ {item.journeyDuration}</p>
                                    <p className="card-seats">
                                        👥 {item.noOfSeats - item.bookedSeats.length} seats available
                                    </p>
                                    <p className="card-date">
                                        📅 {new Date(item.dateTime).toDateString()}
                                    </p>
                                    <div className="card-row">
                                        <div className="card-price">${item.price}</div>
                                        <Link
                                            to={`/bookingpage/${item._id}`}
                                            className="card-btn"
                                        >
                                            Book Now
                                        </Link>
                                    </div>
                                </div>
                            </article>
                        ))
                    )}
                </div>
            </section>
        </div>
    );
};
