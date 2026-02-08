import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import webdesign from "../../assets/images/webdesign.jpg";
import UIUX from "../../assets/images/UIUX.jpg";
import mobiledev from "../../assets/images/mobiledev.jpg";
import graphicdesign from "../../assets/images/graphicdesign.jpg";
import frontwebdev from "../../assets/images/frontwebdev.jpg";
import advancedjava from "../../assets/images/advancedjava.jpg";


export default function OurCourses() {
  return (
    <section className="py-5" style={{ backgroundColor: "#F7F7F8" }}>
      <Container fluid="lg">
        {/* ===== HEADER ===== */}
        <div className="d-flex justify-content-between align-items-start mb-5">
          <div>
            <h2 className="fw-bold mb-2">Our Courses</h2>
            <p className="text-muted small" style={{ maxWidth: "720px" }}>
              Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam
              eget elit id imperdiet et. Cras eu sit dignissim lorem nibh et.
            </p>
          </div>

          <Button variant="light" className="rounded-3 px-3 border">
            View All
          </Button>
        </div>

        {/* ===== COURSES GRID ===== */}
        <Row className="g-4">
          {/* CARD 1 */}
          <Col lg={6}>
            <Card className="h-100 border-0 rounded-4 shadow-sm">
              <img
                src={webdesign}
                alt="Web Design Fundamentals"
                className="img-fluid rounded-top-4"
                style={{ height: "220px", objectFit: "cover" }}
              />

              <Card.Body className="p-4 d-flex flex-column">
                <div className="d-flex gap-2 mb-3">
                  <span className="badge bg-light text-dark border">
                    4 Weeks
                  </span>
                  <span className="badge bg-light text-dark border">
                    Web Design Fundamentals
                  </span>
                </div>

                <h6 className="fw-semibold">Web Design Fundamentals</h6>
                <p className="text-muted small mb-2">By John Smith</p>

                <p className="text-muted small flex-grow-1">
                  Learn the fundamentals of web design, including HTML, CSS, and
                  responsive design principles.
                </p>

                <Button
                  variant="light"
                  className="w-100 rounded-3 border fw-semibold"
                >
                  Get It Now
                </Button>
              </Card.Body>
            </Card>
          </Col>

          {/* CARD 2 */}
          <Col lg={6}>
            <Card className="h-100 border-0 rounded-4 shadow-sm">
              <img
                src={UIUX}
                alt="UI/UX Design"
                className="img-fluid rounded-top-4"
                style={{ height: "220px", objectFit: "cover" }}
              />

              <Card.Body className="p-4 d-flex flex-column">
                <div className="d-flex gap-2 mb-3">
                  <span className="badge bg-light text-dark border">
                    6 Weeks
                  </span>
                  <span className="badge bg-light text-dark border">
                    UI/UX Design
                  </span>
                </div>

                <h6 className="fw-semibold">UI/UX Design</h6>
                <p className="text-muted small mb-2">By Emily Johnson</p>

                <p className="text-muted small flex-grow-1">
                  Master UI/UX principles, user research, prototyping, and
                  usability testing techniques.
                </p>

                <Button
                  variant="light"
                  className="w-100 rounded-3 border fw-semibold"
                >
                  Get It Now
                </Button>
              </Card.Body>
            </Card>
          </Col>

          {/* CARD 3 */}
          <Col lg={6}>
            <Card className="h-100 border-0 rounded-4 shadow-sm">
              <img
                src={mobiledev}
                alt="Mobile App Development"
                className="img-fluid rounded-top-4"
                style={{ height: "220px", objectFit: "cover" }}
              />

              <Card.Body className="p-4 d-flex flex-column">
                <div className="d-flex gap-2 mb-3">
                  <span className="badge bg-light text-dark border">
                    8 Weeks
                  </span>
                  <span className="badge bg-light text-dark border">
                    Mobile App Development
                  </span>
                </div>

                <h6 className="fw-semibold">Mobile App Development</h6>
                <p className="text-muted small mb-2">By David Brown</p>

                <p className="text-muted small flex-grow-1">
                  Learn to build native and cross-platform mobile applications
                  for iOS and Android platforms.
                </p>

                <Button
                  variant="light"
                  className="w-100 rounded-3 border fw-semibold"
                >
                  Get It Now
                </Button>
              </Card.Body>
            </Card>
          </Col>

          {/* CARD 4 */}
          <Col lg={6}>
            <Card className="h-100 border-0 rounded-4 shadow-sm">
              <img
                src={graphicdesign}
                alt="Graphic Design"
                className="img-fluid rounded-top-4"
                style={{ height: "220px", objectFit: "cover" }}
              />

              <Card.Body className="p-4 d-flex flex-column">
                <div className="d-flex gap-2 mb-3">
                  <span className="badge bg-light text-dark border">
                    6 Weeks
                  </span>
                  <span className="badge bg-light text-dark border">
                    Graphic Design
                  </span>
                </div>

                <h6 className="fw-semibold">Graphic Design for Beginners</h6>
                <p className="text-muted small mb-2">By Sarah Thompson</p>

                <p className="text-muted small flex-grow-1">
                  Learn typography, color theory, and visual communication
                  basics.
                </p>

                <Button
                  variant="light"
                  className="w-100 rounded-3 border fw-semibold"
                >
                  Get It Now
                </Button>
              </Card.Body>
            </Card>
          </Col>

          {/* CARD 5 */}
          <Col lg={6}>
            <Card className="h-100 border-0 rounded-4 shadow-sm">
              <img
                src={frontwebdev}
                alt="Front-End Development"
                className="img-fluid rounded-top-4"
                style={{ height: "220px", objectFit: "cover" }}
              />

              <Card.Body className="p-4 d-flex flex-column">
                <div className="d-flex gap-2 mb-3">
                  <span className="badge bg-light text-dark border">
                    10 Weeks
                  </span>
                  <span className="badge bg-light text-dark border">
                    Front-End Development
                  </span>
                </div>

                <h6 className="fw-semibold">Front-End Web Development</h6>
                <p className="text-muted small mb-2">By Michael Adams</p>

                <p className="text-muted small flex-grow-1">
                  Build modern, responsive websites using HTML, CSS, JavaScript,
                  and React.
                </p>

                <Button
                  variant="light"
                  className="w-100 rounded-3 border fw-semibold"
                >
                  Get It Now
                </Button>
              </Card.Body>
            </Card>
          </Col>

          {/* CARD 6 */}
          <Col lg={6}>
            <Card className="h-100 border-0 rounded-4 shadow-sm">
              <img
                src={advancedjava}
                alt="Advanced JavaScript"
                className="img-fluid rounded-top-4"
                style={{ height: "220px", objectFit: "cover" }}
              />

              <Card.Body className="p-4 d-flex flex-column">
                <div className="d-flex gap-2 mb-3">
                  <span className="badge bg-light text-dark border">
                    6 Weeks
                  </span>
                  <span className="badge bg-light text-dark border">
                    JavaScript
                  </span>
                </div>

                <h6 className="fw-semibold">Advanced JavaScript</h6>
                <p className="text-muted small mb-2">By Jennifer Wilson</p>

                <p className="text-muted small flex-grow-1">
                  Explore advanced JavaScript concepts like closures,
                  asynchronous programming, and performance optimization.
                </p>

                <Button
                  variant="light"
                  className="w-100 rounded-3 border fw-semibold"
                >
                  Get It Now
                </Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
