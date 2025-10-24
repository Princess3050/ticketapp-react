import React from "react";
import { useNavigate } from "react-router-dom";

function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="landing-container">
      <header className="hero">
        <h1>TicketFlow</h1>
        <p>Handle, track and resolve tickets with ease.</p>
        <div className="buttons">
          <button onClick={() => navigate("/login")}>Login</button>
          <button onClick={() => navigate("/signup")}>Get Started</button>
        </div>
      </header>
      <footer>© 2025 TicketFlow. All rights reserved.</footer>
    </div>
  );
}

export default LandingPage;
