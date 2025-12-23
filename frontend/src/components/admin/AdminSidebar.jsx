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
  
      </ul>
    </div>
  );
}
