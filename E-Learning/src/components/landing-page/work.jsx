import React from "react";
import { Container } from "react-bootstrap";

export default function YouTubeVideo() {
  return (
    // OUTER SECTION (no background)
    <section className="py-5">
      {/* INNER CONTAINER (background fixed here) */}
      <Container
        fluid="lg"
        className="p-4 p-md-5 rounded-4"
        style={{ backgroundColor: "#F7F7F8" }}
      >
        <div className="ratio ratio-16x9 rounded-4 overflow-hidden shadow-sm">
          <iframe
            width="560"
            height="315"
            src="https://www.youtube.com/embed/AiFsI8Iyt2Q?si=uDpbpPW4LZ2lVHrh"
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
