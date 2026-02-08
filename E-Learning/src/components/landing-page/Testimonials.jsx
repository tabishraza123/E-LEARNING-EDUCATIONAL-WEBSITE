import React from "react";
import { Container, Row, Col, Card, Button, Image } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Testimonials() {
  const testimonials = [
    {
      text: "The web design course provided a solid foundation for me. The instructors were knowledgeable and supportive, and the interactive learning environment was engaging. I highly recommend it!",
      name: "Sarah L.",
      img: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
      text: "The UI/UX design course exceeded my expectations. The instructor’s expertise and practical assignments helped me improve my design skills.",
      name: "Jason M.",
      img: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      text: "The mobile app development course was fantastic! Step-by-step tutorials and hands-on projects helped me a lot.",
      name: "Emily R.",
      img: "https://randomuser.me/api/portraits/women/65.jpg",
    },
    {
      text: "I enrolled in the graphic design course as a beginner, and it was the perfect starting point.",
      name: "Michael K.",
      img: "https://randomuser.me/api/portraits/men/76.jpg",
    },
  ];

  return (
    <section className="py-5" style={{ backgroundColor: "#F7F7F8" }}>
      <Container fluid="lg">
        {/* HEADER */}
        <div className="d-flex justify-content-between align-items-start mb-5">
          <div>
            <h2 className="fw-bold mb-2">Our Testimonials</h2>
            <p className="text-muted small" style={{ maxWidth: "720px" }}>
              Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam
              eget elit id imperdiet et.
            </p>
          </div>

          <Button variant="light" className="rounded-3 px-3 border">
            View All
          </Button>
        </div>

        {/* TESTIMONIAL CARDS */}
        <Row className="g-4">
          {testimonials.map((item, index) => (
            <Col lg={6} key={index}>
              <Card className="h-100 border-0 rounded-4 shadow-sm">
                <Card.Body className="p-4 d-flex flex-column">
                  <p className="text-muted small flex-grow-1">{item.text}</p>

                  <div className="d-flex align-items-center justify-content-between mt-3">
                    <div className="d-flex align-items-center gap-3">
                      <Image
                        src={item.img}
                        roundedCircle
                        width={44}
                        height={44}
                        alt={item.name}
                      />
                      <span className="fw-semibold">{item.name}</span>
                    </div>

                    <Button
                      variant="light"
                      className="rounded-3 border px-3 small"
                    >
                      Read Full Story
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
