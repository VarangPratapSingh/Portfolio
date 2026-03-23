"use client";
import { useEffect, useRef, useState } from "react";

const PROJECTS = [
  {
    title: "Paper Trading Platform",
    date: "Mar 2026",
    desc: "Full-stack stock trading platform built with Next.js, Express, and MongoDB Atlas. Features real-time portfolio tracking, secure JWT-based authentication, live market data via Finnhub, and interactive charting with TradingView.",
    tags: ["Next.js", "Node.js", "MongoDB", "JWT", "TradingView"],
    link: "https://personalpapertradingplatform.vercel.app/login",
    accent: "#00ff88",
  },
  {
    title: "Flapstronaut",
    date: "Nov 2025",
    desc: "Browser-based retro space game built with Next.js. Features physics-driven movement, procedural obstacle generation, real-time collision detection, and smooth DOM-based rendering.",
    tags: ["Next.js", "JavaScript", "DOM Manipulation", "Game Development"],
    link: "https://flapstronaut-new.vercel.app",
    accent: "#a78bfa",
  },
  {
    title: "Emotion-Based Movie Recommender",
    date: "Jan–Apr 2025",
    desc: "Chrome extension for emotion-based movie recommendations using a pretrained facial emotion model and IMDb API. Contributed to UI design and optimized the data processing pipeline from O(n²) to O(n) for real-time inference as part of a group project.",
    tags: ["Python", "ML", "IMDb API", "OpenCV"],
    link: "#",
    accent: "#ff6b35",
  },
];

const SKILLS = {
  Languages: ["C", "C++", "JavaScript"],
  Frontend: ["HTML", "CSS", "React", "Next.js", "Figma"],
  Backend: ["Node.js", "Express.js", "REST APIs", "JWT"],
  Database: ["MongoDB", "Mongoose", "SQL"],
  Tools: ["Git", "Github", "Vercel", "Render"],
};

const STATS = [
  { val: "1500+", label: "Problems Solved" },
  { val: "1759", label: "Contest Rating" },
  { val: "550", label: "Day Streak" },
  { val: "Top 9.5%", label: "Global Rank" },
];

// FadeIn: starts VISIBLE. Only adds animation if element is below viewport when JS runs.
function FadeIn({ children, delay = 0 }) {
  const ref = useRef(null);
  const [state, setState] = useState("visible"); // "visible" | "hidden" | "animating"

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    // Only animate if below the fold
    if (rect.top > window.innerHeight) {
      setState("hidden");
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setState("animating");
            obs.disconnect();
          }
        },
        { threshold: 0 }
      );
      obs.observe(el);
      return () => obs.disconnect();
    }
  }, []);

  const style =
    state === "hidden"
      ? { opacity: 0, transform: "translateY(24px)" }
      : state === "animating"
        ? {
          opacity: 1,
          transform: "translateY(0)",
          transition: `opacity 0.55s ${delay}s ease, transform 0.55s ${delay}s ease`,
        }
        : {}; // visible — no styles at all

  return (
    <div ref={ref} style={style}>
      {children}
    </div>
  );
}

// Cursor: only on real pointer devices, never on touch
function Cursor() {
  const dot = useRef(null);
  const ring = useRef(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    setShow(mq.matches);
    const h = (e) => setShow(e.matches);
    mq.addEventListener("change", h);
    return () => mq.removeEventListener("change", h);
  }, []);

  useEffect(() => {
    if (!show) return;
    let mx = 0, my = 0, rx = 0, ry = 0;
    const move = (e) => { mx = e.clientX; my = e.clientY; };
    window.addEventListener("mousemove", move);
    let raf;
    const loop = () => {
      rx += (mx - rx) * 0.15; ry += (my - ry) * 0.15;
      if (dot.current) dot.current.style.transform = `translate(${mx - 4}px,${my - 4}px)`;
      if (ring.current) ring.current.style.transform = `translate(${rx - 18}px,${ry - 18}px)`;
      raf = requestAnimationFrame(loop);
    };
    loop();
    return () => { window.removeEventListener("mousemove", move); cancelAnimationFrame(raf); };
  }, [show]);

  if (!show) return null;
  return (
    <>
      <div ref={dot} style={{ position: "fixed", top: 0, left: 0, width: 8, height: 8, borderRadius: "50%", background: "#00ff88", pointerEvents: "none", zIndex: 9999 }} />
      <div ref={ring} style={{ position: "fixed", top: 0, left: 0, width: 36, height: 36, borderRadius: "50%", border: "1.5px solid rgba(0,255,136,0.5)", pointerEvents: "none", zIndex: 9998 }} />
    </>
  );
}

function GlitchText({ text }) {
  return (
    <span className="glitch" data-text={text} style={{ position: "relative", display: "inline-block" }}>
      {text}
    </span>
  );
}

function StatCard({ val, label, i }) {
  return (
    <FadeIn delay={i * 0.08}>
      <div style={{
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(0,255,136,0.15)",
        borderRadius: 12, padding: "24px 16px", textAlign: "center",
      }}>
        <div style={{ fontSize: "clamp(1.5rem, 5vw, 2.2rem)", fontFamily: "'Syne', sans-serif", fontWeight: 800, color: "#00ff88", letterSpacing: "-1px" }}>{val}</div>
        <div style={{ fontSize: "0.72rem", color: "rgba(255,255,255,0.45)", marginTop: 6, letterSpacing: "0.12em", textTransform: "uppercase" }}>{label}</div>
      </div>
    </FadeIn>
  );
}

function ProjectCard({ p, i }) {
  const [hovered, setHovered] = useState(false);
  return (
    <FadeIn delay={i * 0.1}>
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          background: hovered ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.02)",
          border: `1px solid ${hovered ? p.accent + "66" : "rgba(255,255,255,0.08)"}`,
          borderRadius: 16, padding: "28px 24px 24px",
          boxShadow: hovered ? `0 0 40px ${p.accent}22` : "none",
          position: "relative", overflow: "hidden",
          transition: "background 0.3s, border-color 0.3s, box-shadow 0.3s",
        }}
      >
        <div style={{ position: "absolute", top: 0, right: 0, width: 120, height: 120, background: `radial-gradient(circle at top right, ${p.accent}18, transparent 70%)`, pointerEvents: "none" }} />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12, gap: 8 }}>
          <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "1rem", color: "#fff", margin: 0, flex: 1 }}>{p.title}</h3>
          <span style={{ fontSize: "0.7rem", color: "rgba(255,255,255,0.35)", whiteSpace: "nowrap", marginTop: 3, flexShrink: 0 }}>{p.date}</span>
        </div>
        <p style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.55)", lineHeight: 1.65, margin: "0 0 18px" }}>{p.desc}</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 18 }}>
          {p.tags.map(t => (
            <span key={t} style={{ fontSize: "0.68rem", padding: "4px 10px", borderRadius: 999, background: `${p.accent}18`, color: p.accent, border: `1px solid ${p.accent}33`, fontFamily: "'Space Mono', monospace" }}>{t}</span>
          ))}
        </div>
        {p.link !== "#" && (
          <a href={p.link} target="_blank" rel="noreferrer" style={{ fontSize: "0.75rem", color: p.accent, textDecoration: "none", letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "'Space Mono', monospace", display: "inline-flex", alignItems: "center", gap: 6 }}>
            View Project <span>↗</span>
          </a>
        )}
      </div>
    </FadeIn>
  );
}

function SectionHeader({ label, title }) {
  return (
    <FadeIn>
      <div style={{ marginBottom: "3rem" }}>
        <div style={{ fontSize: "0.72rem", color: "#00ff88", letterSpacing: "0.2em", textTransform: "uppercase", fontFamily: "'Space Mono', monospace", marginBottom: 10 }}>{label}</div>
        <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "clamp(1.8rem, 6vw, 2.8rem)", color: "#fff", margin: 0, letterSpacing: "-1px" }}>{title}</h2>
      </div>
    </FadeIn>
  );
}

// Mobile menu using isTouchDevice detection — no <button> to avoid iOS cursor:none tap bug
function MobileMenu({ open, onClose }) {
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const links = [
    { label: "About", id: "about" },
    { label: "CP", id: "cp" },
    { label: "Projects", id: "projects" },
    { label: "Experience", id: "experience" },
    { label: "Skills", id: "skills" },
    { label: "Education", id: "education" },
    { label: "Contact", id: "contact" },
  ];

  const go = (id) => {
    onClose();
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 200);
  };

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 500,
      background: "rgba(5,5,8,0.97)",
      backdropFilter: "blur(24px)", WebkitBackdropFilter: "blur(24px)",
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "1.6rem",
      opacity: open ? 1 : 0,
      pointerEvents: open ? "auto" : "none",
      transition: "opacity 0.2s",
    }}>
      <div
        onClick={onClose}
        style={{
          position: "absolute", top: 14, right: "5vw",
          width: 52, height: 52,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "1.5rem", color: "rgba(255,255,255,0.6)",
          WebkitTapHighlightColor: "transparent",
          cursor: "pointer",
        }}
      >✕</div>
      {links.map(s => (
        <div
          key={s.id}
          onClick={() => go(s.id)}
          style={{
            fontSize: "1.1rem", letterSpacing: "0.18em", textTransform: "uppercase",
            fontFamily: "'Space Mono', monospace", color: "rgba(255,255,255,0.8)",
            padding: "10px 40px",
            WebkitTapHighlightColor: "transparent",
            cursor: "pointer",
            userSelect: "none",
          }}
        >{s.label}</div>
      ))}
    </div>
  );
}

export default function Portfolio() {
  const [scrollY, setScrollY] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const h = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=Space+Mono:wght@400;700&family=Inter:wght@300;400;500&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { background: #050508; color: #fff; font-family: 'Inter', sans-serif; overflow-x: hidden; }

        /* cursor:none ONLY for real mice — media query targets non-touch pointer */
        @media (pointer: fine) {
          html { cursor: none; }
          a, [role="button"] { cursor: none; }
        }

        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #050508; }
        ::-webkit-scrollbar-thumb { background: #00ff8844; border-radius: 2px; }

        .glitch { position: relative; display: inline-block; }
        .glitch::before, .glitch::after {
          content: attr(data-text); position: absolute; top: 0; left: 0;
          background: transparent; clip: rect(0,0,0,0);
        }
        .glitch::before { animation: glitch1 3s infinite linear; color: #ff6b35; }
        .glitch::after  { animation: glitch2 3s infinite linear; color: #38bdf8; }
        @keyframes glitch1 {
          0%,94%,100%{clip:rect(0,9999px,0,0);transform:none}
          95%{clip:rect(20px,9999px,40px,0);transform:translate(-3px,0)}
          97%{clip:rect(60px,9999px,80px,0);transform:translate(3px,0)}
        }
        @keyframes glitch2 {
          0%,96%,100%{clip:rect(0,9999px,0,0);transform:none}
          97%{clip:rect(10px,9999px,30px,0);transform:translate(3px,0)}
          99%{clip:rect(50px,9999px,70px,0);transform:translate(-3px,0)}
        }
        @keyframes fadeUp { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:none} }
        @keyframes pulse  { 0%,100%{opacity:1} 50%{opacity:0.4} }
        @keyframes rotate { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }

        .noise {
          position:fixed;top:0;left:0;width:100%;height:100%;
          pointer-events:none;z-index:1;opacity:0.035;
          background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
        }
        .grid-bg {
          position:fixed;top:0;left:0;width:100%;height:100%;
          pointer-events:none;z-index:0;
          background-image:linear-gradient(rgba(0,255,136,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(0,255,136,0.04) 1px,transparent 1px);
          background-size:60px 60px;
        }

        .nav-link { color:rgba(255,255,255,0.45);font-size:.8rem;text-decoration:none;letter-spacing:.12em;text-transform:uppercase;font-family:'Space Mono',monospace;transition:color .2s; }
        .nav-link:hover { color:#00ff88; }

        .skill-chip { display:inline-block;font-size:.75rem;padding:5px 12px;border-radius:999px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.1);color:rgba(255,255,255,0.65);font-family:'Space Mono',monospace;transition:all .2s;cursor:default; }
        .skill-chip:hover { background:rgba(0,255,136,0.08);border-color:rgba(0,255,136,0.35);color:#00ff88; }

        .exp-item { position:relative;padding-left:24px;border-left:1px solid rgba(0,255,136,0.2);margin-bottom:2.5rem; }
        .exp-item::before { content:'';position:absolute;left:-5px;top:6px;width:9px;height:9px;border-radius:50%;background:#00ff88;box-shadow:0 0 12px #00ff88; }

        /* ── Hamburger ── */
        .hamburger {
          display: none;
          align-items: center; justify-content: center;
          width: 44px; height: 44px;
          background: none;
          border: 1px solid rgba(255,255,255,0.15);
          border-radius: 8px;
          color: rgba(255,255,255,0.75);
          font-size: 1.2rem;
          -webkit-tap-highlight-color: transparent;
          touch-action: manipulation;
          cursor: pointer;
          padding: 0;
          /* no cursor:none override — let the OS show default on touch */
        }
        .desktop-nav { display:flex;gap:2rem; }

        /* ── Mobile ── */
        @media (max-width: 768px) {
          .hamburger    { display: flex; }
          .desktop-nav  { display: none; }
          .orbit        { display: none !important; }
          .scroll-ind   { display: none !important; }

          .stats-grid   { grid-template-columns: repeat(2, 1fr) !important; }
          .proj-grid    { grid-template-columns: 1fr !important; }

          .skills-row   { flex-direction: column !important; gap: 8px !important; }
          .skills-label { min-width: unset !important; padding-top: 0 !important; }

          .flex-title   { flex-direction: column !important; align-items: flex-start !important; gap: 3px !important; }

          .contact-pad  { padding: 28px 18px !important; border-radius: 16px !important; }

          .social-wrap  { flex-direction: column !important; }
        }
      `}</style>

      <div className="noise" />
      <div className="grid-bg" />
      <Cursor />
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />

      {/* ── NAV ── */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        height: 64, padding: "0 6vw",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        background: scrollY > 60 ? "rgba(5,5,8,0.9)" : "transparent",
        backdropFilter: scrollY > 60 ? "blur(20px)" : "none",
        WebkitBackdropFilter: scrollY > 60 ? "blur(20px)" : "none",
        borderBottom: scrollY > 60 ? "1px solid rgba(255,255,255,0.06)" : "none",
        transition: "background 0.4s, border-color 0.4s",
      }}>
        <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "1rem", letterSpacing: "-0.5px" }}>
          Varang Pratap Singh<span style={{ color: "#00ff88" }}>.</span>
        </div>
        <div className="desktop-nav">
          {[["About", "about"], ["CP", "cp"], ["Projects", "projects"], ["Exp", "experience"], ["Skills", "skills"], ["Edu", "education"], ["Contact", "contact"]].map(([l, id]) => (
            <a key={id} href={`#${id}`} className="nav-link">{l}</a>
          ))}
        </div>
        {/* div instead of button — avoids iOS Safari cursor:none suppression of tap events */}
        <div className="hamburger" onClick={() => setMenuOpen(true)} role="button" aria-label="Menu">☰</div>
      </nav>

      {/* ── HERO ── */}
      <section id="about" style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", padding: "120px 6vw 80px", position: "relative", zIndex: 2 }}>
        <div className="orbit" style={{ position: "absolute", right: "8vw", top: "50%", transform: "translateY(-50%)", width: 360, height: 360, borderRadius: "50%", border: "1px solid rgba(0,255,136,0.08)", animation: "rotate 40s linear infinite", pointerEvents: "none" }}>
          <div style={{ position: "absolute", top: -6, left: "50%", marginLeft: -6, width: 12, height: 12, borderRadius: "50%", background: "#00ff88", boxShadow: "0 0 20px #00ff88" }} />
        </div>
        <div className="orbit" style={{ position: "absolute", right: "8vw", top: "50%", transform: "translateY(-50%)", width: 260, height: 260, borderRadius: "50%", border: "1px solid rgba(167,139,250,0.1)", animation: "rotate 28s linear infinite reverse", pointerEvents: "none" }}>
          <div style={{ position: "absolute", bottom: -5, left: "50%", marginLeft: -5, width: 10, height: 10, borderRadius: "50%", background: "#a78bfa", boxShadow: "0 0 16px #a78bfa" }} />
        </div>

        <div style={{ maxWidth: 680, animation: "fadeUp 0.9s both" }}>
          <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "0.72rem", color: "#00ff88", letterSpacing: "0.14em", marginBottom: "1.5rem", display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
            <span style={{ width: 32, height: 1, background: "#00ff88", display: "inline-block", flexShrink: 0 }} />
            OPEN TO FULL-TIME ROLES AND OPPORTUNITIES
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#00ff88", animation: "pulse 1.5s infinite", display: "inline-block", flexShrink: 0 }} />
          </div>

          <h1 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "clamp(2.6rem, 13vw, 6rem)", lineHeight: 1.0, letterSpacing: "clamp(-1px,-0.04em,-3px)", marginBottom: "1.5rem" }}>
            <GlitchText text="Varang" />{" "}
            <span style={{ color: "rgba(255,255,255,0.18)" }}>Pratap</span>
            <br /><span>Singh</span>
          </h1>

          <p style={{ fontSize: "clamp(0.88rem,2.5vw,1.05rem)", color: "rgba(255,255,255,0.5)", lineHeight: 1.75, maxWidth: 520, marginBottom: "2.5rem" }}>
            Final-year Bachelor of Technology student in Data Science and Artificial Intelligence at the Indian Institute of Information Technology, Dharwad.
            Full-stack engineer focused on building scalable systems and efficient algorithms.
            Solved over 1500 problems on LeetCode with consistent performance in competitive programming.
          </p>

          <div className="social-wrap" style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            {[
              { label: "GitHub", href: "https://github.com/VarangPratapSingh", color: "#43ff4d" },
              { label: "LeetCode", href: "https://leetcode.com/u/singhpratapvarang/", color: "#ffa116" },
              { label: "LinkedIn", href: "https://www.linkedin.com/in/varangpratapsingh/", color: "#0099ff" },
            ].map(l => (
              <a key={l.label} href={l.href} target="_blank" rel="noreferrer"
                style={{ padding: "10px 22px", border: `1px solid ${l.color}44`, borderRadius: 999, color: l.color, textDecoration: "none", fontSize: "0.8rem", letterSpacing: "0.1em", fontFamily: "'Space Mono',monospace", background: `${l.color}0a`, display: "flex", alignItems: "center", justifyContent: "center", gap: 6, transition: "all 0.25s", WebkitTapHighlightColor: "transparent" }}
                onMouseEnter={e => { e.currentTarget.style.background = `${l.color}22`; e.currentTarget.style.borderColor = l.color; }}
                onMouseLeave={e => { e.currentTarget.style.background = `${l.color}0a`; e.currentTarget.style.borderColor = `${l.color}44`; }}
              >{l.label} ↗</a>
            ))}
          </div>
        </div>

        <div className="scroll-ind" style={{ position: "absolute", bottom: 40, left: "6vw", fontFamily: "'Space Mono',monospace", fontSize: "0.68rem", color: "rgba(255,255,255,0.25)", letterSpacing: "0.15em", display: "flex", alignItems: "center", gap: 10, animation: "fadeUp 1.2s 0.5s both" }}>
          <div style={{ width: 1, height: 40, background: "rgba(255,255,255,0.15)" }} />
          SCROLL
        </div>
      </section>

      {/* ── CP ── */}
      <section id="cp" style={{ padding: "60px 6vw 80px", position: "relative", zIndex: 2, scrollMarginTop: 64 }}>
        <SectionHeader label="// 01 — Profile" title="Competitive Programming" />
        <FadeIn>
          <p style={{ maxWidth: 720, marginBottom: "2rem", color: "rgba(255,255,255,0.5)", fontSize: "0.85rem", lineHeight: 1.6 }}>
            Strong foundation in Data Structures and Algorithms including Dynamic Programming, Graphs, Backtracking, Trees, and Union-Find. Regularly apply optimized approaches in competitive programming and problem solving.
          </p>
        </FadeIn>
        <div className="stats-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))", gap: 16, maxWidth: 900 }}>
          {STATS.map((s, i) => <StatCard key={s.label} {...s} i={i} />)}
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section id="projects" style={{ padding: "60px 6vw 80px", position: "relative", zIndex: 2, scrollMarginTop: 64 }}>
        <SectionHeader label="// 02 — Work" title="Selected Projects" />
        <div className="proj-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))", gap: 20, maxWidth: 1100 }}>
          {PROJECTS.map((p, i) => <ProjectCard key={p.title} p={p} i={i} />)}
        </div>
      </section>

      {/* ── EXPERIENCE ── */}
      <section id="experience" style={{ padding: "60px 6vw 80px", position: "relative", zIndex: 2, scrollMarginTop: 64 }}>
        <SectionHeader label="// 03 — Career" title="Experience" />
        <div style={{ maxWidth: 720 }}>
          {[
            { role: "Front-End Intern", company: "Infokalash", period: "Jan 2025 – Feb 2025", desc: "Developed responsive user interface components using HTML, CSS, Figma, React, and Next.js. Standardized reusable components across multiple screens, improving consistency and reducing development time. Translated wireframes into production-ready layouts with a focus on performance and usability." },
            { role: "Growth Intern / Team Lead", company: "ABPUA (Fact App)", period: "Jun 2023 – Jul 2023", desc: "Led a team of 50+ interns, structuring execution workflows and ensuring alignment across tasks. Designed task pipelines that improved coordination efficiency and delivery consistency. Built HTML/CSS prototypes that defined the application's core layout, navigation flow, and interface standards." },
          ].map((e, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div className="exp-item">
                <div className="flex-title" style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: 4, marginBottom: 6 }}>
                  <div>
                    <span style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: "1rem", color: "#fff" }}>{e.role}</span>
                    <span style={{ color: "#00ff88", marginLeft: 8, fontSize: "0.85rem" }}>@ {e.company}</span>
                  </div>
                  <span style={{ fontFamily: "'Space Mono',monospace", fontSize: "0.68rem", color: "rgba(255,255,255,0.3)" }}>{e.period}</span>
                </div>
                <p style={{ fontSize: "0.87rem", color: "rgba(255,255,255,0.5)", lineHeight: 1.65 }}>{e.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ── SKILLS ── */}
      <section id="skills" style={{ padding: "60px 6vw 80px", position: "relative", zIndex: 2, scrollMarginTop: 64 }}>
        <SectionHeader label="// 04 — Technical Skills" title="Skills" />
        <div style={{ display: "flex", flexDirection: "column", gap: 24, maxWidth: 900 }}>
          {Object.entries(SKILLS).map(([cat, skills], i) => (
            <FadeIn key={cat} delay={i * 0.07}>
              <div className="skills-row" style={{ display: "flex", gap: "2rem", alignItems: "flex-start", flexWrap: "wrap" }}>
                <div className="skills-label" style={{ fontFamily: "'Space Mono',monospace", fontSize: "0.7rem", color: "rgba(255,255,255,0.25)", letterSpacing: "0.12em", textTransform: "uppercase", minWidth: 100, paddingTop: 5 }}>{cat}</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {skills.map(s => <span key={s} className="skill-chip">{s}</span>)}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ── EDUCATION ── */}
      <section id="education" style={{ padding: "60px 6vw 80px", position: "relative", zIndex: 2, scrollMarginTop: 64 }}>
        <SectionHeader label="// 05 — Roots" title="Education" />
        <div style={{ maxWidth: 720 }}>
          {[
            { school: "IIIT Dharwad", degree: "B.Tech in Data Science & AI", period: "2022 – 2026", detail: "CGPA: 7.16 / 10.0 (As Of 7th Semester) · Karnataka, India" },
            { school: "Amity International School", degree: "High School Diploma", period: "2020 – 2022", detail: "Class X: 88.8% · Class XII: 71.4% · Uttar Pradesh" },
          ].map((e, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div className="exp-item">
                <div className="flex-title" style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 4, marginBottom: 4 }}>
                  <span style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: "1rem", color: "#fff" }}>{e.school}</span>
                  <span style={{ fontFamily: "'Space Mono',monospace", fontSize: "0.68rem", color: "rgba(255,255,255,0.3)" }}>{e.period}</span>
                </div>
                <div style={{ fontSize: "0.85rem", color: "#00ff88", marginBottom: 4 }}>{e.degree}</div>
                <div style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.4)" }}>{e.detail}</div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" style={{ padding: "60px 6vw 100px", position: "relative", zIndex: 2, scrollMarginTop: 64 }}>
        <FadeIn>
          <div className="contact-pad" style={{ maxWidth: 700, background: "rgba(0,255,136,0.03)", border: "1px solid rgba(0,255,136,0.12)", borderRadius: 24, padding: "60px 48px", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: -80, right: -80, width: 260, height: 260, borderRadius: "50%", background: "radial-gradient(circle,rgba(0,255,136,0.08),transparent 70%)", pointerEvents: "none" }} />
            <div style={{ fontFamily: "'Space Mono',monospace", fontSize: "0.72rem", color: "#00ff88", letterSpacing: "0.2em", marginBottom: "1rem" }}>// 06 — Connect</div>
            <h2 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: "clamp(1.5rem,5vw,2.4rem)", marginBottom: "1rem", letterSpacing: "-1px" }}>Let's Connect.</h2>
            <p style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.9rem", lineHeight: 1.7, marginBottom: "2rem" }}>
              Open to full-time software engineering roles, internships, and challenging problems. Reach out to connect.
            </p>
            <div style={{ display: "flex", flexDirection: "column" }}>
              {[
                { label: "varangpratapsingh@gmail.com", href: "mailto:varangpratapsingh@gmail.com" },
                { label: "linkedin.com/in/varangpratapsingh", href: "https://www.linkedin.com/in/varangpratapsingh/" },
                { label: "github.com/VarangPratapSingh", href: "https://github.com/VarangPratapSingh" },
              ].map(l => (
                <a key={l.label} href={l.href} target="_blank" rel="noreferrer"
                  style={{ fontFamily: "'Space Mono',monospace", fontSize: "clamp(0.62rem,2.8vw,0.82rem)", color: "rgba(255,255,255,0.6)", textDecoration: "none", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 0", borderBottom: "1px solid rgba(255,255,255,0.06)", transition: "color 0.2s", WebkitTapHighlightColor: "transparent" }}
                  onMouseEnter={e => e.currentTarget.style.color = "#00ff88"}
                  onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.6)"}
                >
                  <span style={{ flex: 1, paddingRight: 10, wordBreak: "break-all" }}>{l.label}</span>
                  <span style={{ flexShrink: 0 }}>↗</span>
                </a>
              ))}
            </div>
            <div style={{ marginTop: 32, width: "80%" }}>
              <img
                src="https://api.qrserver.com/v1/create-qr-code/?size=400x400&data=https://varangpratapsingh.vercel.app/"
                alt="Portfolio QR Code"
                style={{
                  width: "100%",
                  height: "auto",
                  borderRadius: 12,
                  border: "1px solid rgba(0,255,136,0.25)",
                  padding: 8,
                  background: "rgba(255,255,255,0.04)",
                  boxShadow: "0 0 20px rgba(0,255,136,0.25)"
                }}
              />
            </div>
          </div>
        </FadeIn>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ padding: "24px 6vw", borderTop: "1px solid rgba(255,255,255,0.05)", position: "relative", zIndex: 2 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
          <span style={{ fontFamily: "'Space Mono',monospace", fontSize: "0.7rem", color: "rgba(255,255,255,0.2)" }}>© 2026 Varang Pratap Singh</span>
          <span style={{ fontFamily: "'Space Mono',monospace", fontSize: "0.7rem", color: "rgba(255,255,255,0.2)" }}>IIIT Dharwad · 2026</span>
        </div>
      </footer>
    </>
  );
}