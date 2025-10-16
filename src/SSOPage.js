import React from "react";
import { useSelector } from "react-redux";
import "./SSOPage.css";

function SSOPage() {
  const user = useSelector((state) => state.user);

  const applications = [
    {
      name: "Nexaura Stocks",
      description: "Manage inventory, stock, and orders for Nexaura Stocks.",
      link: "http://localhost:3001/home",
      icon: "📦",
    },
    {
      name: "Nexaura Materials",
      description: "Manage materials, suppliers, and procurement for Nexaura Materials.",
      link: "https://materials-service.yourdomain.com",
      icon: "🏭",
    },
  ];

  const handleAppClick = async (url) => {
    try {
      const response = await fetch("http://localhost:8080/api/auth/token", {
        credentials: "include",
      });

      if (!response.ok) throw new Error("Failed to fetch token");
      const data = await response.json();
      const token = data.token;

      // Redirect with token in fragment
      window.location.href = `${url}#token=${token}`;
    } catch (err) {
      console.error("Error fetching token:", err);
      alert("Failed to retrieve authentication token. Please login again.");
    }
  };

  return (
    <div className="sso-page">
      <div className="sso-container">
        <h1>NexAura</h1>
        <p className="subtitle">Sign in once to access all Nexaura applications</p>

        <div className="apps-grid">
          {applications.map((app, index) => (
            <div className="app-card" key={index}>
              <div className="app-icon">{app.icon}</div>
              <h2>{app.name}</h2>
              <p>{app.description}</p>
              <button onClick={() => handleAppClick(app.link)}>Enter</button>
            </div>
          ))}
        </div>
      </div>

      <footer className="footer">
        <div className="footer-container">
          <div className="footer-section">
            <h3>Contact</h3>
            <p><strong>Name:</strong> Dhruv Savla</p>
            <p><strong>Email:</strong> dsavla0405@gmail.com</p>
            <p><strong>Phone:</strong> +1 (562) 787-9723</p>
            <p><strong>Location:</strong> Sunnyvale, CA</p>
          </div>
          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul>
              <li>Home</li>
              <li>Profile</li>
              <li>Terms of Service</li>
              <li>Privacy Policy</li>
              <li>Contact</li>
            </ul>
          </div>
          <div className="footer-section">
            <h3>Connect</h3>
            <div className="social-icons">
              <a href="https://www.linkedin.com/in/dhruv-savla/" target="_blank" rel="noreferrer">🔗 LinkedIn</a>
              <a href="https://github.com/dhruvsavla" target="_blank" rel="noreferrer">💻 GitHub</a>
              <a href="mailto:dsavla0405@gmail.com">📧 Email</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} NexAura Stocks | Built with ❤️ by Dhruv Savla</p>
        </div>
      </footer>
    </div>
  );
}

export default SSOPage;
