import React from 'react'
import './About.css'

export const About = () => {
  return (
    <>

      {/* HERO */}
      <section className="about-hero">
        <h1>About EduLearn</h1>
        <p>Transforming education with technology and real-world skills.</p>
      </section>

      {/* INTRO */}
      <section className="about-content">
        <div className="about-text">
          <h2>Who We Are</h2>
          <p>
            EduLearn is an online learning platform focused on building real skills,
            not just certificates. We provide industry-level training that helps
            students, job-seekers, and professionals grow faster.
          </p>
          <p>
            Our content is designed by experts and based on real-world company
            requirements. We emphasize hands-on learning, projects, and
            practical implementation instead of theory-only teaching.
          </p>
        </div>

        <div className="about-box">
          <h3>Our Mission</h3>
          <p>To make education affordable, practical, and job-ready.</p>

          <h3>Our Vision</h3>
          <p>To prepare learners for the future with high-income skills.</p>
        </div>
      </section>

      {/* STATS */}
      <section className="about-stats">
        <div className="stat-card">
          <h2>10K+</h2>
          <p>Students Enrolled</p>
        </div>
        <div className="stat-card">
          <h2>100+</h2>
          <p>Professional Courses</p>
        </div>
        <div className="stat-card">
          <h2>50+</h2>
          <p>Expert Mentors</p>
        </div>
      </section>

      {/* VALUES */}
      <section className="about-values">
        <h2>Why Choose EduLearn?</h2>
        <div className="value-grid">

          <div className="value-card">
            <h4>Real Industry Skills</h4>
            <p>We teach what companies actually use.</p>
          </div>

          <div className="value-card">
            <h4>Affordable Learning</h4>
            <p>Quality education without high fees.</p>
          </div>

          <div className="value-card">
            <h4>Career Support</h4>
            <p>Guidance for placements and freelancing.</p>
          </div>

          <div className="value-card">
            <h4>Lifetime Access</h4>
            <p>Learn anytime from anywhere.</p>
          </div>

        </div>
      </section>

    </>
  )
}
