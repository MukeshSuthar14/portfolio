import type { Metadata } from "next";
import Link from "next/link";
import React from "react";
import { Project, Tech } from "@/utils/types";
import { SITE } from "@/utils/site";
import "./page.css";
import ProjectFilter from "@/components/ProjectFilter";
import {
    FaCss3,
    FaHtml5,
    FaJs,
    FaLaravel,
    FaBootstrap,
    FaAws,
    FaHospital,
    FaLandmark,
    FaBriefcase,
    FaFlask,
    FaCode,
    FaWhatsapp,
} from "react-icons/fa";
import { RiReactjsFill, RiNextjsFill, RiRadarLine } from "react-icons/ri";
import { BiLogoJquery, BiLogoTypescript, BiLogoPostgresql } from "react-icons/bi";
import { SiNestjs, SiRedis, SiSocketdotio, SiMysql, SiPhp } from "react-icons/si";
import {
    HiBolt,
    HiLockClosed,
    HiSparkles,
    HiDocumentText,
    HiPaperAirplane,
} from "react-icons/hi2";

export const metadata: Metadata = {
    title: "Projects",
    description:
        "Production SaaS applications, client platforms, and enterprise web solutions built with modern backend architectures by Mukesh Suthar.",
};

const HTML: Tech = { label: "HTML", icon: <FaHtml5 /> };
const CSS: Tech = { label: "CSS", icon: <FaCss3 /> };
const BootStrap: Tech = { label: "Bootstrap", icon: <FaBootstrap /> };
const JS: Tech = { label: "JavaScript", icon: <FaJs /> };
const TS: Tech = { label: "TypeScript", icon: <BiLogoTypescript /> };
const Jquery: Tech = { label: "jQuery", icon: <BiLogoJquery /> };
const Laravel: Tech = { label: "Laravel", icon: <FaLaravel /> };
const PHP: Tech = { label: "PHP", icon: <SiPhp /> };
const ReactJS: Tech = { label: "React.js", icon: <RiReactjsFill /> };
const NextJS: Tech = { label: "Next.js", icon: <RiNextjsFill /> };
const NestJS: Tech = { label: "NestJS", icon: <SiNestjs /> };
const PostgreSQL: Tech = { label: "PostgreSQL", icon: <BiLogoPostgresql /> };
const MySQL: Tech = { label: "MySQL", icon: <SiMysql /> };
const Redis: Tech = { label: "Redis", icon: <SiRedis /> };
const SocketIO: Tech = { label: "Socket.io", icon: <SiSocketdotio /> };
const AWS: Tech = { label: "AWS S3", icon: <FaAws /> };
const WhatsAppAPI: Tech = { label: "WhatsApp API", icon: <FaWhatsapp /> };

const projects: Project[] = [
    {
        name: "FieldTrack360",
        tagline: "Real-Time Field Employee Tracking SaaS",
        image: "https://www.google.com/s2/favicons?sz=128&domain=fieldtrack360.com",
        link: "https://fieldtrack360.com",
        category: "saas",
        categoryLabel: "FLAGSHIP SAAS PLATFORM",
        status: "Production Live",
        statusTone: "ok",
        tone: "cyan",
        icon: <RiRadarLine />,
        details:
            "Built a full-featured SaaS application from the ground up using NestJS for the backend and Next.js for the frontend, delivering a scalable and maintainable architecture. Engineered a real-time chat gateway using WebSockets (Socket.io) to enable low-latency communication. Designed and implemented custom filtering algorithms to process and refine GPS tracking data points for field employees. Delivered end-to-end product from system design to live production deployment.",
        highlights: [
            {
                icon: <HiBolt />,
                label: "Core Highlight:",
                text: "Sub-second GPS stream ingestion with Kalman filtering",
                tone: "cyan",
            },
            {
                icon: <SiSocketdotio />,
                label: "Gateway:",
                text: "Socket.io distributed channels on Redis Pub/Sub",
                tone: "cyan",
            },
        ],
        technology: [NestJS, NextJS, TS, PostgreSQL, Redis, SocketIO],
    },
    {
        name: "PraHeal",
        tagline: "Multi-Tenant Healthcare SaaS CRM",
        image: "https://www.google.com/s2/favicons?sz=128&domain=praheal.com",
        link: "https://praheal.com",
        category: "saas",
        categoryLabel: "HEALTHCARE CLOUD SAAS",
        status: "20+ Active Clinics",
        statusTone: "ok",
        tone: "teal",
        icon: <FaHospital />,
        details:
            "Developed a multi-tenant SaaS CRM platform using React.js and Laravel supporting 20+ independent clinics with fully isolated databases, custom roles, and tailored workflows. Streamlined clinic operations by building modules for appointment scheduling, digital medical records, treatment scheduler, and e-prescriptions. Integrated WhatsApp and SMS automated communication workflows, and built real-time operational analytics dashboards.",
        highlights: [
            {
                icon: <HiLockClosed />,
                label: "Tenancy:",
                text: "Strict schema-per-tenant isolation & encryption at rest",
                tone: "cyan",
            },
            {
                icon: <FaWhatsapp />,
                label: "Webhooks:",
                text: "Automated WhatsApp CRM reminders & delivery triggers",
                tone: "ok",
            },
        ],
        technology: [ReactJS, Laravel, MySQL, AWS, WhatsAppAPI],
    },
    {
        name: "NRI Tax Services",
        tagline: "Dynamic Financial Platform",
        image: "https://www.nritaxservices.com/backend/storage/app/uploads/admin/settings/nritaxserviceslogo_6804b85265fda.png",
        link: "https://www.nritaxservices.com",
        category: "client",
        categoryLabel: "FINTECH CONSULTING",
        status: "Enterprise Web",
        statusTone: "neutral",
        tone: "coral",
        icon: <FaLandmark />,
        details:
            "Developed dynamic front-facing platform for NRI tax consultancy. Implemented dynamic administrative menu structures, interactive consultation request components, and secured backend API integrations for client lead management.",
        highlights: [
            {
                icon: <HiSparkles />,
                label: "System:",
                text: "Dynamic menu engine with transactional lead routing",
                tone: "coral",
            },
        ],
        technology: [ReactJS, BootStrap, Laravel, PHP],
    },
    {
        name: "PentaQube",
        tagline: "Dynamic Business Website",
        image: "https://www.pentaqube.com/favicon.png",
        link: "https://www.pentaqube.com",
        category: "client",
        categoryLabel: "DIGITAL AGENCY WEB",
        status: "Interactive Web",
        statusTone: "neutral",
        tone: "cyan",
        icon: <FaCode />,
        details:
            "Implemented efficient data fetching techniques, managed application state using React hooks, and optimized client rendering for high performance. Built interactive UI components with responsive layouts to enhance user engagement.",
        highlights: [
            {
                icon: <HiSparkles />,
                label: "Perf:",
                text: "Sub-second first contentful paint & optimized state graphs",
                tone: "cyan",
            },
        ],
        technology: [ReactJS, BootStrap, Laravel, MySQL],
    },
    {
        name: "IBC Consult",
        tagline: "Enterprise Consulting Website",
        image: "https://www.google.com/s2/favicons?sz=128&domain=consult-ibc.com",
        link: "https://www.consult-ibc.com",
        category: "client",
        categoryLabel: "ENTERPRISE PORTAL",
        status: "Production Client",
        statusTone: "neutral",
        tone: "teal",
        icon: <FaBriefcase />,
        details:
            "Engineered responsive dynamic portal with customizable content sections and lead generation forms. Designed clean frontend interfaces and connected them to secure Laravel RESTful API endpoints.",
        highlights: [
            {
                icon: <HiSparkles />,
                label: "Architecture:",
                text: "Modular CMS schema with validated REST client pipelines",
                tone: "cyan",
            },
        ],
        technology: [ReactJS, BootStrap, Laravel, PHP],
    },
    {
        name: "CSIR-IMTECH",
        tagline: "Institute Dynamic System",
        image: "https://www.imtech.res.in/images/android-chrome-512x512.png",
        link: "https://imtech.res.in",
        category: "client",
        categoryLabel: "RESEARCH INSTITUTE PLATFORM",
        status: "Institutional Core",
        statusTone: "neutral",
        tone: "cyan",
        icon: <FaFlask />,
        details:
            "Developed functional modules using Laravel, handling backend business logic, secure data processing, and database operations for the Institute of Microbial Technology's internal workflows. Created clean, accessible frontend interfaces and optimized database queries for reliability.",
        highlights: [
            {
                icon: <HiSparkles />,
                label: "Data Integrity:",
                text: "Complex relational microbial datasets with audit logs",
                tone: "cyan",
            },
        ],
        technology: [Laravel, PHP, MySQL, HTML, CSS, BootStrap, JS, Jquery],
    },
];

export default function Page() {
    return (
        <div className="page wrap">
            <header className="page-head projects-head">
                <div className="status-badge projects-status-pill">
                    <span className="status-dot" aria-hidden="true"></span>
                    <span>Available for Backend &amp; SaaS Roles</span>
                </div>
                <div className="projects-meta-line">
                    <span className="projects-meta-badge">6+ Production Projects</span>
                    <span className="projects-meta-sep" aria-hidden="true">&bull;</span>
                    <span className="projects-meta-text">
                        Distributed Architectures &amp; High-Throughput APIs
                    </span>
                </div>
                <h1 className="page-title projects-title">
                    Featured Projects &amp; Architecture Portfolio
                </h1>
                <p className="page-lead projects-lead">
                    A collection of production SaaS applications, client platforms, and enterprise web solutions built with modern backend architectures.
                </p>
            </header>

            <ProjectFilter projects={projects} />

            <section className="projects-cta-card" aria-labelledby="projects-cta-title">
                <div className="projects-cta-content">
                    <span className="projects-cta-eyebrow">Architectural Readiness</span>
                    <h2 id="projects-cta-title" className="projects-cta-title">
                        Ready to architect your next system?
                    </h2>
                    <p className="projects-cta-desc">
                        Backend Software Engineer crafting resilient multi-tenant SaaS platforms, real-time distributed systems, and modern web architectures. Currently available for high-impact engineering roles and consultancies.
                    </p>
                </div>
                <div className="projects-cta-actions">
                    <Link href="/contact" className="btn btn-primary">
                        <span>Get In Touch</span>
                        <HiPaperAirplane aria-hidden="true" />
                    </Link>
                    <a
                        href={SITE.cv}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-secondary"
                    >
                        <HiDocumentText aria-hidden="true" />
                        <span>View Resume</span>
                    </a>
                </div>
            </section>
        </div>
    );
}
