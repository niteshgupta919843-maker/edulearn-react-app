import React from 'react'
import './Course.css'

export const Course = () => {
  return (
    <>

      {/* PAGE HEADER */}
      <section className="course-hero">
        {/* <h1>Our Professional Courses</h1>
        <p>Job-oriented courses designed by industry experts.</p> */}
      </section>

      {/* COURSE LIST */}
      <section className="course-section">

        <div className="course-box">
          <h3>Full Stack Development</h3>
          <p>HTML, CSS, JavaScript, React, Node.js, MongoDB</p>
          <span className="duration">Duration: 6 Months</span>
          <button>Enroll Now</button>
        </div>

        <div className="course-box">
          <h3>Data Science & AI</h3>
          <p>Python, Machine Learning, Deep Learning, NLP</p>
          <span className="duration">Duration: 5 Months</span>
          <button>Enroll Now</button>
        </div>

        <div className="course-box">
          <h3>Cyber Security</h3>
          <p>Ethical Hacking, Linux, Networking</p>
          <span className="duration">Duration: 4 Months</span>
          <button>Enroll Now</button>
        </div>

        <div className="course-box">
          <h3>Digital Marketing</h3>
          <p>SEO, Google Ads, Social Media Marketing</p>
          <span className="duration">Duration: 3 Months</span>
          <button>Enroll Now</button>
        </div>

        <div className="course-box">
          <h3>UI/UX Design</h3>
          <p>Figma, Adobe XD, User Experience</p>
          <span className="duration">Duration: 2 Months</span>
          <button>Enroll Now</button>
        </div>

        <div className="course-box">
          <h3>Mobile App Development</h3>
          <p>Android + iOS using React Native</p>
          <span className="duration">Duration: 4 Months</span>
          <button>Enroll Now</button>
        </div>

      </section>

    </>
  )
}
