// ViewTicket.jsx
import React, { useState, useRef } from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import {
    FaUser, FaCalendarAlt, FaClock, FaDoorOpen,
    FaPlane, FaBarcode, FaDownload
} from "react-icons/fa";
import { MdLocationPin, MdOutlineAirlineSeatReclineNormal } from "react-icons/md";
import { useLocation } from "react-router-dom";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import travel from "../assets/travel.svg";

export const ViewTicket = () => {
    const location = useLocation();
    const ticket = location.state.booking || {}; // Data passed from booking

    // Parse departure datetime
    const departureDateTime = new Date(`${ticket.date} ${ticket.time}`);

    // Calculate arrival time from journeyDuration
    let formattedArrival = "";
    if (ticket.journeyDuration) {
        const match = ticket.journeyDuration.match(/(\d+)h\s*(\d+)?min?/);
        const hours = match ? parseInt(match[1]) : 0;
        const minutes = match && match[2] ? parseInt(match[2]) : 0;

        const arrival = new Date(departureDateTime);
        arrival.setHours(arrival.getHours() + hours);
        arrival.setMinutes(arrival.getMinutes() + minutes);

        formattedArrival = arrival.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    }

    const formattedDeparture = departureDateTime.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
    });

    const ticketRef = useRef();
    const [show, setShow] = useState(false);

    const passengerName = JSON.parse(localStorage.getItem('userInfo')).user.fullName

    const handleDownload = async () => {
        const element = ticketRef.current;
        const canvas = await html2canvas(element, { scale: 2 });
        const imgData = canvas.toDataURL("image/png");

        const pdf = new jsPDF("p", "mm", "a4");
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

        pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
        pdf.save("ticket.pdf");

        setShow(true);
        setTimeout(() => setShow(false), 3000);
    };

    return (
        <Container className="my-4" ref={ticketRef}>
            <div className="ticket-info d-flex justify-content-between align-items-center">
                <div className="d-flex flex-column align-items-center align-items-md-start">
                    <h3>{ticket.flightNumber || "Flight N/A"}</h3>
                    <p><MdLocationPin /> {ticket.route || "Route not available"}</p>
                    {show && (
                        <div className="custom-toast">
                            <FaDownload className="toast-icon" />
                            <div>
                                <strong>Downloaded</strong>
                                <div>The ticket has been downloaded</div>
                            </div>
                        </div>
                    )}
                </div>
                <div className="d-flex flex-column align-items-center align-items-md-end">
                    <h3>${ticket.fare || 0}</h3>
                    <p><Button onClick={handleDownload}>Download</Button></p>
                </div>
            </div>

            <Row className="ticket-wrapper g-0">
                {/* Left Column - Route */}
                <Col md={2} className="d-flex flex-column justify-content-between align-items-center route-col">
                    <div className="text-center">
                        <h3>{formattedDeparture}</h3>
                        <small className="text-muted">
                            {ticket.route?.split("→")[0] || "Departure"}
                        </small>
                    </div>
                    <div className="flight-line">
                        <FaPlane className="plane-icon" />
                    </div>
                    <div className="text-center">
                        <h3>{formattedArrival}</h3>
                        <small className="text-muted">
                            {ticket.route?.split("→")[1] || "Arrival"}
                        </small>
                    </div>
                </Col>

                {/* Middle Column - Passenger & Flight Info */}
                <Col md={7}>
                    <div className="ticket-upper-section d-flex justify-content-between align-items-center">
                        <div className="d-flex align-items-center">
                            <img
                                src="https://i.pravatar.cc/40"
                                alt="User"
                                className="rounded-circle me-3"
                                width="50"
                                height="50"
                            />
                            <div>
                                <h3 className="mb-0">{passengerName}</h3>
                                <small>Boarding Pass #{Math.floor(Math.random() * 100000)}</small>
                            </div>
                        </div>

                        {/* Right section */}
                        <div>
                            <small>Economy</small>
                        </div>
                    </div>
                    <Card className="p-3 passenger-card shadow-sm">
                        <Row className="mt-3">
                            <Col xs={6} sm={3} className="d-flex align-items-center">
                                <FaCalendarAlt className="me-2 text-primary custom-style" size={26} />
                                <div>
                                    <small className="d-block">Date</small>
                                    <p className="mb-0">{ticket.date}</p>
                                </div>
                            </Col>
                            <Col xs={6} sm={3} className="d-flex align-items-center">
                                <FaClock className="me-2 text-primary custom-style" size={26} />
                                <div>
                                    <small className="d-block">Departure</small>
                                    <p className="mb-0">{ticket.time}</p>
                                </div>
                            </Col>
                            <Col xs={6} sm={3} className="d-flex align-items-center">
                                <FaDoorOpen className="me-2 text-primary custom-style" size={26} />
                                <div>
                                    <small className="d-block">Gate</small>
                                    <p className="mb-0">A12</p>
                                </div>
                            </Col>
                            <Col xs={6} sm={3} className="d-flex align-items-center">
                                <MdOutlineAirlineSeatReclineNormal className="me-2 text-primary custom-style" size={26} />
                                <div>
                                    <small className="d-block">Seat</small>
                                    <p className="mb-0">{ticket.seats?.join(", ") || "N/A"}</p>
                                </div>
                            </Col>
                        </Row>

                        <Row className="mt-3 align-items-center">
                            <Col xs={6}>
                                <h5 className="mb-1">{ticket.flightNumber}</h5>
                                <small>Booking ID #{Math.floor(Math.random() * 999999)}</small>
                            </Col>
                            <Col xs={6} className="text-end">
                                <FaBarcode size={100} />
                            </Col>
                        </Row>
                    </Card>
                </Col>

                {/* Right Column - Map */}
                <Col md={3} className="d-flex justify-content-center align-items-center">
                    <Card className="text-center shadow-sm map-card" style={{ border: "1px solid #EAEAEA" }}>
                        <img
                            src={travel}
                            alt="Travel"
                            width="300"
                            className="img-fluid"
                        />
                    </Card>
                </Col>
            </Row>


            {/* Terms & Conditions */}
            <Card className="mt-4 p-4 shadow-sm">
                <h5>Terms and Conditions</h5>
                <h6 className="mt-3">Payments</h6>
                <ul>
                    <li>
                        If you are purchasing your ticket using a debit or credit card via the Website, we will process these payments via the automated secure common payment gateway which will be subject to fraud screening purposes.
                    </li>
                    <li>
                        If you do not supply the correct card billing address and/or cardholder information, your booking will not be confirmed and the overall cost may increase. We reserve the right to cancel your booking if payment is declined for any reason or if you have supplied incorrect card information. If we become aware of, or is notified of, any fraud or illegal activity associated with the payment for the booking, the booking will be cancelled and you will be liable for all costs and expenses arising from such cancellation, without prejudice to any action that may be taken against us.
                    </li>
                    <li>
                        Argo may require the card holder to provide additional payment verification upon request by either submitting an online form or visiting the nearest Argo office, or at the airport at the time of check-in. Argo reserves the right to deny boarding or to collect a guarantee payment (in cash or from another credit card) if the card originally used for the purchase cannot be presented by the cardholder at check-in or when collecting the tickets, or in the case the original payment has been withheld or disputed by the card issuing bank. Credit card details are held in a secured environment and transferred through an internationally accepted system.
                    </li>
                </ul>

                <h6 className="mt-3">Contact Us</h6>
                <p>
                    Argo Group Q.C.S.C <br />
                    Argo Tower <br />
                    P.O. Box: 22550 <br />
                    Doha, State of Qatar <br />
                    Further details at <a href="https://argo.com/help">argo.com/help</a>
                </p>
            </Card>
        </Container>
    );
};