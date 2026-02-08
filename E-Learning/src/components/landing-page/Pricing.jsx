import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Pricing() {
  return (
    <section className="py-5" style={{ backgroundColor: "#F7F7F8" }}>
      <Container fluid="lg">
        {/* ===== HEADER ===== */}
        <div className="d-flex justify-content-between align-items-start mb-5">
          <div>
            <h2 className="fw-bold mb-2">Our Pricing</h2>
            <p className="text-muted small" style={{ maxWidth: "720px" }}>
              Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam
              eget elit id imperdiet et. Cras eu sit dignissim lorem nibh et.
            </p>
          </div>

          {/* Toggle (UI only) */}
          <div className="d-flex border rounded-3 overflow-hidden">
            <Button variant="warning" className="rounded-0 px-3 fw-semibold">
              Monthly
            </Button>
            <Button
              variant="light"
              className="rounded-0 px-3 fw-semibold border-start"
            >
              Yearly
            </Button>
          </div>
        </div>

        {/* ===== PLANS ===== */}
        <Row className="g-4 justify-content-center">
          {/* FREE PLAN */}
          <Col lg={5}>
            <Card className="h-100 border-0 rounded-4 shadow-sm">
              <Card.Body className="p-4 d-flex flex-column">
                <div className="text-center mb-4">
                  <span className="badge bg-light text-dark border px-3 py-2 rounded-3">
                    Free Plan
                  </span>
                  <h1 className="fw-bold mt-3 mb-0">$0</h1>
                  <small className="text-muted">/month</small>
                </div>

                <h6 className="fw-semibold mb-3 text-center">
                  Available Features
                </h6>

                <ul className="list-unstyled small text-muted mb-4">
                  <li className="mb-2">✔ Access to selected free courses.</li>
                  <li className="mb-2">
                    ✔ Limited course materials and resources.
                  </li>
                  <li className="mb-2">✔ Basic community support.</li>
                  <li className="mb-2">✔ No certification upon completion.</li>
                  <li className="mb-2">✖ Ad-supported platform.</li>
                  <li className="mb-2">✖ Access to exclusive Pro forums.</li>
                  <li>✖ Early access to new courses.</li>
                </ul>

                <Button
                  variant="warning"
                  className="mt-auto fw-semibold rounded-3"
                >
                  Get Started
                </Button>
              </Card.Body>
            </Card>
          </Col>

          {/* PRO PLAN */}
          <Col lg={5}>
            <Card className="h-100 border-0 rounded-4 shadow-sm">
              <Card.Body className="p-4 d-flex flex-column">
                <div className="text-center mb-4">
                  <span className="badge bg-light text-dark border px-3 py-2 rounded-3">
                    Pro Plan
                  </span>
                  <h1 className="fw-bold mt-3 mb-0">$79</h1>
                  <small className="text-muted">/month</small>
                </div>

                <h6 className="fw-semibold mb-3 text-center">
                  Available Features
                </h6>

                <ul className="list-unstyled small text-muted mb-4">
                  <li className="mb-2">✔ Unlimited access to all courses.</li>
                  <li className="mb-2">✔ Unlimited course materials.</li>
                  <li className="mb-2">✔ Priority support from instructors.</li>
                  <li className="mb-2">✔ Course completion certificates.</li>
                  <li className="mb-2">✔ Ad-free experience.</li>
                  <li className="mb-2">✔ Access to Pro community forums.</li>
                  <li>✔ Early access to new courses.</li>
                </ul>

                <Button
                  variant="warning"
                  className="mt-auto fw-semibold rounded-3"
                >
                  Get Started
                </Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
