import React from "react";
import { Container, Row, Col } from "react-bootstrap";

export default function CoursesBanner() {
  return (
    <Container fluid="lg">
      <section className="py-5 " style={{ backgroundColor: "#F7F7F8" }}>
        <Row className="align-items-center">
          {/* LEFT TITLE */}
          <Col lg={6}>
            <h1
              className="fw-bold mb-0"
              style={{
                fontSize: "32px",
                lineHeight: "1.3",
                color: "#1a1a1a",
              }}
            >
              Online Courses on Design and Development
            </h1>
          </Col>

          {/* RIGHT DESCRIPTION */}
          <Col lg={6}>
            <p
              className="text-muted mb-0"
              style={{
                fontSize: "14px",
                lineHeight: "1.7",
                maxWidth: "520px",
              }}
            >
              Welcome to our online course page, where you can enhance your
              skills in design and development. Choose from carefully curated
              selection of 10 courses designed to provide you with comprehensive
              knowledge and practical experience. Explore the courses below and
              find the perfect fit for your learning journey.
            </p>
          </Col>
        </Row>
      </section>
    </Container>
  );
}
