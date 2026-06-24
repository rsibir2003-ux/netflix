import React from "react";
import "./Pages.css";

export default function MyList() {
  return (
    <div className="page-layout">
      <div className="page-header">
        <h1>My List</h1>
      </div>
      <div className="page-content">
        <p className="placeholder">
          Your watchlist is empty. Add movies and shows to keep track of what you
          want to watch!
        </p>
      </div>
    </div>
  );
}
