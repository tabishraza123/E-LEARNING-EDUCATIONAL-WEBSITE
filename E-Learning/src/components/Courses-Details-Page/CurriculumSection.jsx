import React from "react";
import { Container, Row, Col, Card, Badge } from "react-bootstrap";

export default function CoursesPage() {
  return (
    <Container fluid="lg">
      {/* ================== COURSE BANNER ================== */}
      <section className="py-5 bg-white">
        <Row className="align-items-center">
          <Col lg={6}>
            <h1
              className="fw-bold mb-0"
              style={{
                fontSize: "32px",
                lineHeight: "1.3",
                color: "#1a1a1a",
              }}
            >
              UI/UX Design Course
            </h1>
          </Col>

          <Col lg={6}>
            <p
              className="text-muted mb-0"
              style={{
                fontSize: "14px",
                lineHeight: "1.7",
                maxWidth: "520px",
              }}
            >
              Welcome to our UI/UX Design course! This comprehensive program
              will equip you with the knowledge and skills to create exceptional
              user interfaces (UI) and enhance user experiences (UX). Dive into
              the world of design thinking, wireframing, prototyping, and
              usability testing. Below is an overview of the curriculum.
            </p>
          </Col>
        </Row>
      </section>

      {/* ================== YOUTUBE VIDEO ================== */}
      <section className="py-5 bg-white">
        <div className="ratio ratio-16x9 rounded-4 overflow-hidden shadow-sm">
          <iframe
            width="560"
            height="315"
            src="https://www.youtube.com/embed/AiFsI8Iyt2Q?si=uDpbpPW4LZ2lVHrh"
            title="YouTube video player"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerpolicy="strict-origin-when-cross-origin"
            allowfullscreen
          ></iframe>
        </div>
      </section>

      {/* ================== CURRICULUM SECTION ================== */}
      <section className="py-5 bg-white">
        <Row className="g-4">
          {[
            {
              no: "01",
              title: "Introduction to UI/UX Design",
              items: [
                ["Understanding UI/UX Design Principles", "45 Minutes"],
                ["Importance of User-Centered Design", "1 Hour"],
                ["Role of UI/UX in Product Development", "45 Minutes"],
              ],
            },
            {
              no: "02",
              title: "User Research and Analysis",
              items: [
                ["Conducting User Research and Interviews", "1 Hour"],
                ["Analyzing User Needs and Behavior", "1 Hour"],
                ["Creating User Personas and Scenarios", "45 Minutes"],
              ],
            },
            {
              no: "03",
              title: "Wireframing and Prototyping",
              items: [
                ["Introduction to Wireframing Tools", "1 Hour"],
                ["Creating Low-Fidelity Wireframes", "1 Hour"],
                ["Prototyping and Interactive Mockups", "1 Hour"],
              ],
            },
            {
              no: "04",
              title: "Visual Design and Branding",
              items: [
                ["Color Theory and Typography", "1 Hour"],
                ["Visual Hierarchy and Layout Design", "1 Hour"],
                ["Creating a Strong Brand Identity", "45 Minutes"],
              ],
            },
            {
              no: "05",
              title: "Usability Testing and Iteration",
              items: [
                ["Usability Testing Methods", "1 Hour"],
                ["Analyzing Usability Test Results", "45 Minutes"],
                ["Iterating and Improving UX Designs", "45 Minutes"],
              ],
            },
          ].map((section, index) => (
            <Col lg={6} key={index}>
              <Card className="h-100 border-0 rounded-4 shadow-sm">
                <Card.Body className="p-4">
                  <h3 className="fw-bold text-end">{section.no}</h3>
                  <h6 className="fw-semibold mb-3">{section.title}</h6>

                  {section.items.map((item, i) => (
                    <div
                      key={i}
                      className="d-flex justify-content-between mb-2 small text-muted"
                    >
                      <span>{item[0]}</span>
                      <Badge bg="light" text="dark" className="border">
                        {item[1]}
                      </Badge>
                    </div>
                  ))}
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </section>
    </Container>
  );
}
