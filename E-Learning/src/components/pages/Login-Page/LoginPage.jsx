import React, { useState } from "react";
import { Container, Row, Col, Form, Button, Card } from "react-bootstrap";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ email, password, rememberMe });
  };

  return (
    // Background full width
    <Container fluid className="min-vh-100 bg-white d-flex align-items-center">
      {/* FIXED WIDTH CONTAINER */}
      <Container>
        <Row className="align-items-center">
          {/* LEFT : TESTIMONIALS */}
          <Col md={6} className="px-4 d-none d-md-block">
            <h2 className="fw-bold mb-3">Students Testimonials</h2>
            <p className="text-muted mb-4">
              Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam
              eget elit id imperdiet et.
            </p>

            <Card className="border-0 shadow-sm p-4 mb-3">
              <p className="text-muted mb-4">
                “The web design course provided a solid foundation for me. The
                instructors were knowledgeable and supportive.”
              </p>

              <div className="d-flex align-items-center justify-content-between">
                <div className="d-flex align-items-center">
                  <img
                    src="https://via.placeholder.com/40"
                    className="rounded-circle me-3"
                    alt=""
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

          {/* RIGHT : LOGIN CARD */}
          <Col md={6} className="d-flex justify-content-center">
            <Card
              className="border-0 shadow-lg p-4 p-md-5 w-100"
              style={{ maxWidth: 420 }}
            >
              <h3 className="fw-bold text-center mb-2">Login</h3>
              <p className="text-center text-muted mb-4">
                Welcome back! Please log in to access your account.
              </p>

              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label>Email</Form.Label>
                  <Form.Control
                    type="email"
                    placeholder="Enter your Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-2">
                  <Form.Label>Password</Form.Label>
                  <Form.Control
                    type="password"
                    placeholder="Enter your Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </Form.Group>

                <div className="d-flex justify-content-between align-items-center mb-4">
                  <Form.Check
                    label="Remember Me"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                  />
                  <a href="#" className="text-decoration-none small">
                    Forgot Password?
                  </a>
                </div>

                <Button
                  type="submit"
                  className="w-100 fw-semibold mb-3"
                  style={{ background: "#FF9800", border: "none" }}
                >
                  Login
                </Button>

                <div className="text-center text-muted mb-3">OR</div>

                <Button variant="light" className="w-100 border">
                  <img
                    src="https://developers.google.com/identity/images/g-logo.png"
                    width="18"
                    className="me-2"
                    alt=""
                  />
                  Login with Google
                </Button>

                <div className="text-center mt-4">
                  <small className="text-muted">
                    Don’t have an account?{" "}
                    <a href="#" className="fw-semibold">
                      Sign Up ↗
                    </a>
                  </small>
                </div>
              </Form>
            </Card>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}
