import React, { useState } from "react";
import { Form, Button, Card } from "react-bootstrap";
import api from "../../../api";

export default function NgoRegister() {
  const [form, setForm] = useState({
    name: "",
    registrationNumber: "",
    email: "",
    phone: "",
    address: "",
    password:""
  });

  const [errors, setErrors] = useState({});

  // -------------------------
  // Handle Input Change
  // -------------------------
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  // -------------------------
  // Validation Logic
  // -------------------------
  const validate = () => {
    let newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "NGO name is required";
    }

    if (!form.registrationNumber.trim()) {
      newErrors.registrationNumber = "Registration number is required";
    }

    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      newErrors.email = "Invalid email format";
    }

if (!form.phone.trim()) {
  newErrors.phone = "Phone number is required";
} else if (!/^\d{10}$/.test(form.phone)) {
  newErrors.phone = "Phone number must be exactly 10 digits";
}


    if (!form.address.trim()) {
      newErrors.address = "Address is required";
    }
    if (!form.password.trim()) {
      newErrors.password = "Password is required";
    }


    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // -------------------------
  // Submit Handler
  // -------------------------
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    try{
    const res = await api.post("/admin/register/ngo",form)
    console.log(res);
    alert(res.data.message)
     setForm({
      name: "",
      registrationNumber: "",
      email: "",
      phone: "",
      address: ""
    });
    }
    catch(e){
        console.log(e);
        alert(e.response.data.message)
        
    }
  };

  return (
    <Card className="shadow-sm">
      <Card.Body>
        <Card.Title className="mb-4">Register New NGO</Card.Title>

        <Form onSubmit={handleSubmit} noValidate>

          {/* NGO Name */}
          <Form.Group className="mb-3">
            <Form.Label>NGO Name</Form.Label>
            <Form.Control
              name="name"
              value={form.name}
              onChange={handleChange}
              isInvalid={!!errors.name}
            />
            <Form.Control.Feedback type="invalid">
              {errors.name}
            </Form.Control.Feedback>
          </Form.Group>

          {/* Registration Number */}
          <Form.Group className="mb-3">
            <Form.Label>Registration Number</Form.Label>
            <Form.Control
              name="registrationNumber"
              value={form.registrationNumber}
              onChange={handleChange}
              isInvalid={!!errors.registrationNumber}
            />
            <Form.Control.Feedback type="invalid">
              {errors.registrationNumber}
            </Form.Control.Feedback>
          </Form.Group>

          {/* Email */}
          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              isInvalid={!!errors.email}
            />
            <Form.Control.Feedback type="invalid">
              {errors.email}
            </Form.Control.Feedback>
          </Form.Group>

          {/* NGO password */}
          <Form.Group className="mb-3">
            <Form.Label>Password</Form.Label>
            <Form.Control
              name="password"
              value={form.password}
              onChange={handleChange}
              isInvalid={!!errors.password}
            />
            <Form.Control.Feedback type="invalid">
              {errors.password}
            </Form.Control.Feedback>
          </Form.Group>

          {/* Phone */}
          <Form.Group className="mb-3">
            <Form.Label>Phone</Form.Label>
            <Form.Control
              name="phone"
              value={form.phone}
              onChange={handleChange}
              isInvalid={!!errors.phone}
            />
            <Form.Control.Feedback type="invalid">
              {errors.phone}
            </Form.Control.Feedback>
          </Form.Group>

          {/* Address */}
          <Form.Group className="mb-3">
            <Form.Label>Address</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              name="address"
              value={form.address}
              onChange={handleChange}
              isInvalid={!!errors.address}
            />
            <Form.Control.Feedback type="invalid">
              {errors.address}
            </Form.Control.Feedback>
          </Form.Group>

          <Button variant="dark" type="submit">
            Register NGO
          </Button>
        </Form>
      </Card.Body>
    </Card>
  );
}
