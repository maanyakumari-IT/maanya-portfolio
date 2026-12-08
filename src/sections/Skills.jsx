
import {
  Code2,
  Monitor,
  Server,
  Brain,
  Database,
  Wrench,
  BookOpen,
} from "lucide-react";

const skillGroups = [
  {
    title: "Programming Languages",
    icon: Code2,
    skills: ["Java", "Python"],
  },

  {
    title: "Databases",
    icon: Database,
    skills: ["MySQL", "SQLite"],
  },
  
  {
    title: "Frontend",
    icon: Monitor,
    skills: ["React", "HTML", "CSS"],
  },
  {
    title: "Backend",
    icon: Server,
    skills: [
      "Django",
      "Django REST Framework",
      "REST API Design & Deployment",
    ],
  },
  
  {
    title: "Data Analytics",
    icon: Brain,
    skills: ["Pandas", "NumPy", "Matplotlib", "Data Cleaning", "Data Visualization", "Exploratory Data Analysis", "Excel"],
  },
  {
    title: "Tools",
    icon: Wrench,
    skills: ["Git", "GitHub", "VS Code", "Jupyter Notebook", "Jira", "Postman", "Figma"],
  },
  {
    title: "Professional Skills",
    icon: BookOpen,
    skills: [
      "Problem Solving",
      "Communication",
      "Adaptability",
      "Ownership",
      "Time Management",
      "Requirements Analysis",
      "Project Management",
      "Teamwork",
    ],
  },
  {
    title: "CS Fundamentals",
    icon: BookOpen,
    skills: [
      "Data Structures & Algorithms",
      "Object Oriented Programming",
      "Operating Systems",
      "Database Management Systems",
      "Computer Networks",
    ],
  },
];

function Skills() {
  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <div className="section-heading">
          <p className="section-label">WHAT I WORK WITH</p>
          <h2 className="section-title">
            My <span className="accent">Skills</span>
          </h2>
          <p className="section-subtitle">
            Technologies, tools and concepts mentioned
            in my technical skill set.
          </p>
        </div>

        <div className="skills-grid">
          {skillGroups.map((group) => {
            const Icon = group.icon;

            return (
              <div className="skill-card" key={group.title}>
                <div className="skill-card-heading">
                  <Icon size={23} />
                  <h3>{group.title}</h3>
                </div>

                <div className="skill-tags">
                  {group.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Skills;
