import React from "react";
import { Outlet } from "react-router-dom";
import AdminSidebar from "../components/admin/AdminSidebar";

const AdminLayout = () => {
  return (
    <div className="admin-shell">
      <AdminSidebar />
      <main className="admin-main-shell">
        <div className="admin-main">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
