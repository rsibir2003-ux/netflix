import "./App.css";
import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Home from "./Home";
import Search from "./Search";
import Shows from "./Shows";
import Trending from "./Trending";
import MyList from "./MyList";
import Profile from "./Profile";
import Subscription from "./Subscription";
import "./Subscription.css";

function App() {
  const [signedIn, setSignedIn] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  if (signedIn) {
    if (!subscribed)
      return (
        <Subscription
          onSubscribe={() => setSubscribed(true)}
          onSignOut={() => setSignedIn(false)}
        />
      );

    return (
      <BrowserRouter>
        <Routes>
          <Route path="/home" element={<Home onSignOut={() => { setSignedIn(false); setSubscribed(false); }} />} />
          <Route path="/search" element={<Search />} />
          <Route path="/shows" element={<Shows />} />
          <Route path="/trending" element={<Trending />} />
          <Route path="/mylist" element={<MyList />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/" element={<Navigate to="/home" />} />
        </Routes>
      </BrowserRouter>
    );
  }

  return (
    <div className="login-page">

      <div className="overlay"></div>

      <header>
        <h1 className="logo">NETFLIX</h1>
      </header>


      <div className="login-box">

        <h2>Sign In</h2>

        <form
          className="signin-form"
          onSubmit={(e) => {
            e.preventDefault();
            setSignedIn(true);
          }}
        >
          <input
            type="email"
            placeholder="Email or phone number"
            required
          />

          <input
            type="password"
            placeholder="Password"
            required
          />

          <button className="sign-in">Sign In</button>

          <div className="options">
            <label className="remember">
              <input type="checkbox" />
              Remember me
            </label>

            <a href="/">Need help?</a>
          </div>

          <button type="button" className="fb-btn">
            <span className="fb-icon">f</span>
            Login with Facebook
          </button>

          <div className="signup">
            <p>
              New to Netflix? <span>Sign up now.</span>
            </p>

            <small>
              This page is protected by Google reCAPTCHA to ensure
              you're not a bot. <a href="#">Learn more.</a>
            </small>
          </div>
        </form>


      </div>

    </div>
  );
}

export default App;

const container = document.getElementById("root");
if (container) {
  const root = createRoot(container);
  root.render(<App />);
}