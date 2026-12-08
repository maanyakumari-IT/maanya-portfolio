
import { Menu } from "lucide-react";

function Navbar() {
  const links = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Skills", "#skills"],
    ["Experience", "#experience"],
    ["Projects", "#projects"],
    ["Certifications", "#certifications"],
  ];

  return (
    <header className="navbar">
      <nav className="nav-container">
        

        <div className="nav-links">
          {links.map(([name, link]) => (
            <a href={link} key={name}>
              {name}
            </a>
          ))}
        </div>

        <a href="#contact" className="nav-cta">
          Let's Connect
        </a>
      </nav>
    </header>
  );
}

export default Navbar;
