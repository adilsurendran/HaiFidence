import React from "react";
import { Card, Row, Col } from "react-bootstrap";

export default function AdminHome() {
  return (
    <>
      <h2 className="mb-4">Admin Dashboard</h2>

      <Row className="g-4">
        <Col md={4}>
          <Card className="shadow-sm">
            <Card.Body>
              <Card.Title>Total NGOs</Card.Title>
              <h3 className="text-primary">12</h3>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="shadow-sm">
            <Card.Body>
              <Card.Title>Total Donors</Card.Title>
              <h3 className="text-success">45</h3>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="shadow-sm">
            <Card.Body>
              <Card.Title>Total Patients</Card.Title>
              <h3 className="text-danger">30</h3>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </>
  );
}
