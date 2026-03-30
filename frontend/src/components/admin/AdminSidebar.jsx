import React from "react";
import { NavLink, Link } from "react-router-dom";
import useAuth from "../../hooks/useAuth";

const AdminSidebar = () => {
  const { user, logout } = useAuth();
  const getNavClass = ({ isActive }) =>
    isActive ? "admin-topnav-link active" : "admin-topnav-link";

  return (
    <header className="admin-topbar-shell">
      <div className="admin-topbar">
        <div className="admin-brand-block">
          <Link to="/admin/dashboard" className="admin-brand-logo">StayEase</Link>
          <div>
            <p className="admin-brand-eyebrow">Admin Workspace</p>
            <h2>Control Center</h2>
          </div>
        </div>

        <nav className="admin-topnav" aria-label="Admin navigation">
          <NavLink to="/admin/dashboard" className={getNavClass}>Overview</NavLink>
          <NavLink to="/admin/hotels" className={getNavClass}>Hotels</NavLink>
          <NavLink to="/admin/rooms" className={getNavClass}>Rooms</NavLink>
          <NavLink to="/admin/bookings" className={getNavClass}>Bookings</NavLink>
        </nav>

        <div className="admin-topbar-actions">
          <span className="admin-user-pill">Hi, {user?.name || "Admin"}</span>
          <button type="button" className="btn btn-outline admin-logout-btn" onClick={logout}>
            Logout
          </button>
        </div>
      </div>
    </header>
  );
};

export default AdminSidebar;
