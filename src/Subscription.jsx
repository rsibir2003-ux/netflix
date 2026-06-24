import React, { useState } from "react";
import "./Subscription.css";

export default function Subscription({ onSubscribe, onSignOut }) {
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [formData, setFormData] = useState({
    email: "",
    fullName: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubscribe = (plan) => {
    setSelectedPlan(plan);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (
      formData.email &&
      formData.fullName &&
      formData.cardNumber &&
      formData.expiry &&
      formData.cvv
    ) {
      onSubscribe();
    } else {
      alert("Please fill in all details");
    }
  };

  if (selectedPlan) {
    return (
      <div className="sub-page">
        <div className="sub-header">
          <h1 className="sub-logo">NETFLIX</h1>
          <div className="sub-actions">
            <button className="sub-signout" onClick={() => setSelectedPlan(null)}>
              Back
            </button>
          </div>
        </div>

        <div className="sub-form-container">
          <h2>Complete Your Subscription</h2>
          <p className="plan-selected">Plan: <strong>{selectedPlan}</strong></p>

          <form onSubmit={handleFormSubmit} className="payment-form">
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="your@email.com"
                required
              />
            </div>

            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                placeholder="John Doe"
                required
              />
            </div>

            <div className="form-group">
              <label>Card Number</label>
              <input
                type="text"
                name="cardNumber"
                value={formData.cardNumber}
                onChange={handleInputChange}
                placeholder="1234 5678 9012 3456"
                maxLength="19"
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Expiry (MM/YY)</label>
                <input
                  type="text"
                  name="expiry"
                  value={formData.expiry}
                  onChange={handleInputChange}
                  placeholder="12/25"
                  maxLength="5"
                  required
                />
              </div>

              <div className="form-group">
                <label>CVV</label>
                <input
                  type="text"
                  name="cvv"
                  value={formData.cvv}
                  onChange={handleInputChange}
                  placeholder="123"
                  maxLength="4"
                  required
                />
              </div>
            </div>

            <button type="submit" className="submit-btn">
              Subscribe Now
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="sub-page">
      <div className="sub-header">
        <h1 className="sub-logo">NETFLIX</h1>
        <div className="sub-actions">
          <button className="sub-signout" onClick={onSignOut}>
            Sign out
          </button>
        </div>
      </div>

      <div className="sub-content">
        <h2 className="sub-title">Choose your plan</h2>
        <p className="sub-desc">Plans start from ₹149/month. Cancel anytime.</p>

        <div className="plans">
          <div className="plan">
            <h3>Basic</h3>
            <div className="price">₹149</div>
            <ul>
              <li>Good video quality</li>
              <li>Watch on 1 device at a time</li>
            </ul>
            <button className="choose" onClick={() => handleSubscribe("Basic - ₹149")}>
              Subscribe
            </button>
          </div>

          <div className="plan highlight">
            <h3>Standard</h3>
            <div className="price">₹499</div>
            <ul>
              <li>Better video quality</li>
              <li>Watch on 2 devices at a time</li>
            </ul>
            <button className="choose" onClick={() => handleSubscribe("Standard - ₹499")}>
              Subscribe
            </button>
          </div>

          <div className="plan">
            <h3>Premium</h3>
            <div className="price">₹649</div>
            <ul>
              <li>Best video quality</li>
              <li>Watch on 4 devices at a time</li>
            </ul>
            <button className="choose" onClick={() => handleSubscribe("Premium - ₹649")}>
              Subscribe
            </button>
          </div>
        </div>

        <small className="sub-note">
          This is a demo subscription flow — no payment is collected.
        </small>
      </div>
    </div>
  );
}
