
import { useState } from "react";
import axios from "axios";

function Login({ onLoginSuccess }) {
    const [isRegister, setIsRegister] = useState(false);

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            setMessage("");

            if (isRegister) {
                const response = await axios.post(
                    "http://localhost:5000/api/auth/register",
                    {
                        name,
                        email,
                        password
                    }
                );

                setMessage(
                    response.data.message || "Registration successful! Please login."
                );

                setIsRegister(false);
                setName("");
                setPassword("");

            } else {
                const response = await axios.post(
                    "http://localhost:5000/api/auth/login",
                    {
                        email,
                        password
                    }
                );

                sessionStorage.setItem("token", response.data.token);
                sessionStorage.setItem(
                    "user",
                    JSON.stringify(response.data.user)
                );

                onLoginSuccess();
            }

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Something went wrong. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-container">
            <div className="login-card">

                <div className="login-brand">
                    <div className="login-brand-mark">E</div>
                    <span>EyeROV</span>
                </div>

                <div className="login-heading">
                    <h2>Equipment Tracker</h2>
                    <p>
                        {isRegister
                            ? "Create your new account."
                            : "Sign in to manage your equipment inventory."}
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="login-form">

                    {isRegister && (
                        <>
                            <label>Full Name</label>
                            <input
                                type="text"
                                placeholder="Enter your full name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </>
                    )}

                    <label>Email Address</label>
                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <label>Password</label>
                    <input
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        minLength={6}
                        required
                    />

                    <button type="submit" disabled={loading}>
                        {loading
                            ? "Please wait..."
                            : isRegister
                                ? "Create Account"
                                : "Sign In"}
                    </button>

                    {message && (
                        <p className="login-message">{message}</p>
                    )}

                </form>

                <div style={{ textAlign: "center", marginTop: "20px" }}>
                    {isRegister ? (
                        <p>
                            Already have an account?{" "}
                            <span
                                onClick={() => {
                                    setIsRegister(false);
                                    setMessage("");
                                }}
                                style={{
                                    color: "#aa3bff",
                                    cursor: "pointer",
                                    fontWeight: "bold"
                                }}
                            >
                                Login Here
                            </span>
                        </p>
                    ) : (
                        <p>
                            New User?{" "}
                            <span
                                onClick={() => {
                                    setIsRegister(true);
                                    setMessage("");
                                }}
                                style={{
                                    color: "#aa3bff",
                                    cursor: "pointer",
                                    fontWeight: "bold"
                                }}
                            >
                                Register Here
                            </span>
                        </p>
                    )}
                </div>

                <div className="login-footer">
                    EyeROV Equipment Management System
                </div>

            </div>
        </div>
    );
}

export default Login;
