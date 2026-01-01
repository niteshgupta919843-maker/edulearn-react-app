import React from 'react'
import './StartLearning.css'

export const StartLearning = () => {
  return (
    <>

      {/* HERO */}
      <section className="start-hero">
        <h1>Start Learning Today</h1>
        <p>Choose your path and upgrade your skills</p>
      </section>

      {/* OPTIONS */}
      <section className="learning-section">

        <div className="learn-card">
          <h3>Beginner Track</h3>
          <p>Start from scratch and build strong fundamentals.</p>
          <button>Start Beginner</button>
        </div>

        <div className="learn-card">
          <h3>Intermediate Track</h3>
          <p>Enhance your existing knowledge and go deeper.</p>
          <button>Start Intermediate</button>
        </div>

        <div className="learn-card">
          <h3>Advanced Track</h3>
          <p>Master high-level concepts and real projects.</p>
          <button>Start Advanced</button>
        </div>

      </section>

    </>
  )
}
