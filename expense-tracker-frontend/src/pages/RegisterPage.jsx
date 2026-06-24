import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import { api } from "../services/api";

export default function RegisterPage() {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: ""
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
        setError("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            await api.register(form);
            navigate("/login");
        } catch (err) {
            setError(
                err.response?.data?.message || "Registration failed. Please try again."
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
                <h1 className="auth-title">Create your account</h1>
                <p className="auth-subtitle">
                    Start tracking your finances today — it's free.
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

                <form className="auth-form" onSubmit={handleSubmit} id="register-form">

                    <div className="form-group">
                        <label className="form-label" htmlFor="reg-name">Full Name</label>
                        <input
                            id="reg-name"
                            className="form-input"
                            type="text"
                            name="name"
                            placeholder="John Doe"
                            value={form.name}
                            onChange={handleChange}
                            minLength={3}
                            required
                            autoComplete="name"
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label" htmlFor="reg-email">Email Address</label>
                        <input
                            id="reg-email"
                            className="form-input"
                            type="email"
                            name="email"
                            placeholder="you@example.com"
                            value={form.email}
                            onChange={handleChange}
                            required
                            autoComplete="email"
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label" htmlFor="reg-password">Password</label>
                        <input
                            id="reg-password"
                            className="form-input"
                            type="password"
                            name="password"
                            placeholder="Min. 6 characters"
                            value={form.password}
                            onChange={handleChange}
                            minLength={6}
                            required
                            autoComplete="new-password"
                        />
                    </div>

                    <button
                        id="register-submit"
                        className="btn-primary"
                        type="submit"
                        disabled={loading}
                        style={{ marginTop: "8px" }}
                    >
                        {loading ? "Creating account…" : "Create Account →"}
                    </button>

                </form>

                <p className="auth-footer">
                    Already have an account?{" "}
                    <Link to="/login">Sign in</Link>
                </p>

            </div>
        </div>
    );
}