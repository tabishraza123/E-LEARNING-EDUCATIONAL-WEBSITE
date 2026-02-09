import React from "react";
import { Container, Row, Col, Button, Badge, Card } from "react-bootstrap";
import devone from "../../assets/images/devone.jpg";
import devtwo from "../../assets/images/devtwo.jpg";
import devthree from "../../assets/images/devthree.jpg";

import UIUXone from "../../assets/images/UIUXone.jpg";
import UIUXtwo from "../../assets/images/UIUXtwo.jpg";
import UIUXthree from "../../assets/images/UIUXthree.jpg";

import appone from "../../assets/images/appone.jpg";
import apptwo from "../../assets/images/apptwo.jpg";
import appthree from "../../assets/images/appthree.jpg";

import graphicone from "../../assets/images/graphicone.jpg";
import graphictwo from "../../assets/images/graphictwo.jpg";
import graphicthree from "../../assets/images/graphicthree.jpg";

import frontone from "../../assets/images/frontone.jpg";
import fronttwo from "../../assets/images/fronttwo.jpg";
import frontthree from "../../assets/images/frontthree.jpg";

import { useNavigate } from "react-router-dom";

export default function CourseDetail() {
  const navigate = useNavigate();
  const ViewCourse = () => {
    navigate("/CurriculumSection"); // Products page route
  };
  return (
    <Container fluid="lg">
      <section className="py-5 " style={{ backgroundColor: "#F7F7F8" }}>
        {/* Card 1*/}

        <Row className="align-items-start mb-4">
          <Col lg={9}>
            <h3 className="fw-bold mb-2">Web Design Fundamentals</h3>
            <p className="text-muted small mb-0">
              Learn the fundamentals of web design, including HTML, CSS, and
              responsive design principles. Develop the skills to create
              visually appealing and user-friendly websites.
            </p>
          </Col>

          <Col lg={3} className="text-lg-end mt-3 mt-lg-0">
            <Button
              variant="light"
              className="border rounded-3 px-4"
              onClick={ViewCourse}
            >
              View Course
            </Button>
          </Col>
        </Row>

        {/*  IMAGE */}
        <Row className="g-3 mb-4">
          <Col lg={4}>
            <img
              src={devone}
              className="img-fluid rounded-3"
              style={{ height: "320px", objectFit: "cover" }}
            />
          </Col>
          <Col lg={4}>
            <img
              src={devtwo}
              className="img-fluid rounded-3"
              style={{ height: "320px", objectFit: "cover" }}
            />
          </Col>
          <Col lg={4}>
            <img
              src={devthree}
              className="img-fluid rounded-3"
              style={{ height: "320px", objectFit: "cover" }}
            />
          </Col>
        </Row>

        {/*  META INFO  */}
        <Row className="align-items-center mb-5">
          <Col className="d-flex gap-3">
            <Badge bg="light" text="dark" className="border px-3 py-2">
              4 Weeks
            </Badge>
            <Badge bg="light" text="dark" className="border px-3 py-2">
              Beginner
            </Badge>
          </Col>

          <Col className="text-end text-muted small">By John Smith</Col>
        </Row>

        {/*  CURRICULUM */}
        <Card className="border-0 rounded-4 bg-light">
          <Card.Body className="p-4">
            <h6 className="fw-semibold mb-4">Curriculum</h6>

            <Row className="g-4">
              {[
                "Introduction to HTML",
                "Styling with CSS",
                "Introduction to Responsive Design",
                "Design Principles for Web",
                "Building a Basic Website",
              ].map((item, index) => (
                <Col lg={2} md={4} sm={6} key={index}>
                  <div className="bg-white rounded-3 p-3 h-100">
                    <h5 className="fw-bold mb-1">
                      {String(index + 1).padStart(2, "0")}
                    </h5>
                    <p className="text-muted small mb-0">{item}</p>
                  </div>
                </Col>
              ))}
            </Row>
          </Card.Body>
        </Card>

        {/* Card 2 */}

        <Row className="align-items-start mb-4">
          <Col lg={9}>
            <h3 className="fw-bold mb-2">UI/UX Design</h3>
            <p className="text-muted small mb-0">
              Learn the fundamentals of web design, including HTML, CSS, and
              responsive design principles. Develop the skills to create
              visually appealing and user-friendly websites.
            </p>
          </Col>

          <Col lg={3} className="text-lg-end mt-3 mt-lg-0">
            <Button variant="light" className="border rounded-3 px-4" onClick={ViewCourse}>
              
              View Course
            </Button>
          </Col>
        </Row>

        {/*  IMAGE  */}
        <Row className="g-3 mb-4">
          <Col lg={4}>
            <img
              src={UIUXone}
              className="img-fluid rounded-3"
              style={{ height: "320px", objectFit: "cover" }}
            />
          </Col>
          <Col lg={4}>
            <img
              src={UIUXtwo}
              className="img-fluid rounded-3"
              style={{ height: "320px", objectFit: "cover" }}
            />
          </Col>
          <Col lg={4}>
            <img
              src={UIUXthree}
              className="img-fluid rounded-3"
              style={{ height: "320px", objectFit: "cover" }}
            />
          </Col>
        </Row>

        {/*  META INFO  */}
        <Row className="align-items-center mb-5">
          <Col className="d-flex gap-3">
            <Badge bg="light" text="dark" className="border px-3 py-2">
              4 Weeks
            </Badge>
            <Badge bg="light" text="dark" className="border px-3 py-2">
              Beginner
            </Badge>
          </Col>

          <Col className="text-end text-muted small">By John Smith</Col>
        </Row>

        {/*  CURRICULUM  */}
        <Card className="border-0 rounded-4 bg-light">
          <Card.Body className="p-4">
            <h6 className="fw-semibold mb-4">Curriculum</h6>

            <Row className="g-4">
              {[
                "Introduction to UI/UX Design",
                "User Research and Presonas",
                "Wireframing and Prototyping",
                "Visual Design and Branding",
                "Usability Testing and Iteration",
              ].map((item, index) => (
                <Col lg={2} md={4} sm={6} key={index}>
                  <div className="bg-white rounded-3 p-3 h-100">
                    <h5 className="fw-bold mb-1">
                      {String(index + 1).padStart(2, "0")}
                    </h5>
                    <p className="text-muted small mb-0">{item}</p>
                  </div>
                </Col>
              ))}
            </Row>
          </Card.Body>
        </Card>

        {/* Card 3 */}

        <Row className="align-items-start mb-4">
          <Col lg={9}>
            <h3 className="fw-bold mb-2">Mobile App Development</h3>
            <p className="text-muted small mb-0">
              Learn the fundamentals of web design, including HTML, CSS, and
              responsive design principles. Develop the skills to create
              visually appealing and user-friendly websites.
            </p>
          </Col>

          <Col lg={3} className="text-lg-end mt-3 mt-lg-0">
            <Button variant="light" className="border rounded-3 px-4" onClick={ViewCourse}    >
              View Course
            </Button>
          </Col>
        </Row>

        {/* IMAGE */}
        <Row className="g-3 mb-4">
          <Col lg={4}>
            <img
              src={appone}
              className="img-fluid rounded-3"
              style={{ height: "320px", objectFit: "cover" }}
            />
          </Col>
          <Col lg={4}>
            <img
              src={apptwo}
              className="img-fluid rounded-3"
              style={{ height: "320px", objectFit: "cover" }}
            />
          </Col>
          <Col lg={4}>
            <img
              src={appthree}
              className="img-fluid rounded-3"
              style={{ height: "320px", objectFit: "cover" }}
            />
          </Col>
        </Row>

        {/*  META INFO  */}
        <Row className="align-items-center mb-5">
          <Col className="d-flex gap-3">
            <Badge bg="light" text="dark" className="border px-3 py-2">
              4 Weeks
            </Badge>
            <Badge bg="light" text="dark" className="border px-3 py-2">
              Beginner
            </Badge>
          </Col>

          <Col className="text-end text-muted small">By John Smith</Col>
        </Row>

        {/*  CURRICULUM  */}
        <Card className="border-0 rounded-4 bg-light">
          <Card.Body className="p-4">
            <h6 className="fw-semibold mb-4">Curriculum</h6>

            <Row className="g-4">
              {[
                "Introduction to Mobile App Development",
                "Fundamentals of Swift Programing (ios)",
                "Fundamentals of Kotlin Programing (Android)",
                "Building User Interfaces",
                "App Deployment and Testing",
              ].map((item, index) => (
                <Col lg={2} md={4} sm={6} key={index}>
                  <div className="bg-white rounded-3 p-3 h-100">
                    <h5 className="fw-bold mb-1">
                      {String(index + 1).padStart(2, "0")}
                    </h5>
                    <p className="text-muted small mb-0">{item}</p>
                  </div>
                </Col>
              ))}
            </Row>
          </Card.Body>
        </Card>

        {/* Card 4 */}

        <Row className="align-items-start mb-4">
          <Col lg={9}>
            <h3 className="fw-bold mb-2">Graphic Design fro Beginners</h3>
            <p className="text-muted small mb-0">
              Learn the fundamentals of web design, including HTML, CSS, and
              responsive design principles. Develop the skills to create
              visually appealing and user-friendly websites.
            </p>
          </Col>

          <Col lg={3} className="text-lg-end mt-3 mt-lg-0">
            <Button variant="light" className="border rounded-3 px-4" onClick={ViewCourse}>
              View Course
            </Button>
          </Col>
        </Row>

        {/*  IMAGE */}
        <Row className="g-3 mb-4">
          <Col lg={4}>
            <img
              src={graphicone}
              className="img-fluid rounded-3"
              style={{ height: "320px", objectFit: "cover" }}
            />
          </Col>
          <Col lg={4}>
            <img
              src={graphictwo}
              className="img-fluid rounded-3"
              style={{ height: "320px", objectFit: "cover" }}
            />
          </Col>
          <Col lg={4}>
            <img
              src={graphicthree}
              className="img-fluid rounded-3"
              style={{ height: "320px", objectFit: "cover" }}
            />
          </Col>
        </Row>

        {/* META INFO  */}
        <Row className="align-items-center mb-5">
          <Col className="d-flex gap-3">
            <Badge bg="light" text="dark" className="border px-3 py-2">
              4 Weeks
            </Badge>
            <Badge bg="light" text="dark" className="border px-3 py-2">
              Beginner
            </Badge>
          </Col>

          <Col className="text-end text-muted small">By John Smith</Col>
        </Row>

        {/*  CURRICULUM  */}
        <Card className="border-0 rounded-4 bg-light">
          <Card.Body className="p-4">
            <h6 className="fw-semibold mb-4">Curriculum</h6>

            <Row className="g-4">
              {[
                "Introduction to Grophic Design",
                "Typogroply and Color Theory",
                "Layout Design and Composition",
                "Image Editing and Manipulation",
                "Designing Print and Digital Meidia",
              ].map((item, index) => (
                <Col lg={2} md={4} sm={6} key={index}>
                  <div className="bg-white rounded-3 p-3 h-100">
                    <h5 className="fw-bold mb-1">
                      {String(index + 1).padStart(2, "0")}
                    </h5>
                    <p className="text-muted small mb-0">{item}</p>
                  </div>
                </Col>
              ))}
            </Row>
          </Card.Body>
        </Card>

        {/* card 5 */}

        <Row className="align-items-start mb-4">
          <Col lg={9}>
            <h3 className="fw-bold mb-2">Front-End Web Development</h3>
            <p className="text-muted small mb-0">
              Learn the fundamentals of web design, including HTML, CSS, and
              responsive design principles. Develop the skills to create
              visually appealing and user-friendly websites.
            </p>
          </Col>

          <Col lg={3} className="text-lg-end mt-3 mt-lg-0">
            <Button variant="light" className="border rounded-3 px-4" onClick={ViewCourse}>
              View Course
            </Button>
          </Col>
        </Row>

        {/*  IMAGE */}
        <Row className="g-3 mb-4">
          <Col lg={4}>
            <img
              src={frontone}
              className="img-fluid rounded-3"
              style={{ height: "320px", objectFit: "cover" }}
            />
          </Col>
          <Col lg={4}>
            <img
              src={fronttwo}
              className="img-fluid rounded-3"
              style={{ height: "320px", objectFit: "cover" }}
            />
          </Col>
          <Col lg={4}>
            <img
              src={frontthree}
              className="img-fluid rounded-3"
              style={{ height: "320px", objectFit: "cover" }}
            />
          </Col>
        </Row>

        {/* META INFO */}
        <Row className="align-items-center mb-5">
          <Col className="d-flex gap-3">
            <Badge bg="light" text="dark" className="border px-3 py-2">
              4 Weeks
            </Badge>
            <Badge bg="light" text="dark" className="border px-3 py-2">
              Beginner
            </Badge>
          </Col>

          <Col className="text-end text-muted small">By John Smith</Col>
        </Row>

        {/*  CURRICULUM  */}
        <Card className="border-0 rounded-4 bg-light">
          <Card.Body className="p-4">
            <h6 className="fw-semibold mb-4">Curriculum</h6>

            <Row className="g-4">
              {[
                "HTML Fundamentals",
                "CSS Styling and Layouts",
                "JavaScript Basics",
                "Building Responsive Websites",
                "Introduction to Bootstrap and React",
              ].map((item, index) => (
                <Col lg={2} md={4} sm={6} key={index}>
                  <div className="bg-white rounded-3 p-3 h-100">
                    <h5 className="fw-bold mb-1">
                      {String(index + 1).padStart(2, "0")}
                    </h5>
                    <p className="text-muted small mb-0">{item}</p>
                  </div>
                </Col>
              ))}
            </Row>
          </Card.Body>
        </Card>
      </section>
    </Container>
  );
}
