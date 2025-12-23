import React from "react";
import NgoSidebar from "./NgoSidebar";
import { Outlet } from "react-router-dom";
import "./Ngo.css";

export default function NgoLayout() {
  return (
    <div className="ngo-container">
      <NgoSidebar />
      <div className="ngo-content glass">
        <Outlet />
      </div>
    </div>
  );
}
