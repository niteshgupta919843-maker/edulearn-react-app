import React from "react";
import "./AccountCreated.css";

export const AccountCreated = () => {
  return (
    <>
      <section className="success-hero">
        <h1>Account Created Successfully</h1>
        <p>Welcome to EduLearn Dashboard</p>
      </section>

      <section className="dashboard-section">

        <div className="dash-card">
          <h3>My Courses</h3>
          <p>View all enrolled courses</p>
        </div>

        <div className="dash-card">
          <h3>My Progress</h3>
          <p>Track your learning progress</p>
        </div>

        <div className="dash-card">
          <h3>Profile Settings</h3>
          <p>Edit your personal information</p>
        </div>

        <div className="dash-card">
          <h3>Certificates</h3>
          <p>Download your certificates</p>
        </div>

      </section>
    </>
  );
};
