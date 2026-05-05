import React from 'react';
import { Container, Row, Col, Card, Nav } from 'react-bootstrap';
import { logoutPatient } from '../utils/PaientService';

const Dashboard = () => {
  return (
    <Container fluid className="vh-100 p-0">
      <Row className="g-0 vh-100">
        <Col md={2} className="bg-dark text-white p-3 d-flex flex-column shadow">
          <h4 className="mb-4 text-center text-primary">MedPortal</h4>
          <Nav className="flex-column gap-2 flex-grow-1">
            <Nav.Link href="#" className="text-white">🏠 Home</Nav.Link>
            <Nav.Link href="#" className="text-white">📅 Appointments</Nav.Link>
            <Nav.Link href="#" className="text-white">📋 Medical Records</Nav.Link>
            <Nav.Link href="#" className="text-white">⚙️ Settings</Nav.Link>
          </Nav>
          <button className="btn btn-outline-danger w-100 mt-auto" onClick={logoutPatient}>
            Logout
          </button>
        </Col>

        <Col md={10} className="bg-light p-4 overflow-auto">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2>Patient Dashboard Overview</h2>
            <span className="text-muted">Welcome back, Patient!</span>
          </div>

          <Row className="mb-4">
            <StatCard title="Total Appointments" value="12" color="primary" />
            <StatCard title="Pending Reports" value="3" color="warning" />
            <StatCard title="Next Visit" value="Oct 24" color="success" />
            <StatCard title="Medications" value="5 Active" color="info" />
          </Row>

          <Card className="shadow-sm">
            <Card.Body>
              <Card.Title>Recent Activity</Card.Title>
              <hr />
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

const StatCard = ({ title, value, color }) => (
  <Col md={3}>
    <Card className={`border-0 border-start border-4 border-${color} shadow-sm p-2`}>
      <Card.Body>
        <div className="text-muted small fw-bold text-uppercase">{title}</div>
        <div className="h3 fw-bold mb-0">{value}</div>
      </Card.Body>
    </Card>
  </Col>
);

export default Dashboard;
