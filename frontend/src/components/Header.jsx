import { Navbar, Nav, Container } from "react-bootstrap";
import { NavLink } from "react-router-dom";
import logo from "../assets/div.png";

const Header = () => {
    return (
        <Navbar bg="white" expand="lg" className="shadow-sm py-3">
            <Container>
                {/* Brand Logo */}
                <Navbar.Brand as={NavLink} to="/home" className="d-flex align-items-center">
                    <img src={logo} alt="Company Logo" width="36" />
                    <span className="fw-bold">Argo</span>
                </Navbar.Brand>

                <Navbar.Toggle aria-controls="navbar-nav" />
                <Navbar.Collapse id="navbar-nav" className="justify-content-center">
                    <Nav>
                        <Nav.Link
                            as={NavLink}
                            to="/home"
                            className={({ isActive }) =>
                                isActive ? "fw-semibold text-primary" : "fw-semibold text-dark"
                            }
                        >
                            Home
                        </Nav.Link>
                        <Nav.Link
                            as={NavLink}
                            to="/bookings"
                            className={({ isActive }) =>
                                isActive ? "fw-semibold text-primary" : "fw-semibold text-dark"
                            }
                        >
                            My Bookings
                        </Nav.Link>
                        <Nav.Link
                            as={NavLink}
                            to="/profile"
                            className={({ isActive }) =>
                                isActive ? "fw-semibold text-primary" : "fw-semibold text-dark"
                            }
                        >
                            Profile
                        </Nav.Link>
                        <Nav.Link
                            as={NavLink}
                            to="/admin"
                            className={({ isActive }) =>
                                isActive ? "fw-semibold text-primary" : "fw-semibold text-dark"
                            }
                        >
                            Admin
                        </Nav.Link>
                    </Nav>
                </Navbar.Collapse>

                {/* Profile Pic */}
                <div>
                    <img
                        src="https://i.pravatar.cc/40"
                        alt="User"
                        className="rounded-circle ms-3"
                        width="35"
                        height="35"
                    />
                </div>
            </Container>
        </Navbar>
    );
};

export default Header;
