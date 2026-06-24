import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import { api } from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {

    const navigate = useNavigate();
    const { login } = useAuth();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const res = await api.login({ email, password });
            login(res.data);
            navigate("/");
        } catch (err) {
            setError(
                err.response?.data?.message || "Invalid email or password. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-card">

                {/* Logo */}
                <div className="auth-logo">
                    <div className="auth-logo-icon">💰</div>
                    <span className="auth-logo-text">ExpenseTracker</span>
                </div>

                {/* Heading */}
                <h1 className="auth-title">Welcome back</h1>
                <p className="auth-subtitle">
                    Sign in to your account to continue.
                </p>

                {/* Error banner */}
                {error && (
                    <div className="auth-error" style={{
                        background: "rgba(244,63,94,0.10)",
                        border: "1px solid rgba(244,63,94,0.30)",
                        borderRadius: "var(--radius-sm)",
                        color: "#f43f5e",
                        fontSize: "13px",
                        padding: "10px 14px",
                        marginBottom: "16px",
                        lineHeight: "1.5"
                    }}>
                        ⚠️ {error}
                    </div>
                )}

                <form className="auth-form" onSubmit={handleSubmit} id="login-form">

                    <div className="form-group">
                        <label className="form-label" htmlFor="login-email">Email Address</label>
                        <input
                            id="login-email"
                            className="form-input"
                            type="email"
                            placeholder="you@example.com"
                            value={email}
                            onChange={(e) => {
                                setEmail(e.target.value);
                                setError("");
                            }}
                            required
                            autoComplete="email"
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label" htmlFor="login-password">Password</label>
                        <input
                            id="login-password"
                            className="form-input"
                            type="password"
                            placeholder="Your password"
                            value={password}
                            onChange={(e) => {
                                setPassword(e.target.value);
                                setError("");
                            }}
                            required
                            autoComplete="current-password"
                        />
                    </div>

                    <button
                        id="login-submit"
                        className="btn-primary"
                        type="submit"
                        disabled={loading}
                        style={{ marginTop: "8px" }}
                    >
                        {loading ? "Signing in…" : "Sign In →"}
                    </button>

                </form>

                <div className="auth-divider">or</div>

                <p className="auth-footer">
                    Don't have an account?{" "}
                    <Link to="/register">Create one free</Link>
                </p>

            </div>
        </div>
    );
}