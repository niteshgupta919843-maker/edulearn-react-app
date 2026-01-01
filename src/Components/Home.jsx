import React from 'react'
import './Home.css'
import { Link } from 'react-router-dom'

export const Home = () => {
  return (
    <>

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-content">
          <h1>Upgrade Your Skills with EduLearn</h1>
          <p>Learn from industry experts and build your future with practical courses.</p>
          <div className="hero-buttons">
          <Link to={'/startlearning'} className='start-btn'>Start Learning </Link>
           <Link to={'/explorecourse'} className='explore-btn'> Explore Course</Link>
          </div>
        </div>
      </section>
<a href="https://wa.me/9198437621" className="whatsapp-float" target="_blank" rel="noreferrer">
  <i className="fa-brands fa-whatsapp"></i>
</a>


   
      <section className="features">
        <div className="feature-card">
          <h3>Certified Courses</h3>
          <p>Recognized certificates to help you grow professionally.</p>
        </div>
        <div className="feature-card">
          <h3>Live Projects</h3>
          <p>Build real-world projects to strengthen your skills.</p>
        </div>
        <div className="feature-card">
          <h3>Expert Mentors</h3>
          <p>Guidance from professionals working in the industry.</p>
        </div>
      </section>

      {/* POPULAR COURSES */}
      <section className="courses">
        <h2>Popular Courses</h2>
        <div className="course-grid">

          <div className="course-card">
            <h4>Full Stack Development</h4>
            <p>Frontend + Backend complete training program.</p>
            <button>Enroll</button>
          </div>

          <div className="course-card">
            <h4>Data Science</h4>
            <p>Python, ML and AI based learning.</p>
            <button>Enroll</button>
          </div>

          <div className="course-card">
            <h4>Digital Marketing</h4>
            <p>SEO, Ads and Branding mastery.</p>
            <button>Enroll</button>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>© 2025 EduLearn. All Rights Reserved.</p>
      </footer>

    </>
  )
}


