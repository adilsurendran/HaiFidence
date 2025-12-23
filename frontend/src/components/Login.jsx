import React, { useState } from "react";
import { Form, Button, Card, Alert } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import "./Login.css";
import api from "../api";

export default function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

const handleSubmit = async (e) => {
  e.preventDefault();
  setError("");

  if (!form.username || !form.password) {
    setError("Please enter username and password");
    return;
  }

  try {
    const res = await api.post("/auth/login", {
      username: form.username,
      password: form.password
    });
    console.log(res);
    

    const { loginId, role } = res.data;

    // Store login info
    localStorage.setItem("loginId", loginId);
    localStorage.setItem("role", role);

    // Role-based navigation
    if (role === "admin") {
      navigate("/admin");
    } else if (role === "donor") {
      navigate("/donor/dashboard");
    } else if (role === "patient") {
      navigate("/patient/dashboard");
    } else if (role === "ngo") {
      navigate("/ngo");
    } else {
      setError("Invalid user role");
    }

  } catch (err) {
    console.log(err);
    
    setError(
      err.response?.data?.message || "Invalid username or password"
    );
  }
};


  return (
    <div className="login-page">
      {/* soft glow accents */}
      <div className="glow glow-top" />
      <div className="glow glow-bottom" />

      <Card className="login-card glass">
        <Card.Body>
          <h2 className="text-center mb-1 login-title">HairFidence</h2>
          <p className="text-center subtitle mb-4">
            Confidence begins with care
          </p>

          {error && <Alert variant="danger">{error}</Alert>}

          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label className="label">Username</Form.Label>
              <Form.Control
                className="glass-input"
                name="username"
                value={form.username}
                onChange={handleChange}
                placeholder="Enter username"
              />
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label className="label">Password</Form.Label>
              <Form.Control
                type="password"
                className="glass-input"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Enter password"
              />
            </Form.Group>

            <Button type="submit" className="w-100 login-btn">
              Login
            </Button>
          </Form>

          <div className="text-center mt-4 register-links">
            <span>New </span>
            <span
              className="link-text"
              onClick={() => navigate("/donor/register")}
            >
              Donor
            </span>
            <span> ? | New </span>
            <span
              className="link-text"
              onClick={() => navigate("/patient/register")}
            >
              Receiver
            </span>
            <span> ?</span>
          </div>
        </Card.Body>
      </Card>
    </div>
  );
}
