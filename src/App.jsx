import { useEffect, useLayoutEffect, useState } from "react";
import {
  ArrowUpRight,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Moon,
  Sun,
} from "lucide-react";

const THEME_KEY = "prarthana-portfolio-theme";
const typewriterLines = [
  "Senior Full Stack Engineer",
  "React · Node.js · Python",
  "Odoo / ERP Specialist",
  "7+ Years of Building Things",
];

const navLinks = [
  { id: "internship", label: "Internship" },
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "achievements", label: "Achievements" },
  { id: "hobbies", label: "Hobbies" },
  { id: "contact", label: "Contact" },
];

const skills = [
  {
    label: "Frontend →",
    tags: ["react", "vue.js", "next.js", "redux", "typescript"],
  },
  { label: "Backend →", tags: ["node.js", "python", "fastapi"] },
  { label: "Database →", tags: ["sql"] },
  { label: "DevOps →", tags: ["docker", "kubernetes", "linux"] },
  { label: "Testing →", tags: ["jest", "vitest"] },
];

const achievements = [
  "Rank 3rd — MCA Examination, Batch 2016–17, DIT University",
  "Won Western Dance Competition — Uttaranchal University",
  "Overall Coordinator — Fresher's Party, DIT University Dehradun",
  "Student Coordinator — Training & Placement Cell, DIT University",
];

const hobbies = [
  "dancing",
  "open source",
  "reading tech blogs",
  "tinkering with side projects",
  "sci-fi",
];

function formatLocalTime() {
  return new Intl.DateTimeFormat("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(new Date());
}

function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem(THEME_KEY) || "dark";
    } catch (_error) {
      return "dark";
    }
  });

  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [localTime, setLocalTime] = useState(() => formatLocalTime());

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (_error) {
      // Ignore storage failures and keep app functional.
    }
  }, [theme]);

  useEffect(() => {
    const line = typewriterLines[lineIndex];
    const isLineComplete = charIndex === line.length;
    const isLineEmpty = charIndex === 0;

    let delay = isDeleting ? 45 : 84;
    if (isLineComplete && !isDeleting) delay = 1300;
    if (isLineEmpty && isDeleting) delay = 240;

    const timeout = window.setTimeout(() => {
      if (!isDeleting) {
        if (!isLineComplete) {
          setCharIndex((value) => value + 1);
        } else {
          setIsDeleting(true);
        }
        return;
      }

      if (!isLineEmpty) {
        setCharIndex((value) => value - 1);
      } else {
        setIsDeleting(false);
        setLineIndex((value) => (value + 1) % typewriterLines.length);
      }
    }, delay);

    return () => window.clearTimeout(timeout);
  }, [charIndex, isDeleting, lineIndex]);

  useEffect(() => {
    const targets = Array.from(document.querySelectorAll(".reveal"));
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      targets.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -8% 0px" }
    );

    targets.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll("main section[id]"));
    const observer = new IntersectionObserver(
      (entries) => {
        const mostVisible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (mostVisible?.target?.id) {
          setActiveSection(mostVisible.target.id);
        }
      },
      { threshold: [0.2, 0.4, 0.6], rootMargin: "-22% 0px -56% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setLocalTime(formatLocalTime());
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    function onKeyDown(event) {
      const target = event.target;
      const isTypingContext =
        target instanceof HTMLElement &&
        (target.isContentEditable ||
          target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA");

      if (
        event.repeat ||
        event.ctrlKey ||
        event.metaKey ||
        event.altKey ||
        isTypingContext
      ) {
        return;
      }

      const key = event.key.toLowerCase();

      if (key === "t") {
        setTheme((currentTheme) =>
          currentTheme === "dark" ? "light" : "dark"
        );
      }

      if (key === "c") {
        document
          .getElementById("contact")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }

      if (key === "r") {
        window.open("./resume.pdf", "_blank", "noopener,noreferrer");
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    let frameId = 0;
    let ticking = false;
    const parallaxNodes = Array.from(
      document.querySelectorAll("[data-parallax-speed]")
    );

    function updateScrollState() {
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
      const clampedProgress = Math.min(Math.max(progress, 0), 1);

      doc.style.setProperty("--scroll-progress", clampedProgress.toFixed(4));

      if (!prefersReducedMotion) {
        const viewportCenter = window.innerHeight / 2;
        parallaxNodes.forEach((node) => {
          const speed = Number(node.getAttribute("data-parallax-speed")) || 0;
          const rect = node.getBoundingClientRect();
          const nodeCenter = rect.top + rect.height / 2;
          const delta = viewportCenter - nodeCenter;
          const shift = delta * 0.075 * speed;
          node.style.setProperty("--parallax-y", `${shift.toFixed(2)}px`);
        });
      }
      ticking = false;
    }

    function onScroll() {
      if (!ticking) {
        frameId = window.requestAnimationFrame(updateScrollState);
        ticking = true;
      }
    }

    updateScrollState();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useLayoutEffect(() => {
    const supportsFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!supportsFinePointer) {
      return;
    }

    function setCursorPosition(x, y) {
      document.documentElement.style.setProperty("--cursor-x", `${x}px`);
      document.documentElement.style.setProperty("--cursor-y", `${y}px`);
    }

    function onPointerMove(event) {
      setCursorPosition(event.clientX, event.clientY);
      document.body.classList.remove("cursor-hidden");
    }

    function onPointerOver(event) {
      const target = event.target;
      if (!(target instanceof Element)) {
        return;
      }

      if (
        target.closest(
          "a, button, input, textarea, select, label, code, .project-card, .social-link"
        )
      ) {
        document.body.classList.add("cursor-active");
      } else {
        document.body.classList.remove("cursor-active");
      }
    }

    function onPointerDown() {
      document.body.classList.add("cursor-click");
    }

    function onPointerUp() {
      document.body.classList.remove("cursor-click");
    }

    function onPointerLeave() {
      document.body.classList.add("cursor-hidden");
      document.body.classList.remove("cursor-active");
    }

    function onPointerEnter() {
      document.body.classList.remove("cursor-hidden");
    }

    document.body.classList.add("has-custom-cursor");
    setCursorPosition(window.innerWidth / 2, window.innerHeight / 2);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerover", onPointerOver);
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("pointerenter", onPointerEnter);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerover", onPointerOver);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("pointerenter", onPointerEnter);
      document.body.classList.remove(
        "has-custom-cursor",
        "cursor-active",
        "cursor-click",
        "cursor-hidden"
      );
    };
  }, []);

  const typewriterText = typewriterLines[lineIndex].slice(0, charIndex);
  const modeLabel = theme === "dark" ? "dark_mode" : "light_mode";

  return (
    <>
      <div className="cursor-layer" aria-hidden="true">
        <span className="cursor-ring"></span>
      </div>
      <header className="topbar">
        <nav className="container nav" aria-label="Primary navigation">
          <a className="brand" href="#hero">
            prarthana.dev
          </a>
          <ul className="nav-links">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  className={activeSection === link.id ? "is-active" : ""}
                  href={`#${link.id}`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <button
            className="icon-button"
            type="button"
            aria-label="Toggle color theme"
            title="Toggle theme"
            onClick={() =>
              setTheme((currentTheme) =>
                currentTheme === "dark" ? "light" : "dark"
              )
            }
          >
            {theme === "dark" ? <Moon size={17} /> : <Sun size={17} />}
          </button>
        </nav>
        <div className="container topbar-meta" aria-live="polite">
          <p className="meta-item">
            <span className="status-dot" aria-hidden="true"></span>
            status: online
          </p>
          <p className="meta-item">git: main</p>
          <p className="meta-item">section: {activeSection}</p>
          <p className="meta-item">mode: {modeLabel}</p>
          <p className="meta-item">local: {localTime}</p>
        </div>
      </header>

      <main className="container">
        <section id="hero" className="section hero reveal is-visible">
          <p className="section-kicker">// 01 — Hero</p>
          <div className="hero-stack" data-parallax-speed="0.35">
            <h1 className="hero-title">
              Prarthana Bahuguna
              <span className="blink-cursor" aria-hidden="true">
                |
              </span>
            </h1>
            <p className="hero-role" aria-live="polite">
              {typewriterText}
            </p>
            <p className="hero-bio">
              Full-stack Software Engineer focused on Vue.js, React.js, Python, and creating scalable, user-centric web applications.
            </p>
            <div className="hero-actions">
              <a
                className="outline-button"
                href="./resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                ./view_resume.sh
              </a>
              <a className="outline-button" href="#contact">
                ./contact_me.sh
              </a>
            </div>
            <div className="nerd-panel" aria-label="Developer snapshot">
              <p className="nerd-line">
                <span className="prompt-sign">$</span>
                uptime --human
                <span className="panel-output">
                  7y+ building production systems
                </span>
              </p>
              <p className="nerd-line">
                <span className="prompt-sign">$</span>
                stack --primary
                <span className="panel-output">javascript react node.js python </span>
              </p>
              <p className="nerd-line">
                <span className="prompt-sign">$</span>
                mode --current
                <span className="panel-output">{modeLabel}</span>
              </p>
            </div>
            <p className="shortcut-hint">
              // shortcuts:
              <kbd>T</kbd> theme
              <kbd>C</kbd> contact
              <kbd>R</kbd> resume
            </p>
          </div>
        </section>

        <section
          id="internship"
          className="section reveal"
          style={{ "--delay": "40ms" }}
        >
          <h2 className="section-heading">// 02 — Internship</h2>
          <article className="timeline-entry" data-parallax-speed="0.26">
            <p className="timestamp">// January 2018 → June 2018</p>
            <h3>Odoo Developer (Internship)</h3>
            <p className="org-name">CodeCube Technologies</p>
            <p className="org-location">FARIDABAD, Haryana</p>
            <ul className="plain-list">
              <li>
                Design, development, and testing of Odoo (Open ERP) add-ons,
                projects, products, and interfaces.
              </li>
              <li>
                Hosting an application with different port and configuring Linux
                firewall.
              </li>
              <li>
                Integrating customer web application in Odoo and testing new
                features built by the development team.
              </li>
              <li>
                Interacts with customers and provide guidance of Odoo (Open ERP)
                module functionality.
              </li>
              <li>
                Maintain application code which effectively and efficiently
                implements business requirements.
              </li>
              <li>
                Work with fellow developers to provide on-time and complete
                features, documentation, and peer training.
              </li>
            </ul>
          </article>
        </section>

        <section
          id="work"
          className="section reveal"
          style={{ "--delay": "80ms" }}
        >
          <h2 className="section-heading">// 03 — Work Experience</h2>
          <article className="timeline-entry" data-parallax-speed="0.3">
            <p className="timestamp" data-parallax-speed="0.18">
              // Feb 2021 → Present
            </p>
            <h3>Software Engineer</h3>
            <p className="org-name">Mindfire Solutions</p>
            <p className="org-location">
              Project: Configuration Management UI Dashboard
            </p>
            <ul className="plain-list">
              <li>
                Developed highly interactive and responsive dashboards using
                Vue.js, Vue Router, and modern state management patterns.
              </li>
              <li>
                Built modular and reusable UI components, dynamic forms, and
                configuration workflows based on product specifications.
              </li>
              <li>
                Implemented server-side pagination, advanced search, filtering,
                and sorting for handling large datasets efficiently.
              </li>
              <li>
                Designed responsive UI layouts, tables, dialogs, and dashboard
                components with a consistent visual experience.
              </li>
              <li>
                Developed backend services using FastAPI to support
                configuration management, deployment workflows, and data
                processing operations.
              </li>
              <li>
                Optimized backend processing and database interactions for
                improved scalability and performance.
              </li>
              <li>
                Implemented authentication and role-based access control for
                secure configuration and deployment management.
              </li>
              <li>
                Particulars: Vue.js, Vue Router, Vuex, Python, FastAPI, Docker,
                PostgreSQL, Tailwind CSS.
              </li>
            </ul>
          </article>
          <article className="timeline-entry" data-parallax-speed="0.24">
            <p className="timestamp" data-parallax-speed="0.14">
              // Oct 2018 → Nov 2020
            </p>
            <h3>Software Engineer</h3>
            <p className="org-name">ZENTRUM TECHNOLOGIES</p>
            <p className="org-location">Project: Kojo</p>
            <ul className="plain-list">
              <li>
                Developed and maintained a web application to manage employee
                attendance workflows and user records.
              </li>
              <li>
                Integrated KOJO hardware attendance devices for reliable punch
                in and punch out data capture.
              </li>
              <li>
                Generated and optimized attendance reports with punch timelines
                for operational and payroll use.
              </li>
              <li>
                Built Redux-based state management to handle real-time attendance
                status updates across modules.
              </li>
              <li>
                Implemented secure backend APIs in Node.js for attendance sync,
                validation, and report generation.
              </li>
              <li>
                Worked with stakeholders to troubleshoot data mismatches and
                improve device-to-application reliability.
              </li>
              <li>
                Collaborated with QA and support teams to deliver bug fixes and
                incremental feature releases.
              </li>
              <li>
                Technologies used: React.js, Redux, Node.js, HTML, CSS, MySQL.
              </li>
            </ul>
          </article>
        </section>

        <section
          id="skills"
          className="section reveal"
          style={{ "--delay": "100ms" }}
        >
          <h2 className="section-heading">// 04 — Skills</h2>
          <div className="skill-groups" data-parallax-speed="0.24">
            {skills.map((group) => (
              <div className="skill-row" key={group.label}>
                <p className="skill-label">{group.label}</p>
                <div className="tag-wrap">
                  {group.tags.map((tag) => (
                    <code key={tag}>{tag}</code>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section
          id="projects"
          className="section reveal"
          style={{ "--delay": "120ms" }}
        >
          <h2 className="section-heading">// 05 — Personal Projects</h2>
          <div className="projects-grid" data-parallax-speed="0.2">
            <article className="project-card">
              <p className="project-file">projects.todo.tsx</p>
              <p className="project-summary">// TODO: push projects to github</p>
              <div className="tag-wrap">
                <code>react</code>
                <code>node.js</code>
                <code>typescript</code>
              </div>
              <a
                className="project-link"
                href="https://github.com/prarthana-bahuguna03"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>live</span>
                <ArrowUpRight size={14} />
              </a>
            </article>
            <article className="project-card">
              <p className="project-file">portfolio.rebuild.jsx</p>
              <p className="project-summary">
                React migration with motion-rich, lightweight interactions.
              </p>
              <div className="tag-wrap">
                <code>react</code>
                <code>vite</code>
                <code>css</code>
              </div>
              <a className="project-link" href="#hero">
                <span>live</span>
                <ArrowUpRight size={14} />
              </a>
            </article>
          </div>
        </section>

        <section
          id="education"
          className="section reveal"
          style={{ "--delay": "140ms" }}
        >
          <h2 className="section-heading">// 06 — Education</h2>
          <div className="table-wrap">
            <table data-parallax-speed="0.2">
              <thead>
                <tr>
                  <th scope="col">Degree</th>
                  <th scope="col">Institution</th>
                  <th scope="col">Year</th>
                  <th scope="col">Score</th>
                </tr>
              </thead>
              <tbody>
                <tr className="highlight-row">
                  <td>MCA</td>
                  <td>
                    DIT University (Dehradun Institute of Technology),
                    Dehradun
                  </td>
                  <td>// 2016–18</td>
                  <td>9.04 CGPA</td>
                </tr>
                <tr>
                  <td>BCA</td>
                  <td>
                    Uttaranchal University (Uttaranchal Institute of
                    Technology), Dehradun
                  </td>
                  <td>// 2016</td>
                  <td>75.77%</td>
                </tr>
                <tr>
                  <td>12th — CBSE</td>
                  <td>Doon Valley Public School, Dehradun</td>
                  <td>// 2013</td>
                  <td>7.0 CGPA</td>
                </tr>
                <tr>
                  <td>10th — CBSE</td>
                  <td>Doon Valley Public School, Dehradun</td>
                  <td>// 2011</td>
                  <td>7.0 CGPA</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section
          id="achievements"
          className="section reveal"
          style={{ "--delay": "160ms" }}
        >
          <h2 className="section-heading">// 07 — Achievements</h2>
          <ol className="achievement-list" data-parallax-speed="0.2">
            {achievements.map((achievement) => (
              <li key={achievement}>{achievement}</li>
            ))}
          </ol>
        </section>

        <section
          id="hobbies"
          className="section reveal"
          style={{ "--delay": "180ms" }}
        >
          <h2 className="section-heading">// 08 — Hobbies</h2>
          <div className="tag-wrap" data-parallax-speed="0.16">
            {hobbies.map((hobby) => (
              <code key={hobby}>{hobby}</code>
            ))}
          </div>
        </section>

        <section
          id="contact"
          className="section reveal"
          style={{ "--delay": "200ms" }}
        >
          <h2 className="section-heading">// 09 — Contact + Socials</h2>
          <p className="contact-prompt">&gt; reach_out --via email or linkedin</p>
          <div className="social-row" data-parallax-speed="0.2">
            <a
              className="social-link"
              href="https://linkedin.com/in/prarthnabahuguna"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a
              className="social-link"
              href="https://github.com/prarthana-bahuguna03"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              title="GitHub"
            >
              <Github size={18} />
            </a>
            <a
              className="social-link"
              href="mailto:prarthana.bahuguna.pb03@gmail.com"
              aria-label="Email"
              title="Email"
            >
              <Mail size={18} />
            </a>
            <a
              className="social-link"
              href="https://www.instagram.com/prarthana_bahuguna/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              title="Instagram"
            >
              <Instagram size={18} />
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <p>© Prarthana Bahuguna</p>
          <p>console.log("thanks for visiting 👾")</p>
        </div>
      </footer>
    </>
  );
}

export default App;
