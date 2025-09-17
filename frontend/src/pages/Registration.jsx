// src/pages/Register.js
import { Container, Row, Col, Card, Form, Button } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import InputField from "../components/InputField";
import logo from "../assets/div.png";

const Register = () => {
    const navigate = useNavigate()

    const handleRegistration = () => {
        navigate('/')
    }

    return (
        <Container className="d-flex justify-content-center align-items-center vh-100">
            <Row>
                <Col>
                    <Card className="p-4 shadow rounded">
                        <div className="text-center mb-3">
                            <img src={logo} alt="Company Logo" width="64" />
                        </div>
                        <div className="registration-head text-center">
                            <h3 className="text-center mb-4">Create Your Account </h3>
                            <p>Join us today and get started</p>
                        </div>
                        <Form>
                            <InputField
                                label="Full Name"
                                type="text"
                                placeholder="John Doe"
                            />
                            <InputField
                                label="Email"
                                type="email"
                                placeholder="john.doe@example.com"
                            />
                            <InputField
                                label="Password"
                                type="password"
                                placeholder="Choose a strong password"
                            />
                            <p className="validation-msg">Password must be at least 8 characters long.</p>
                            <InputField
                                label="Confirm Password"
                                type="password"
                                placeholder="Re-enter your password"
                            />
                            <Button type="submit" variant="primary" className="w-100 mt-2" onClick={handleRegistration}>
                                Sign Up
                            </Button>
                        </Form>
                        <p className="text-center mt-3">
                            Already have an account?{" "}
                            <Link to="/" className="text-decoration-none">Log In</Link>
                        </p>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default Register;
