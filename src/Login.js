import React from "react";
import "./Login.css";
import logo from "./logo5.png";
import { FaGoogle, FaGithub } from "react-icons/fa";

function Login() {
  const loginWithGitHub = () => {
    window.location.href = `http://localhost:8080/oauth2/authorization/github`;
  };

  const loginWithGoogle = () => {
    window.location.href = `http://localhost:8080/oauth2/authorization/google`;
  };

  return (
    <div className="login-container">
      <div className="left-section">
        <img
          src="https://www.smartwarehousing.com/hubfs/illustration-of-automatic-logistics-management.png"
          alt="Inventory"
          className="image-style"
        />
      </div>

      <div className="right-section">
        <div className="logo-container logo1">
          <img src={logo} alt="NexAura Logo" />
        </div>

        <div className="login_buttons">
          <button className="login-button google" onClick={loginWithGoogle}>
            <FaGoogle size={20} />
            Continue with Google
          </button>
          <button className="login-button github" onClick={loginWithGitHub}>
            <FaGithub size={20} />
            Continue with GitHub
          </button>
        </div>
      </div>
    </div>
  );
}

export default Login;
