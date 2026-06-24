import React from "react";
import "./Pages.css";

export default function Profile() {
  return (
    <div className="page-layout">
      <div className="page-header">
        <h1>Profile</h1>
      </div>
      <div className="page-content">
        <div className="profile-card">
          <div className="profile-avatar">👤</div>
          <h2>Netflix User</h2>
          <p className="profile-info">user@email.com</p>
          <p className="profile-info">Plan: Standard - ₹499/month</p>
          <button className="profile-btn">Edit Profile</button>
          <button className="profile-btn secondary">Account Settings</button>
        </div>
      </div>
    </div>
  );
}
