// src/components/Footer.js
import { Container, Row, Col } from "react-bootstrap";
import { FaFacebookF, FaLinkedinIn, FaInstagram, FaTwitter } from "react-icons/fa";

const Footer = () => {
    return (
        <footer className="footer bg-white pt-5 pb-3 mt-5 border-top">
            <Container>
                <Row>
                    <Col md={4}>
                        <h6 className="fw-bold">Company</h6>
                        <ul className="list-unstyled">
                            <li>About Us</li>
                            <li>Careers</li>
                            <li>Contact</li>
                        </ul>
                    </Col>
                    <Col md={4}>
                        <h6 className="fw-bold">Resources</h6>
                        <ul className="list-unstyled">
                            <li>Help Center</li>
                            <li>Safety</li>
                            <li>Guidelines</li>
                        </ul>
                    </Col>
                    <Col md={4}>
                        <h6 className="fw-bold">Legal</h6>
                        <ul className="list-unstyled">
                            <li>Privacy Policy</li>
                            <li>Terms of Service</li>
                        </ul>
                    </Col>
                </Row>
                <Row className="mt-4 align-items-center">
                    <Col md={6}>
                        <small className="text-muted">
                            © 2024 TravelPro. All rights reserved.
                        </small>
                    </Col>
                    <Col md={6} className="text-md-end">
                        <FaFacebookF className="me-3 text-muted" />
                        <FaLinkedinIn className="me-3 text-muted" />
                        <FaInstagram className="me-3 text-muted" />
                        <FaTwitter className="text-muted" />
                    </Col>
                </Row>
            </Container>
        </footer>
    );
};

export default Footer;