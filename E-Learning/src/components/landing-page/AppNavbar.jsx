import React from "react";
import { Navbar, Nav, Container, Button } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import Logo from "../../assets/images/Logo.svg";

export default function AppNavbar() {
  return (
    <>
      {/* TOP PROMO BAR (full width) */}

      <Container fluid="lg">
        <div
          className="w-100 text-center text-white py-2 small fw-semibold"
          style={{ backgroundColor: "#ff9500" }}
        >
          Free Courses 🌟 Sale Ends Soon, Get It Now →
        </div>
      </Container>

      {/* MAIN NAVBAR */}
      <Navbar expand="lg" className="py-3">
        {/* BACKGROUND FIXED TO CONTAINER */}
        <Container
          fluid="lg"
          className="rounded-4 px-4"
          style={{ backgroundColor: "#F7F7F8" }}
        >
          {/* LEFT: LOGO + NAV LINKS */}
          <div className="d-flex align-items-center">
            {/* LOGO */}
            <Navbar.Brand href="/" className="d-flex align-items-center me-3">
              <img src={Logo} alt="Logo" height="36" />
            </Navbar.Brand>

            {/* NAV LINKS */}
            <Nav className="gap-lg-4">
              <Nav.Link href="/" className="fw-medium">
                Home
              </Nav.Link>
              <Nav.Link href="/courses" className="fw-medium">
                Courses
              </Nav.Link>
              <Nav.Link href="/about" className="fw-medium">
                About Us
              </Nav.Link>
              <Nav.Link href="/pricing" className="fw-medium">
                Pricing
              </Nav.Link>
              <Nav.Link href="/contact" className="fw-medium">
                Contact
              </Nav.Link>
            </Nav>
          </div>

          {/* TOGGLE (MOBILE) */}
          <Navbar.Toggle aria-controls="main-navbar" />

          {/* RIGHT: ACTIONS */}
          <Navbar.Collapse id="main-navbar">
            <div className="ms-auto d-flex align-items-center gap-3">
              <Nav.Link href="/signup" className="fw-medium">
                Sign Up
              </Nav.Link>

              <Button
                href="/login"
                className="px-4 rounded-3 border-0"
                style={{ backgroundColor: "#ff9500" }}
              >
                Login
              </Button>
            </div>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </>
  );
}
