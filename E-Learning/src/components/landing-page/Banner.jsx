import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import zapier from "../../assets/images/zapier.svg";
import Spotify from "../../assets/images/Spotify.svg";
import zoom from "../../assets/images/Zoom.svg";
import amazon from "../../assets/images/amazon.svg";
import adobe from "../../assets/images/adobe.svg";
import notion from "../../assets/images/notion.svg";
import netflix from "../../assets/images/netflix.svg";
import bolt from "../../assets/images/bolt.svg";

export default function CreativeBanner() {
  return (
    // OUTER SECTION (no background)
    <section className="py-5">
      {/* INNER CONTAINER (background fixed here) */}
      <Container
        fluid="lg"
        className="rounded-4 py-5"
        style={{ backgroundColor: "#F7F7F8" }}
      >
        <Row className="align-items-center justify-content-center">
          {/* LEFT CONTENT */}
          <Col className="mb-5 mb-lg-0 text-center">
            {/* Heading row */}
            <div className="d-flex align-items-center gap-3 mb-4 justify-content-center">
              <div
                className="d-flex align-items-center justify-content-center rounded-circle"
                style={{
                  width: 56,
                  height: 56,
                  backgroundColor: "#FFF4E5",
                }}
              >
                <img src={bolt} alt="icon" style={{ width: 26, height: 26 }} />
              </div>

              <h1 className="fw-bold mb-0 display-5">
                <span style={{ color: "#ff9500" }}>Unlock</span> Your Creative
                Potential
              </h1>
            </div>

            <p className="fs-5 text-muted mb-2">
              with Online Design and Development Courses.
            </p>

            <p className="text-muted mb-4">
              Learn from Industry Experts and Enhance your Skills.
            </p>

            {/* CTA buttons */}
            <div className="d-flex gap-3 flex-wrap justify-content-center">
              <Button
                size="lg"
                className="fw-semibold px-4 border-0"
                style={{ backgroundColor: "#ff9500", color: "#000" }}
              >
                Explore Courses
              </Button>

              <Button
                size="lg"
                variant="outline-dark"
                className="fw-semibold px-4"
              >
                View Pricing
              </Button>
            </div>
          </Col>
        </Row>

        {/* BRAND LOGOS */}
        <div className="bg-light py-4 mt-5 rounded-3">
          <div className="d-flex justify-content-center align-items-center flex-wrap gap-4">
            <img src={zapier} alt="Zapier" height="36" />
            <img src={Spotify} alt="Spotify" height="36" />
            <img src={zoom} alt="Zoom" height="36" />
            <img src={amazon} alt="Amazon" height="36" />
            <img src={adobe} alt="Adobe" height="36" />
            <img src={notion} alt="Notion" height="36" />
            <img src={netflix} alt="Netflix" height="36" />
          </div>
        </div>
      </Container>
    </section>
  );
}
