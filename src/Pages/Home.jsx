import React, { useEffect } from "react";
import "./Home.css";
import AOS from "aos";
import "aos/dist/aos.css";
import Seo from "../Components/Seo";
import {
  FaCogs,
  FaLaptopCode,
  FaSyncAlt,
  FaAward,
  FaTools,
  FaGlobeAmericas,
  FaHandshake,
} from "react-icons/fa";
import heroVideo from "../assets/Background/bg_Video.mp4";

const offerings = [
  {
    icon: <FaCogs aria-hidden="true" />,
    title: "Enterprise Cloud Solutions",
    desc: "Streamline your business operations with scalable, customized ERP systems designed for enterprise efficiency.",
  },
  {
    icon: <FaLaptopCode aria-hidden="true" />,
    title: "Custom Software Development",
    desc: "Build intelligent, secure, and robust applications tailored to your specific business requirements.",
  },
  {
    icon: <FaSyncAlt aria-hidden="true" />,
    title: "System Integration & Consulting",
    desc: "Optimize your IT infrastructure with our expert guidance and seamless integration strategies.",
  },
];

const reasons = [
  { icon: <FaAward aria-hidden="true" />, text: "Proven Cloud Expertise" },
  { icon: <FaTools aria-hidden="true" />, text: "End-to-End IT Services" },
  { icon: <FaGlobeAmericas aria-hidden="true" />, text: "Global Project Experience" },
  { icon: <FaHandshake aria-hidden="true" />, text: "Agile & Customer-Centric Approach" },
];

const Home = () => {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "AMSA Overseas",
    "url": "https://amsa-overseas.com",
    "logo": "https://amsa-overseas.com/icon-512.png",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+91-7738304048",
      "contactType": "Customer Service",
      "email": "hr@amsa-overseas.com"
    },
    "sameAs": [
      "https://facebook.com/amsaoverseas",
      "https://linkedin.com/company/amsa-overseas"
    ]
  };

  return (
    <>
      <Seo 
        title="Home" 
        description="AMSA Overseas is a global leader in Enterprise Cloud solutions, custom software development, and comprehensive IT consulting."
        url="/"
        schema={schemaData}
      />

      {/* background video fixed */}
      <video autoPlay muted loop playsInline className="hero-video-fixed" aria-hidden="true">
        <source src={heroVideo} type="video/mp4" />
      </video>

      {/* scrolling content on top of video */}
      <main className="content-wrapper">
        <section className="hero-content">
          <h1>Empowering Digital Transformation with Cloud Expertise</h1>
          <p>
            AMSA Overseas delivers Cloud-powered ERP, digital transformation, and enterprise software solutions to help businesses scale securely and efficiently.
          </p>
          <button className="cta-button pulse" aria-label="Get in touch with AMSA Overseas">Get in Touch</button>
        </section>

        <section className="card-section offerings-section" data-aos="fade-up">
          <h2>Our Core Offerings</h2>
          <div className="offerings-list">
            {offerings.map((item, idx) => (
              <article
                className="card rectangle"
                key={idx}
                data-aos="fade-up"
                data-aos-delay={idx * 100}
                tabIndex="0"
              >
                <div className="icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="card-section reasons-section" data-aos="fade-up">
          <h2>Why Choose AMSA Overseas?</h2>
          <div className="reasons-list">
            {reasons.map((reason, idx) => (
              <div
                className="card rectangle"
                key={idx}
                data-aos="fade-up"
                data-aos-delay={idx * 100}
                tabIndex="0"
              >
                <div className="icon">{reason.icon}</div>
                <p>{reason.text}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </>
  );
};

export default Home;
