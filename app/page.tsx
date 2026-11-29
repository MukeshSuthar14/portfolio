import React from "react";
import Link from "next/link";
import Typewriter from "@/components/Typewriter";
import { SITE, SOCIALS } from "@/utils/site";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { HiArrowRight, HiDownload } from "react-icons/hi";
import {
  HiArrowUpRight,
  HiArrowsRightLeft,
  HiOutlineChatBubbleLeftRight,
  HiOutlineDocumentText,
  HiOutlineEnvelope,
  HiSignal,
} from "react-icons/hi2";
import { FiDatabase, FiLayers, FiLock, FiSend, FiShield } from "react-icons/fi";
import { BiCurrentLocation, BiNetworkChart } from "react-icons/bi";
import "./page.css";

interface HeroStat {
  number: string;
  label: string;
  tone: "cyan" | "teal" | "coral" | "ok";
}

interface Specialization {
  icon: React.ReactNode;
  tone: "cyan" | "teal" | "coral" | "violet";
  title: string;
  description: string;
  tags: string[];
}

interface ProjectHighlight {
  icon: React.ReactNode;
  tone?: "ok";
  text: string;
}

interface ProjectMetaRow {
  label: string;
  value: string;
  tone?: "cyan" | "ok";
}

interface FeaturedProject {
  badge: string;
  badgeTone: "cyan" | "violet";
  liveStatus: string;
  title: string;
  description: string;
  highlights: ProjectHighlight[];
  tags: string[];
  meta: ProjectMetaRow[];
  link: string;
}

interface SocialCard {
  key: string;
  label: string;
  href: string;
  handle: string;
  tone: "cyan" | "teal" | "coral" | "violet";
  icon: React.ReactNode;
}

export default function Home() {
  const stats: HeroStat[] = [
    { number: "2+", label: "Years Experience", tone: "cyan" },
    { number: "6+", label: "Production Projects", tone: "teal" },
    { number: "15+", label: "Technologies & Frameworks", tone: "coral" },
    { number: "100%", label: "Scalable Architecture", tone: "ok" },
  ];

  const specializations: Specialization[] = [
    {
      icon: <FiLayers aria-hidden="true" />,
      tone: "cyan",
      title: "Backend SaaS Architecture",
      description:
        "End-to-end multi-tenant SaaS platforms using NestJS and Next.js, built from system architecture to production deployment.",
      tags: ["NestJS", "Next.js", "React.js", "Laravel", "TypeScript"],
    },
    {
      icon: <HiSignal aria-hidden="true" />,
      tone: "teal",
      title: "Real-Time & WebSocket Systems",
      description:
        "Low-latency communication gateways using Socket.io, real-time user chat, and custom GPS filtering algorithms.",
      tags: ["Socket.io", "WebSockets", "GPS Algorithms", "Redis"],
    },
    {
      icon: <FiDatabase aria-hidden="true" />,
      tone: "coral",
      title: "Database Design & Optimization",
      description:
        "Robust data architectures using PostgreSQL, MySQL, and Redis caching. Highly optimized query performance and background queue processing.",
      tags: ["PostgreSQL", "MySQL", "Redis", "TypeORM", "Sequelize"],
    },
    {
      icon: <BiNetworkChart aria-hidden="true" />,
      tone: "violet",
      title: "REST APIs & Microservices",
      description:
        "Secure, well-documented RESTful API ecosystems with automated WhatsApp/SMS notifications and third-party cloud integrations.",
      tags: ["Microservices", "RESTful APIs", "AWS S3", "Docker"],
    },
  ];

  const featuredProjects: FeaturedProject[] = [
    {
      badge: "FLAGSHIP SAAS PLATFORM",
      badgeTone: "cyan",
      liveStatus: "Live Production",
      title: "FieldTrack360",
      description:
        "A real-time field employee tracking and team management SaaS. Features low-latency WebSocket chat, custom GPS tracking algorithms, and a modular NestJS/Next.js architecture.",
      highlights: [
        {
          icon: <BiCurrentLocation aria-hidden="true" />,
          text: "Tracking Engine: Custom GPS Algo",
        },
        {
          icon: <HiOutlineChatBubbleLeftRight aria-hidden="true" />,
          text: "Chat Latency: < 50ms Real-Time",
        },
      ],
      tags: ["NestJS", "Next.js", "TypeScript", "PostgreSQL", "Redis", "Socket.io"],
      meta: [
        { label: "DEPLOYED_AT:", value: "fieldtrack360.com", tone: "cyan" },
        { label: "SSL_HANDSHAKE:", value: "TLS 1.3 Active", tone: "ok" },
        { label: "SCALE:", value: "Multi-Org Fleet" },
      ],
      link: "https://fieldtrack360.com",
    },
    {
      badge: "MULTI-TENANT CRM",
      badgeTone: "violet",
      liveStatus: "20+ Clinics Active",
      title: "PraHeal",
      description:
        "A multi-tenant healthcare SaaS CRM platform supporting 20+ independent clinics with fully isolated databases, appointment scheduling, digital medical records, and automated notifications.",
      highlights: [
        {
          icon: <FiLock aria-hidden="true" />,
          text: "Tenancy Isolation: Isolated Schemas",
        },
        {
          icon: <FiSend aria-hidden="true" />,
          tone: "ok",
          text: "Automations: WhatsApp API Sync",
        },
      ],
      tags: ["React.js", "Laravel", "MySQL", "AWS S3", "WhatsApp API"],
      meta: [
        { label: "DEPLOYED_AT:", value: "praheal.com", tone: "cyan" },
        { label: "HIPAA_COMPLIANCE:", value: "Encrypted at Rest", tone: "ok" },
        { label: "STORAGE:", value: "AWS S3 Presigned URLs" },
      ],
      link: "https://praheal.com",
    },
  ];

  const socials: SocialCard[] = [
    {
      ...SOCIALS.github,
      key: "github",
      tone: "cyan",
      icon: <FaGithub aria-hidden="true" />,
    },
    {
      ...SOCIALS.linkedin,
      key: "linkedin",
      tone: "teal",
      icon: <FaLinkedin aria-hidden="true" />,
    },
    {
      ...SOCIALS.x,
      key: "x-twitter",
      tone: "coral",
      icon: <FaXTwitter aria-hidden="true" />,
    },
    {
      ...SOCIALS.instagram,
      key: "instagram",
      tone: "violet",
      icon: <FaInstagram aria-hidden="true" />,
    },
  ];

  return (
    <div className="home-page">
      {/* 1. Hero Section */}
      <section className="home-hero wrap" aria-labelledby="hero-heading">
        {/* Left Column */}
        <div className="home-hero-left">
          <div className="home-telemetry-pill">
            <span className="home-telemetry-dot" aria-hidden="true" />
            <span>SYSTEM_INIT: ARCHITECTURAL_PROFILE_LOADED</span>
          </div>

          <p className="home-hero-greeting">
            Hi there <span className="wave" aria-hidden="true">👋</span> I&apos;m
          </p>

          <h1 id="hero-heading" className="home-hero-title">
            {SITE.name}
          </h1>

          <div className="home-hero-typewriter">
            <Typewriter />
          </div>

          <p className="home-hero-desc">{SITE.description}</p>

          <div className="home-hero-actions">
            <Link href="/project" className="btn btn-primary home-btn-primary">
              <span>View My Work</span>
              <HiArrowRight aria-hidden="true" />
            </Link>
            <Link href="/contact" className="btn btn-secondary home-btn-secondary">
              <HiOutlineEnvelope aria-hidden="true" />
              <span>Contact Me</span>
            </Link>
            <a
              href={SITE.cv}
              target="_blank"
              rel="noopener noreferrer"
              download="Mukesh_Suthar_CV.pdf"
              className="btn btn-ghost home-btn-cv"
              aria-label="Download CV"
            >
              <HiOutlineDocumentText aria-hidden="true" />
              <span>Download CV</span>
            </a>
          </div>

          <div className="home-stats-grid" aria-label="Key career metrics">
            {stats.map((stat) => (
              <div key={stat.label} className={`home-stat-card tone-${stat.tone}`}>
                <div className="home-stat-number">{stat.number}</div>
                <div className="home-stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Live Daemon Terminal */}
        <div className="home-hero-right" aria-label="Live backend cluster monitor">
          <div className="terminal-card home-daemon-card">
            <div className="terminal-bar home-daemon-bar">
              <div className="home-daemon-bar-left">
                <span className="terminal-dots" aria-hidden="true">
                  <span className="dot dot-red" />
                  <span className="dot dot-yellow" />
                  <span className="dot dot-green" />
                </span>
                <span className="terminal-title">daemon://nestjs.cluster.local</span>
              </div>
              <span className="home-daemon-status">
                <span className="home-daemon-pulse" aria-hidden="true" />
                <span>CONNECTED</span>
              </span>
            </div>

            <div className="home-daemon-body">
              <div className="home-daemon-runtime">
                <span>ACTIVE_RUNTIME: node:20.11-alpine</span>
                <span className="home-daemon-region">REGION: ap-south-1</span>
              </div>

              <div className="home-daemon-metrics">
                <div className="home-daemon-row">
                  <span className="home-daemon-endpoint">GET /api/v2/gateway/health</span>
                  <span className="home-status-pill">200 OK</span>
                </div>
                <div className="home-daemon-row">
                  <span>↳ Latency p99:</span>
                  <span className="home-daemon-val-cyan">18ms (Direct Cache)</span>
                </div>
                <div className="home-daemon-row">
                  <span>↳ High Availability:</span>
                  <span className="home-daemon-val-text">99.99% Guaranteed</span>
                </div>
              </div>

              <div className="home-daemon-subbox">
                <div className="home-daemon-row">
                  <span className="home-daemon-broker-label">
                    <HiArrowsRightLeft className="home-daemon-broker-icon" aria-hidden="true" />
                    <span>WebSocket Broker:</span>
                  </span>
                  <span className="home-daemon-val-ok">Redis Pub/Sub</span>
                </div>
                <div className="home-daemon-row">
                  <span>Worker Threads:</span>
                  <span className="home-daemon-val-text">4 Cores (0% Throttle)</span>
                </div>
                <div className="home-daemon-row">
                  <span>Engine:</span>
                  <span className="home-daemon-val-cyan">NestJS 10 + TypeORM</span>
                </div>
              </div>

              <div className="home-daemon-topology" aria-label="Cluster architecture topology">
                <pre className="home-topology-pre">
                  <span className="home-topo-cyan">
                    [Client Socket] ──&gt; (NGINX LB) ──&gt; [NestJS Pod]
                  </span>
                  {"\n"}
                  <span className="home-topo-muted">
                    {"       │                                │\n       ▼                                ▼\n"}
                  </span>
                  <span className="home-topo-coral">
                    [Redis Store]                  [PostgreSQL Replica]
                  </span>
                </pre>
              </div>

              <div className="home-daemon-sync">
                <span>CLUSTER SYNC: OK</span>
                <span className="home-daemon-val-ok">ALL MICROSERVICES HEALTHY</span>
              </div>
            </div>

            <div className="home-daemon-footer">
              <span className="home-daemon-auth">
                <FiShield aria-hidden="true" />
                <span>JWT Authenticated</span>
              </span>
              <span>Uptime: 247d 12h 43m</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Specializations Section */}
      <section className="home-section wrap" aria-labelledby="specializations-heading">
        <div className="section-head">
          <span className="eyebrow">Specializations</span>
          <h2 id="specializations-heading" className="section-title">
            What I Do Best
          </h2>
          <p className="section-desc">
            Combining deep backend engineering, real-time communications, and modern frontend
            frameworks to deliver robust, production-grade applications.
          </p>
        </div>

        <div className="home-spec-grid">
          {specializations.map((item) => (
            <article key={item.title} className={`card home-spec-card tone-${item.tone}`}>
              <div className="home-spec-top">
                <div className="icon-tile">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
              <ul className="chips" aria-label={`${item.title} technologies`}>
                {item.tags.map((tag) => (
                  <li key={tag} className="chip">
                    {tag}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* 3. Flagship Projects Section */}
      <section className="home-section wrap" aria-labelledby="projects-heading">
        <div className="home-projects-head">
          <div className="section-head">
            <span className="eyebrow">Featured Work</span>
            <h2 id="projects-heading" className="section-title">
              Flagship Projects
            </h2>
            <p className="section-desc">
              A snapshot of real-world SaaS platforms and multi-tenant architectures engineered
              with high reliability and scalable design.
            </p>
          </div>
          <Link href="/project" className="home-explore-btn">
            <span>Explore All 6+ Projects</span>
            <HiArrowRight aria-hidden="true" />
          </Link>
        </div>

        <div className="home-projects-list">
          {featuredProjects.map((project) => (
            <article
              key={project.title}
              className={`card home-project-card tone-${project.badgeTone}`}
            >
              <div className="home-project-main">
                <div className="home-project-badges">
                  <span className="home-project-type">{project.badge}</span>
                  <span className="home-project-live">
                    <span className="home-live-dot" aria-hidden="true" />
                    <span>{project.liveStatus}</span>
                  </span>
                </div>

                <h3 className="home-project-title">{project.title}</h3>

                <p className="home-project-desc">{project.description}</p>

                <div className="home-project-highlights">
                  {project.highlights.map((hl) => (
                    <div key={hl.text} className="home-highlight-box">
                      <span
                        className={
                          hl.tone
                            ? `home-highlight-icon tone-${hl.tone}`
                            : "home-highlight-icon"
                        }
                      >
                        {hl.icon}
                      </span>
                      <span>{hl.text}</span>
                    </div>
                  ))}
                </div>

                <ul className="chips" aria-label={`${project.title} tech stack`}>
                  {project.tags.map((tag) => (
                    <li key={tag} className="chip">
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="home-project-side">
                <div className="home-project-meta">
                  {project.meta.map((row) => (
                    <div key={row.label} className="home-meta-row">
                      <span className="home-meta-label">{row.label}</span>
                      <span
                        className={
                          row.tone ? `home-meta-val ${row.tone}` : "home-meta-val"
                        }
                      >
                        {row.value}
                      </span>
                    </div>
                  ))}
                </div>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="home-project-cta"
                >
                  <span>Visit Live Application</span>
                  <HiArrowUpRight aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. Bottom CTA + Socials + CV Strip (Unified Card) */}
      <section className="home-section wrap" aria-labelledby="cta-heading">
        <div className="cta-card home-cta-card">
          <div className="home-cta-top">
            <div className="home-cta-left">
              <span className="eyebrow">Ready For Deployment</span>
              <h2 id="cta-heading">Ready to build something scalable?</h2>
              <p>
                Whether you&apos;re looking for a Backend Engineer for your team or seeking an
                expert to architect your next SaaS application, let&apos;s connect.
              </p>
              <div className="home-cta-actions">
                <Link href="/contact" className="btn btn-primary">
                  <FiSend aria-hidden="true" />
                  <span>Get In Touch</span>
                </Link>
                <a
                  href={SITE.cv}
                  target="_blank"
                  rel="noopener noreferrer"
                  download="Mukesh_Suthar_CV.pdf"
                  className="btn btn-secondary"
                >
                  <HiDownload aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              </div>
            </div>

            <div className="home-cta-right">
              <div className="home-social-header">
                <span>FIND ME ON</span>
                <span className="home-response-time">RESPONSE TIME: &lt; 24h</span>
              </div>

              <div className="home-social-grid">
                {socials.map((s) => (
                  <a
                    key={s.key}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`home-social-card tone-${s.tone}`}
                  >
                    <span className="home-social-left">
                      <span className="home-social-icon">{s.icon}</span>
                      <span className="home-social-info">
                        <span className="home-social-name">{s.label}</span>
                        <span className="home-social-handle">{s.handle}</span>
                      </span>
                    </span>
                    <HiArrowUpRight className="home-social-arrow" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="home-cv-divider">
            <div className="home-cv-bar">
              <div className="home-cv-info">
                <div className="home-cv-icon">
                  <HiOutlineDocumentText aria-hidden="true" />
                </div>
                <div>
                  <div className="home-cv-title">
                    Curriculum Vitae &bull; Backend &amp; SaaS Engineer
                  </div>
                  <div className="home-cv-sub">
                    PDF &bull; 2026 Updated &bull; Direct Download (420 KB)
                  </div>
                </div>
              </div>

              <div className="home-cv-actions">
                <a
                  href={SITE.cv}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="home-cv-view"
                >
                  View Online
                </a>
                <a
                  href={SITE.cv}
                  target="_blank"
                  rel="noopener noreferrer"
                  download="Mukesh_Suthar_CV.pdf"
                  className="home-cv-download"
                >
                  <HiDownload aria-hidden="true" />
                  <span>Download CV</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
