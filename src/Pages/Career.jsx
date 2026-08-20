import React from 'react';
import './Career.css';
import bgVideo from '../assets/Background/bg3_Video.mp4';
import Seo from '../Components/Seo';

function Career() {
  const jobSchema = {
    "@context": "https://schema.org/",
    "@type": "JobPosting",
    "title": "Senior Cloud Consultant",
    "description": "AMSA Overseas is seeking an experienced Cloud Consultant to join our global enterprise consulting team.",
    "hiringOrganization" : {
      "@type": "Organization",
      "name": "AMSA Overseas",
      "sameAs": "https://amsa-overseas.com"
    },
    "jobLocation": {
      "@type": "Place",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "000 Gera's Imperium Rise, Hinjewadi phase 2",
        "addressLocality": "Pune",
        "addressRegion": "Maharashtra",
        "postalCode": "411057",
        "addressCountry": "IN"
      }
    },
    "employmentType": "FULL_TIME",
    "datePosted": "2026-07-24",
    "validThrough": "2027-01-01"
  };

  return (
    <>
      <Seo 
        title="Careers" 
        description="Join AMSA Overseas. We are looking for talented professionals in Cloud ERP, software development, and IT consulting."
        url="/career"
        schema={jobSchema}
      />
      <div className="career-container">
        <video autoPlay muted loop playsInline className="career-video" aria-hidden="true">
          <source src={bgVideo} type="video/mp4" />
        </video>
        <div className="career-overlay"></div>

        <main className="career-content">
          <section className="career-header card rectangle">
            <h1 className="career-heading">Join the AMSA Overseas Team</h1>
            <p>
              We are a rapidly growing global IT consulting firm looking for passionate, innovative professionals.
            </p>
            <p>
              Send your resume to <a href="mailto:hr@amsa-overseas.com" className="email-link">hr@amsa-overseas.com</a> to explore upcoming opportunities.
            </p>
          </section>
        </main>
      </div>
    </>
  );
}

export default Career;
