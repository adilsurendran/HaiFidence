import React, { useState } from "react";
import { Card, Form, Button, Alert, Spinner } from "react-bootstrap";
import api from "../../api";
import { useNavigate } from "react-router-dom";

export default function CreateAwareness() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    image: null,
    visibleTo: []
  });

  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate()

  // -------------------------------
  // Handle text input
  // -------------------------------
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // -------------------------------
  // Handle checkbox multi-select
  // -------------------------------
  const handleVisibleTo = (role) => {
    setForm((prev) => ({
      ...prev,
      visibleTo: prev.visibleTo.includes(role)
        ? prev.visibleTo.filter((r) => r !== role)
        : [...prev.visibleTo, role]
    }));
  };

  // -------------------------------
  // Handle image
  // -------------------------------
  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setForm({ ...form, image: file });
    setPreview(URL.createObjectURL(file));
  };

  // -------------------------------
  // Submit
  // -------------------------------
  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    if (!form.title || !form.description) {
      return setError("Title and description are required");
    }

    if (form.visibleTo.length === 0) {
      return setError("Please select at least one audience");
    }

    try {
      setLoading(true);

      const data = new FormData();
      data.append("title", form.title);
      data.append("description", form.description);
      data.append("visibleTo", JSON.stringify(form.visibleTo));
      if (form.image) data.append("image", form.image);

      const res = await api.post("/admin/create/awareness", data);

      setMessage(res.data.message || "Awareness posted successfully");
      setForm({
        title: "",
        description: "",
        image: null,
        visibleTo: []
      });
      setPreview(null);
      navigate("/admin/get/awareness")
    } catch (err) {
      setError(err.response?.data?.message || "Failed to post awareness");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="shadow-sm border-0">
      <Card.Body>
        <h4 className="fw-bold mb-3">Create Awareness Post</h4>

        {message && <Alert variant="success">{message}</Alert>}
        {error && <Alert variant="danger">{error}</Alert>}

        <Form onSubmit={handleSubmit} encType="multipart/form-data">

          {/* Heading */}
          <Form.Group className="mb-3">
            <Form.Label>Heading</Form.Label>
            <Form.Control
              type="text"
              name="title"
              placeholder="Enter awareness heading"
              value={form.title}
              onChange={handleChange}
            />
          </Form.Group>

          {/* Description */}
          <Form.Group className="mb-3">
            <Form.Label>Description</Form.Label>
            <Form.Control
              as="textarea"
              rows={4}
              name="description"
              placeholder="Enter awareness details"
              value={form.description}
              onChange={handleChange}
            />
          </Form.Group>

          {/* Visible To */}
          <Form.Group className="mb-3">
            <Form.Label>Visible To</Form.Label>

            <div className="d-flex gap-4 mt-1">
              <Form.Check
                type="checkbox"
                label="NGO"
                checked={form.visibleTo.includes("ngo")}
                onChange={() => handleVisibleTo("ngo")}
              />

              <Form.Check
                type="checkbox"
                label="Donor"
                checked={form.visibleTo.includes("donor")}
                onChange={() => handleVisibleTo("donor")}
              />

              <Form.Check
                type="checkbox"
                label="Patient"
                checked={form.visibleTo.includes("patient")}
                onChange={() => handleVisibleTo("patient")}
              />
            </div>

            <small className="text-muted">
              Select who can view this awareness post
            </small>
          </Form.Group>

          {/* Image */}
          <Form.Group className="mb-3">
            <Form.Label>Image (optional)</Form.Label>
            <Form.Control type="file" accept="image/*" onChange={handleImage} />
          </Form.Group>

          {/* Image Preview */}
          {preview && (
            <div className="mb-3">
              <img
                src={preview}
                alt="preview"
                className="img-fluid rounded border"
                style={{ maxHeight: "220px" }}
              />
            </div>
          )}

          {/* Submit */}
          <Button type="submit" disabled={loading}>
            {loading ? <Spinner size="sm" /> : "Publish Awareness"}
          </Button>
        </Form>
      </Card.Body>
    </Card>
  );
}
