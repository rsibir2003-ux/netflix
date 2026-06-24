import React from "react";
import "./Pages.css";

export default function Search() {
  return (
    <div className="page-layout">
      <div className="page-header">
        <h1>Search</h1>
      </div>
      <div className="page-content">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search movies, shows, actors..."
            className="search-input"
          />
        </div>
        <p className="placeholder">Type to search for your favorite content</p>
      </div>
    </div>
  );
}
