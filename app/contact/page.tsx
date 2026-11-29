import type { Metadata } from "next";
import React from "react";
import { HiDocumentText, HiArrowDownTray } from "react-icons/hi2";
import { SITE } from "@/utils/site";
import "./page.css";
import Contact from "@/components/Contact";

export const metadata: Metadata = {
    title: "Contact",
    description:
        "Get in touch with Mukesh Suthar about backend roles, SaaS builds, distributed backend architecture, or technical collaborations.",
};

export default function Page() {
    return (
        <div className="page wrap">
            <header className="page-head contact-page-head">
                <div className="telemetry-pill contact-channel-pill">
                    <span className="channel-dot" aria-hidden="true"></span>
                    <span>CHANNEL_01 // SECURE COMMUNICATOR</span>
                </div>
                <h1 className="page-title contact-page-title">
                    Get In Touch <span className="contact-title-slash" aria-hidden="true">{"//"}</span>{" "}
                    <span className="gradient">Open For Collaborations</span>
                </h1>
                <p className="page-lead contact-page-lead">
                    Open to backend roles, SaaS builds, distributed backend architecture discussions, and technical collaborations. Reach out directly or dispatch a structured transmission below.
                </p>
            </header>

            <Contact />

            <section className="cv-banner" id="resume-section" aria-labelledby="cv-banner-title">
                <div className="cv-banner-info">
                    <div className="icon-tile tone-cyan cv-banner-icon" aria-hidden="true">
                        <HiDocumentText />
                    </div>
                    <div className="cv-banner-text">
                        <div className="cv-banner-heading-row">
                            <h2 id="cv-banner-title" className="cv-banner-title">
                                Need an immediate copy of the Curriculum Vitae?
                            </h2>
                            <span className="version-tag cv-edition-pill">2026 Edition</span>
                        </div>
                        <p className="cv-banner-desc">
                            Comprehensive overview of engineering impact, SaaS architecture benchmarks, distributed systems, and modern technology stack proficiency.
                        </p>
                    </div>
                </div>
                <a
                    href={SITE.cv}
                    download="Mukesh_Suthar_CV.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-cyan cv-download-btn"
                >
                    <HiArrowDownTray aria-hidden="true" />
                    <span>Download PDF (420 KB)</span>
                </a>
            </section>
        </div>
    );
}
