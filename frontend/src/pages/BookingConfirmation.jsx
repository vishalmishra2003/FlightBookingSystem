import React, { useRef } from "react";
import { Container, Card, Row, Col, Button } from "react-bootstrap";
import { FaPlane, FaDownload, FaEye } from "react-icons/fa";
import { FcCheckmark } from "react-icons/fc";
import { useNavigate, useLocation } from "react-router-dom";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export const BookingConfirmation = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const booking = location.state?.bookingSummary;

    const ticketRef = useRef();

    // Parse departure time
    const departureDateTime = new Date(`${booking.date} ${booking.time}`);

    // Calculate arrival time
    const [hours, minutes] = booking.journeyDuration
        .replace("h", "")
        .replace("min", "")
        .split(" ")
        .map((t) => parseInt(t) || 0);

    const arrivalDateTime = new Date(departureDateTime);
    arrivalDateTime.setHours(arrivalDateTime.getHours() + hours);
    arrivalDateTime.setMinutes(arrivalDateTime.getMinutes() + minutes);

    const formattedDeparture = departureDateTime.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
    });

    const formattedArrival = arrivalDateTime.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
    });

    // Download as PDF (styled ticket)
    const handleDownload = async () => {
        const element = ticketRef.current;
        const canvas = await html2canvas(element, { scale: 2 });
        const imgData = canvas.toDataURL("image/png");

        const pdf = new jsPDF("p", "mm", "a4");
        const imgProps = pdf.getImageProperties(imgData);
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

        pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
        pdf.save("ticket.pdf");
    };

    return (
        <Container className="my-5 text-center ticket-content">
            <div className="mb-4">
                <div className="success-icon"><FcCheckmark /></div>
                <h3 className="mt-3">Booking Confirmed!</h3>
                <p className="text-muted">
                    Your trip is successfully booked. Enjoy your journey!
                </p>
            </div>

            {/* Ticket Card */}
            <div ref={ticketRef}>
                <div className="ticket-header d-flex justify-content-between align-items-center p-3 bg-primary text-white rounded-top">
                    <div>
                        <h5 className="mb-0">Flight Ticket</h5>
                        <p className="mb-0">
                            Booking ID: #{Math.floor(Math.random() * 1000000)}
                        </p>
                    </div>
                    <FaPlane size={27} />
                </div>

                <Card className="shadow-sm ticket-card p-4">
                    {/* Route Section */}
                    <Row className="align-items-center mb-4">
                        <Col>
                            <h3>{booking.route.split("→")[0]}</h3>
                            <p className="fw-bold">{formattedDeparture}</p>
                        </Col>
                        <Col className="text-center">
                            <FaPlane className="text-primary fs-3" />
                            <p className="text-muted">{booking.journeyDuration}</p>
                        </Col>
                        <Col>
                            <h3>{booking.route.split("→")[1]}</h3>
                            <p className="fw-bold">{formattedArrival}</p>
                        </Col>
                    </Row>

                    {/* Details Section */}
                    <Row className="mb-4">
                        <Col md={6}>
                            <Card className="p-3 shadow-sm border-0">
                                <strong>Date</strong>
                                <p>{booking.date}</p>
                            </Card>
                        </Col>
                        <Col md={6}>
                            <Card className="p-3 shadow-sm border-0">
                                <strong>Seats</strong>
                                <p>{booking.seats.join(", ")}</p>
                            </Card>
                        </Col>
                    </Row>

                    {/* Fare */}
                    <hr />
                    <h5 className="text-end mb-4 d-flex justify-content-between align-items-center">
                        <label>Total Fare Paid: </label>
                        <span className="text-success">
                            ${booking.fare.toFixed(2)}
                        </span>
                    </h5>
                    {/* Buttons */}
                    <div className="d-flex justify-content-center gap-3 mt-4">
                        <Button variant="primary w-100" onClick={handleDownload}>
                            <FaDownload className="me-2" /> Download Ticket
                        </Button>
                        <Button
                            variant="outline-primary w-100"
                            onClick={() => navigate("/view-ticket", { state: { booking } })}
                        >
                            <FaEye className="me-2" /> View Ticket
                        </Button>
                    </div>
                </Card>
            </div>
        </Container>
    );
};
