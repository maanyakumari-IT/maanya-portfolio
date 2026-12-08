
import { ExternalLink, Code2 } from "lucide-react";

function Projects() {
  const projects = [
    {
      number: "01",
      name: "Diabetes Prediction",
      subtitle: "Using Classical Machine Learning",
      type: "Team Project · 6 Members",
      status: "Completed",
      problem:
        "Identifying potential diabetes risk through health-related data can be challenging. Analyzing multiple health parameters manually may not always provide an efficient way to identify patterns.",
      users:
        "Researchers, healthcare data analysts, and people exploring data-driven diabetes risk prediction.",
      overview:
        "A machine learning-based project focused on predicting diabetes using classical ML techniques. I worked on the data preprocessing pipeline, including data cleaning, imputation, and feature scaling.",
      features: [
        "Data cleaning and preprocessing",
        "Handling missing values through imputation",
        "Feature engineering for improved model performance",
        "Data visualization for insights and patterns",
        "Feature scaling for model preparation",
        "Exploratory Data Analysis (EDA)",
        "Outlier detection and model evaluation"
        
      ],
      technologies: [
        "Python",
        "Pandas",
        "NumPy",
        "Scikit-learn",
        "Jupyter Notebook"
      ],
      github: ""
    },
    {
      number: "02",
      name: "NEXORA",
      subtitle: "AI-Powered Placement Preparation Platform",
      type: "Personal Project",
      status: "In Progress",
      problem:
        "Students often struggle with scattered learning resources, unclear preparation paths, and difficulty identifying their weak areas while preparing for internships and campus placements.",
      users:
        "College students, especially those preparing for technical interviews, internships, and campus placements.",
      overview:
        "NEXORA aims to provide a structured and personalized placement preparation experience through career-based learning roadmaps, curated resources, assessments, and AI-powered assistance.",
      features: [
        "Career-role-based learning roadmaps",
        "Curated learning resources",
        "Topic-wise quizzes and mock tests",
        "Personalized study planning",
        "Weak-topic identification",
        "AI interview practice",
        "Performance analytics and resume builder"
      ],
      technologies: [
        "React.js",
        "Django REST Framework",
        "MySQL",
        "OpenAI API",
        "Tailwind CSS",
        "JWT Authentication"
      ],
      github: "https://github.com/maanyakumari-IT/nexora-ai-placement-platform"
    },
    {
      number: "03",
      name: "SplitDeal",
      subtitle: "Group-Buying Cost-Splitting Platform",
      type: "Personal Project",
      status: "In Progress",
      problem:
        "Many shopping offers require customers to purchase multiple items to get a better deal. Individual buyers may not need all the items, making it difficult to benefit from such offers.",
      users:
        "Individuals and nearby shoppers who want to participate in combo or bulk-buying offers without purchasing the entire quantity themselves.",
      overview:
        "SplitDeal aims to connect people interested in the same shopping offer so they can form groups, divide the total cost, and share the purchased items.",
      features: [
        "Discover nearby group-buying opportunities",
        "Join existing shopping groups",
        "Real-time member tracking",
        "Automatic group locking when full",
        "Cost splitting among participants",
        "Group chat using WebSockets",
        "Group status tracking: Open → Full → Purchased → Completed"
      ],
      technologies: [
        "React.js",
        "Django REST Framework",
        "MySQL",
        "WebSockets",
        "Geolocation API"
      ],
      github: ""
    },

    {
        number: "04",
        name: "The Soumya Properties",
        subtitle: "Real Estate Property Listing & Inquiry Platform",
        type: "Personal Project",
         status: "Completed",

        problem:
           "Finding a reliable platform for exploring, inquiring about, and managing property listings can be challenging. Users often face difficulties in connecting with property owners or agents and accessing comprehensive property information.",
        users:
            "Property buyers, tenants, sellers, property owners, and real estate businesses looking to manage and showcase residential and commercial properties.",

        overview:
            "The Soumya Properties is a real estate platform that allows users to explore, inquire about, and manage property listings. It provides a user-friendly interface for buyers, tenants, and property owners to connect and facilitate property transactions.",
        features: [
            "Property listings for buying, selling, and renting",
            "Detailed property pages and image galleries",
            "Property inquiry and requirement forms",
            "Customer reviews and responsive design"
        ],

        technologies: [
            "React.js",
            "Django REST Framework",
            "SQLite"
        ],

        github: "https://github.com/maanyakumari-IT/The-Soumya-Properties"
    }

    ];

  return (
    <section id="projects" className="projects section">
      <div className="container">

        <div className="section-heading">
          <p className="section-subtitle">WHAT I'VE BUILT</p>
          <h2>My Projects<span></span></h2>
          <p className="section-description">
            That reflect my technical learning, problem-solving
            approach, and interest in building meaningful solutions.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>

              <div className="project-card-top">
                <span className="project-number">{project.number}</span>

                <span className={`project-status ${
                  project.status === "Completed" ? "completed" : "progress"
                }`}>
                  {project.status}
                </span>
              </div>

              <div className="project-title">
                <h3>{project.name}</h3>
                <p>{project.subtitle}</p>
              </div>

              <span className="project-type">{project.type}</span>

              <div className="project-content">

                <div className="project-detail">
                  <h4>Problem It Solves</h4>
                  <p>{project.problem}</p>
                </div>

                <div className="project-detail">
                  <h4>Who Needs It?</h4>
                  <p>{project.users}</p>
                </div>

                <div className="project-detail">
                  <h4>Project Overview</h4>
                  <p>{project.overview}</p>
                </div>

                <div className="project-detail">
                  <h4>Key Features</h4>
                  <ul>
                    {project.features.map((feature, index) => (
                      <li key={index}>{feature}</li>
                    ))}
                  </ul>
                </div>

                <div className="project-detail">
                  <h4>Tech Stack</h4>
                  <div className="project-tech-tags">
                    {project.technologies.map((tech, index) => (
                      <span key={index}>{tech}</span>
                    ))}
                  </div>
                </div>

              </div>

              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-github"
                >
                  <Code2 size={17} />
                  View on GitHub
                  <ExternalLink size={15} />
                </a>
              )}

            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Projects;
