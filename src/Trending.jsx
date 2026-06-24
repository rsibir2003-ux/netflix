import React from "react";
import "./Pages.css";

export default function Trending() {
  return (
    <div className="page-layout">
      <div className="page-header">
        <h1>Trending Now</h1>
      </div>
      <div className="page-content">
        <div className="trending-grid">
          <div className="trending-item">
            <div className="trending-rank">🔥 1</div>
            <div className="trending-placeholder">Movie 1</div>
          </div>
          <div className="trending-item">
            <div className="trending-rank">🔥 2</div>
            <div className="trending-placeholder">Movie 2</div>
          </div>
          <div className="trending-item">
            <div className="trending-rank">🔥 3</div>
            <div className="trending-placeholder">Movie 3</div>
          </div>
          <div className="trending-item">
            <div className="trending-rank">🔥 4</div>
            <div className="trending-placeholder">Movie 4</div>
          </div>
        </div>
      </div>
    </div>
  );
}
