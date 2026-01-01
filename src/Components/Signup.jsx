import React from 'react'
import './Signup.css'
import { Link } from 'react-router-dom'

export const Signup = () => {
  return (
    <>

      {/* HERO */}
      <section className="signup-hero">
        <h1>Create Your Account</h1>
        <p>Start learning with EduLearn today</p>
      </section>

      {/* FORM */}
      <section className="signup-section">
        <div className="signup-box">

          <h2>Register</h2>

          <input type="text" placeholder="Full Name" />
          <input type="email" placeholder="Email Address" />
          <input type="password" placeholder="Password" />
          <input type="password" placeholder="Confirm Password" />

         <Link to='/createdaccount'> <button>Create Account</button></Link>
          <p className="login-link">Already have an account? </p>
          <Link to={'/login'}> <span>Login</span></Link>

        </div>
      </section>
    
    </>
  )
}

  
