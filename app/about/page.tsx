import type { Metadata } from "next";
import Link from "next/link";
import React from "react";
import "./page.css";
import { SITE } from "@/utils/site";
import { FaLaptopCode, FaDatabase, FaServer, FaCogs, FaLaravel, FaJs } from "react-icons/fa";
import { SiPhp, SiMysql, SiSocketdotio, SiPostman, SiNestjs, SiRedis, SiDocker, SiGit, SiFirebase } from "react-icons/si";
import { BiLogoTypescript, BiLogoVisualStudio, BiLogoPostgresql } from "react-icons/bi";
import { RiNextjsFill, RiReactjsFill, RiNodejsFill } from "react-icons/ri";
import { IoLogoVercel, IoLocationOutline, IoCompassOutline, IoTimerOutline, IoSchoolOutline, IoGitNetworkOutline } from "react-icons/io5";
import { HiDownload } from "react-icons/hi";
import { HiCodeBracket, HiOutlineEnvelope } from "react-icons/hi2";

export const metadata: Metadata = {
  title: "About",
  description: "Experience, education, and technical skills of Mukesh Suthar, a Backend Developer based in Ahmedabad, Gujarat.",
};

interface TelemetryMetric {
  label: string;
  value: string;
  sub: string;
  icon: React.ReactNode;
  tone: "cyan" | "coral" | "violet";
}

interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  isCurrent?: boolean;
  bullets: React.ReactNode[];
  tags: string[];
}

interface SkillCategory {
  category: string;
  icon: React.ReactNode;
  tone: "cyan" | "teal" | "coral" | "violet";
  skills: { name: string; icon: React.ReactNode }[];
}

const METRICS: TelemetryMetric[] = [
  {
    label: "BASE LOCATION",
    value: "Ahmedabad",
    sub: "Gujarat, India",
    icon: <IoCompassOutline />,
    tone: "cyan",
  },
  {
    label: "PRODUCTION EXP",
    value: "2+ Years",
    sub: "Enterprise & SaaS",
    icon: <IoTimerOutline />,
    tone: "coral",
  },
  {
    label: "DEGREE / STATUS",
    value: "B.Tech in IT",
    sub: "Silver Oak (2022-2026)",
    icon: <IoSchoolOutline />,
    tone: "cyan",
  },
  {
    label: "ARCHITECTURE FOCUS",
    value: "Multi-Tenant SaaS",
    sub: "Real-Time Event Streams",
    icon: <IoGitNetworkOutline />,
    tone: "violet",
  },
];

const EXPERIENCES: ExperienceItem[] = [
  {
    role: "Backend Developer",
    company: "DevsTree IT Services Private Limited",
    location: "Ahmedabad, Gujarat",
    period: "Aug 2025 - Present",
    isCurrent: true,
    bullets: [
      <>
        Developed a full-featured SaaS application (<strong>FieldTrack360</strong>) using <strong>NestJS</strong> for the backend and <strong>Next.js</strong> for the frontend, delivering a scalable and maintainable architecture.
      </>,
      <>
        Engineered a real-time chat gateway using <strong>WebSockets (Socket.io)</strong> to enable seamless, low-latency communication for mobile application users.
      </>,
      <>
        Designed and implemented custom filtering algorithms to accurately process and refine GPS tracking data points for field employee tracking.
      </>,
    ],
    tags: ["NestJS", "Next.js", "Socket.io", "GPS Filters", "TypeScript"],
  },
  {
    role: "Web Developer",
    company: "WildTigers Technologies Private Limited",
    location: "Ahmedabad, Gujarat",
    period: "Apr 2023 - Apr 2025",
    bullets: [
      <>
        Developed and maintained scalable web applications using <strong>PHP, Laravel, React.js, Node.js, and MySQL</strong>, ensuring high performance and reliability.
      </>,
      <>
        Built <strong>PraHeal</strong>, a multi-tenant SaaS CRM platform supporting 20+ healthcare clinics with isolated databases, appointment scheduling, and automated WhatsApp/SMS workflows.
      </>,
      <>
        Collaborated closely with designers and product stakeholders to translate requirements into clear technical specifications, improving cross-team delivery.
      </>,
      <>
        Engineered and optimized RESTful APIs and database queries in MySQL, significantly boosting application speed and overall user experience.
      </>,
    ],
    tags: ["Laravel / PHP", "Multi-Tenant DBs", "React.js", "MySQL Optimization", "Twilio / WhatsApp"],
  },
];

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: "Backend & Real-Time",
    icon: <FaServer />,
    tone: "cyan",
    skills: [
      { name: "NestJS", icon: <SiNestjs style={{ color: "#E0234E" }} /> },
      { name: "Node.js", icon: <RiNodejsFill style={{ color: "#339933" }} /> },
      { name: "Laravel", icon: <FaLaravel style={{ color: "#FF2D20" }} /> },
      { name: "PHP", icon: <SiPhp style={{ color: "#777BB4" }} /> },
      { name: "Socket.io", icon: <SiSocketdotio /> },
      { name: "WebSockets", icon: <FaServer style={{ color: "var(--teal)" }} /> },
      { name: "REST APIs", icon: <FaCogs style={{ color: "var(--amber)" }} /> },
    ],
  },
  {
    category: "Frontend & Full Stack",
    icon: <FaLaptopCode />,
    tone: "teal",
    skills: [
      { name: "React.js", icon: <RiReactjsFill style={{ color: "#149ECA" }} /> },
      { name: "Next.js", icon: <RiNextjsFill /> },
      { name: "TypeScript", icon: <BiLogoTypescript style={{ color: "#3178C6" }} /> },
      { name: "JavaScript", icon: <FaJs style={{ color: "#E8B900" }} /> },
    ],
  },
  {
    category: "Databases & Caching",
    icon: <FaDatabase />,
    tone: "coral",
    skills: [
      { name: "PostgreSQL", icon: <BiLogoPostgresql style={{ color: "#4169E1" }} /> },
      { name: "MySQL", icon: <SiMysql style={{ color: "#4479A1" }} /> },
      { name: "Redis", icon: <SiRedis style={{ color: "#DC382D" }} /> },
      { name: "Firebase", icon: <SiFirebase style={{ color: "#F5A623" }} /> },
    ],
  },
  {
    category: "Tools & DevOps",
    icon: <FaCogs />,
    tone: "violet",
    skills: [
      { name: "Git", icon: <SiGit style={{ color: "#F05032" }} /> },
      { name: "Docker", icon: <SiDocker style={{ color: "#2496ED" }} /> },
      { name: "Postman", icon: <SiPostman style={{ color: "#FF6C37" }} /> },
      { name: "VS Code", icon: <BiLogoVisualStudio style={{ color: "#007ACC" }} /> },
      { name: "Vercel", icon: <IoLogoVercel /> },
    ],
  },
];

export default function AboutPage() {
  return (
    <div className="page wrap about-page">
      {/* 1. Top Telemetry Row & Hero Header */}
      <section className="about-hero" aria-labelledby="about-hero-title">
        <div className="about-telemetry-row">
          <div className="about-status-pill">
            <span className="status-dot" aria-hidden="true" />
            <span>SYSTEM TELEMETRY: ONLINE &amp; AVAILABLE FOR ROLES</span>
          </div>
          <div className="about-location-meta">
            <IoLocationOutline className="about-location-icon" aria-hidden="true" />
            <span>Ahmedabad, Gujarat, IN (UTC+05:30)</span>
          </div>
        </div>

        <div className="about-hero-content">
          <h1 id="about-hero-title" className="about-hero-title">
            About <span className="about-name-gradient">Mukesh Suthar</span>
          </h1>
          <p className="about-hero-subtitle">
            Engineering resilient multi-tenant SaaS platforms, real-time distributed systems, and modern web architectures. Focused on end-to-end backend integrity, event-driven pipelines, and sub-100ms microservice responses.
          </p>
        </div>
      </section>

      {/* 2. 4-Column Telemetry Metric Strip */}
      <section className="about-metrics" aria-label="Quick telemetry overview">
        {METRICS.map((metric) => (
          <article key={metric.label} className={`metric-card card tone-${metric.tone}`}>
            <div className="metric-card-top">
              <span className="metric-label">{metric.label}</span>
              <span className="metric-icon" aria-hidden="true">
                {metric.icon}
              </span>
            </div>
            <div>
              <div className="metric-value">{metric.value}</div>
              <div className="metric-sub">{metric.sub}</div>
            </div>
          </article>
        ))}
      </section>

      {/* 3. Engineering Profile & Ethos Card */}
      <section className="ethos-card card" aria-labelledby="ethos-heading">
        <div className="ethos-header">
          <span className="ethos-spec-badge">system.spec</span>
          <h2 id="ethos-heading" className="ethos-title">
            Engineering Profile &amp; Ethos
          </h2>
        </div>
        <p className="ethos-body">
          I am a passionate Backend Developer specialized in backend architectures and real-time systems using{" "}
          <strong>NestJS, Next.js, Laravel, and Node.js</strong>. My engineering work is grounded in designing robust multi-tenant SaaS platforms, configuring reliable database architectures with{" "}
          <strong>PostgreSQL, MySQL, and Redis caching</strong>, and orchestrating low-latency client-server synchronization via{" "}
          <strong>WebSockets (Socket.io)</strong>.
        </p>
      </section>

      {/* 4. Work Experience Timeline */}
      <section className="about-section" aria-labelledby="experience-heading">
        <div className="about-section-head">
          <div>
            <span className="about-eyebrow">TIMELINE</span>
            <h2 id="experience-heading" className="about-section-title">
              Work Experience
            </h2>
          </div>
          <span className="about-section-meta">Production Deployments &amp; Roles</span>
        </div>

        <div className="exp-timeline">
          {EXPERIENCES.map((exp) => (
            <div key={`${exp.company}-${exp.period}`} className="exp-timeline-item">
              <span
                className={`exp-node ${exp.isCurrent ? "exp-node-active" : ""}`}
                aria-hidden="true"
              />
              <article className="exp-card card">
                <div className="exp-card-head">
                  <div>
                    {exp.isCurrent && (
                      <span className="current-role-pill">Current Role</span>
                    )}
                    <h3 className="exp-role">{exp.role}</h3>
                    <div className="exp-company">
                      {exp.company} &bull; {exp.location}
                    </div>
                  </div>
                  <div className="exp-date-pill">{exp.period}</div>
                </div>

                <ul className="exp-bullets">
                  {exp.bullets.map((bullet, bIdx) => (
                    <li key={bIdx}>
                      <span className="exp-bullet-marker" aria-hidden="true">
                        ▸
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="exp-tags">
                  {exp.tags.map((tag) => (
                    <span key={tag} className="exp-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Education & Foundations */}
      <section className="about-section" aria-labelledby="education-heading">
        <div className="about-section-head">
          <div>
            <span className="about-eyebrow">BACKGROUND</span>
            <h2 id="education-heading" className="about-section-title">
              Education &amp; Foundations
            </h2>
          </div>
          <span className="about-section-meta">Academic Credentials</span>
        </div>

        <article className="education-card card">
          <div className="edu-info">
            <div className="edu-title-row">
              <IoSchoolOutline className="edu-icon" aria-hidden="true" />
              <h3 className="edu-degree">
                Bachelor of Technology in Information Technology
              </h3>
            </div>
            <div className="edu-institution">
              Silver Oak University &bull; Ahmedabad, Gujarat
            </div>
            <p className="edu-coursework">
              Core coursework in <span>Data Structures &amp; Algorithms</span>,{" "}
              <span>Database Management Systems</span>,{" "}
              <span>System Architecture</span>, <span>Web Technologies</span>,{" "}
              <span>Operating Systems</span>, and{" "}
              <span>Object-Oriented Software Engineering</span>.
            </p>
          </div>

          <div className="edu-duration-box">
            <span className="edu-duration-label">DURATION</span>
            <span className="edu-duration-dates">Aug 2022 - Apr 2026</span>
            <span className="edu-duration-status">In Final Year</span>
          </div>
        </article>
      </section>

      {/* 6. Technical Skills */}
      <section className="about-section" aria-labelledby="skills-heading">
        <div className="about-section-head">
          <div>
            <span className="about-eyebrow eyebrow-coral">TOOLBOX</span>
            <h2 id="skills-heading" className="about-section-title">
              Technical Skills
            </h2>
          </div>
          <span className="about-section-meta">Terminal-tested engineering proficiencies</span>
        </div>

        <div className="grid-2">
          {SKILL_CATEGORIES.map((cat) => (
            <article key={cat.category} className={`skill-card card tone-${cat.tone}`}>
              <div className="skill-card-head">
                <span className="skill-cat-icon" aria-hidden="true">
                  {cat.icon}
                </span>
                <h3 className="skill-cat-title">{cat.category}</h3>
              </div>
              <div className="skill-chips">
                {cat.skills.map((skill) => (
                  <span key={skill.name} className="skill-chip">
                    <span className="chip-icon" aria-hidden="true">
                      {skill.icon}
                    </span>
                    <span>{skill.name}</span>
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 7. Bottom Philosophy Banner */}
      <section id="cv" className="philosophy-banner" aria-label="Architectural philosophy and resume">
        <div className="philosophy-content">
          <div className="philosophy-badge">
            <HiCodeBracket className="philosophy-badge-icon" aria-hidden="true" />
            <span>SYSTEM_PHILOSOPHY.md</span>
          </div>
          <blockquote className="philosophy-quote">
            &ldquo;Architecture isn&apos;t just about handling load today; it&apos;s about guaranteeing deterministic state, isolation, and predictable latency under tomorrow&apos;s constraints.&rdquo;
          </blockquote>
          <p className="philosophy-sub">
            Ready to review comprehensive project achievements, code samples, or architecture writeups?
          </p>
        </div>

        <div className="philosophy-actions">
          <a
            href={SITE.cv}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary philosophy-cv-btn"
          >
            <HiDownload aria-hidden="true" />
            <span>Download CV (PDF)</span>
          </a>
          <Link href="/contact" className="btn philosophy-contact-btn">
            <HiOutlineEnvelope className="philosophy-mail-icon" aria-hidden="true" />
            <span>Contact Me</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
