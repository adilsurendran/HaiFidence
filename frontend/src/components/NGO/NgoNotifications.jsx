import React, { useEffect, useState } from 'react'
import {
  Card,
  Spinner
} from "react-bootstrap";
import api from '../../api';

function NgoNotifications() {
      const [notifications, setNotifications] = useState([]);
      const [loading, setLoading] = useState(true);
    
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
  return (
    <div>
        <div className="d-flex justify-content-between align-items-center mb-3">
        <h4 className="fw-bold page-title">Notifications</h4>
      </div>

      {/* Notifications */}
      {loading ? (
        <Spinner />
      ) : notifications.length === 0 ? (
        <p className="text-muted">No notifications available.</p>
      ) : (
        notifications.map((n) => (
          <Card key={n._id} className="mb-3 shadow-sm border-0 text-light">
            <Card.Body className='bg-dark'>
              <p className="mb-1">{n.message}</p>
              <small className='page-title'>
                {new Date(n.createdAt).toLocaleString()}
              </small>
            </Card.Body>
          </Card>
        ))
      )}
    </div>
  )
}

export default NgoNotifications