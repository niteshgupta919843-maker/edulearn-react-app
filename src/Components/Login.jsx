import React from 'react'
import './Login.css'
import { Link } from 'react-router-dom'

export const Login = () => {
  return (
    <>

      {/* HERO */}
      <section className="login-hero">
        <h1>Login to EduLearn</h1>
        <p>Access your courses and dashboard</p>
      </section>

      {/* FORM */}
      <section className="login-section">
        <div className="login-box">

          <h2>Welcome Back</h2>

          <input type="email" placeholder="Email Address" />
          <input type="password" placeholder="Password" />

          <button>Login</button>

          <p className="forgot">Forgot Password?</p>
    <p className="signup">Don't have an account?</p> 
    <Link  to={'/signup'}> <span>Sign Up</span> </Link>
        </div>
      </section>

    </>
  )
}
