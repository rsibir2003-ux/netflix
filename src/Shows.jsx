import React from "react";
import "./Pages.css";

export default function Shows() {
  return (
    <div className="page-layout">
      <div className="page-header">
        <h1>TV Shows</h1>
      </div>
      <div className="page-content">
        <div className="filter-bar">
          <button className="filter-btn">All</button>
          <button className="filter-btn">Drama</button>
          <button className="filter-btn">Comedy</button>
          <button className="filter-btn">Thriller</button>
          <button className="filter-btn">Documentary</button>
        </div>
        <p className="placeholder">Popular TV shows coming soon</p>
      </div>
    </div>
  );
}
