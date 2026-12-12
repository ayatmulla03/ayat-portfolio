
"use client";

import { useEffect, useState } from "react";

const projects = [
  {
    number: "01",
    name: "DayScore",
    category: "PRODUCTIVITY · WELLNESS",
    type: "Academic Project",
    description:
      "A concept for a smarter daily routine. DayScore brings together mood, sleep, water intake and daily tasks to help users understand their productivity and well-being.",
    stack: ["Next.js", "AI Concepts", "Firebase"],
    theme: "project-coral",
  },
  {
    number: "02",
    name: "AgencyX",
    category: "DEVOPS · WEB DEVELOPMENT",
    type: "Team Project",
    description:
      "A team-based application project exploring modern development workflows, containerisation and the use of Azure DevOps for planning, source control and CI/CD.",
    stack: ["Next.js", "NestJS", "MySQL", "Docker", "Azure DevOps"],
    theme: "project-blue",
  },
  {
    number: "03",
    name: "Company Project Management System",
    category: "DATABASE · DBMS",
    type: "Academic Project",
    description:
      "A database management project designed around company operations, connecting departments, employees, projects and dependent records through a structured database.",
    stack: ["DBMS", "SQL", "Database Design"],
    theme: "project-yellow",
  },
];

const skillGroups = [
  {
    number: "01",
    title: "Development",
    skills: ["Python", "Java", "JavaScript", "HTML", "CSS", "Next.js"],
  },
  {
    number: "02",
    title: "Cloud & DevOps",
    skills: ["Azure DevOps", "Git", "GitHub", "Docker", "CI/CD"],
  },
  {
    number: "03",
    title: "Database & Tools",
    skills: ["MySQL", "Firebase", "Power BI", "Microsoft Office"],
  },
  {
    number: "04",
    title: "Professional",
    skills: ["Project Management", "Communication", "Time Management"],
  },
];

const certifications = [
  {
    name: "Data Science & Big Data",
    provider: "Infosys Springboard",
  },
  { name: "Python Programming", provider: "GUVI" },
  { name: "Java Programming", provider: "Certification" },
  { name: "Project Management", provider: "Certification" },
  { name: "Digital Marketing", provider: "Certification" },
  { name: "AI Bootcamp for Marketing", provider: "Certification" },
];

const navItems = ["Home", "About", "Skills", "Work", "Contact"];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("Home");
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const sections = navItems.map((item) =>
      document.getElementById(item.toLowerCase())
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const name =
              entry.target.id.charAt(0).toUpperCase() +
              entry.target.id.slice(1);
            setActiveSection(name);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((section) => {
      if (section) observer.observe(section);
    });

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll(".reveal").forEach((element) => {
      revealObserver.observe(element);
    });

    const handleScroll = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(
        scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0
      );
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => {
      observer.disconnect();
      revealObserver.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} />

      <header className="navbar">
        <a href="#home" className="brand" onClick={closeMenu}>
  AYAT MULLA<span>.</span>
</a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? "CLOSE −" : "MENU +"}
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className={activeSection === item ? "active" : ""}
              onClick={closeMenu}
            >
              {item}
            </a>
          ))}
        </nav>
      </header>

      <section id="home" className="hero section-dark">
        <div className="hero-inner">
          <div className="hero-topline reveal">
            <span className="eyebrow">PORTFOLIO — 2026</span>
            <span className="location">MUMBAI, INDIA</span>
          </div>

          <div className="hero-content">
            <div className="hero-copy">
              <p className="intro-line reveal">
                Hello, I'm Ayat Mulla.
              </p>

              <h1 className="hero-title reveal">
                Curious mind.
                <br />
                <span>Building</span> things
                <br />
                for the <span>digital world.</span>
              </h1>

              <p className="hero-description reveal">
                Computer Engineering student interested in software
                development, cloud technologies and creating useful digital
                experiences.
              </p>

              <div className="hero-actions reveal">
                <a href="#work" className="button button-light">
                  Explore my work <span>↗</span>
                </a>
                <a href="#contact" className="text-link">
                  Let's connect <span>↗</span>
                </a>
              </div>
            </div>

            <div className="hero-art reveal">
          
              <div className="art-circle">
                <div className="art-circle-inner">
                  <span>Ayat Mulla</span>
                  <small>COMPUTER ENGINEERING</small>
                </div>
              </div>
              <div className="art-note">
                <span className="note-line" />
                <p>
                  Learning.
                  <br />
                  Building.
                  <br />
                  Improving.
                </p>
              </div>
              <span className="art-coordinate">19°04&apos; N — 72°52&apos; E</span>
            </div>
          </div>

          <div className="hero-bottom reveal">
            <span>SCROLL TO EXPLORE</span>
            <span className="scroll-arrow">↓</span>
            <span className="hero-bottom-right">DESIGNING MY NEXT CHAPTER</span>
          </div>
        </div>
      </section>

      <section id="about" className="section-light about-section">
        <div className="section-container">
          <div className="section-heading reveal">
            <span className="eyebrow dark-eyebrow">01 — A LITTLE ABOUT ME</span>
            <span className="section-side-note">THE PERSON BEHIND THE CODE</span>
          </div>

          <div className="about-grid">
            <h2 className="about-heading reveal">
              Technology is interesting.
              <br />
              <span>Making it useful</span>
              <br />
              is what drives me.
            </h2>

            <div className="about-copy reveal">
              <p>
                I'm Ayat, a Computer Engineering student at Mumbai University.
                I enjoy exploring how software works, learning new
                technologies and turning ideas into practical projects.
              </p>
              <p>
                
  My interests include web development, databases, cloud
  computing and DevOps. I value hands-on experience,
  continuous learning, and improving with every project.
</p>
              
              <div className="about-detail">
                <span>Currently pursuing</span>
                <strong>Bachelor of Computer Engineering</strong>
                <span>Mumbai University · 2024–2028</span>
              </div>
            </div>
          </div>

          <div className="about-bottom reveal">
            <span>MY APPROACH</span>
            <div className="approach-list">
              <span>Stay curious</span>
              <span>Think practically</span>
              <span>Keep learning</span>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="section-dark skills-section">
        <div className="section-container">
          <div className="section-heading reveal">
            <span className="eyebrow">02 — WHAT I WORK WITH</span>
            <span className="section-side-note">TOOLS & TECHNOLOGIES</span>
          </div>

          <div className="skills-intro reveal">
            <h2>
              A growing
              <br />
              <span>toolkit.</span>
            </h2>
            <p>
              A mix of technologies I've explored through coursework,
              projects and independent learning.
            </p>
          </div>

          <div className="skills-grid">
            {skillGroups.map((group) => (
              <article className="skill-group reveal" key={group.number}>
                <div className="skill-number">{group.number}</div>
                <h3>{group.title}</h3>
                <div className="skill-tags">
                  {group.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="work" className="section-light work-section">
        <div className="section-container">
          <div className="section-heading reveal">
            <span className="eyebrow dark-eyebrow">03 — SELECTED WORK</span>
            <span className="section-side-note">IDEAS INTO PROJECTS</span>
          </div>

          <div className="work-intro reveal">
            <h2>
              Things I've
              <br />
              <span>worked on.</span>
            </h2>
            <p>
              A selection of academic and team projects that reflect what
              I've been learning and building.
            </p>
          </div>

          <div className="projects-list">
            {projects.map((project) => (
              <article
                className={`project-card ${project.theme} reveal`}
                key={project.number}
              >
                <div className="project-top">
                  <span>{project.number} / 03</span>
                  <span>{project.category}</span>
                </div>

                <div className="project-main">
                  <div>
                    <span className="project-type">{project.type}</span>
                    <h3>{project.name}</h3>
                  </div>
                  <span className="project-symbol">↗</span>
                </div>

                <p className="project-description">{project.description}</p>

                <div className="project-bottom">
                  <div className="project-stack">
                    {project.stack.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                  <span className="project-label">PROJECT OVERVIEW</span>
                </div>
              </article>
            ))}
          </div>
          <p className="projects-note reveal">
            More details and project links will be added as the work is
            published.
          </p>
        </div>
      </section>

      <section id="certifications" className="section-dark certification-section">
        <div className="section-container">
          <div className="section-heading reveal">
            <span className="eyebrow">04 — CONTINUOUS LEARNING</span>
            <span className="section-side-note">COURSES & CERTIFICATIONS</span>
          </div>

          <div className="cert-grid">
            <div className="cert-intro reveal">
              <h2>
                Learning
                <br />
                doesn't
                <br />
                <span>stop.</span>
              </h2>
              <p>
                Courses and certifications that have helped me explore
                different areas beyond my academic curriculum.
              </p>
            </div>

            <div className="cert-list reveal">
              {certifications.map((cert, index) => (
                <div className="cert-item" key={cert.name}>
                  <span className="cert-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3>{cert.name}</h3>
                    <p>{cert.provider}</p>
                  </div>
                  <span className="cert-arrow">↗</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="section-coral contact-section">
        <div className="section-container">
          <div className="section-heading reveal">
            <span className="eyebrow dark-eyebrow">05 — GET IN TOUCH</span>
            <span className="section-side-note">OPEN TO CONVERSATIONS</span>
          </div>

          <div className="contact-content reveal">
            <p className="contact-kicker">Have an idea or opportunity?</p>
            <h2>
              Let's make
              <br />
              something <span>happen.</span>
            </h2>
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=ayatapna@gmail.com"
target="_blank"
rel="noreferrer"
              className="contact-button"
            >
              Say hello <span>↗</span>
            </a>
          </div>

          <div className="contact-bottom reveal">
            <span>AYAT MULLA · COMPUTER ENGINEERING</span>
            <div className="social-links">
              <a
                href="https://www.linkedin.com/in/ayat-mulla-1330b9312/"
                target="_blank"
                rel="noreferrer"
              >
                LINKEDIN ↗
              </a>
              <a
                href="https://github.com/ayatmulla03"
                target="_blank"
                rel="noreferrer"
              >
                GITHUB ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <span>© 2026 AYAT MULLA</span>
        <a href="#home">BACK TO TOP ↑</a>
        <span>MADE WITH CURIOSITY.</span>
      </footer>
    </main>
  );
}
