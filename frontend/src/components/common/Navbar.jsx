import React, { useContext, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";

const Navbar = () => {
  const { user, logout, isAuthenticated } = useContext(AuthContext);
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
    setMenuOpen(false);
  };

  const closeMenu = () => setMenuOpen(false);
  const getNavLinkClass = ({ isActive }) => (isActive ? "nav-link active" : "nav-link");

  return (
    <header className="navbar">
      <div className="container navbar-container">
        <Link to="/" className="navbar-logo" onClick={closeMenu}>StayEase</Link>
        <button className="navbar-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">☰</button>
        <nav className={`navbar-links ${menuOpen ? "active" : ""}`}>
          <NavLink to="/" onClick={closeMenu} className={getNavLinkClass}>Home</NavLink>
          <NavLink to="/hotels" onClick={closeMenu} className={getNavLinkClass}>Hotels</NavLink>
          {isAuthenticated && user?.role !== "ADMIN" && <NavLink to="/my-bookings" onClick={closeMenu} className={getNavLinkClass}>My Bookings</NavLink>}
          {isAuthenticated && user?.role === "ADMIN" && <NavLink to="/admin/dashboard" onClick={closeMenu} className={getNavLinkClass}>Admin Panel</NavLink>}
          {!isAuthenticated ? (
            <div className="navbar-auth">
              <NavLink to="/login" onClick={closeMenu} className={getNavLinkClass}>Login</NavLink>
              <NavLink to="/register" onClick={closeMenu} className="btn btn-primary">Register</NavLink>
            </div>
          ) : (
            <div className="navbar-auth">
              <span className="navbar-user">Hi, {user?.name || "User"}</span>
              <button className="btn btn-outline" onClick={handleLogout}>Logout</button>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
