"use client";
import React, { useState } from "react";
import { HiArrowRight, HiGlobeAlt } from "react-icons/hi2";
import { Project } from "@/utils/types";
import ProjectLogo from "@/components/ProjectLogo";

type FilterCategory = "all" | "saas" | "client";

interface ProjectFilterProps {
    projects: Project[];
}

export default function ProjectFilter({ projects }: ProjectFilterProps) {
    const [activeFilter, setActiveFilter] = useState<FilterCategory>("all");

    const saasCount = projects.filter((project) => project.category === "saas").length;
    const clientCount = projects.filter((project) => project.category === "client").length;

    const filters: { id: FilterCategory; label: string; count: number }[] = [
        { id: "all", label: "All", count: projects.length },
        { id: "saas", label: "SaaS & Multi-Tenant", count: saasCount },
        { id: "client", label: "Client & Enterprise Web", count: clientCount },
    ];

    const filteredProjects =
        activeFilter === "all"
            ? projects
            : projects.filter((project) => project.category === activeFilter);

    return (
        <>
            <div
                className="filter-pills projects-filter-pills"
                role="group"
                aria-label="Filter projects by category"
            >
                {filters.map((filter) => {
                    const isActive = activeFilter === filter.id;
                    return (
                        <button
                            key={filter.id}
                            type="button"
                            className={`filter-pill${isActive ? " active" : ""}`}
                            aria-pressed={isActive}
                            onClick={() => setActiveFilter(filter.id)}
                        >
                            <span>{filter.label}</span>
                            <span className="pill-count">({filter.count})</span>
                        </button>
                    );
                })}
            </div>

            <div className="project-grid">
                {filteredProjects.map((project) => (
                    <article
                        className={`project-card card card-hover tone-${project.tone ?? "cyan"}`}
                        key={project.name}
                    >
                        <div className="project-card-body">
                            <div className="project-top">
                                <div className="project-identity">
                                    {project.icon ? (
                                        <div
                                            className="icon-tile project-icon-tile"
                                            aria-hidden="true"
                                        >
                                            {project.icon}
                                        </div>
                                    ) : (
                                        <ProjectLogo src={project.image} name={project.name} />
                                    )}
                                    <div className="project-heading">
                                        {project.categoryLabel && (
                                            <span className="project-category-label">
                                                {project.categoryLabel}
                                            </span>
                                        )}
                                        <h2 className="project-name">{project.name}</h2>
                                    </div>
                                </div>

                                {project.status && (
                                    <span
                                        className={`project-status-pill${
                                            project.statusTone === "ok" ? " is-live" : ""
                                        }`}
                                    >
                                        {project.status}
                                    </span>
                                )}
                            </div>

                            <p className="project-tagline">{project.tagline}</p>
                            <p className="project-details">{project.details}</p>

                            {project.highlights && project.highlights.length > 0 && (
                                <div className="project-highlights">
                                    {project.highlights.map((item) => (
                                        <div className="project-highlight-line" key={item.label}>
                                            <span
                                                className={`highlight-label tone-${item.tone ?? "cyan"}`}
                                            >
                                                {item.icon && (
                                                    <span className="highlight-icon" aria-hidden="true">
                                                        {item.icon}
                                                    </span>
                                                )}
                                                <span>{item.label}</span>
                                            </span>
                                            <span className="highlight-text">{item.text}</span>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className="project-card-bottom">
                            <ul className="chips project-stack" aria-label="Tech stack">
                                {project.technology.map((tech) => (
                                    <li key={tech.label} className="chip">
                                        <span className="chip-icon" aria-hidden="true">
                                            {tech.icon}
                                        </span>
                                        {tech.label}
                                    </li>
                                ))}
                            </ul>

                            <div className="project-footer">
                                <a
                                    href={project.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="project-visit-btn"
                                >
                                    <span className="visit-btn-left">
                                        <HiGlobeAlt className="visit-globe-icon" aria-hidden="true" />
                                        <span>Visit Site</span>
                                    </span>
                                    <HiArrowRight className="visit-arrow-icon" aria-hidden="true" />
                                </a>
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </>
    );
}
