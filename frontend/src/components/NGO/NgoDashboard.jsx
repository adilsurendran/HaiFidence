import React from "react";
import { Card, Row, Col } from "react-bootstrap";

export default function NgoDashboard() {
  return (
    <>
      <h3 className="page-title">NGO Dashboard</h3>

      <Row className="g-4">
        <Col md={4}>
          <Card className="glass-card">
            <Card.Body>
              <Card.Title>Total Appointments</Card.Title>
              <h2 className="count">24</h2>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="glass-card">
            <Card.Body>
              <Card.Title>Active Campaigns</Card.Title>
              <h2 className="count">3</h2>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="glass-card">
            <Card.Body>
              <Card.Title>Pending Reports</Card.Title>
              <h2 className="count">5</h2>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </>
  );
}
