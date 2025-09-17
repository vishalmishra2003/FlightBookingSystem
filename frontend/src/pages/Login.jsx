import { useState } from "react";
import { Container, Row, Col, Card, Form, Button } from "react-bootstrap";
import { AiOutlineMail, AiOutlineLock } from "react-icons/ai";
import InputField from "../components/InputField";
import logo from "../assets/div.png";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const Login = () => {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();

        if (!email || !password) {
            toast.error("Please fill in all fields");
            return;
        }

        try {
            const { data } = await axios.post(`${import.meta.env.VITE_API_URL}/login`, { email, password, });

            localStorage.setItem("userInfo", JSON.stringify(data));

            toast.success("Login successful!");

            navigate("home");
        } catch (error) {
            toast.error(
                error.response?.data?.message || "Invalid email or password"
            );
        }
    };

    return (
        <div className="login-form">
            <Container className="d-flex justify-content-center align-items-center vh-100">
                <Row>
                    <Col>
                        <Card className="p-4 shadow rounded">
                            <div className="text-center mb-3">
                                <img src={logo} alt="Company Logo" width="64" />
                            </div>
                            <div className="form-head">
                                <h3 className="text-center mb-2">
                                    Log In to Journey Booking Platform
                                </h3>
                                <p className="text-center px-4 mx-4">
                                    Welcome back! Please enter your credentials
                                    to continue
                                </p>
                            </div>
                            <Form onSubmit={handleLogin}>
                                <InputField
                                    label="Email"
                                    type="email"
                                    placeholder="you@gmail.com"
                                    icon={AiOutlineMail}
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                                <InputField
                                    label="Password"
                                    type="password"
                                    placeholder="Enter your password"
                                    icon={AiOutlineLock}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />

                                <div className="d-flex justify-content-end">
                                    <Link
                                        to="/forgot-password"
                                        className="forgot-password"
                                    >
                                        Forgot password?
                                    </Link>
                                </div>

                                <Button
                                    type="submit"
                                    variant="primary"
                                    className="w-100 mt-2"
                                >
                                    Login
                                </Button>

                                <div className="signup-link">
                                    <p>
                                        Don't have an account?{" "}
                                        <Link to="/register">Sign Up</Link>
                                    </p>
                                </div>
                            </Form>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default Login;