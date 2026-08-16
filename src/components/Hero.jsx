import "./Hero.css";
import SearchBar from "./SearchBar";
import jobWoman from "../assets/Corporatewomen.jpg";
import { FaBell, FaUser, FaUserTie } from "react-icons/fa";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <p className="hero-tagline">FIND YOUR NEXT OPPORTUNITY</p>

        <h1>
          Find Your
          <br />
          <span>Ideal Job</span>
        </h1>

        <p className="hero-description">
          The digital marketing solution provider for Ford Dealers and Lincoln Retailers turned to the DataRobot.
        </p>

        <SearchBar />

        <div className="hero-bottom-info">
          <div className="match-card">
            <strong>8M+</strong>
            <span>Matches Made</span>
          </div>

          <div className="browse-info">
            <p>Here to help with your logistics</p>
            <span>Browse All Categories ↗</span>
          </div>
        </div>
      </div>

      <div className="hero-visual">
        <div className="purple-accent"></div>

        <div className="teal-background"></div>

        <img
          src={jobWoman}
          alt="Professional woman"
          className="hero-person-image"
        />

        <div className="job-alert">
          <FaBell className="alert-icon" />
          <span>Job Alert Subscribe</span>
        </div>

        <div className="talent-card">
          <label>Type of Work</label>
          <input type="text" />

          <label>Position</label>
          <input type="text" />

          <button>Search Talent</button>
        </div>

        <div className="candidate-card">
          <strong>5k+ candidates get job</strong>

          <div className="candidate-avatars">
            <span>
              <FaUser />
            </span>

            <span>
              <FaUserTie />
            </span>

            <span>
              <FaUser />
            </span>

            <span>
              <FaUserTie />
            </span>

            <span className="plus">+</span>
          </div>
        </div>

        <div className="dot-pattern"></div>
      </div>
    </section>
  );
}

export default Hero;