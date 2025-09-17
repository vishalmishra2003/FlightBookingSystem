import React, { useEffect, useState } from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

export const BookingPage = () => {
    const [ticketData, setTicketData] = useState(null);
    const [seats, setSeats] = useState([]);
    const [selectedSeats, setSelectedSeats] = useState([]);
    const [loading, setLoading] = useState(true);

    const navigate = useNavigate();
    const { id } = useParams();

    // Generate seat IDs dynamically
    const generateSeats = (noOfSeats, bookedSeats) => {
        const seatArr = [];
        const rows = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        let seatCount = 0;

        for (let r = 0; r < rows.length && seatCount < noOfSeats; r++) {
            for (let c = 1; c <= 6 && seatCount < noOfSeats; c++) {
                const seatId = `${rows[r]}${c}`;
                seatArr.push({
                    id: seatId,
                    status: bookedSeats.includes(seatId) ? "booked" : "available",
                });
                seatCount++;
            }
        }
        return seatArr;
    };

    useEffect(() => {
        const fetchTicket = async () => {
            try {
                const res = await axios.get(`${import.meta.env.VITE_API_URL}/tickets/${id}`);
                setTicketData(res.data);

                // Generate seats from API
                const generatedSeats = generateSeats(res.data.noOfSeats, res.data.bookedSeats);
                setSeats(generatedSeats);
            } catch (error) {
                console.error("Error fetching ticket:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchTicket();
    }, [id]);

    const handleSeatClick = (id) => {
        setSeats((prevSeats) => {
            const updatedSeats = prevSeats.map((seat) => {
                if (seat.id === id && seat.status !== "booked") {
                    const newStatus = seat.status === "selected" ? "available" : "selected";
                    return { ...seat, status: newStatus };
                }
                return seat;
            });

            const updatedSelectedSeats = updatedSeats.filter(seat => seat.status === "selected").map(seat => seat.id);
            setSelectedSeats(updatedSelectedSeats);
            return updatedSeats;
        });
    };

    if (loading) {
        return <div className="text-center mt-5">Loading ticket details...</div>;
    }

    if (!ticketData) {
        return <div className="text-center mt-5 text-danger">No ticket data found.</div>;
    }

    const bookingDate = new Date(ticketData.dateTime);

    return (
        <Container className="py-4">
            {/* Trip Image */}
            <Card className="mb-4 shadow-sm">
                <Card.Img
                    variant="top"
                    src="https://picsum.photos/seed/trip/1200/400"
                    alt="Trip Banner"
                />
                <Card.Body>
                    <h5 className="fw-bold">Trip Details</h5>
                    <Row className="mt-3">
                        <Col>
                            <p className="text-muted mb-1">From</p>
                            <p>{ticketData.source}</p>
                            <p className="text-muted mb-1">Date</p>
                            <p>{bookingDate.toLocaleDateString()}</p>
                        </Col>
                        <Col className="text-end">
                            <p className="text-muted mb-1">To</p>
                            <p>{ticketData.destination}</p>
                            <p className="text-muted mb-1">Time</p>
                            <p>
                                {bookingDate.toLocaleTimeString([], {
                                    hour: "2-digit",
                                    minute: "2-digit",
                                })}{" "}
                                ({ticketData.journeyDuration})
                            </p>
                        </Col>
                    </Row>
                    <div className="text-center mt-3">
                        <p className="mb-1 text-muted">Fare per seat</p>
                        <h5 className="text-primary fw-bold">${ticketData.price}</h5>
                    </div>
                </Card.Body>
            </Card>

            {/* Seat Selection */}
            <Card className="mb-4 shadow-sm">
                <Card.Body>
                    <h5 className="fw-bold mb-3">Select Your Seat</h5>
                    <div className="seat-grid">
                        {seats.map((seat) => (
                            <button
                                key={seat.id}
                                className={`seat ${seat.status}`}
                                disabled={seat.status === "booked"}
                                onClick={() => handleSeatClick(seat.id)}
                            >
                                {seat.id}
                            </button>
                        ))}
                    </div>

                    {/* Legend */}
                    <div className="d-flex justify-content-center gap-4 mt-3">
                        <div><span className="legend available"></span> Available</div>
                        <div><span className="legend booked"></span> Booked</div>
                        <div><span className="legend selected"></span> Selected</div>
                    </div>
                </Card.Body>
            </Card>

            {/* Selected Seats */}
            <Card className="mb-4 shadow-sm">
                <Card.Body>
                    <h5 className="fw-bold mb-2">Selected Seats</h5>
                    {selectedSeats.length > 0 ? (
                        <p>{selectedSeats.join(", ")}</p>
                    ) : (
                        <p className="text-muted">No seats selected</p>
                    )}
                </Card.Body>
            </Card>

            {/* Confirm Button */}
            <Button
                variant="primary"
                size="lg"
                className="w-100"
                onClick={() => {
                    navigate(`/checkout/${id}`, { state: { ticketData, selectedSeats } });
                }}
            >
                Confirm Booking
            </Button>
        </Container>
    );
};
