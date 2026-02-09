import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import {
  Envelope,
  Telephone,
  GeoAlt,
  Facebook,
  Twitter,
  Linkedin,
} from "react-bootstrap-icons";
import "bootstrap/dist/css/bootstrap.min.css";
import Logo from "../../assets/images/Logo.svg";

export default function Footer() {
  return (
    <Container fluid="lg">
      <footer
        className="bg-white pt-5 border-top"
        style={{ backgroundColor: "#F7F7F8" }}
      >
        {/*  HEADER   */}
        <Row className="gy-4">
          {/* LEFT: LOGO + CONTACT */}
          <Col lg={4}>
            <div className="mb-3">
              <img src={Logo} alt="Skillbridge" height="40" />
            </div>

            <div className="d-flex align-items-center gap-2 mb-2 text-muted small">
              <Envelope />
              <span>hello@skillbridge.com</span>
            </div>

            <div className="d-flex align-items-center gap-2 mb-2 text-muted small">
              <Telephone />
              <span>+91 91813 25 2309</span>
            </div>

            <div className="d-flex align-items-center gap-2 text-muted small">
              <GeoAlt />
              <span>Somewhere in the World</span>
            </div>
          </Col>

          {/* CENTER: HOME LINKS */}
          <Col lg={3}>
            <h6 className="fw-semibold mb-3">Home</h6>
            <ul className="list-unstyled text-muted small">
              <li className="mb-2">Benefits</li>
              <li className="mb-2">Our Courses</li>
              <li className="mb-2">Our Testimonials</li>
              <li>Our FAQ</li>
            </ul>
          </Col>

          {/* ABOUT */}
          <Col lg={3}>
            <h6 className="fw-semibold mb-3">About Us</h6>
            <ul className="list-unstyled text-muted small mb-4">
              <li className="mb-2">Company</li>
              <li className="mb-2">Achievements</li>
              <li>Our Goals</li>
            </ul>
          </Col>

          {/* SOCIAL */}
          <Col lg={2}>
            <h6 className="fw-semibold mb-2">Social Profiles</h6>
            <div className="d-flex gap-3">
              <span className="border rounded-3 p-2">
                <Facebook />
              </span>
              <span className="border rounded-3 p-2">
                <Twitter />
              </span>
              <span className="border rounded-3 p-2">
                <Linkedin />
              </span>
            </div>
          </Col>
        </Row>

        {/*  FOOTER  */}
        <div className="text-center text-muted small mt-5 pt-3 border-top">
          © 2023 Skillbridge. All rights reserved.
        </div>
      </footer>
    </Container>
  );
}
