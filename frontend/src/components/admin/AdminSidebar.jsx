import React from "react";
import { NavLink } from "react-router-dom";

export default function AdminSidebar() {
  return (
    <div
      className="bg-dark text-white p-3"
      style={{ width: "260px" }}
    >
      <h4 className="text-center mb-4">HairFidence</h4>

      <ul className="nav nav-pills flex-column gap-2">
        <li className="nav-item">
          <NavLink
            to="/admin"
            end
            className="nav-link text-white"
          >
            Dashboard
          </NavLink>
        </li>

        <li className="nav-item">
          <NavLink
            to="/admin/ngo-register"
            className="nav-link text-white"
          >
            NGO Registration
          </NavLink>
        </li>
        <li className="nav-item">
  <NavLink
    to="/admin/ngos"
    className="nav-link text-white"
  >
    View NGOs
  </NavLink>
  </li>
  <li className="nav-item">
  <NavLink
    to="/admin/patients"
    className="nav-link text-white"
  >
    View Student
  </NavLink>
  </li>

    <li className="nav-item">
  <NavLink
    to="/admin/donors"
    className="nav-link text-white"
  >
    View Donors
  </NavLink>
  </li>
      <li className="nav-item">
  <NavLink
    to="/admin/create/awareness"
    className="nav-link text-white"
  >
    Create Awareness
  </NavLink>
  </li>
      <li className="nav-item">
  <NavLink
    to="/admin/get/awareness"
    className="nav-link text-white"
  >
    View Posts
  </NavLink>
  </li>
      <li className="nav-item">
  <NavLink
    to="/admin/notifications"
    className="nav-link text-white"
  >
    Notifications
  </NavLink>
  </li>
      <li className="nav-item">
  <NavLink
    to="/"
    className="nav-link text-white bg-danger"
  >
    Logout
  </NavLink>
  </li>
      </ul>
    </div>
  );
}
