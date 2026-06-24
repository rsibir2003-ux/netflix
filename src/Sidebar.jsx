import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  Home as HomeIcon,
  Search,
  Tv,
  TrendingUp,
  Plus,
  User,
  LogOut,
} from "lucide-react";
import "./Sidebar.css";

export default function Sidebar({ onSignOut }) {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <aside className="sidebar">
      <div className="logo-container">
        <button
          className="logo-btn"
          onClick={() => navigate("/home")}
          title="Netflix"
        >
          <h1 className="side-logo">N</h1>
        </button>
      </div>

      <nav className="nav-menu">
        <button
          className={`nav-btn ${isActive("/home") ? "active" : ""}`}
          onClick={() => navigate("/home")}
          title="Home"
        >
          <HomeIcon size={24} />
        </button>
        <button
          className={`nav-btn ${isActive("/search") ? "active" : ""}`}
          onClick={() => navigate("/search")}
          title="Search"
        >
          <Search size={24} />
        </button>
        <button
          className={`nav-btn ${isActive("/shows") ? "active" : ""}`}
          onClick={() => navigate("/shows")}
          title="Shows"
        >
          <Tv size={24} />
        </button>
        <button
          className={`nav-btn ${isActive("/trending") ? "active" : ""}`}
          onClick={() => navigate("/trending")}
          title="Trending"
        >
          <TrendingUp size={24} />
        </button>
        <button
          className={`nav-btn ${isActive("/mylist") ? "active" : ""}`}
          onClick={() => navigate("/mylist")}
          title="Add to List"
        >
          <Plus size={24} />
        </button>
      </nav>

      <div className="sidebar-footer">
        <button
          className={`nav-btn ${isActive("/profile") ? "active" : ""}`}
          onClick={() => navigate("/profile")}
          title="Profile"
        >
          <User size={24} />
        </button>
        <button className="nav-btn logout" onClick={onSignOut} title="Sign Out">
          <LogOut size={24} />
        </button>
      </div>
    </aside>
  );
}
