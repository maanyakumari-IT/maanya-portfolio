
import { GraduationCap, Code2, Brain } from "lucide-react";

function About() {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        <div className="section-heading">
          <p className="section-label">GET TO KNOW </p>
          <h2 className="section-title">
            About <span className="accent">Me</span>
          </h2>
        </div>

        <div className="about-content">
          <div className="about-text">
            <h3>
              Turning Ideas into Digital Solutions through Technology.
            </h3>

            <p>
             I’ve always been curious about how technology can turn ideas into meaningful solutions.
              That curiosity led me to pursue B.Tech in Information Technology at KIIT University, 
              where I began exploring the world of software development, data, and problem-solving.
            </p>

            <p>
              I approach challenges with curiosity, analytical thinking, and a solution-oriented mindset.
               I value taking ownership, adapting to new situations, collaborating with others, and 
               continuously improving through feedback. I believe my ability to learn quickly, 
               think beyond immediate tasks, and turn challenges into opportunities makes me 
               someone who can contribute meaningfully to a team.
            </p>

            <p>
              Beyond writing code, I’m interested in understanding the bigger picture — 
              how products are built, how data drives decisions, and how teams turn ideas into impact. 
              I’m continuously learning, experimenting, and looking for opportunities to contribute to
               meaningful projects where technology, analytical thinking, and strategic execution come together.
            </p>
          </div>

          <div className="about-cards">
            <div className="about-card">
              <div className="education-heading">
                <GraduationCap size={38} /> 
                <h2>Education</h2>               
              </div>
              <h4>B.Tech in Information Technology  [2023-2027]</h4>
              <p>KIIT University</p>
              <p>CGPA: 7.67/10</p>
              <h4>Class X  [2021]</h4>
              <p> Vidya Bharati Chinmaya Vidyalaya</p>
              <p>Percentage: 86%</p>
              <h4>Class XII  [2023]</h4>
              <p> Vidya Bharati Chinmaya Vidyalaya</p>
              <p>Percentage: 73%</p>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
