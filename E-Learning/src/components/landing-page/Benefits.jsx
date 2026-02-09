import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { ArrowUpRight } from "react-bootstrap-icons";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Benefits() {
  const benefits = [
    {
      no: "01",
      title: "Flexible Learning Schedule",
      desc: "Fit your coursework around your existing commitments and obligations.",
    },
    {
      no: "02",
      title: "Expert Instruction",
      desc: "Learn from industry experts who have hands-on experience in design and development.",
    },
    {
      no: "03",
      title: "Diverse Course Offerings",
      desc: "Explore a wide range of design and development courses covering various topics.",
    },
    {
      no: "04",
      title: "Updated Curriculum",
      desc: "Access courses with up-to-date content reflecting the latest trends and industry practices.",
    },
    {
      no: "05",
      title: "Practical Projects and Assignments",
      desc: "Develop a portfolio showcasing your skills and abilities to potential employers.",
    },
    {
      no: "06",
      title: "Interactive Learning Environment",
      desc: "Collaborate with fellow learners, exchanging ideas and feedback to enhance your understanding.",
    },
  ];

  return (
    // OUTER SECTION (no background)
    <section className="py-5">
      {/* INNER CONTAINER (background fixed here) */}
      <Container
        fluid="lg"
        className="rounded-4 p-4 p-md-5"
        style={{ backgroundColor: "#F7F7F8" }}
      >
        {/* HEADER */}
        <div className="d-flex justify-content-between align-items-start mb-5">
          <div>
            <h2 className="fw-bold mb-2">Benefits</h2>
            <p className="text-muted small mb-0" style={{ maxWidth: "720px" }}>
              Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam
              eget elit id imperdiet et. Cras eu sit dignissim lorem nibh et.
            </p>
          </div>

          <Button variant="light" className="rounded-3 px-3 py-2 border">
            View All
          </Button>
        </div>

        {/* CARDS GRID */}
        <Row className="g-4">
          {benefits.map((item, index) => (
            <Col lg={4} md={6} key={index}>
              <Card className="h-100 border-0 rounded-4 shadow-sm">
                <Card.Body className="d-flex flex-column p-4">
                  {/* Number */}
                  <div
                    className="fw-bold text-end mb-3"
                    style={{ fontSize: "48px", color: "#1a1a1a" }}
                  >
                    {item.no}
                  </div>

                  {/* Title */}
                  <h6 className="fw-semibold mb-2">{item.title}</h6>

                  {/* Description */}
                  <p className="text-muted small flex-grow-1 mb-4">
                    {item.desc}
                  </p>

                  {/* Arrow Button */}
                  <div className="text-end">
                    <Button variant="light" className="rounded-3 p-2 border">
                      <ArrowUpRight
                        size={18}
                        style={{ color: "#FF9500", strokeWidth: 2.5 }}
                      />
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}
