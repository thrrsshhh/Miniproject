import "./Navbar.css";
import logo from "../assets/job-logo.webp";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <img src={logo} alt="JobFine Logo" className="logo-img" />
        <span>JobFine</span>
      </div>

      <div className="nav-links">
        <a href="/">Home</a>
        <a href="/jobs">Find Jobs</a>
        <a href="#">Companies</a>
        <a href="#">Resources</a>
      </div>

      <div className="nav-buttons">
        <button className="signup-btn">Book a demo</button>
      </div>
    </nav>
  );
}

export default Navbar;