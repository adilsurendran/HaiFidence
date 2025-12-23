import React, { useState } from "react";
import { Form, Button, Card, Alert } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import "./Login.css"; // reuse glass-morphism theme
import api from "../api";

export default function PatientRegister() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    age: "",
    gender: "",
    bloodGroup: "",
    disease: "",
    phone: "",
    address: "",
    email: "",
    password: ""
  });

  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");

  // -----------------------------
  // Handle Change
  // -----------------------------
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  // -----------------------------
  // Validation
  // -----------------------------
  const validate = () => {
    let newErrors = {};

    if (!form.name.trim())
      newErrors.name = "Name is required";

    if (!form.age || form.age < 1)
      newErrors.age = "Enter a valid age";

    if (!form.gender)
      newErrors.gender = "Gender is required";

    if (!form.bloodGroup)
      newErrors.bloodGroup = "Blood group is required";

    if (!/^\d{10}$/.test(form.phone))
      newErrors.phone = "Phone must be exactly 10 digits";

    if (!form.address.trim())
      newErrors.address = "Address is required";

    if (!/^\S+@\S+\.\S+$/.test(form.email))
      newErrors.email = "Invalid email format";

    if (form.password.length < 6)
      newErrors.password = "Password must be at least 6 characters";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // -----------------------------
  // Submit
  // -----------------------------
  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError("");

    if (!validate()) return;

    try {
      await api.post("/auth/patient/register", form);
      alert("Patient registered successfully");
      navigate("/");
    } catch (err) {
      setServerError(
        err.response?.data?.message || "Registration failed"
      );
    }
  };

  return (
    <div className="login-page py-5">
      <Card className="login-card glass">
        <Card.Body>
          <h3 className="text-center login-title mb-3">
            Patient Registration
          </h3>

          {serverError && (
            <Alert variant="danger">{serverError}</Alert>
          )}

          <Form onSubmit={handleSubmit}>
            {/* Name */}
            <Form.Group className="mb-3">
              <Form.Label className="label">Name</Form.Label>
              <Form.Control
                name="name"
                className="glass-input"
                value={form.name}
                onChange={handleChange}
                isInvalid={!!errors.name}
              />
              <Form.Control.Feedback type="invalid">
                {errors.name}
              </Form.Control.Feedback>
            </Form.Group>

            {/* Age */}
            <Form.Group className="mb-3">
              <Form.Label className="label">Age</Form.Label>
              <Form.Control
                type="number"
                name="age"
                className="glass-input"
                value={form.age}
                onChange={handleChange}
                isInvalid={!!errors.age}
              />
              <Form.Control.Feedback type="invalid">
                {errors.age}
              </Form.Control.Feedback>
            </Form.Group>

            {/* Gender */}
            <Form.Group className="mb-3">
              <Form.Label className="label">Gender</Form.Label>
              <div className="d-flex gap-3">
                {["male", "female", "other"].map((g) => (
                  <Form.Check
                    key={g}
                    type="radio"
                    label={g.charAt(0).toUpperCase() + g.slice(1)}
                    name="gender"
                    value={g}
                    checked={form.gender === g}
                    onChange={handleChange}
                    className="text-light"
                  />
                ))}
              </div>
              {errors.gender && (
                <div className="text-danger small">
                  {errors.gender}
                </div>
              )}
            </Form.Group>

            {/* Blood Group */}
            <Form.Group className="mb-3">
              <Form.Label className="label">Blood Group</Form.Label>
              <Form.Select
                name="bloodGroup"
                className="glass-input text-white bg-dark"
                value={form.bloodGroup}
                onChange={handleChange}
                isInvalid={!!errors.bloodGroup}
                
              >
                <option value="">Select</option>
                {["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"].map(
                  (bg) => (
                    <option key={bg} value={bg}>{bg}</option>
                  )
                )}
              </Form.Select>
              <Form.Control.Feedback type="invalid">
                {errors.bloodGroup}
              </Form.Control.Feedback>
            </Form.Group>

            {/* Disease (Optional) */}
            <Form.Group className="mb-3">
              <Form.Label className="label">
                Any Disease? (Optional)
              </Form.Label>
              <Form.Control
                name="disease"
                className="glass-input"
                value={form.disease}
                onChange={handleChange}
                placeholder="If any medical condition"
              />
            </Form.Group>

            {/* Phone */}
            <Form.Group className="mb-3">
              <Form.Label className="label">Phone</Form.Label>
              <Form.Control
                name="phone"
                className="glass-input"
                value={form.phone}
                onChange={(e) => {
                  if (/^\d*$/.test(e.target.value)) handleChange(e);
                }}
                isInvalid={!!errors.phone}
              />
              <Form.Control.Feedback type="invalid">
                {errors.phone}
              </Form.Control.Feedback>
            </Form.Group>

            {/* Address */}
            <Form.Group className="mb-3">
              <Form.Label className="label">Address</Form.Label>
              <Form.Control
                as="textarea"
                rows={2}
                name="address"
                className="glass-input"
                value={form.address}
                onChange={handleChange}
                isInvalid={!!errors.address}
              />
              <Form.Control.Feedback type="invalid">
                {errors.address}
              </Form.Control.Feedback>
            </Form.Group>

            {/* Email */}
            <Form.Group className="mb-3">
              <Form.Label className="label">Email</Form.Label>
              <Form.Control
                type="email"
                name="email"
                className="glass-input"
                value={form.email}
                onChange={handleChange}
                isInvalid={!!errors.email}
              />
              <Form.Control.Feedback type="invalid">
                {errors.email}
              </Form.Control.Feedback>
            </Form.Group>

            {/* Password */}
            <Form.Group className="mb-4">
              <Form.Label className="label">Password</Form.Label>
              <Form.Control
                type="password"
                name="password"
                className="glass-input"
                value={form.password}
                onChange={handleChange}
                isInvalid={!!errors.password}
              />
              <Form.Control.Feedback type="invalid">
                {errors.password}
              </Form.Control.Feedback>
            </Form.Group>

            <Button type="submit" className="w-100 login-btn">
              Register as Patient
            </Button>
          </Form>
        </Card.Body>
      </Card>
    </div>
  );
}
