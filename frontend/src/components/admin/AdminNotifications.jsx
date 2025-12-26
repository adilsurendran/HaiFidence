import React, { useEffect, useState } from "react";
import {
  Card,
  Button,
  Modal,
  Form,
  Spinner
} from "react-bootstrap";
import api from "../../api";

export default function AdminNotifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  const [show, setShow] = useState(false);
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  // ------------------------
  // Load notifications
  // ------------------------
  const loadNotifications = async () => {
    try {
      const res = await api.get("/admin/notification");
      setNotifications(res.data.notifications);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNotifications();
  }, []);

  // ------------------------
  // Add notification
  // ------------------------
  const addNotification = async () => {
    if (!message.trim()) return;

    try {
      setSaving(true);
      await api.post("/admin/notification", { message });
      setMessage("");
      setShow(false);
      loadNotifications();
    } catch (err) {
      alert("Failed to add notification");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4 className="fw-bold">Admin Notifications</h4>
        <Button onClick={() => setShow(true)}>+ Add Notification</Button>
      </div>

      {/* Notifications */}
      {loading ? (
        <Spinner />
      ) : notifications.length === 0 ? (
        <p className="text-muted">No notifications available.</p>
      ) : (
        notifications.map((n) => (
          <Card key={n._id} className="mb-3 shadow-sm border-0">
            <Card.Body>
              <p className="mb-1">{n.message}</p>
              <small className="text-muted">
                {new Date(n.createdAt).toLocaleString()}
              </small>
            </Card.Body>
          </Card>
        ))
      )}

      {/* ================= MODAL ================= */}
      <Modal show={show} onHide={() => setShow(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Add Notification</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form.Group>
            <Form.Label>Message</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Enter notification message"
            />
          </Form.Group>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShow(false)}>
            Cancel
          </Button>
          <Button onClick={addNotification} disabled={saving}>
            {saving ? "Saving..." : "Add"}
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}
