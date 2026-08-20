import React from 'react';
import './Blog.css';
import blogVideo from '../assets/Background/bg3_Video.mp4';
import Seo from '../Components/Seo';

function Blog() {
  return (
    <>
      <Seo 
        title="Blog & Insights" 
        description="Stay ahead with AMSA Overseas' latest insights on Cloud solutions, software development trends, and IT consulting strategies."
        url="/blog"
      />
      {/* Fixed background video */}
      <div className="blog-video-container">
        <video autoPlay muted loop playsInline className="blog-video" aria-hidden="true">
          <source src={blogVideo} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="blog-overlay"></div>
      </div>

      {/* Main scrolling content */}
      <main className="blog-content">
        <section className="blog-header">
          <h1 className="blog-title">Our Blog & Insights</h1>
          <p className="blog-subtitle">
            Insights, stories, and updates from AMSA Overseas to help you stay ahead in the tech world.
          </p>
        </section>

        <section className="blog-posts">
          <article className="blog-card" tabIndex="0">
            <h2>5 Emerging Trends in Cloud Solutions</h2>
            <p>Explore the latest practices and tools reshaping how enterprise software is integrated in 2026.</p>
            <button aria-label="Read more about Emerging Trends in Cloud Solutions">Read More</button>
          </article>

          <article className="blog-card" tabIndex="0">
            <h2>Why UI/UX Design is Crucial for Enterprise Apps</h2>
            <p>Discover how a great user experience can increase engagement and operational conversions.</p>
            <button aria-label="Read more about UI/UX Design">Read More</button>
          </article>

          <article className="blog-card" tabIndex="0">
            <h2>DevOps: Accelerating Delivery Pipelines</h2>
            <p>Learn how DevOps and CI/CD accelerates software releases while maintaining uncompromised quality.</p>
            <button aria-label="Read more about DevOps">Read More</button>
          </article>
        </section>
      </main>
    </>
  );
}

export default Blog;
