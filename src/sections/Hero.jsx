
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import profileImage from "../assets/images/passport image.jpg";

function Hero() {
  const [blossomsOn, setBlossomsOn] = useState(true);

  return (
    <section id="home" className="hero">

      {blossomsOn && (
        <div className="blossom-container" aria-hidden="true">
          {Array.from({ length: 22 }).map((_, index) => (
          <span
            className="petal"
            key={index}
            style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 12}s`,
            animationDuration: `${8 + Math.random() * 8}s`,
            "--size": `${7 + Math.random() * 7}px`,
            "--sway": `${-70 - Math.random() * 100}px`,
            "--rotation": `${Math.random() * 360}deg`,
            }}
          />
          ))}
        </div>
      )}

      <div className="container hero-container">
        <div className="hero-content">
          <p className="hero-greeting">HELLO, I'M</p>

          <h1>
            Maanya <span>Kumari</span>
          </h1>

          <h2>
            IT Undergraduate | Aspiring Technology & Business Professional
          </h2>

          <p className="hero-description">
            IT Undergraduate passionate about software development, data analytics, and product management. Combining technical knowledge, analytical thinking, and business-oriented problem-solving to build meaningful solutions and drive impact.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              Explore My Work <ArrowUpRight size={18} />
            </a>

            <button
              className={`blossom-toggle ${blossomsOn ? "active" : ""}`}
              onClick={() => setBlossomsOn(!blossomsOn)}
              aria-label="Toggle blossom animation"
              aria-pressed={blossomsOn}
            >
              <span className="toggle-dot"></span>
              {blossomsOn ? "Off" : "CherryBlossoms"}
            </button>
          </div>

          <div className="hero-socials">
            <a href="https://www.linkedin.com/in/maanya-kumari-it?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href="https://github.com/maanyakumari-IT" target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>
        </div>

        <div className="hero-image">
          <div className="image-frame">
            <img src={profileImage} alt="Maanya Kumari" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
