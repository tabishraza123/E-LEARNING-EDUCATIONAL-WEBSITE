import React from "react";
import { Container, Row, Col, Card, Badge } from "react-bootstrap";

export default function CurriculumSection() {
  return (
    <section className="py-5 bg-white">
      <Container fluid="lg">
        <Row className="g-4">
          {/* ===== 01 ===== */}
          <Col lg={6}>
            <Card className="h-100 border-0 rounded-4 shadow-sm">
              <Card.Body className="p-4">
                <h3 className="fw-bold text-end">01</h3>
                <h6 className="fw-semibold mb-3">
                  Introduction to UI/UX Design
                </h6>

                <div className="d-flex justify-content-between mb-2 small text-muted">
                  <span>Understanding UI/UX Design Principles</span>
                  <Badge bg="light" text="dark" className="border">
                    45 Minutes
                  </Badge>
                </div>

                <div className="d-flex justify-content-between mb-2 small text-muted">
                  <span>Importance of User-Centered Design</span>
                  <Badge bg="light" text="dark" className="border">
                    1 Hour
                  </Badge>
                </div>

                <div className="d-flex justify-content-between small text-muted">
                  <span>The Role of UI/UX Design in Product Development</span>
                  <Badge bg="light" text="dark" className="border">
                    45 Minutes
                  </Badge>
                </div>
              </Card.Body>
            </Card>
          </Col>

          {/* ===== 02 ===== */}
          <Col lg={6}>
            <Card className="h-100 border-0 rounded-4 shadow-sm">
              <Card.Body className="p-4">
                <h3 className="fw-bold text-end">02</h3>
                <h6 className="fw-semibold mb-3">User Research and Analysis</h6>

                <div className="d-flex justify-content-between mb-2 small text-muted">
                  <span>Conducting User Research and Interviews</span>
                  <Badge bg="light" text="dark" className="border">
                    1 Hour
                  </Badge>
                </div>

                <div className="d-flex justify-content-between mb-2 small text-muted">
                  <span>Analyzing User Needs and Behavior</span>
                  <Badge bg="light" text="dark" className="border">
                    1 Hour
                  </Badge>
                </div>

                <div className="d-flex justify-content-between small text-muted">
                  <span>Creating User Personas and Scenarios</span>
                  <Badge bg="light" text="dark" className="border">
                    45 Minutes
                  </Badge>
                </div>
              </Card.Body>
            </Card>
          </Col>

          {/* ===== 03 ===== */}
          <Col lg={6}>
            <Card className="h-100 border-0 rounded-4 shadow-sm">
              <Card.Body className="p-4">
                <h3 className="fw-bold text-end">03</h3>
                <h6 className="fw-semibold mb-3">
                  Wireframing and Prototyping
                </h6>

                <div className="d-flex justify-content-between mb-2 small text-muted">
                  <span>Introduction to Wireframing Tools and Techniques</span>
                  <Badge bg="light" text="dark" className="border">
                    1 Hour
                  </Badge>
                </div>

                <div className="d-flex justify-content-between mb-2 small text-muted">
                  <span>Creating Low-Fidelity Wireframes</span>
                  <Badge bg="light" text="dark" className="border">
                    1 Hour
                  </Badge>
                </div>

                <div className="d-flex justify-content-between small text-muted">
                  <span>Prototyping and Interactive Mockups</span>
                  <Badge bg="light" text="dark" className="border">
                    1 Hour
                  </Badge>
                </div>
              </Card.Body>
            </Card>
          </Col>

          {/* ===== 04 ===== */}
          <Col lg={6}>
            <Card className="h-100 border-0 rounded-4 shadow-sm">
              <Card.Body className="p-4">
                <h3 className="fw-bold text-end">04</h3>
                <h6 className="fw-semibold mb-3">Visual Design and Branding</h6>

                <div className="d-flex justify-content-between mb-2 small text-muted">
                  <span>Color Theory and Typography in UI Design</span>
                  <Badge bg="light" text="dark" className="border">
                    1 Hour
                  </Badge>
                </div>

                <div className="d-flex justify-content-between mb-2 small text-muted">
                  <span>Visual Hierarchy and Layout Design</span>
                  <Badge bg="light" text="dark" className="border">
                    1 Hour
                  </Badge>
                </div>

                <div className="d-flex justify-content-between small text-muted">
                  <span>Creating a Strong Brand Identity</span>
                  <Badge bg="light" text="dark" className="border">
                    45 Minutes
                  </Badge>
                </div>
              </Card.Body>
            </Card>
          </Col>

          {/* ===== 05 ===== */}
          <Col lg={6}>
            <Card className="h-100 border-0 rounded-4 shadow-sm">
              <Card.Body className="p-4">
                <h3 className="fw-bold text-end">05</h3>
                <h6 className="fw-semibold mb-3">
                  Usability Testing and Iteration
                </h6>

                <div className="d-flex justify-content-between mb-2 small text-muted">
                  <span>Usability Testing Methods and Techniques</span>
                  <Badge bg="light" text="dark" className="border">
                    1 Hour
                  </Badge>
                </div>

                <div className="d-flex justify-content-between mb-2 small text-muted">
                  <span>Analyzing Usability Test Results</span>
                  <Badge bg="light" text="dark" className="border">
                    45 Minutes
                  </Badge>
                </div>

                <div className="d-flex justify-content-between small text-muted">
                  <span>Iterating and Improving UX Designs</span>
                  <Badge bg="light" text="dark" className="border">
                    45 Minutes
                  </Badge>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
