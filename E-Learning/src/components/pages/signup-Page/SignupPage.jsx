import React from "react";
import { Container, Row, Col, Card, Form, Button } from "react-bootstrap";

export default function SignupPage() {
  return (
    // OUTER CONTAINER (background + full height)
    <div className="min-vh-100 bg-white d-flex align-items-center">
      {/* INNER CONTAINER (content wrap) */}
      <Container>
        <Row className="align-items-center">
          {/* LEFT : TESTIMONIALS */}
          <Col md={6} className="px-5 d-none d-md-block">
            <h2 className="fw-bold mb-3">Students Testimonials</h2>
            <p className="text-muted mb-4">
              Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam
              eget elit id imperdiet et. Cras eu sit dignissim lorem nibh et.
            </p>

            <Card className="border-0 shadow-sm p-4 mb-3">
              <p className="text-muted mb-4">
                “The web design course provided a solid foundation for me. The
                instructors were knowledgeable and supportive, and the
                interactive learning environment was engaging. I highly
                recommend it.”
              </p>

              <div className="d-flex align-items-center justify-content-between">
                <div className="d-flex align-items-center">
                  <img
                    src="https://via.placeholder.com/40"
                    className="rounded-circle me-3"
                    alt="user"
                  />
                  <strong>Sarah L.</strong>
                </div>
                <Button size="sm" variant="light">
                  Read More
                </Button>
              </div>
            </Card>

            <div className="d-flex gap-2">
              <Button size="sm" variant="outline-secondary">
                ←
              </Button>
              <Button size="sm" variant="outline-secondary">
                →
              </Button>
            </div>
          </Col>

          {/* RIGHT : SIGN UP */}
          <Col md={6} className="d-flex justify-content-center">
            <Card
              className="border-0 shadow-lg p-4 p-md-5"
              style={{ width: "100%", maxWidth: 420 }}
            >
              <h3 className="fw-bold text-center mb-2">Sign Up</h3>
              <p className="text-center text-muted mb-4">
                Create an account to unlock exclusive features.
              </p>

              <Form>
                <Form.Group className="mb-3">
                  <Form.Label>Full Name</Form.Label>
                  <Form.Control type="text" placeholder="Enter your Name" />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Email</Form.Label>
                  <Form.Control type="email" placeholder="Enter your Email" />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Password</Form.Label>
                  <Form.Control
                    type="password"
                    placeholder="Enter your Password"
                  />
                </Form.Group>

                <Form.Check
                  className="mb-4"
                  label={
                    <span className="small text-muted">
                      I agree with{" "}
                      <a href="#" className="text-decoration-none">
                        Terms of Use
                      </a>{" "}
                      and{" "}
                      <a href="#" className="text-decoration-none">
                        Privacy Policy
                      </a>
                    </span>
                  }
                />

                <Button
                  className="w-100 fw-semibold mb-3"
                  style={{ background: "#FF9800", border: "none" }}
                >
                  Sign Up
                </Button>

                <div className="text-center text-muted mb-3">OR</div>

                <Button variant="light" className="w-100 border">
                  <img
                    src="https://developers.google.com/identity/images/g-logo.png"
                    width="18"
                    className="me-2"
                    alt="google"
                  />
                  Sign Up with Google
                </Button>

                <div className="text-center mt-4">
                  <small className="text-muted">
                    Already have an account?{" "}
                    <a href="#" className="fw-semibold">
                      Login ↗
                    </a>
                  </small>
                </div>
              </Form>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}
