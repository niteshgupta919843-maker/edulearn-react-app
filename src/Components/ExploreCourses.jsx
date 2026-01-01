import React from 'react'
import './ExploreCourses.css'

export const ExploreCourses = () => {
  return (
    <>

      {/* HERO */}
      <section className="explore-hero">
        <h1>Explore Courses</h1>
        <p>Find the best course for your career growth</p>
      </section>

      {/* COURSES */}
      <section className="explore-section">

        <div className="explore-card">
          <h3>Web Development</h3>
          <p>HTML, CSS, JavaScript, React</p>
          <span>Beginner to Advanced</span>
          <button>View Course</button>
        </div>

        <div className="explore-card">
          <h3>Data Science</h3>
          <p>Python, Machine Learning, AI</p>
          <span>Intermediate Level</span>
          <button>View Course</button>
        </div>

        <div className="explore-card">
          <h3>Cyber Security</h3>
          <p>Ethical Hacking, Linux</p>
          <span>Advanced Level</span>
          <button>View Course</button>
        </div>

        <div className="explore-card">
          <h3>Digital Marketing</h3>
          <p>SEO, Ads, Branding</p>
          <span>Beginner Friendly</span>
          <button>View Course</button>
        </div>

        <div className="explore-card">
          <h3>UI/UX Design</h3>
          <p>Figma, Adobe XD</p>
          <span>Creative Track</span>
          <button>View Course</button>
        </div>

        <div className="explore-card">
          <h3>Mobile App Development</h3>
          <p>React Native, Flutter</p>
          <span>Professional Level</span>
          <button>View Course</button>
        </div>

      </section>

    </>
  )
}
