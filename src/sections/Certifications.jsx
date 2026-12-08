
import { ExternalLink, Award } from "lucide-react";

function Certifications() {
  const certifications = [
    {
      number: "01",
      name: "Web Development",
      organization: "IBM",
      description:
        "Certification covering web development concepts and technologies.",
      link: ""
    },
    {
      number: "02",
      name: "Artificial Intelligence for All",
      organization: "Infosys",
      description:
        "Certification focused on the fundamentals and applications of Artificial Intelligence.",
      link: ""
    },
    {
      number: "03",
      name: "Ethical Decision Making",
      organization: "Coursera",
      description:
        "Certification focused on ethical principles and responsible decision-making.",
      link: ""
    },
    {
      number: "04",
      name: "Aptitude",
      organization: "ICAT",
      description:
        "Certification recognizing aptitude skills and learning.",
      link: ""
    },
    {
      number: "05",
      name: "Technical Team Member",
      organization: "Konverge – KIIT Fest",
      description:
        "Recognition for contributing as a technical team member during the hackathon at KIIT Fest.",
      link: ""
    }
  ];

  return (
    <section id="certifications" className="certifications section">
      <div className="container">

        <div className="section-heading">
          <p className="section-subtitle">MY ACHIEVEMENTS</p>
          <h2>Certifications<span></span></h2>
          <p className="section-description">
            Certifications and recognitions reflecting my learning
            journey and continuous growth.
          </p>
        </div>

        <div className="certifications-grid">
          {certifications.map((cert) => (
            <article className="certification-card" key={cert.number}>

              <div className="certification-top">
                <span className="certification-number">
                  {cert.number}
                </span>
                <Award size={23} />
              </div>

              <div className="certificate-placeholder">
                <Award size={38} />
                <span>Certificate Image</span>
              </div>

              <div className="certification-info">
                <h3>{cert.name}</h3>
                <p className="certification-org">
                  {cert.organization}
                </p>
                <p className="certification-description">
                  {cert.description}
                </p>
              </div>

              {cert.link && (
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="certification-link"
                >
                  <ExternalLink size={16} />
                  View Certificate
                </a>
              )}

            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Certifications;
