import {
  BriefcaseBusiness,
  CalendarDays,
  MapPin,
  ExternalLink
} from "lucide-react";

function Experience() {
  const responsibilities = [
    "Developed backend features using Django and Django REST Framework for a CRM Change Request System.",
    "Designed and implemented Developer Assignment and Ticket Tracking modules.",
    "Built REST APIs and updated database models to support application functionality.",
    "Collaborated with the development team using Git and GitHub for version control."
  ];

  const technologies = [
    "Python",
    "Django",
    "Django REST Framework",
    "React.js",
    "SQLite",
    "Git",
    "GitHub"
  ];

  return (
    <section id="experience" className="experience section">
      <div className="container">

        <div className="section-heading">
          <p className="section-subtitle">MY JOURNEY</p>
            <h2>Experience<span></span></h2>
          <p className="section-description">
            Where I gained practical knowledge and developed my technical skills.
          </p>
        </div>

        <div className="experience-card">

          <div className="experience-top">
            <div className="company-icon">
              <BriefcaseBusiness size={28} />
            </div>

            <div className="experience-title">
              <h3>Web Development Intern</h3>
              <h4>Tata Motors</h4>
            </div>

            <span className="experience-badge">Internship</span>
          </div>

          <div className="experience-meta">
            <span>
              <CalendarDays size={16} />
              June 2026 – August 2026
            </span>

            <span>
              <MapPin size={16} />
              Tata Motors
            </span>
          </div>

          <div className="experience-project">
            <h4>Project: Change Management Request System</h4>
            <p>
              Worked on a CRM-based Change Request System, contributing
              to backend development and application functionality.
            </p>

            <a
              href="https://github.com/dikshaaa30/crm-change-request-system"
              target="_blank"
              rel="noopener noreferrer"
              className="experience-github"
            >
              <ExternalLink size={18} />
              View Project on GitHub
            </a>
          </div>

          <div className="experience-responsibilities">
            <h4>Key Responsibilities</h4>

            <ul>
              {responsibilities.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="experience-tech">
            <h4>Technologies Used</h4>

            <div className="tech-tags">
              {technologies.map((tech, index) => (
                <span key={index}>{tech}</span>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Experience;
