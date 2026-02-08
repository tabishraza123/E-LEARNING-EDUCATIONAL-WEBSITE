import React from "react";
import { Container, Row, Col, Accordion, Button } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

export default function FAQSection() {
  return (
    <section className="py-5" style={{ backgroundColor: "#fafafa" }}>
      <Container fluid="lg">
        <Row className="g-4 align-items-start">
          {/* ===== LEFT CONTENT ===== */}
          <Col lg={4}>
            <div className="bg-white rounded-4 p-4 h-100">
              <h3 className="fw-bold mb-3">
                Frequently <br /> Asked Questions
              </h3>

              <p className="text-muted small mb-4">
                Still you have any questions? Contact our Team via
                support@skillbridge.com
              </p>

              <Button
                variant="light"
                className="rounded-3 border px-3 fw-semibold"
              >
                See All FAQs
              </Button>
            </div>
          </Col>

          {/* ===== RIGHT ACCORDION ===== */}
          <Col lg={8}>
            <Accordion defaultActiveKey="0" flush>
              {/* ITEM 1 */}
              <Accordion.Item
                eventKey="0"
                className="mb-3 border rounded-4 overflow-hidden"
              >
                <Accordion.Header>
                  Can I enroll in multiple courses at once?
                </Accordion.Header>
                <Accordion.Body className="text-muted small">
                  Absolutely! You can enroll in multiple courses simultaneously
                  and access them at your convenience.
                </Accordion.Body>
              </Accordion.Item>

              {/* ITEM 2 */}
              <Accordion.Item
                eventKey="1"
                className="mb-3 border rounded-4 overflow-hidden"
              >
                <Accordion.Header>
                  Enrollment Process for Different Courses
                </Accordion.Header>
                <Accordion.Body className="text-muted small d-flex justify-content-between align-items-center">
                  <span>
                    Learn how to enroll in different courses step by step.
                  </span>

                  <Button
                    variant="light"
                    className="rounded-circle border"
                    style={{ width: 36, height: 36 }}
                  >
                    →
                  </Button>
                </Accordion.Body>
              </Accordion.Item>

              {/* ITEM 3 */}
              <Accordion.Item
                eventKey="2"
                className="mb-3 border rounded-4 overflow-hidden"
              >
                <Accordion.Header>
                  What kind of support can I expect from instructors?
                </Accordion.Header>
                <Accordion.Body className="text-muted small">
                  Instructors provide guidance through discussions, feedback on
                  assignments, and direct support when needed.
                </Accordion.Body>
              </Accordion.Item>

              {/* ITEM 4 */}
              <Accordion.Item
                eventKey="3"
                className="mb-3 border rounded-4 overflow-hidden"
              >
                <Accordion.Header>
                  Are the courses self-paced or do they have specific start and
                  end dates?
                </Accordion.Header>
                <Accordion.Body className="text-muted small">
                  Most courses are self-paced, allowing you to learn on your own
                  schedule.
                </Accordion.Body>
              </Accordion.Item>

              {/* ITEM 5 */}
              <Accordion.Item
                eventKey="4"
                className="mb-3 border rounded-4 overflow-hidden"
              >
                <Accordion.Header>
                  Are there any prerequisites for the courses?
                </Accordion.Header>
                <Accordion.Body className="text-muted small">
                  Basic knowledge is helpful, but many beginner-friendly courses
                  require no prior experience.
                </Accordion.Body>
              </Accordion.Item>

              {/* ITEM 6 */}
              <Accordion.Item
                eventKey="5"
                className="border rounded-4 overflow-hidden"
              >
                <Accordion.Header>
                  Can I download the course materials for offline access?
                </Accordion.Header>
                <Accordion.Body className="text-muted small">
                  Yes, selected resources are available for offline access.
                </Accordion.Body>
              </Accordion.Item>
            </Accordion>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
