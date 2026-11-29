"use client";
import React, { useEffect, useRef, useState } from "react";
import { FaLinkedin, FaInstagram, FaGithub, FaYoutube } from "react-icons/fa";
import { FaPhone, FaXTwitter } from "react-icons/fa6";
import { IoIosMail } from "react-icons/io";
import { SiGmail } from "react-icons/si";
import {
    HiArrowRight,
    HiArrowTopRightOnSquare,
    HiArrowUpRight,
    HiCheck,
    HiClipboardDocument,
    HiClock,
    HiLockClosed,
    HiPaperAirplane,
} from "react-icons/hi2";
import { SITE, SOCIALS } from "@/utils/site";

export default function Contact() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [scope, setScope] = useState("");
    const [message, setMessage] = useState("");
    const [copied, setCopied] = useState(false);
    const copyTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        return () => {
            if (copyTimeoutRef.current) {
                clearTimeout(copyTimeoutRef.current);
            }
        };
    }, []);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedScope = scope.trim();
    const trimmedMessage = message.trim();

    const subjectText =
        trimmedScope || `Portfolio Inquiry from ${trimmedName || "Visitor"}`;
    const bodyText = [
        "Hi Mukesh,",
        "",
        `From: ${trimmedName || "N/A"}`,
        `Email: ${trimmedEmail || "N/A"}`,
        `Scope: ${trimmedScope || "General Inquiry"}`,
        "",
        "Message:",
        trimmedMessage,
        "",
        "---",
        "Sent from Portfolio Website",
    ].join("\n");

    const subject = encodeURIComponent(subjectText);
    const body = encodeURIComponent(bodyText);
    const mailtoHref = `mailto:${SITE.email}?subject=${subject}&body=${body}`;

    const onSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!trimmedName || !trimmedEmail || !trimmedScope || !trimmedMessage) {
            return;
        }

        const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
            SITE.email
        )}&su=${subject}&body=${body}`;

        window.open(gmailUrl, "_blank", "noopener,noreferrer");
    };

    const handleCopyEmail = async () => {
        try {
            if (navigator.clipboard?.writeText) {
                await navigator.clipboard.writeText(SITE.email);
            } else {
                const textarea = document.createElement("textarea");
                textarea.value = SITE.email;
                textarea.setAttribute("readonly", "");
                textarea.style.position = "absolute";
                textarea.style.left = "-9999px";
                document.body.appendChild(textarea);
                textarea.select();
                document.execCommand("copy");
                document.body.removeChild(textarea);
            }
            setCopied(true);
            if (copyTimeoutRef.current) {
                clearTimeout(copyTimeoutRef.current);
            }
            copyTimeoutRef.current = setTimeout(() => setCopied(false), 2000);
        } catch {
            setCopied(false);
        }
    };

    const publicNodes = [
        {
            key: "github",
            label: "GitHub",
            href: SOCIALS.github.href,
            handle: SOCIALS.github.handle,
            icon: <FaGithub aria-hidden="true" />,
        },
        {
            key: "linkedin",
            label: "LinkedIn",
            href: SOCIALS.linkedin.href,
            handle: SOCIALS.linkedin.handle,
            icon: <FaLinkedin aria-hidden="true" />,
        },
        {
            key: "x-twitter",
            label: "X / Twitter",
            href: SOCIALS.x.href,
            handle: SOCIALS.x.handle,
            icon: <FaXTwitter aria-hidden="true" />,
        },
        {
            key: "instagram",
            label: "Instagram",
            href: SOCIALS.instagram.href,
            handle: SOCIALS.instagram.handle,
            icon: <FaInstagram aria-hidden="true" />,
        },
        {
            key: "youtube",
            label: "YouTube",
            href: SOCIALS.youtube.href,
            handle: SOCIALS.youtube.handle,
            icon: <FaYoutube aria-hidden="true" />,
        },
    ];

    return (
        <div className="contact-grid">
            {/* Left Column: System State, Direct Endpoints, Public Nodes & SLA */}
            <aside className="contact-left" aria-label="Direct contact channels and telemetry">
                {/* System State Card */}
                <section className="system-state-card card" aria-labelledby="system-state-title">
                    <span className="status-dot system-state-dot" aria-hidden="true"></span>
                    <div className="system-state-body">
                        <div className="system-state-head">
                            <span id="system-state-title" className="system-state-label">
                                SYSTEM STATE: ACTIVE
                            </span>
                            <span className="system-state-tz">UTC+5:30</span>
                        </div>
                        <p className="system-state-location">
                            Ahmedabad, Gujarat (IST &bull; UTC+5:30)
                        </p>
                        <p className="system-state-note">
                            Available for immediate full-time / contract roles &amp; technical architecture advisory.
                        </p>
                    </div>
                </section>

                {/* Direct Signals & Endpoints */}
                <section className="contact-endpoints" aria-labelledby="endpoints-heading">
                    <h2 id="endpoints-heading" className="contact-section-label">
                        DIRECT SIGNALS &amp; ENDPOINTS
                    </h2>

                    <div className="contact-methods">
                        <a className="single-contact card" href={`tel:${SITE.phone}`}>
                            <div className="single-contact-main">
                                <span className="contact-icon tone-cyan" aria-hidden="true">
                                    <FaPhone size={16} />
                                </span>
                                <span className="contact-detail">
                                    <span className="contact-detail-label">Direct Phone</span>
                                    <span className="contact-detail-value">{SITE.phoneDisplay}</span>
                                </span>
                            </div>
                            <span className="endpoint-connect-pill">
                                <span>Connect</span>
                                <HiArrowRight aria-hidden="true" />
                            </span>
                        </a>

                        <div className="single-contact single-contact-email card">
                            <div className="single-contact-main">
                                <span className="contact-icon tone-coral" aria-hidden="true">
                                    <IoIosMail size={20} />
                                </span>
                                <span className="contact-detail">
                                    <span className="contact-detail-label">Primary Inbox</span>
                                    <a
                                        href={`mailto:${SITE.email}`}
                                        className="contact-detail-value contact-email-link"
                                    >
                                        {SITE.email}
                                    </a>
                                </span>
                            </div>
                            <button
                                type="button"
                                className={`copy-email-btn${copied ? " copied" : ""}`}
                                onClick={handleCopyEmail}
                                aria-label={
                                    copied
                                        ? "Email address copied to clipboard"
                                        : "Copy email address to clipboard"
                                }
                            >
                                {copied ? (
                                    <HiCheck aria-hidden="true" />
                                ) : (
                                    <HiClipboardDocument aria-hidden="true" />
                                )}
                                <span aria-live="polite">{copied ? "Copied!" : "Copy"}</span>
                            </button>
                        </div>
                    </div>
                </section>

                {/* Public Nodes & Profiles */}
                <section className="contact-nodes" aria-labelledby="nodes-heading">
                    <div className="contact-nodes-head">
                        <h2 id="nodes-heading" className="contact-section-label">
                            PUBLIC NODES &amp; PROFILES
                        </h2>
                        <span className="nodes-active-count">5 ACTIVE</span>
                    </div>

                    <div className="contact-social-grid">
                        {publicNodes.map((node) => (
                            <a
                                key={node.key}
                                href={node.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`contact-node-card ${node.key}`}
                                aria-label={`${node.label} (${node.handle})`}
                            >
                                <div className="contact-node-top">
                                    <span className="contact-node-name">
                                        <span className="contact-node-icon">{node.icon}</span>
                                        <span>{node.label}</span>
                                    </span>
                                    <HiArrowUpRight className="contact-node-arrow" aria-hidden="true" />
                                </div>
                                <span className="contact-node-handle">{node.handle}</span>
                            </a>
                        ))}
                    </div>
                </section>

                {/* Telemetry SLA Card */}
                <section className="sla-card" aria-label="Response time guarantee">
                    <div className="sla-card-left">
                        <HiClock className="sla-icon" aria-hidden="true" />
                        <div className="sla-copy">
                            <span className="sla-headline">Average response time: &lt; 24 hours</span>
                            <span className="sla-subline">SLA GUARANTEE // HIGH SIGNAL INBOX</span>
                        </div>
                    </div>
                    <span className="sla-ack-badge">99.8% ACK</span>
                </section>
            </aside>

            {/* Right Column: Interactive Terminal Dispatch Form */}
            <section className="contact-form terminal-card" aria-labelledby="contact-form-heading">
                <div className="terminal-bar contact-terminal-bar">
                    <div className="terminal-bar-left">
                        <span className="terminal-dots" aria-hidden="true">
                            <span className="dot dot-red"></span>
                            <span className="dot dot-yellow"></span>
                            <span className="dot dot-green"></span>
                        </span>
                        <span className="terminal-title">
                            <span className="terminal-prompt">terminal:~$</span> send_transmission
                        </span>
                    </div>
                    <div className="terminal-tls">
                        <span className="tls-badge">TLS 1.3</span>
                        <span className="tls-dot" aria-hidden="true"></span>
                    </div>
                </div>

                <div className="terminal-form-body">
                    <h2 id="contact-form-heading" className="sr-only">
                        Send Transmission
                    </h2>
                    <form onSubmit={onSubmit} className="transmission-form">
                        <div className="form-row-2">
                            <div className="field">
                                <label htmlFor="contact-name" className="field-label-row">
                                    <span className="field-label-main">
                                        <span>ARG_01: full_name</span>
                                        <span className="field-req" aria-hidden="true">*</span>
                                    </span>
                                </label>
                                <input
                                    id="contact-name"
                                    type="text"
                                    name="name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="e.g. Alex Henderson"
                                    required
                                    autoComplete="name"
                                />
                            </div>

                            <div className="field">
                                <label htmlFor="contact-email" className="field-label-row">
                                    <span className="field-label-main">
                                        <span>ARG_02: return_endpoint</span>
                                        <span className="field-req" aria-hidden="true">*</span>
                                    </span>
                                </label>
                                <input
                                    id="contact-email"
                                    type="email"
                                    name="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="alex@company.com"
                                    required
                                    autoComplete="email"
                                />
                            </div>
                        </div>

                        <div className="field">
                            <label htmlFor="contact-scope" className="field-label-row">
                                <span className="field-label-main">
                                    <span>ARG_03: transmission_scope</span>
                                    <span className="field-req" aria-hidden="true">*</span>
                                </span>
                                <span className="field-hint">Backend / SaaS / Advisory</span>
                            </label>
                            <input
                                id="contact-scope"
                                type="text"
                                name="scope"
                                value={scope}
                                onChange={(e) => setScope(e.target.value)}
                                placeholder="e.g. SaaS Architecture Build or Senior Backend Role"
                                required
                            />
                        </div>

                        <div className="field">
                            <label htmlFor="contact-message" className="field-label-row">
                                <span className="field-label-main">
                                    <span>ARG_04: payload_buffer</span>
                                    <span className="field-req" aria-hidden="true">*</span>
                                </span>
                                <span className="field-hint">Markdown supported</span>
                            </label>
                            <textarea
                                id="contact-message"
                                name="message"
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                placeholder="Outline the vision, core engineering challenges, timeline, or position details..."
                                required
                                rows={5}
                            ></textarea>
                        </div>

                        <div className="form-actions">
                            <button type="submit" className="btn btn-primary form-submit-btn">
                                <SiGmail aria-hidden="true" />
                                <span>Send Transmission (via Gmail)</span>
                                <HiPaperAirplane aria-hidden="true" />
                            </button>
                            <a href={mailtoHref} className="btn btn-secondary form-mailto-btn">
                                <HiArrowTopRightOnSquare aria-hidden="true" />
                                <span>Open in Default Mail Client</span>
                            </a>
                        </div>

                        <div className="form-security-footer">
                            <div className="security-note">
                                <HiLockClosed className="security-lock-icon" aria-hidden="true" />
                                <span>Encrypted &amp; routed directly to Mukesh&apos;s inbox.</span>
                            </div>
                            <span className="no-spam-badge">NO SPAM GUARANTEE</span>
                        </div>
                    </form>
                </div>
            </section>
        </div>
    );
}
