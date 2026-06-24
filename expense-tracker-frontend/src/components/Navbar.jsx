import { useState, useRef, useEffect } from "react";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
    const { user, logout } = useAuth();
    const [showProfile, setShowProfile] = useState(false);
    const dropdownRef = useRef(null);

    // Get initials from user name for avatar
    const initials = user?.name
        ? user.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)
        : "U";

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setShowProfile(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // Format join date from user data
    const joinedDate = user?.createdAt
        ? new Date(user.createdAt).toLocaleDateString("en-US", {
              month: "long",
              year: "numeric",
          })
        : null;

    return (
        <nav className="navbar">
            <div className="navbar-brand">
                <div className="navbar-brand-icon">💰</div>
                <span className="navbar-brand-text">ExpenseTracker</span>
            </div>

            <div className="navbar-right">
                {/* Profile Icon — clickable */}
                <div className="navbar-profile-wrapper" ref={dropdownRef}>
                    <button
                        id="profile-btn"
                        className={`navbar-avatar navbar-avatar-btn${showProfile ? " active" : ""}`}
                        onClick={() => setShowProfile((prev) => !prev)}
                        aria-label="Open profile"
                        title="View profile"
                    >
                        {initials}
                    </button>

                    {/* Profile Dropdown */}
                    {showProfile && (
                        <div className="profile-dropdown" role="dialog" aria-label="User profile">
                            {/* Decorative top bar */}
                            <div className="profile-dropdown-top-bar" />

                            {/* Avatar + name */}
                            <div className="profile-dropdown-hero">
                                <div className="profile-dropdown-avatar">{initials}</div>
                                <div>
                                    <div className="profile-dropdown-name">{user?.name ?? "—"}</div>
                                    <div className="profile-dropdown-role">Member</div>
                                </div>
                            </div>

                            <div className="profile-dropdown-divider" />

                            {/* Info rows */}
                            <ul className="profile-info-list">
                                <li className="profile-info-item">
                                    <span className="profile-info-icon">✉️</span>
                                    <div className="profile-info-text">
                                        <span className="profile-info-label">Email</span>
                                        <span className="profile-info-value">{user?.email ?? "—"}</span>
                                    </div>
                                </li>
                                {user?.phone && (
                                    <li className="profile-info-item">
                                        <span className="profile-info-icon">📱</span>
                                        <div className="profile-info-text">
                                            <span className="profile-info-label">Phone</span>
                                            <span className="profile-info-value">{user.phone}</span>
                                        </div>
                                    </li>
                                )}
                                {joinedDate && (
                                    <li className="profile-info-item">
                                        <span className="profile-info-icon">📅</span>
                                        <div className="profile-info-text">
                                            <span className="profile-info-label">Member since</span>
                                            <span className="profile-info-value">{joinedDate}</span>
                                        </div>
                                    </li>
                                )}
                            </ul>

                            <div className="profile-dropdown-divider" />

                            {/* Logout inside dropdown too */}
                            <button
                                id="profile-logout-btn"
                                className="profile-logout-btn"
                                onClick={() => { setShowProfile(false); logout(); }}
                            >
                                <span>🚪</span> Sign out
                            </button>
                        </div>
                    )}
                </div>

                <button id="logout-btn" className="btn-logout" onClick={logout}>
                    Logout
                </button>
            </div>
        </nav>
    );
}