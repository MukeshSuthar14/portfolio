"use client";
import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { HiXMark } from "react-icons/hi2";
import { SITE, SOCIALS } from "@/utils/site";
import { Theme } from "@/utils/types";
import "./css/terminal-modal.css";

interface TerminalEntry {
  id: number;
  command?: string;
  output: React.ReactNode;
}

interface TerminalModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentTheme: Theme;
  onChangeTheme: (theme: Theme) => void;
}

const AVAILABLE_COMMANDS = [
  "help",
  "whoami",
  "skills",
  "projects",
  "experience",
  "contact",
  "cv",
  "theme",
  "goto",
  "ls",
  "pwd",
  "cd",
  "cat",
  "echo",
  "date",
  "uname",
  "uptime",
  "neofetch",
  "ps",
  "ping",
  "curl",
  "history",
  "git",
  "sudo",
  "vim",
  "nano",
  "man",
  "clear",
  "exit",
];

function createWelcomeEntry(): TerminalEntry {
  return {
    id: 0,
    output: (
      <div className="term-banner">
        <div>
          <span className="term-key">Obsidian Cyber-Terminal v2.4</span>{" "}
          <span className="term-val-ok">[CONNECTED]</span>
        </div>
        <div className="term-val-muted">
          Type <span className="term-key">help</span> to explore Mukesh
          Suthar&apos;s backend portfolio.
        </div>
      </div>
    ),
  };
}

export default function TerminalModal({
  isOpen,
  onClose,
  currentTheme,
  onChangeTheme,
}: TerminalModalProps) {
  const router = useRouter();
  const [entries, setEntries] = useState<TerminalEntry[]>([createWelcomeEntry()]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);

  const inputRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const nextIdRef = useRef(1);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 40);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [entries, isOpen]);

  const executeCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    const [cmdRaw, ...args] = trimmed.split(/\s+/);
    const cmd = cmdRaw.toLowerCase();
    const arg = args.join(" ").toLowerCase();

    setHistory((prev) => [trimmed, ...prev]);
    setHistoryIdx(-1);

    if (cmd === "clear") {
      setEntries([]);
      return;
    }

    if (cmd === "exit" || cmd === "quit") {
      onClose();
      return;
    }

    const fullLower = trimmed.toLowerCase();

    if (
      fullLower.includes("rm -rf") &&
      fullLower.includes("--no-preserve-root")
    ) {
      const id = nextIdRef.current++;
      setEntries((prev) => [
        ...prev,
        {
          id,
          command: trimmed,
          output: (
            <div className="term-error">
              <div>
                <strong>[PERMISSION DENIED — NICE TRY, CHAOS GOBLIN]</strong>
              </div>
              <div>
                You really typed <code>--no-preserve-root</code> on a portfolio
                website? Bro, this isn&apos;t your prod database on a Friday at
                5 PM. Go touch some grass — my NestJS containers are staying
                online.
              </div>
            </div>
          ),
        },
      ]);
      return;
    }

    if (
      fullLower.startsWith("sudo rm -rf") ||
      fullLower.startsWith("rm -rf")
    ) {
      const id = nextIdRef.current++;
      setEntries((prev) => [
        ...prev,
        {
          id,
          command: trimmed,
          output: (
            <div className="term-error">
              <div>
                <strong>[BLOCKED]</strong> Bold of you to assume{" "}
                <code>sudo</code> works for guests.
              </div>
              <div>
                Are you trying to delete my portfolio because your own code
                won&apos;t compile? Relax, take a deep breath, and try{" "}
                <span className="term-key">help</span> instead.
              </div>
            </div>
          ),
        },
      ]);
      return;
    }

    let output: React.ReactNode;

    switch (cmd) {
      case "help":
        output = (
          <div className="term-output-grid">
            <span className="term-key">whoami</span>
            <span className="term-val-muted">Developer profile, role &amp; location</span>
            <span className="term-key">skills</span>
            <span className="term-val-muted">Backend, real-time, DB &amp; DevOps stack</span>
            <span className="term-key">projects</span>
            <span className="term-val-muted">Production SaaS &amp; enterprise builds</span>
            <span className="term-key">experience</span>
            <span className="term-val-muted">Work history &amp; engineering roles</span>
            <span className="term-key">contact</span>
            <span className="term-val-muted">Email, phone &amp; social endpoints</span>
            <span className="term-key">cv</span>
            <span className="term-val-muted">Open Resume / CV PDF in new tab</span>
            <span className="term-key">goto &lt;page&gt;</span>
            <span className="term-val-muted">Navigate to home, about, projects, contact</span>
            <span className="term-key">theme [mode]</span>
            <span className="term-val-muted">Toggle or set dark / light mode</span>
            <span className="term-key">linux cmds</span>
            <span className="term-val-muted">
              ls, pwd, cd, cat, echo, date, uname, uptime, neofetch, ps, ping,
              curl, history, git, man
            </span>
            <span className="term-key">clear / exit</span>
            <span className="term-val-muted">Clear screen or close terminal</span>
          </div>
        );
        break;

      case "whoami":
        output = (
          <div className="term-output-grid">
            <span className="term-key">Name</span>
            <span className="term-val">{SITE.name}</span>
            <span className="term-key">Role</span>
            <span className="term-val-ok">{SITE.role}</span>
            <span className="term-key">Location</span>
            <span className="term-val-muted">Ahmedabad, Gujarat, IN (UTC+05:30)</span>
            <span className="term-key">Experience</span>
            <span className="term-val-muted">2+ Years (Multi-Tenant SaaS &amp; Real-Time Systems)</span>
            <span className="term-key">Status</span>
            <span className="term-val-ok">Available for Backend &amp; SaaS Roles</span>
          </div>
        );
        break;

      case "skills":
        output = (
          <div className="term-output-grid">
            <span className="term-key">Backend</span>
            <span className="term-val">NestJS, Node.js, Laravel, PHP, REST APIs</span>
            <span className="term-key">Real-Time</span>
            <span className="term-val">Socket.io, WebSockets, Redis Pub/Sub, GPS Filtering</span>
            <span className="term-key">Databases</span>
            <span className="term-val">PostgreSQL, MySQL, Redis, Firebase, TypeORM</span>
            <span className="term-key">Frontend</span>
            <span className="term-val">Next.js, React.js, TypeScript, JavaScript</span>
            <span className="term-key">DevOps &amp; Cloud</span>
            <span className="term-val">Docker, AWS S3, Git, Postman, Vercel</span>
          </div>
        );
        break;

      case "projects":
        output = (
          <div className="term-output-grid">
            <span className="term-key">FieldTrack360</span>
            <span className="term-val-muted">
              Real-time GPS &amp; WebSocket SaaS (NestJS, Next.js, Redis) —{" "}
              <a href="https://fieldtrack360.com" target="_blank" rel="noopener noreferrer" className="term-link">
                fieldtrack360.com
              </a>
            </span>
            <span className="term-key">PraHeal</span>
            <span className="term-val-muted">
              Multi-tenant healthcare CRM for 20+ clinics (Laravel, MySQL, AWS S3) —{" "}
              <a href="https://praheal.com" target="_blank" rel="noopener noreferrer" className="term-link">
                praheal.com
              </a>
            </span>
            <span className="term-key">NRI Tax</span>
            <span className="term-val-muted">
              FinTech consulting portal —{" "}
              <a href="https://www.nritaxservices.com" target="_blank" rel="noopener noreferrer" className="term-link">
                nritaxservices.com
              </a>
            </span>
            <span className="term-key">PentaQube</span>
            <span className="term-val-muted">
              Dynamic business platform —{" "}
              <a href="https://www.pentaqube.com" target="_blank" rel="noopener noreferrer" className="term-link">
                pentaqube.com
              </a>
            </span>
            <span className="term-key">IBC Consult</span>
            <span className="term-val-muted">
              Enterprise consulting portal —{" "}
              <a href="https://www.consult-ibc.com" target="_blank" rel="noopener noreferrer" className="term-link">
                consult-ibc.com
              </a>
            </span>
            <span className="term-key">CSIR-IMTECH</span>
            <span className="term-val-muted">
              Institute dynamic system —{" "}
              <a href="https://imtech.res.in" target="_blank" rel="noopener noreferrer" className="term-link">
                imtech.res.in
              </a>
            </span>
          </div>
        );
        break;

      case "experience":
        output = (
          <div className="term-output-grid">
            <span className="term-key">Aug 2025 - Now</span>
            <span className="term-val">
              Backend Developer @ DevsTree IT Services (FieldTrack360, NestJS, Socket.io)
            </span>
            <span className="term-key">Apr 2023 - Apr 2025</span>
            <span className="term-val">
              Web Developer @ WildTigers Technologies (PraHeal, Laravel, MySQL, React.js)
            </span>
            <span className="term-key">2022 - 2026</span>
            <span className="term-val-muted">
              B.Tech in Information Technology @ Silver Oak University
            </span>
          </div>
        );
        break;

      case "contact":
        output = (
          <div className="term-output-grid">
            <span className="term-key">Email</span>
            <span className="term-val">
              <a href={`mailto:${SITE.email}`} className="term-link">
                {SITE.email}
              </a>
            </span>
            <span className="term-key">Phone</span>
            <span className="term-val">
              <a href={`tel:${SITE.phone}`} className="term-link">
                {SITE.phoneDisplay}
              </a>
            </span>
            <span className="term-key">GitHub</span>
            <span className="term-val">
              <a href={SOCIALS.github.href} target="_blank" rel="noopener noreferrer" className="term-link">
                {SOCIALS.github.handle}
              </a>
            </span>
            <span className="term-key">LinkedIn</span>
            <span className="term-val">
              <a href={SOCIALS.linkedin.href} target="_blank" rel="noopener noreferrer" className="term-link">
                {SOCIALS.linkedin.handle}
              </a>
            </span>
          </div>
        );
        break;

      case "cv":
        window.open(SITE.cv, "_blank", "noopener,noreferrer");
        output = (
          <span className="term-val-ok">
            Opening {SITE.cv} in a new tab...
          </span>
        );
        break;

      case "theme": {
        const target: Theme =
          arg === "dark"
            ? "Dark"
            : arg === "light"
            ? "Light"
            : currentTheme === "Dark"
            ? "Light"
            : "Dark";
        onChangeTheme(target);
        output = (
          <span className="term-val-ok">
            Theme switched to {target} mode.
          </span>
        );
        break;
      }

      case "goto": {
        const routeMap: Record<string, string> = {
          home: "/",
          "/": "/",
          about: "/about",
          project: "/project",
          projects: "/project",
          contact: "/contact",
        };
        const dest = routeMap[arg];
        if (!dest) {
          output = (
            <span className="term-error">
              Unknown route &quot;{arg || ""}&quot;. Try: goto home | about | projects | contact
            </span>
          );
        } else {
          router.push(dest);
          onClose();
          return;
        }
        break;
      }

      case "ls":
      case "ll":
        output = (
          <div className="term-output-grid">
            <span className="term-key">drwxr-xr-x</span>
            <span className="term-val">projects/</span>
            <span className="term-key">-rw-r--r--</span>
            <span className="term-val-muted">about.md</span>
            <span className="term-key">-rw-r--r--</span>
            <span className="term-val-muted">skills.json</span>
            <span className="term-key">-rw-r--r--</span>
            <span className="term-val-muted">experience.log</span>
            <span className="term-key">-rw-r--r--</span>
            <span className="term-val-muted">contact.txt</span>
            <span className="term-key">-r--r--r--</span>
            <span className="term-val-ok">cv.pdf</span>
            {arg.includes("-a") && (
              <>
                <span className="term-key">-rw-------</span>
                <span className="term-val-coral">.env</span>
              </>
            )}
          </div>
        );
        break;

      case "pwd":
        output = <span className="term-val">/home/mukesh/portfolio</span>;
        break;

      case "cd": {
        const dir = arg.replace(/\/+$/, "");
        if (!dir || dir === "~" || dir === ".." || dir === "/") {
          output = <span className="term-val-muted">/home/mukesh/portfolio</span>;
        } else if (["projects", "project", "about", "contact"].includes(dir)) {
          const route = dir === "projects" ? "/project" : `/${dir}`;
          router.push(route);
          onClose();
          return;
        } else {
          output = (
            <span className="term-error">
              bash: cd: {arg}: No such file or directory
            </span>
          );
        }
        break;
      }

      case "cat":
        if (arg === "about.md") {
          output = (
            <span className="term-val-muted">
              # {SITE.name} — {SITE.role} | {SITE.description}
            </span>
          );
        } else if (arg === "skills.json") {
          output = (
            <span className="term-val">
              {`{ "backend": ["NestJS", "Node.js", "Laravel", "PHP"], "db": ["PostgreSQL", "MySQL", "Redis"], "realtime": ["Socket.io", "WebSockets"] }`}
            </span>
          );
        } else if (arg === "experience.log") {
          output = (
            <span className="term-val-muted">
              [2025-Present] Backend Developer @ DevsTree | [2023-2025] Web Developer @ WildTigers
            </span>
          );
        } else if (arg === "contact.txt") {
          output = (
            <span className="term-val">
              Email: {SITE.email} | Phone: {SITE.phoneDisplay}
            </span>
          );
        } else if (arg === "cv.pdf") {
          output = (
            <span className="term-val-muted">
              Binary file &quot;cv.pdf&quot;. Run <span className="term-key">cv</span> to open it in your browser.
            </span>
          );
        } else if (arg === ".env") {
          output = (
            <span className="term-error">
              cat: .env: Permission denied. Nice try — secrets stay in the vault.
            </span>
          );
        } else {
          output = (
            <span className="term-error">
              cat: {arg || "<missing file>"}: No such file or directory
            </span>
          );
        }
        break;

      case "echo":
        output = <span className="term-val">{args.join(" ") || ""}</span>;
        break;

      case "date":
        output = <span className="term-val">{new Date().toString()}</span>;
        break;

      case "uname":
        output = (
          <span className="term-val">
            {arg.includes("-a")
              ? "Linux portfolio-node 6.8.0-cyber #1 SMP PREEMPT_DYNAMIC x86_64 GNU/Linux"
              : "Linux"}
          </span>
        );
        break;

      case "uptime":
        output = (
          <span className="term-val-ok">
            up 247 days, 12 hours, 43 minutes, 1 user, load average: 0.18, 0.21, 0.19
          </span>
        );
        break;

      case "neofetch":
        output = (
          <div className="term-output-grid">
            <span className="term-key">User@Host</span>
            <span className="term-val-ok">mukesh@portfolio</span>
            <span className="term-key">OS</span>
            <span className="term-val-muted">Obsidian Cyber-Terminal v2.4</span>
            <span className="term-key">Runtime</span>
            <span className="term-val-muted">Next.js 15 + React 19 + TypeScript</span>
            <span className="term-key">Role</span>
            <span className="term-val">{SITE.role}</span>
            <span className="term-key">Theme</span>
            <span className="term-val-muted">{currentTheme}</span>
            <span className="term-key">Uptime</span>
            <span className="term-val-ok">99.99% Operational</span>
          </div>
        );
        break;

      case "ps":
      case "top":
      case "htop":
        output = (
          <div className="term-output-grid">
            <span className="term-key">PID 101</span>
            <span className="term-val-ok">nestjs-gateway (running — 18ms p99)</span>
            <span className="term-key">PID 102</span>
            <span className="term-val-ok">redis-pubsub (running — 4 threads)</span>
            <span className="term-key">PID 103</span>
            <span className="term-val-ok">postgres-replica (running — synced)</span>
            <span className="term-key">PID 104</span>
            <span className="term-val">nextjs-ssr (active)</span>
          </div>
        );
        break;

      case "ping": {
        const host = args[0] || "portfolio.local";
        output = (
          <span className="term-val-ok">
            PING {host}: 56 data bytes — 64 bytes from {host}: icmp_seq=1 ttl=64 time=18.2 ms (0% packet loss)
          </span>
        );
        break;
      }

      case "curl":
        output = (
          <span className="term-val-ok">
            {`HTTP/2 200 OK — { "status": "healthy", "architect": "${SITE.name}", "role": "${SITE.role}" }`}
          </span>
        );
        break;

      case "history":
        output =
          history.length === 0 ? (
            <span className="term-val-muted">No previous commands in this session.</span>
          ) : (
            <div>
              {[...history].reverse().map((h, i) => (
                <div key={`${i}-${h}`} className="term-val-muted">
                  {i + 1}  {h}
                </div>
              ))}
            </div>
          );
        break;

      case "git":
        output =
          arg === "status" ? (
            <span className="term-val-ok">
              On branch main — Your branch is up to date with &apos;origin/main&apos;. nothing to commit, working tree clean
            </span>
          ) : (
            <span className="term-val-muted">
              git: try <span className="term-key">git status</span>
            </span>
          );
        break;

      case "sudo":
        output = (
          <span className="term-error">
            [sudo] password for guest: Sorry, mukesh is in the sudoers file. You are not. This incident will be reported.
          </span>
        );
        break;

      case "vim":
      case "vi":
      case "nano":
        output = (
          <span className="term-val-muted">
            Good luck exiting {cmd}. (Try <code>:q!</code> — or just run{" "}
            <span className="term-key">contact</span> instead.)
          </span>
        );
        break;

      case "man":
        output = (
          <span className="term-val-muted">
            {arg
              ? `Manual for "${arg}": Run "${arg}" directly or type "help" for usage.`
              : "What manual page do you want? Try: man projects"}
          </span>
        );
        break;

      default:
        output = (
          <span className="term-error">
            Command not found: &quot;{cmd}&quot;. Type <span className="term-key">help</span> for available commands.
          </span>
        );
        break;
    }

    const id = nextIdRef.current++;
    setEntries((prev) => [...prev, { id, command: trimmed, output }]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    executeCommand(input);
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIdx = Math.min(historyIdx + 1, history.length - 1);
      setHistoryIdx(nextIdx);
      setInput(history[nextIdx]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput("");
      } else {
        const nextIdx = historyIdx - 1;
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx]);
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const val = input.trim().toLowerCase();
      if (!val) return;
      const match = AVAILABLE_COMMANDS.find((c) => c.startsWith(val));
      if (match) setInput(match);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="term-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Interactive portfolio terminal"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="term-window">
        <div className="term-header">
          <div className="term-header-left">
            <div className="term-dots">
              <button
                type="button"
                className="term-dot term-dot-close"
                onClick={onClose}
                aria-label="Close terminal"
                title="Close terminal"
              />
              <span className="term-dot term-dot-yellow" aria-hidden="true" />
              <span className="term-dot term-dot-green" aria-hidden="true" />
            </div>
            <span className="term-title">mukesh@portfolio:~$ interactive-shell</span>
          </div>
          <div className="term-header-right">
            <span className="term-kbd">ESC</span>
            <button
              type="button"
              className="term-close-btn"
              onClick={onClose}
              aria-label="Close terminal"
            >
              <HiXMark size={16} />
            </button>
          </div>
        </div>

        <div
          ref={bodyRef}
          className="term-body"
          onClick={() => inputRef.current?.focus()}
        >
          {entries.map((entry) => (
            <div key={entry.id} className="term-entry">
              {entry.command && (
                <div className="term-cmd-echo">
                  <span className="term-prompt">
                    mukesh@portfolio:<span className="term-prompt-path">~</span>$
                  </span>
                  <span className="term-cmd-text">{entry.command}</span>
                </div>
              )}
              <div className="term-output">{entry.output}</div>
            </div>
          ))}
        </div>

        <form className="term-input-row" onSubmit={handleSubmit}>
          <span className="term-prompt">
            mukesh@portfolio:<span className="term-prompt-path">~</span>$
          </span>
          <input
            ref={inputRef}
            type="text"
            className="term-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a command (e.g. help, projects, skills)..."
            aria-label="Terminal command input"
            autoComplete="off"
            spellCheck={false}
          />
        </form>
      </div>
    </div>
  );
}
