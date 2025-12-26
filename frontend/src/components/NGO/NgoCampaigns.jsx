import React, { useEffect, useState } from "react";
import {
  Card,
  Button,
  Modal,
  Form,
  Row,
  Col,
  Spinner
} from "react-bootstrap";
import api from "../../api";

export default function NgoCampaigns() {
  const ngoId = localStorage.getItem("loginId"); // adjust if needed

  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);

  const [show, setShow] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [currentId, setCurrentId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    location: "",
    date: "",
    time: "",
    description: "",
    allowedFor: []
  });

  // ---------------------------
  // Load campaigns
  // ---------------------------
  const loadCampaigns = async () => {
    try {
      const res = await api.get(`/ngo/campaign/${ngoId}`);
      setCampaigns(res.data.campaigns);
      console.log(res);
      
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCampaigns();
  }, []);

  // ---------------------------
  // Open create modal
  // ---------------------------
  const openCreate = () => {
    setIsEdit(false);
    setForm({
      name: "",
      location: "",
      date: "",
      time: "",
      description: "",
      allowedFor: []
    });
    setShow(true);
  };

  // ---------------------------
  // Open edit modal
  // ---------------------------
  const openEdit = (c) => {
    console.log("allowedFor from DB:", c.allowedFor, typeof c.allowedFor);

    setIsEdit(true);
    setCurrentId(c._id);
    setForm({
      name: c.name,
      location: c.location,
      date: c.date,
      time: c.time,
      description: c.description,
      allowedFor: c.allowedFor || []
    });
    setShow(true);
  };

  // ---------------------------
  // Handle input
  // ---------------------------
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAudienceToggle = (role) => {
  setForm((prev) => ({
    ...prev,
    allowedFor: prev.allowedFor.includes(role)
      ? prev.allowedFor.filter((r) => r !== role)
      : [...prev.allowedFor, role]
  }));
};

  // ---------------------------
  // Submit (create / update)
  // ---------------------------
  const handleSubmit = async () => {
    try {
        if (form.allowedFor.length === 0) {
  return alert("Select at least one audience (Donor / Patient)");
}

      if (isEdit) {
        await api.put(`/ngo/campaign/${currentId}`, form);
      } else {
        await api.post(`/ngo/campaign/${ngoId}`, form);
      }

      setShow(false);
      loadCampaigns();
    } catch (err) {
      alert("Operation failed");
    }
  };

  // ---------------------------
  // Delete campaign
  // ---------------------------
  const deleteCampaign = async (id) => {
    if (!window.confirm("Delete this campaign?")) return;

    try {
      await api.delete(`/ngo/campaign/${id}`);
      loadCampaigns();
    } catch (err) {
      alert("Delete failed");
    }
  };

  if (loading) return <Spinner />;

  return (
    <div>
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4 className="fw-bold">My Campaigns</h4>
        <Button onClick={openCreate}>+ Add Campaign</Button>
      </div>

      {/* Campaign List */}
      {campaigns.length === 0 ? (
        <p className="text-muted">No campaigns added yet.</p>
      ) : (
        <Row className="g-3">
          {campaigns.map((c) => (
            <Col md={6} lg={4} key={c._id}>
              <Card className="shadow-sm border-0 h-100">
                <Card.Body>
                  <h6 className="fw-bold">{c.name}</h6>
                  <p className="text-muted mb-1">{c.location}</p>

                  <small className="text-secondary">
                    {c.date} • {c.time}
                  </small>

                  <p className="my-2">{c.description}</p>
    {c.allowedFor.map((a) => (
  <span
    key={a}
    className="me-1 px-3 py-1 rounded-pill"
    style={{
      backgroundColor: "#000",
      color: "#FFC107", // bootstrap yellow
      fontSize: "0.75rem",
      fontWeight: 600
    }}
  >
    {a.toUpperCase()}
  </span>
))}

                  <div className="d-flex gap-2 mt-2">
                    <Button
                      size="sm"
                      variant="outline-primary"
                      onClick={() => openEdit(c)}
                    >
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="outline-danger"
                      onClick={() => deleteCampaign(c._id)}
                    >
                      Delete
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      )}

      {/* ================= MODAL ================= */}
      <Modal show={show} onHide={() => setShow(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>
            {isEdit ? "Edit Campaign" : "Add Campaign"}
          </Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form>
            <Form.Group className="mb-2">
              <Form.Label>Campaign Name</Form.Label>
              <Form.Control
                name="name"
                value={form.name}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-2">
              <Form.Label>Location</Form.Label>
              <Form.Control
                name="location"
                value={form.location}
                onChange={handleChange}
              />
            </Form.Group>

            <Row>
              <Col>
                <Form.Group className="mb-2">
                  <Form.Label>Date</Form.Label>
                  <Form.Control
                    type="date"
                    name="date"
                    value={form.date}
                    onChange={handleChange}
                  />
                </Form.Group>
              </Col>
              <Col>
                <Form.Group className="mb-2">
                  <Form.Label>Time</Form.Label>
                  <Form.Control
                    type="time"
                    name="time"
                    value={form.time}
                    onChange={handleChange}
                  />
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="mb-2">
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="description"
                value={form.description}
                onChange={handleChange}
              />
            </Form.Group>
          </Form>

            <Form.Group className="mb-2">
  <Form.Label>Campaign Audience</Form.Label>

  <div className="d-flex gap-4 mt-1">
    <Form.Check
      type="checkbox"
      label="Donor"
      checked={form.allowedFor.includes("donor")}
      onChange={() => handleAudienceToggle("donor")}
    />

    <Form.Check
      type="checkbox"
      label="Patient"
      checked={form.allowedFor.includes("patient")}
      onChange={() => handleAudienceToggle("patient")}
    />
  </div>

  <small className="text-muted">
    Select who can view this campaign
  </small>
</Form.Group>


        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShow(false)}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>
            {isEdit ? "Update" : "Create"}
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}
