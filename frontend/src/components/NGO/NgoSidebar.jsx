import React from "react";
import { NavLink } from "react-router-dom";

export default function NgoSidebar() {
  return (
    <div className="ngo-sidebar">
      <h4 className="ngo-logo">HairFidence</h4>

      <nav>
        <NavLink to="/ngo" end>Dashboard</NavLink>
        <NavLink to="/ngo/posts">View Posts</NavLink>
        <NavLink to="/ngo/appointments">Manage Appointments</NavLink>
        <NavLink to="/ngo/campaigns">Campaign Management</NavLink>
        <NavLink to="/ngo/reports">View Reports</NavLink>
        <NavLink to="/ngo/notifications">Notifications</NavLink>
        <NavLink to="/ngo/updates">Add Updates</NavLink>
<NavLink
  to="/"
  className="bg-danger d-flex align-items-center justify-content-center text-white rounded"
  style={{ height: "40px", textDecoration: "none" }}
>
  LOGOUT
</NavLink>
      </nav>
    </div>
  );
}
