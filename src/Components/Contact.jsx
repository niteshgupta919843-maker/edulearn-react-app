import React from 'react'
import './Contact.css'

export const Contact = () => {
  return (
    <>

      {/* HERO */}
      <section className="contact-hero">
        <h1>Contact Us</h1>
        <p>Have questions? We are ready to help you.</p>
      </section>

      {/* CONTENT */}
      <section className="contact-section">

        {/* INFO */}
        <div className="contact-info">
          <h2>Get in Touch</h2>
          <p>Email: support@edulearn.com</p>
          <p>Phone: +91 90000 00000</p>
          <p>Location: India</p>

          <div className="social-links">
            <span>Facebook</span>
            <span>Instagram</span>
            <span>LinkedIn</span>
          </div>
        </div>

        {/* FORM */}
        <form className="contact-form">
          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="Your Email" />
          <input type="text" placeholder="Subject" />
          <textarea rows="4" placeholder="Your Message"></textarea>
          <button type="submit">Send Message</button>
        </form>

      </section>

    </>
  )
}
