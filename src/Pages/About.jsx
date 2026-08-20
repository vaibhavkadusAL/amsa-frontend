import React from "react";
import "./About.css";
import bgVideo from "../assets/Background/bg3_Video.mp4";
import Seo from "../Components/Seo";

function About() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [{
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://amsa-overseas.com/"
    },{
      "@type": "ListItem",
      "position": 2,
      "name": "About Us",
      "item": "https://amsa-overseas.com/about"
    }]
  };

  return (
    <>
      <Seo 
        title="About Us" 
        description="Learn about AMSA Overseas, our mission to empower businesses with cutting-edge Cloud technology and agile digital transformation strategies."
        url="/about"
        schema={breadcrumbSchema}
      />

      {/* fixed background video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="background-video-fixed"
        aria-hidden="true"
      >
        <source src={bgVideo} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* scrolling content */}
      <main className="about-wrapper">
        <section className="about-content">
          <h1>About AMSA Overseas</h1>
          <p>
            AMSA Overseas is a premier global technology firm dedicated to delivering world-class Cloud-powered ERP, digital transformation, and scalable enterprise solutions that drive consistent growth and innovation for our clients worldwide.
          </p>
          <p>
            Our core mission is to empower businesses with cutting-edge technology, robust digital strategies, and an agile, customer-centric approach. We focus on ensuring long-term operational success and adaptability in a rapidly changing technological landscape.
          </p>
          <h2>Our Vision</h2>
          <p>
            To be the trusted technology partner of choice for enterprises globally, bridging the gap between business objectives and innovative IT solutions with uncompromised quality and precision.
          </p>
        </section>
      </main>
    </>
  );
}

export default About;
