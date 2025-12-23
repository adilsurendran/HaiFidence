import React, { useEffect, useState } from "react";
import { Form, Button, Card, Spinner, Alert } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../../api";

export default function EditNgo() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: ""
  });

  // -----------------------------
  // Load NGO from backend
  // -----------------------------
  useEffect(() => {
    const fetchNgo = async () => {
      try {
        const res = await api.get(`/admin/ngos/${id}`);
        setForm({
          name: res.data.ngo.name || "",
          email: res.data.ngo.email || "",
          phone: res.data.ngo.phone || "",
          address: res.data.ngo.address || ""
        });
      } catch (err) {
        setError("Failed to load NGO details");
      } finally {
        setLoading(false);
      }
    };

    fetchNgo();
  }, [id]);

  // -----------------------------
  // Handle Change
  // -----------------------------
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // -----------------------------
  // Submit Update
  // -----------------------------
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.put(`/admin/ngos/${id}`, {
        name: form.name,
        phone: form.phone,
        address: form.address
      });

      alert("NGO updated successfully");
      navigate("/admin/ngos");
    } catch (err) {
      setError("Failed to update NGO");
    }
  };

  return (
    <Card className="shadow-sm">
      <Card.Body>
        <Card.Title className="mb-4">Edit NGO</Card.Title>

        {loading && <Spinner animation="border" />}

        {error && <Alert variant="danger">{error}</Alert>}

        {!loading && !error && (
          <Form onSubmit={handleSubmit}>
            {/* NGO Name */}
            <Form.Group className="mb-3">
              <Form.Label>NGO Name</Form.Label>
              <Form.Control
                name="name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </Form.Group>

            {/* Email (Disabled) */}
            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                name="email"
                value={form.email}
                disabled
              />
            </Form.Group>

            {/* Phone */}
            <Form.Group className="mb-3">
              <Form.Label>Phone</Form.Label>
              <Form.Control
                name="phone"
                value={form.phone}
                onChange={handleChange}
                required
              />
            </Form.Group>

            {/* Address */}
            <Form.Group className="mb-4">
              <Form.Label>Address</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="address"
                value={form.address}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Button variant="dark" type="submit">
              Update NGO
            </Button>

            <Button
              variant="secondary"
              className="ms-2"
              onClick={() => navigate("/admin/ngos")}
            >
              Cancel
            </Button>
          </Form>
        )}
      </Card.Body>
    </Card>
  );
}
