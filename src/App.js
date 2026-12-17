// src/App.js
import React, { useContext, useEffect, useState } from "react";
import { ThemeContext } from "./context/ThemeContext";
import Polaroid from "./components/Polaroid";
import Reveal from "./components/Reveal";
import data from "./data/portfolio";

const SECTIONS = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

const FOCUS_WORDS = data.focus.split(" · ");

function useActiveSection() {
  const [active, setActive] = useState("about");
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
  return active;
}

function useScrollProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  return progress;
}

function RotatingWord() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % FOCUS_WORDS.length), 2600);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="rotating-word" aria-label={data.focus}>
      <span key={index} className="rotating-word__inner" aria-hidden="true">
        {FOCUS_WORDS[index]}
      </span>
    </span>
  );
}

function SectionHeading({ kicker, title }) {
  return (
    <Reveal className="section-heading">
      <span className="kicker">{kicker}</span>
      <h2>{title}</h2>
    </Reveal>
  );
}

export default function App() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const [videoOpen, setVideoOpen] = useState(false);
  const active = useActiveSection();
  const progress = useScrollProgress();

  return (
    <div className="notebook">
      <div className="scroll-progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />

      <header className="site-nav">
        <nav aria-label="Main">
          <a href="#about" className="nav-brand">ESR</a>
          <div className="nav-links">
            {SECTIONS.map((s) => (
              <a key={s.id} href={`#${s.id}`} className={active === s.id ? "is-active" : ""}>
                {s.label}
              </a>
            ))}
          </div>
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
            title={theme === "light" ? "Dark mode" : "Light mode"}
          >
            <span className={`theme-icon ${theme}`} aria-hidden="true" />
          </button>
        </nav>
      </header>

      <main>
        {/* Hero */}
        <section id="about" className="hero">
          <div className="hero-text">
            <p className="eyebrow hero-in" style={{ animationDelay: "0ms" }}>Hello, I'm</p>
            <h1 className="hero-in" style={{ animationDelay: "120ms" }}>{data.name}</h1>
            <p className="hero-role hero-in" style={{ animationDelay: "240ms" }}>
              {data.role} — focused on <RotatingWord />
            </p>
            <p className="hero-summary hero-in" style={{ animationDelay: "360ms" }}>{data.summary}</p>

            <div className="hero-actions hero-in" style={{ animationDelay: "480ms" }}>
              <a className="btn btn-primary" href="#projects">View projects</a>
              <a className="btn btn-ghost" href={data.resume} target="_blank" rel="noreferrer">
                Download resume
              </a>
              <button className="btn-link" onClick={() => setVideoOpen((v) => !v)} aria-expanded={videoOpen}>
                {videoOpen ? "Hide intro video" : "Watch intro video"}
                <span className={`chevron ${videoOpen ? "open" : ""}`} aria-hidden="true">▾</span>
              </button>
            </div>

            <p className="hero-meta hero-in" style={{ animationDelay: "600ms" }}>
              {data.location} ·{" "}
              <a href={data.contact.github} target="_blank" rel="noreferrer">GitHub</a> ·{" "}
              <a href={data.contact.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            </p>
          </div>

          <div className="hero-photo hero-in" style={{ animationDelay: "300ms" }}>
            {videoOpen ? (
              <video className="intro-video" src={data.introVideo} controls autoPlay aria-label="Intro video" />
            ) : (
              <Polaroid name={data.fullName} photo={data.photo} />
            )}
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="section">
          <SectionHeading kicker="01" title="Experience" />
          <ol className="timeline">
            {data.experience.map((exp, i) => (
              <Reveal as="li" key={exp.company} className="timeline-item" delay={i * 120}>
                <span className="timeline-dot" aria-hidden="true" />
                <div className="paper-card">
                  <div className="card-head">
                    <div>
                      <h3>{exp.title}</h3>
                      <p className="card-sub">
                        {exp.company} · {exp.location}
                      </p>
                    </div>
                    <span className="period">{exp.period}</span>
                  </div>
                  {exp.note && <p className="card-note">{exp.note}</p>}
                  <ul className="bullets">
                    {exp.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </ol>
        </section>

        {/* Projects */}
        <section id="projects" className="section">
          <SectionHeading kicker="02" title="Projects" />
          <div className="project-grid">
            {data.projects.map((p, i) => (
              <Reveal as="article" key={p.title} className="paper-card project-card" delay={i * 120}>
                <span className="tape" aria-hidden="true" />
                <h3>{p.title}</h3>
                <p className="card-sub">{p.subtitle}</p>
                <ul className="stack">
                  {p.stack.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                <ul className="bullets">
                  {p.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                {(p.links.length > 0 || p.note) && (
                  <div className="card-links">
                    {p.links.map((l) => (
                      <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
                        {l.label} <span aria-hidden="true">→</span>
                      </a>
                    ))}
                    {p.note && <span className="card-note">{p.note}</span>}
                  </div>
                )}
              </Reveal>
            ))}
          </div>
        </section>

        {/* Skills, certifications, education */}
        <section id="skills" className="section">
          <SectionHeading kicker="03" title="Skills & Credentials" />
          <div className="skills-grid">
            {data.skills.map((g, i) => (
              <Reveal key={g.group} className="paper-card skill-group" delay={i * 90}>
                <h3>{g.group}</h3>
                <ul className="chips">
                  {g.items.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>

          <div className="credentials">
            <Reveal className="paper-card">
              <h3>Certifications</h3>
              <ul className="cred-list">
                {data.certifications.map((c) => (
                  <li key={c.name}>
                    <span>{c.name}</span>
                    <span className={`badge ${c.status.startsWith("Expected") ? "pending" : "done"}`}>
                      {c.status}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal className="paper-card" delay={120}>
              <h3>Education</h3>
              <ul className="cred-list">
                {data.education.map((e) => (
                  <li key={e.title}>
                    <span>
                      <strong>{e.title}</strong>
                      <br />
                      <span className="card-sub">{e.school}</span>
                    </span>
                    <span className="period">{e.period}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="section contact">
          <Reveal className="paper-card contact-card">
            <span className="kicker">04</span>
            <h2>Let's work together</h2>
            <p>
              I'm open to junior software development, cloud support and DevOps roles from February 2027.
            </p>
            <div className="contact-actions">
              <a className="btn btn-primary" href={`mailto:${data.contact.email}`}>Email me</a>
              <a className="btn btn-ghost" href={data.contact.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              <a className="btn btn-ghost" href={data.contact.github} target="_blank" rel="noreferrer">GitHub</a>
              <a className="btn btn-ghost" href={data.resume} target="_blank" rel="noreferrer">Resume (PDF)</a>
            </div>
            <p className="contact-meta">
              {data.contact.email} · <a href={data.contact.phoneHref}>{data.contact.phone}</a>
            </p>
          </Reveal>
        </section>
      </main>

      <footer className="site-footer">© {new Date().getFullYear()} {data.fullName}</footer>
    </div>
  );
}
