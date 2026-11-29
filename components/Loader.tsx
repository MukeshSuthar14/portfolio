"use client";
import React, { useCallback, useEffect, useState } from "react";
import "./css/loader.css";

interface StageConfig {
  badge: string;
  label: string;
  target: string;
}

const STAGES: StageConfig[] = [
  {
    badge: "STAGE 01/04: INITIALIZING KERNEL & ENVIRONMENT",
    label: "CORE RUNTIME:",
    target: "NestJS v10 & TypeScript 5.4",
  },
  {
    badge: "STAGE 02/04: MOUNTING REVERSE PROXY & REDIS MESH",
    label: "DATABASE POOL:",
    target: "PostgreSQL Multi-Tenant & Redis",
  },
  {
    badge: "STAGE 03/04: ESTABLISHING REVERSE PROXY & REDIS MESH",
    label: "PAYLOAD INGESTION:",
    target: "FieldTrack360 & PraHeal Schemas",
  },
  {
    badge: "STAGE 04/04: HYDRATING ARCHITECTURAL PROFILE",
    label: "SYSTEM STATUS:",
    target: "All Microservices Healthy",
  },
];

export default function Loader() {
  const [visible, setVisible] = useState(true);
  const [exiting, setExiting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [stageIdx, setStageIdx] = useState(0);
  const [logsCount, setLogsCount] = useState(0);

  const dismiss = useCallback(() => {
    setExiting(true);
    try {
      sessionStorage.setItem("boot_visited", "true");
    } catch {
      // Ignore storage errors in restricted contexts.
    }
    window.setTimeout(() => setVisible(false), 400);
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      setProgress(100);
      setStageIdx(3);
      setLogsCount(5);
      const t = window.setTimeout(dismiss, 150);
      return () => clearTimeout(t);
    }

    let isReturnVisit = false;
    try {
      isReturnVisit = sessionStorage.getItem("boot_visited") === "true";
    } catch {
      isReturnVisit = false;
    }

    const timers: number[] = [];

    if (isReturnVisit) {
      // Fast 600ms handshake on return visits in the same tab session.
      setProgress(65);
      setStageIdx(2);
      setLogsCount(3);
      timers.push(
        window.setTimeout(() => {
          setProgress(100);
          setStageIdx(3);
          setLogsCount(5);
        }, 220)
      );
      timers.push(window.setTimeout(dismiss, 600));
    } else {
      // Full 2,400ms 4-stage boot sequence on first visit.
      timers.push(
        window.setTimeout(() => {
          setProgress(28);
          setStageIdx(0);
          setLogsCount(1);
        }, 120)
      );
      timers.push(
        window.setTimeout(() => {
          setProgress(65);
          setStageIdx(1);
          setLogsCount(2);
        }, 450)
      );
      timers.push(
        window.setTimeout(() => {
          setProgress(88);
          setStageIdx(2);
          setLogsCount(4);
        }, 950)
      );
      timers.push(
        window.setTimeout(() => {
          setProgress(100);
          setStageIdx(3);
          setLogsCount(5);
        }, 1650)
      );
      timers.push(window.setTimeout(dismiss, 2050));
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        dismiss();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [dismiss]);

  if (!visible) return null;

  const currentStage = STAGES[stageIdx];
  const isReady = progress >= 100;

  return (
    <div
      className={`boot-loader ${exiting ? "exiting" : ""}`}
      role="status"
      aria-live="polite"
      aria-label="System boot preloader"
    >
      {/* Top Telemetry Bar */}
      <div className="boot-topbar">
        <div className="boot-brand">
          <span className="boot-brand-icon" aria-hidden="true">
            &lt;/&gt;
          </span>
          <div className="boot-brand-meta">
            <span className="boot-runtime-label">HOST_RUNTIME // DAEMON</span>
            <div className="boot-brand-row">
              <span className="boot-brand-name">Mukesh Suthar</span>
              <span className="boot-version-pill">v2.4-PROD</span>
            </div>
          </div>
        </div>

        <div className="boot-cluster-stats">
          <span className="boot-stat-item">
            <span className="boot-dot" aria-hidden="true" />
            CLUSTER: <strong>AP-SOUTH-1</strong>
          </span>
          <span className="boot-stat-divider">|</span>
          <span className="boot-stat-item">
            LATENCY: <span className="boot-stat-cyan">18ms</span>
          </span>
          <span className="boot-stat-divider">|</span>
          <span className="boot-stat-item">
            SOCKETS: <span className="boot-stat-ok">READY</span>
          </span>
        </div>
      </div>

      {/* Center HUD + Progress + Console */}
      <div className="boot-center">
        <div className={`boot-radar-wrap ${isReady ? "ready" : ""}`}>
          <div className="boot-hud-brackets" aria-hidden="true">
            <span className="boot-bracket boot-bracket-tl" />
            <span className="boot-bracket boot-bracket-tr" />
            <span className="boot-bracket boot-bracket-bl" />
            <span className="boot-bracket boot-bracket-br" />
          </div>
          <div className="boot-radar-ring" aria-hidden="true">
            <span className="boot-radar-dot" />
          </div>
          <div className="boot-shockwave" aria-hidden="true" />
          <div className="boot-monogram-card">
            <div className="boot-monogram">
              <span className="boot-monogram-bracket">&lt;</span>
              <span className="boot-monogram-text">MS</span>
              <span className="boot-monogram-slash">/</span>
              <span className="boot-monogram-bracket">&gt;</span>
            </div>
            <span className="boot-monogram-sub">
              {isReady ? "READY" : "INITIALIZING"}
            </span>
          </div>
        </div>

        <div className="boot-stage-pill">
          <span className="boot-dot" aria-hidden="true" />
          <span>{currentStage.badge}</span>
        </div>

        <h2 className="boot-headline">
          {isReady ? (
            <>System Initialized // Environment Ready.</>
          ) : (
            <>
              Booting Developer Environment
              <span className="boot-headline-dots">..</span>
              <span className="boot-headline-dot-coral">.</span>
            </>
          )}
        </h2>
        <p className="boot-subtitle">
          Architectural Profile // Backend SaaS &amp; Distributed Systems
        </p>

        {/* Progress Card */}
        <div className="boot-progress-card">
          <div className="boot-progress-top">
            <span className="boot-progress-label">
              <span className="boot-progress-arrow">&raquo;</span>
              {currentStage.label} <strong>{currentStage.target}</strong>
            </span>
            <span className="boot-progress-pct">{progress}%</span>
          </div>
          <div className="boot-bar-track">
            <div className="boot-bar-fill" style={{ width: `${progress}%` }} />
          </div>
          <div className="boot-nodes">
            <div className={`boot-node ${progress >= 28 ? "done" : "active"}`}>
              <span>{progress >= 28 ? "✓" : "○"}</span>
              <span>KERNEL</span>
            </div>
            <div
              className={`boot-node ${
                progress >= 65 ? "done" : progress >= 28 ? "active" : ""
              }`}
            >
              <span>{progress >= 65 ? "✓" : "○"}</span>
              <span>POSTGRES</span>
            </div>
            <div
              className={`boot-node ${
                progress >= 88 ? "done" : progress >= 65 ? "active" : ""
              }`}
            >
              <span>{progress >= 88 ? "✓" : "○"}</span>
              <span>WEBSOCKET</span>
            </div>
            <div
              className={`boot-node ${
                progress >= 100 ? "done" : progress >= 88 ? "active" : ""
              }`}
            >
              <span>{progress >= 100 ? "✓" : "○"}</span>
              <span>UI HYDRATE</span>
            </div>
          </div>
        </div>

        {/* Pseudo stdout Console */}
        <div className="boot-console">
          <div className="boot-console-bar">
            <div className="boot-console-left">
              <div className="boot-console-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span className="boot-console-title">daemon://console.stdout</span>
            </div>
            <span className="boot-console-sec">TLS_1.3 // SECURE</span>
          </div>
          <div className="boot-console-body">
            {logsCount >= 1 && (
              <div className="boot-log-line">
                <span className="boot-log-ts">[00:00.012]</span>
                <span className="boot-log-tag-cyan">INIT</span>
                Loading kernel dependencies (NestJS v10, TypeScript 5.4)...{" "}
                <span className="boot-log-ok">DONE</span>
              </div>
            )}
            {logsCount >= 2 && (
              <div className="boot-log-line">
                <span className="boot-log-ts">[00:00.084]</span>
                <span className="boot-log-tag-cyan">POSTGRES</span>
                Connecting to primary multi-tenant pool...{" "}
                <span className="boot-log-ok">200 OK (3ms)</span>
              </div>
            )}
            {logsCount >= 3 && (
              <div className="boot-log-line">
                <span className="boot-log-ts">[00:00.210]</span>
                <span className="boot-log-tag-cyan">REDIS</span>
                Pub/Sub gateway initialized at port 6379...{" "}
                <span className="boot-log-ok">READY</span>
              </div>
            )}
            {logsCount >= 4 && (
              <div className="boot-log-line">
                <span className="boot-log-ts">[00:00.345]</span>
                <span className="boot-log-tag-amber">SOCKET.IO</span>
                Synchronizing real-time GPS stream workers...{" "}
                <span className="boot-log-amber">STREAMING</span>
              </div>
            )}
            {logsCount >= 5 && (
              <div className="boot-log-line">
                <span className="boot-log-ts">[00:00.492]</span>
                <span className="boot-log-tag-coral">DISPATCH</span>
                Preparing backend portfolio view buffer
                <span className="boot-cursor" aria-hidden="true" />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="boot-footer">
        <div className="boot-footer-left">
          <span className="boot-dot" aria-hidden="true" />
          <span className="boot-footer-ok">99.99% Operational</span>
          <span>&bull;</span>
          <span>Ahmedabad, Gujarat (UTC+05:30)</span>
        </div>
        <div className="boot-footer-right">
          <span className="boot-footer-hint">Press Esc or</span>
          <button
            type="button"
            className="boot-bypass-btn"
            onClick={dismiss}
          >
            Bypass Loader [Esc] &rarr;
          </button>
        </div>
      </div>
    </div>
  );
}
