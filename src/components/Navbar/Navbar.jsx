import "./Navbar.css";
import logo from "../../assets/KrushiCare-logo.jpg";

export default function Navbar() {
  return (
    <header className="navbar">
      {/* Top Info Bar */}
      <div className="topbar">
        <div className="layout-container topbar-inner">
          <div className="top-left">
            <span>📧 info@KrushiCare.com</span>
            <span>📞 +91 98765 43210</span>
          </div>
          <div className="top-right">
            <span>🌍 India</span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="nav-main">
        <div className="layout-container nav-inner">
          {/* Logo */}
          <div className="logo">
            <img src={logo} alt="KrushiCare Logo" className="logo-img" />
            <h1>KrushiCare</h1>
          </div>

          {/* Navigation Links */}
          <ul className="nav-links">
            <li className="active">Home</li>
            <li>About</li>
            <li>Services</li>
            <li>Projects</li>
            <li>News</li>
            <li>Contact</li>
          </ul>

          {/* Right Icons */}
          <div className="nav-actions">
            <button className="icon-btn">🔍</button>
            <button className="icon-btn">🛒</button>
          </div>
        </div>
      </nav>
    </header>
  );
}