import React from "react";
import { Container, Row, Col, Form, Button, Card } from "react-bootstrap";
import {
  Envelope,
  Telephone,
  GeoAlt,
  Facebook,
  Twitter,
  Linkedin,
} from "react-bootstrap-icons";

export default function ContactPage() {
  return (
    // OUTER WRAPPER (no background)
    <div className="py-5">
      {/* INNER CONTAINER (background fixed here) */}
      <Container className="bg-light rounded-4 p-4 p-md-5">
        {/* HEADER */}
        <Row className="mb-5">
          <Col md={6}>
            <h2 className="fw-bold">Contact Us</h2>
          </Col>
          <Col md={6}>
            <p className="text-muted">
              Welcome to SkillBridge’s Pricing Plan page, where we offer two
              comprehensive options to cater to your needs. Free and Pro. We
              believe in providing flexible and affordable pricing options for
              our services.
            </p>
          </Col>
        </Row>

        {/* CONTENT */}
        <Row className="bg-white shadow-sm rounded-4 p-4">
          {/* LEFT : FORM */}
          <Col md={8}>
            <Form>
              <Row className="mb-3">
                <Col md={6}>
                  <Form.Label>First Name</Form.Label>
                  <Form.Control placeholder="Enter First Name" />
                </Col>
                <Col md={6}>
                  <Form.Label>Last Name</Form.Label>
                  <Form.Control placeholder="Enter Last Name" />
                </Col>
              </Row>

              <Row className="mb-3">
                <Col md={6}>
                  <Form.Label>Email</Form.Label>
                  <Form.Control type="email" placeholder="Enter your Email" />
                </Col>
                <Col md={6}>
                  <Form.Label>Phone</Form.Label>
                  <Form.Control placeholder="Enter Phone Number" />
                </Col>
              </Row>

              <Form.Group className="mb-3">
                <Form.Label>Subject</Form.Label>
                <Form.Control placeholder="Enter your Subject" />
              </Form.Group>

              <Form.Group className="mb-4">
                <Form.Label>Message</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={5}
                  placeholder="Enter your Message here..."
                />
              </Form.Group>

              <Button
                className="px-4 py-2 fw-semibold"
                style={{ background: "#FF9800", border: "none" }}
              >
                Send Your Message
              </Button>
            </Form>
          </Col>

          {/* RIGHT : CONTACT INFO */}
          <Col md={4}>
            <Card className="border-0 shadow-sm mb-3 text-center p-3">
              <Envelope size={22} className="mb-2" />
              <small className="text-muted">support@skillbridge.com</small>
            </Card>

            <Card className="border-0 shadow-sm mb-3 text-center p-3">
              <Telephone size={22} className="mb-2" />
              <small className="text-muted">+91 00000 00000</small>
            </Card>

            <Card className="border-0 shadow-sm mb-3 text-center p-3">
              <GeoAlt size={22} className="mb-2" />
              <small className="text-muted">Some Where in the World</small>
            </Card>

            <Card className="border-0 shadow-sm text-center p-3">
              <small className="text-muted mb-2 d-block">Social Profiles</small>
              <div className="d-flex justify-content-center gap-3">
                <Facebook />
                <Twitter />
                <Linkedin />
              </div>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}
