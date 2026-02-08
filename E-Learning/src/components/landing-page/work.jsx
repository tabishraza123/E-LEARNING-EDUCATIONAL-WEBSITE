import React from "react";
import { Container } from "react-bootstrap";

export default function YouTubeVideo() {
  return (
    <section className="py-5" style={{ backgroundColor: "#F7F7F8" }}>
      <Container fluid="lg">
        <div className="ratio ratio-16x9 rounded-4 overflow-hidden shadow-sm">
          <iframe
            width="560"
            height="315"
            src="https://www.youtube.com/embed/l1EssrLxt7E?si=5mCKFPd-jt1Ot5m-"
            title="YouTube video player"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerpolicy="strict-origin-when-cross-origin"
            allowfullscreen
          ></iframe>
        </div>
      </Container>
    </section>
  );
}
