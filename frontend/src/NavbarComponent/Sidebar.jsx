import React from "react";
import { Link } from "react-router-dom";

const Sidebar = ({ isOpen, toggleSidebar, categories, user, jwtToken }) => {
  return (
    <>
      {/* Overlay */}
      <div 
        className={`sidebar-overlay ${isOpen ? "active" : ""}`}
        onClick={toggleSidebar}
      ></div>

      {/* Sidebar */}
      <div className={`sidebar-container ${isOpen ? "open" : ""}`}>
        <div className="sidebar-header">
          <h5 className="mb-0 fw-bold text-white">Menu</h5>
          <button className="btn-close btn-close-white" onClick={toggleSidebar}></button>
        </div>

        <div className="sidebar-content">
          <div className="sidebar-section">
            <h6 className="section-title">Explore</h6>
            <Link to="/" className="sidebar-link" onClick={toggleSidebar}>
              <i className="fas fa-home me-3"></i> Home
            </Link>
            <Link to="/upcoming-auctions" className="sidebar-link" onClick={toggleSidebar}>
              <i className="fas fa-calendar-alt me-3"></i> Upcoming Auctions
            </Link>
          </div>

          <div className="sidebar-section">
            <h6 className="section-title">Categories</h6>
            <div className="sidebar-categories">
              {categories.map((category) => (
                <Link 
                  key={category.id} 
                  to={`/product/category/${category.id}/${category.name}`} 
                  className="sidebar-link sub-link"
                  onClick={toggleSidebar}
                >
                  <i className="fas fa-tag me-3 text-secondary" style={{ fontSize: "0.8rem" }}></i>
                  {category.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="sidebar-section">
            <h6 className="section-title">Support</h6>
            <Link to="/aboutus" className="sidebar-link" onClick={toggleSidebar}>
              <i className="fas fa-info-circle me-3"></i> About Us
            </Link>
            <Link to="/contactus" className="sidebar-link" onClick={toggleSidebar}>
              <i className="fas fa-envelope me-3"></i> Contact Us
            </Link>
          </div>
        </div>

        <div className="sidebar-footer">
          {user ? (
             <div className="p-3 bg-light rounded text-center">
                <small className="text-muted d-block mb-1">Logged in as</small>
                <div className="fw-bold text-dark">{user.firstName} {user.lastName}</div>
             </div>
          ) : (
            <Link to="/user/login" className="btn btn-outline-light w-100" onClick={toggleSidebar}>
              Login / Register
            </Link>
          )}
        </div>
      </div>

      <style jsx>{`
        .sidebar-container {
          position: fixed;
          top: 0;
          left: -320px;
          width: 320px;
          height: 100vh;
          background: #ffffff;
          box-shadow: 5px 0 15px rgba(0,0,0,0.1);
          z-index: 1050;
          transition: transform 0.3s cubic-bezier(0.7, 0, 0.3, 1);
          display: flex;
          flex-direction: column;
        }

        .sidebar-container.open {
          transform: translateX(320px);
        }

        .sidebar-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background: rgba(0,0,0,0.5);
          backdrop-filter: blur(4px);
          z-index: 1040;
          opacity: 0;
          visibility: hidden;
          transition: all 0.3s ease;
        }

        .sidebar-overlay.active {
          opacity: 1;
          visibility: visible;
        }

        .sidebar-header {
          padding: 1.5rem;
          background: #2c3e50;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .sidebar-content {
          padding: 1.5rem;
          overflow-y: auto;
          flex-grow: 1;
        }

        .sidebar-section {
          margin-bottom: 2rem;
        }

        .section-title {
          font-size: 0.8rem;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: #adb5bd;
          margin-bottom: 1rem;
          font-weight: 700;
        }

        .sidebar-link {
          display: flex;
          align-items: center;
          padding: 0.75rem 0;
          color: #2c3e50;
          text-decoration: none;
          font-weight: 500;
          transition: all 0.2s ease;
          border-radius: 8px;
        }

        .sidebar-link:hover {
          color: #3498db;
          padding-left: 10px;
          background: #f8f9fa;
        }

        .sub-link {
          font-size: 0.95rem;
          padding: 0.5rem 0 0.5rem 1rem;
        }

        .sidebar-footer {
          padding: 1.5rem;
          border-top: 1px solid #eee;
        }
      `}</style>
    </>
  );
};

export default Sidebar;
