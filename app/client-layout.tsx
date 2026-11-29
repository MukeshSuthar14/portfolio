"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useState } from "react";
import Cookies from "js-cookie";
import { Theme } from "@/utils/types";
import { THEME_COLOR } from "@/utils/theme";
import { SITE, SOCIALS } from "@/utils/site";
import { FiSun, FiMoon, FiDownload } from "react-icons/fi";
import {
    HiOutlineCommandLine,
    HiOutlineUser,
    HiCodeBracket,
    HiOutlineEnvelope,
} from "react-icons/hi2";
import type { IconType } from "react-icons";
import TerminalModal from "@/components/TerminalModal";
import "./client-layout.css";

interface NavItem {
    href: string;
    label: string;
    icon: IconType;
}

const navLinks: NavItem[] = [
    { href: "/", label: "Home", icon: HiOutlineCommandLine },
    { href: "/about", label: "About", icon: HiOutlineUser },
    { href: "/project", label: "Projects", icon: HiCodeBracket },
    { href: "/contact", label: "Contact", icon: HiOutlineEnvelope },
];

function isPathActive(pathname: string | null, href: string): boolean {
    if (href === "/") return pathname === "/";
    return pathname === href || Boolean(pathname?.startsWith(`${href}/`));
}

export default function ClientLayout({
    children,
    theme,
}: {
    children: React.ReactNode;
    theme: Theme;
}) {
    const pathname = usePathname();
    const [currentTheme, setCurrentTheme] = useState<Theme>(theme);
    const [terminalOpen, setTerminalOpen] = useState(false);
    const nextTheme: Theme = currentTheme === "Dark" ? "Light" : "Dark";

    useEffect(() => {
        const onKeyDown = (e: KeyboardEvent) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
                e.preventDefault();
                setTerminalOpen((prev) => !prev);
                return;
            }
            if (e.key === "`" && !e.ctrlKey && !e.metaKey && !e.altKey) {
                const tag = (e.target as HTMLElement | null)?.tagName;
                if (tag === "INPUT" || tag === "TEXTAREA" || (e.target as HTMLElement | null)?.isContentEditable) {
                    return;
                }
                e.preventDefault();
                setTerminalOpen((prev) => !prev);
            }
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, []);

    const changeTheme = (newTheme: Theme) => {
        const root = document.documentElement;
        // Colours only animate while switching, so hovers elsewhere stay snappy.
        root.classList.add("theme-switching");
        root.setAttribute("data-theme", newTheme);
        document
            .querySelector('meta[name="theme-color"]')
            ?.setAttribute("content", THEME_COLOR[newTheme]);
        Cookies.set("theme", newTheme, { expires: 365, sameSite: "lax" });
        setCurrentTheme(newTheme);
        window.setTimeout(() => root.classList.remove("theme-switching"), 350);
    };

    return (
        <>
            <a href="#main" className="skip-link">
                Skip to content
            </a>
            <header className="header">
                <div className="header-container wrap">
                    {/* Left: Brand / Logo + Live Availability Indicator */}
                    <div className="header-brand">
                        <Link href="/" className="brand-logo">
                            <span className="logo-bracket" aria-hidden="true">
                                &lt;
                            </span>
                            <span className="logo-name">Mukesh Suthar</span>
                            <span className="logo-slash" aria-hidden="true">
                                /
                            </span>
                            <span className="logo-bracket" aria-hidden="true">
                                &gt;
                            </span>
                        </Link>
                        <div
                            className="status-badge header-status"
                            title="Available for Backend & SaaS Roles"
                        >
                            <span className="status-dot" aria-hidden="true" />
                            <span>Available for Backend &amp; SaaS Roles</span>
                        </div>
                    </div>

                    {/* Center: Flat Inline Navigation Links */}
                    <nav id="site-nav" className="header-nav" aria-label="Main">
                        <ul className="nav-list">
                            {navLinks.map((item) => {
                                const isActive = isPathActive(pathname, item.href);
                                return (
                                    <li
                                        key={item.href}
                                        className={`nav-item ${isActive ? "active" : ""}`}
                                    >
                                        <Link
                                            href={item.href}
                                            aria-current={isActive ? "page" : undefined}
                                        >
                                            <span className="nav-label">{item.label}</span>
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                    </nav>

                    {/* Right: Interactive Terminal Trigger, Download CV Button & Theme Toggle */}
                    <div className="header-actions">
                        <button
                            type="button"
                            className="version-tag version-tag-btn"
                            onClick={() => setTerminalOpen(true)}
                            aria-label="Open interactive terminal (Ctrl+K)"
                            title="Open interactive terminal (Ctrl+K or `)"
                        >
                            <HiOutlineCommandLine
                                className="version-tag-icon"
                                aria-hidden="true"
                            />
                            <span>v2.4-stable</span>
                        </button>
                        <button
                            type="button"
                            className="icon-btn mobile-terminal-btn"
                            onClick={() => setTerminalOpen(true)}
                            aria-label="Open interactive terminal"
                            title="Open interactive terminal"
                        >
                            <HiOutlineCommandLine size={16} aria-hidden="true" />
                        </button>
                        <a
                            href={SITE.cv}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="header-cv-btn"
                            aria-label="Download CV"
                        >
                            <FiDownload size={14} aria-hidden="true" />
                            <span className="cv-label-full">Download CV</span>
                            <span className="cv-label-short">CV</span>
                        </a>
                        <button
                            type="button"
                            className="icon-btn theme-toggle"
                            onClick={() => changeTheme(nextTheme)}
                            aria-label={`Switch to ${nextTheme} mode`}
                            title={`Switch to ${nextTheme} mode`}
                        >
                            {currentTheme === "Dark" ? (
                                <FiSun size={16} aria-hidden="true" />
                            ) : (
                                <FiMoon size={16} aria-hidden="true" />
                            )}
                        </button>
                    </div>
                </div>
            </header>

            <main id="main" className="site-main">
                {children}
            </main>

            <footer className="site-footer">
                <div className="footer-container wrap">
                    <div className="footer-brand-status">
                        <Link href="/" className="brand-logo footer-brand">
                            <span className="logo-bracket" aria-hidden="true">
                                &lt;
                            </span>
                            <span className="logo-name">Mukesh Suthar</span>
                            <span className="logo-slash" aria-hidden="true">
                                /
                            </span>
                            <span className="logo-bracket" aria-hidden="true">
                                &gt;
                            </span>
                        </Link>
                        <span className="footer-operational">
                            <span className="status-dot" aria-hidden="true" />
                            <span>Terminal Status: 99.99% Operational</span>
                        </span>
                    </div>

                    <div className="footer-copyright">
                        &copy; {new Date().getFullYear()} Mukesh Suthar. Built with
                        Next.js &amp; TypeScript.
                    </div>

                    <nav className="footer-links" aria-label="Footer">
                        <a
                            href={SOCIALS.github.href}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            GitHub
                        </a>
                        <a
                            href={SOCIALS.linkedin.href}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            LinkedIn
                        </a>
                        <a
                            href={SOCIALS.x.href}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            X
                        </a>
                        <Link href="/contact">Contact</Link>
                    </nav>
                </div>
            </footer>

            {/* Mobile Bottom Navigation Dock (visible <= 860px) */}
            <nav className="mobile-dock" aria-label="Quick navigation">
                {navLinks.map((item) => {
                    const isActive = isPathActive(pathname, item.href);
                    const Icon = item.icon;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`dock-item ${isActive ? "active" : ""}`}
                            aria-current={isActive ? "page" : undefined}
                        >
                            <Icon aria-hidden="true" />
                            <span>{item.label}</span>
                        </Link>
                    );
                })}
                <a
                    href={SITE.cv}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="dock-item"
                >
                    <FiDownload aria-hidden="true" />
                    <span>CV</span>
                </a>
            </nav>
            <TerminalModal
                isOpen={terminalOpen}
                onClose={() => setTerminalOpen(false)}
                currentTheme={currentTheme}
                onChangeTheme={changeTheme}
            />
        </>
    );
}

