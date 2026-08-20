import React from 'react';
import './Services.css';
import bgVideo from '../assets/Background/bg3_Video.mp4';
import Seo from '../Components/Seo';

import {
  FaLaptopCode,
  FaMobileAlt,
  FaUsers,
  FaCogs,
  FaBug,
  FaCloud,
  FaShoppingCart,
  FaDatabase,
  FaTools,
  FaSmile,
  FaCheckCircle,
  FaThumbsUp,
  FaBolt,
} from 'react-icons/fa';

const services = [
  {
    title: "Web Development",
    description: "Our developers deliver responsive and scalable web solutions.",
    icon: <FaLaptopCode aria-hidden="true" />,
  },
  {
    title: "Mobile App Development",
    description: "We specialize in custom mobile app solutions for startups and enterprises.",
    icon: <FaMobileAlt aria-hidden="true" />,
  },
  {
    title: "Remote Staffing",
    description: "Hire top-tier remote developers tailored to your enterprise needs.",
    icon: <FaUsers aria-hidden="true" />,
  },
  {
    title: "Custom Software",
    description: "Tailored software architecture to meet your unique business challenges.",
    icon: <FaCogs aria-hidden="true" />,
  },
  {
    title: "Software Testing",
    description: "Ensure uncompromised quality with our manual and automated testing services.",
    icon: <FaBug aria-hidden="true" />,
  },
  {
    title: "Cloud Computing",
    description: "Deploy highly scalable cloud solutions on AWS, Azure, or GCP infrastructure.",
    icon: <FaCloud aria-hidden="true" />,
  },
  {
    title: "E-Commerce",
    description: "Build, scale, and optimize secure and fast online enterprise stores.",
    icon: <FaShoppingCart aria-hidden="true" />,
  },
  {
    title: "DBMS Integration",
    description: "Robust database solutions for efficient, secure enterprise data management.",
    icon: <FaDatabase aria-hidden="true" />,
  },
  {
    title: "DevOps & CI/CD",
    description: "Automate infrastructure, CI/CD, and monitoring pipelines for rapid delivery.",
    icon: <FaTools aria-hidden="true" />,
  },
];

const stats = [
  { icon: <FaSmile aria-hidden="true" />, value: "50+", label: "Global Clients" },
  { icon: <FaCheckCircle aria-hidden="true" />, value: "120+", label: "Projects Delivered" },
  { icon: <FaThumbsUp aria-hidden="true" />, value: "99%", label: "Client Satisfaction" },
  { icon: <FaBolt aria-hidden="true" />, value: "24/7", label: "Enterprise Support" },
];

const Services = () => {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [{
      "@type": "Question",
      "name": "What IT services does AMSA Overseas provide?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "We provide Cloud ERP solutions, custom software development, mobile app development, cloud computing, remote staffing, and DevOps services."
      }
    }]
  };

  return (
    <>
      <Seo 
        title="Our Services" 
        description="Explore AMSA Overseas' comprehensive suite of IT services, including web and mobile app development, Cloud ERP consulting, cloud solutions, and DevOps."
        url="/services"
        schema={faqSchema}
      />

      {/* Fixed background video */}
      <div className="services-video-section">
        <video autoPlay muted loop playsInline className="services-video" aria-hidden="true">
          <source src={bgVideo} type="video/mp4" />
        </video>
        <div className="services-overlay"></div>
      </div>

      {/* Main scrolling content */}
      <main className="services-main-content">
        <section className="hero-heading">
          <h1>Our IT Services & Solutions</h1>
        </section>

        <section className="services">
          <p className="description">
            Empowered by exceptional global talent, AMSA Overseas elevates your digital
            landscape by converging innovation and modern technology to craft bespoke enterprise software
            solutions that drive business success.
          </p>
          <div className="grid">
            {services.map((service, index) => (
              <article className="box" key={index} tabIndex="0">
                <div className="icon">{service.icon}</div>
                <h2>{service.title}</h2>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </section>
        
        <section className="about">
          <div className="about-text">
            <h2>About Our Company</h2>
            <p>
              AMSA Overseas is a global leader in IT consulting and software development, dedicated to
              empowering businesses worldwide with cutting-edge technological solutions.
              We have consistently delivered exceptional applications and robust ERP integrations that drive
              business growth, operational efficiency, and digital success.
            </p>
          </div>
          <div className="about-stats">
            {stats.map((stat, index) => (
              <div className="stat-box" key={index} tabIndex="0">
                <div className="stat-icon">{stat.icon}</div>
                <h3>{stat.value}</h3>
                <p>{stat.label}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </>
  );
};

export default Services;
