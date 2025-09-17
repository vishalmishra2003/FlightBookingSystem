import React, { useState } from "react";
import { Container, Row, Col, Card, Form, Button } from "react-bootstrap";
import { FaPlane, FaCalendarAlt, FaClock, FaUserFriends } from "react-icons/fa";
import { useNavigate, useLocation, useParams } from "react-router-dom";
import { GiDuration } from "react-icons/gi";
import { toast } from "react-toastify";
import axios from "axios";


export const Checkout = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { id } = useParams();
    const ticketId = id;

    const { ticketData, selectedSeats } = location.state || {};

    if (!ticketData || !selectedSeats) {
        return <p>No booking details found. Please go back and select your seats.</p>;
    }

    // Format date and time
    const dateObj = new Date(ticketData.dateTime);
    const formattedDate = dateObj.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
    });
    const formattedTime = dateObj.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
    });

    // Booking summary (dynamic)
    const bookingSummary = {
        route: `${ticketData.source} → ${ticketData.destination}`,
        date: formattedDate,
        time: formattedTime,
        transport: "Flight",
        seats: selectedSeats,
        fare: ticketData.price * selectedSeats.length,
        flightNumber: ticketData.flightNumber,
        journeyDuration: ticketData.journeyDuration,
    };

    // Form state
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
    });

    // Handle input change
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    // Basic validation (ignore card fields, just check user info)
    const validateForm = () => {
        const { name, email, phone } = formData;
        if (!name || !email || !phone) {
            toast.error("Please fill in your name, email, and phone number.");
            return false;
        }
        return true;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        try {
            const userId = JSON.parse(localStorage.getItem("userInfo")).user.id;
            if (!userId) {
                toast.error("User not logged in. Please login first.");
                return;
            }

            const payload = {
                ticketId: ticketId,
                userId: userId,
                bookedSeats: selectedSeats,
            };

            const res = await axios.post(`${import.meta.env.VITE_API_URL}/bookTicket`, payload);

            if (res.status === 200 || res.status === 201) {
                toast.success("Booking successful!");
                navigate("/booking-confirmation", { state: { bookingSummary } });
            } else {
                toast.error("Booking failed. Please try again.");
            }
        } catch (err) {
            console.error("Booking error:", err);
            toast.error(err.response?.data?.message || "Something went wrong while booking.");
        }
    };

    return (
        <Container className="my-5 payment-sec">
            <h2 className="mb-4">Checkout & Payment</h2>
            <Row>
                {/* Left Section - Form */}
                <Col md={7}>
                    <Card className="mb-4 shadow-sm p-4">
                        <h5>Your Information</h5>
                        <p className="text-muted">Please provide your contact details for this booking</p>
                        <Form>
                            <Form.Group className="mb-3">
                                <Form.Label>Full Name</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="name"
                                    placeholder="Your Name"
                                    value={formData.name}
                                    onChange={handleChange}
                                />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Email Address</Form.Label>
                                <Form.Control
                                    type="email"
                                    name="email"
                                    placeholder="Your Email Address"
                                    value={formData.email}
                                    onChange={handleChange}
                                />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Phone Number</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="phone"
                                    placeholder="Your Phone Number"
                                    value={formData.phone}
                                    onChange={handleChange}
                                />
                            </Form.Group>
                        </Form>
                    </Card>

                    {/* Payment Method */}
                    <Card className="shadow-sm p-4">
                        <h5 className="mb-3">Payment Method</h5>
                        <Form>
                            <Form.Check
                                type="radio"
                                label="Credit or Debit Card"
                                name="paymentMethod"
                                value="card"
                                checked={formData.paymentMethod === "card"}
                                onChange={handleChange}
                                className={`mb-2 ${formData.paymentMethod === "card" ? "active" : "card-inactive"}`}
                            />
                            <Form.Check
                                type="radio"
                                label="Digital Wallet (e.g., PayPal, Apple Pay)"
                                name="paymentMethod"
                                value="wallet"
                                checked={formData.paymentMethod === "wallet"}
                                onChange={handleChange}
                                className={`mb-3 ${formData.paymentMethod === "wallet" ? "active" : "wallet-inactive"}`}
                            />

                            {formData.paymentMethod === "card" && (
                                <>
                                    <Form.Group className="mb-3">
                                        <Form.Label>Card Number</Form.Label>
                                        <Form.Control
                                            type="text"
                                            name="cardNumber"
                                            placeholder="**** **** **** ****"
                                            value={formData.cardNumber}
                                            onChange={handleChange}
                                        />
                                    </Form.Group>

                                    <Form.Group className="mb-3">
                                        <Form.Label>Cardholder Name</Form.Label>
                                        <Form.Control
                                            type="text"
                                            name="cardName"
                                            placeholder="Name"
                                            value={formData.cardName}
                                            onChange={handleChange}
                                        />
                                    </Form.Group>

                                    <Row>
                                        <Col>
                                            <Form.Group className="mb-3">
                                                <Form.Label>Expiry Date</Form.Label>
                                                <Form.Control
                                                    type="text"
                                                    name="expiry"
                                                    placeholder="MM/YY"
                                                    value={formData.expiry}
                                                    onChange={handleChange}
                                                />
                                            </Form.Group>
                                        </Col>
                                        <Col>
                                            <Form.Group className="mb-3">
                                                <Form.Label>CVV</Form.Label>
                                                <Form.Control
                                                    type="password"
                                                    name="cvv"
                                                    placeholder="***"
                                                    value={formData.cvv}
                                                    onChange={handleChange}
                                                />
                                            </Form.Group>
                                        </Col>
                                    </Row>
                                </>
                            )}
                        </Form>
                    </Card>
                </Col>

                {/* Right Section - Booking Summary */}
                <Col md={5}>
                    <Card className="shadow-sm p-4">
                        <h5>Booking Summary</h5>
                        <div className="summary-box text-center my-3">
                            <FaPlane size={32} className="text-white" />
                        </div>
                        <ul className="list-unstyled">
                            <li className="booking-item">
                                <p>Flight Number:</p>
                                <span>{ticketData.flightNumber}</span>
                            </li>
                            <li className="booking-item">
                                <p>Route:</p>
                                <span>{bookingSummary.route}</span>
                            </li>
                            <li className="booking-item">
                                <p><FaCalendarAlt className="me-2 text-primary" />Date:</p>
                                <span>{bookingSummary.date}</span>
                            </li>
                            <li className="booking-item">
                                <p><FaClock className="me-2 text-primary" />Time:</p>
                                <span>{bookingSummary.time}</span>
                            </li>
                            <li className="booking-item">
                                <p><GiDuration className="me-2 text-primary" />Duration:</p>
                                <span>{ticketData.journeyDuration}</span>
                            </li>
                            <li className="booking-item">
                                <p><FaUserFriends className="me-2 text-primary" />Seats:</p>
                                <span>{bookingSummary.seats.join(", ")}</span>
                            </li>
                        </ul>
                        <hr />
                        <h5 className="mt-3 d-flex justify-content-between align-items-center">
                            Total Fare: <span className="text-primary">${bookingSummary.fare.toFixed(2)}</span>
                        </h5>
                        <Button
                            variant="primary"
                            className="w-100 mt-3"
                            onClick={handleSubmit}
                        >
                            Complete Payment
                        </Button>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};
