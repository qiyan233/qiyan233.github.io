"use client";
import { useState, useEffect, useRef } from "react";
import { ChevronDown, ArrowUpRight } from "lucide-react";
import Nav from "../../components/Nav";
import { T, ACCENT, BG, DARK } from "../../data/portfolio";
import { Bot, Database, Wifi } from "lucide-react";

const iconMap = { bot: Bot, database: Database, wifi: Wifi };

function useInView(t = 0.08) {
  const ref = useRef(null);
  const [v, setV] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const o = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setV(true);
      },
      { threshold: t },
    );
    o.observe(ref.current);
    return () => o.disconnect();
  }, []);
  return [ref, v];
}

function useCounter(to, active, ms = 1100) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!active) return;
    const s = performance.now();
    const f = (now) => {
      const p = Math.min((now - s) / ms, 1);
      setV(Math.round((1 - Math.pow(1 - p, 3)) * to));
      if (p < 1) requestAnimationFrame(f);
    };
    requestAnimationFrame(f);
  }, [active, to, ms]);
  return v;
}

function ProgressRing({ pct, color, active }) {
  const val = useCounter(pct, active);
  const r = 26,
    circ = 2 * Math.PI * r;
  const offset = circ - (val / 100) * circ;
  return (
    <div
      style={{
        position: "relative",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      <svg width="64" height="64" style={{ transform: "rotate(-90deg)" }}>
        <circle
          cx="32"
          cy="32"
          r={r}
          stroke="rgba(255,255,255,0.1)"
          strokeWidth="4"
          fill="none"
        />
        <circle
          cx="32"
          cy="32"
          r={r}
          stroke={color}
          strokeWidth="4"
          fill="none"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{
            transition: "stroke-dashoffset .08s linear",
            filter: `drop-shadow(0 0 6px ${color}80)`,
          }}
        />
      </svg>
      <div
        style={{
          position: "absolute",
          fontWeight: 900,
          fontSize: 12,
          color: "#fff",
        }}
      >
        {val}%
      </div>
    </div>
  );
}

function ProjectCard({ p, t, idx }) {
  const [ref, vis] = useInView();
  const [open, setOpen] = useState(false);
  const [hov, setHov] = useState(false);
  const Icon = iconMap[p.icon];
  return (
    <div
      ref={ref}
      style={{
        opacity: vis ? 1 : 0,
        transform: vis ? "none" : "translateY(48px)",
        transition: `opacity .75s cubic-bezier(.16,1,.3,1) ${idx * 130}ms,transform .75s cubic-bezier(.16,1,.3,1) ${idx * 130}ms`,
      }}
    >
      <div
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
        style={{
          background: hov ? "#111" : "#fff",
          borderRadius: 24,
          padding: "36px 36px 30px",
          border: `1.5px solid ${hov ? "transparent" : "rgba(0,0,0,0.08)"}`,
          boxShadow: hov
            ? "0 32px 80px rgba(0,0,0,0.18)"
            : "0 2px 18px rgba(0,0,0,0.05)",
          transition: "all .45s cubic-bezier(.16,1,.3,1)",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: 20,
            marginBottom: 22,
          }}
        >
          <div style={{ flex: 1, minWidth: 0 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginBottom: 10,
              }}
            >
              <span
                style={{
                  fontSize: 13,
                  fontWeight: 900,
                  letterSpacing: "0.12em",
                  color: hov ? ACCENT : "rgba(0,0,0,0.2)",
                  transition: "color .4s",
                }}
              >
                {p.num}
              </span>
              <div
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 11,
                  background: hov ? p.color + "25" : "rgba(0,0,0,0.05)",
                  border: `1.5px solid ${hov ? p.color + "40" : "rgba(0,0,0,0.08)"}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "all .4s",
                }}
              >
                <Icon
                  size={18}
                  color={hov ? p.color : "#666"}
                  style={{ transition: "color .4s" }}
                />
              </div>
              {p.sub && (
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 800,
                    padding: "3px 10px",
                    borderRadius: 99,
                    background: hov ? p.color + "22" : "rgba(0,0,0,0.05)",
                    color: hov ? p.color : "rgba(0,0,0,0.35)",
                    border: `1px solid ${hov ? p.color + "44" : "rgba(0,0,0,0.08)"}`,
                    transition: "all .4s",
                  }}
                >
                  {p.sub}
                </span>
              )}
            </div>
            <h3
              style={{
                fontSize: 22,
                fontWeight: 900,
                letterSpacing: "-0.03em",
                lineHeight: 1.2,
                color: hov ? "#fff" : "#111",
                transition: "color .4s",
                marginBottom: 6,
              }}
            >
              {p.title}
            </h3>
            <p
              style={{
                fontSize: 13,
                color: hov ? "rgba(255,255,255,0.35)" : "rgba(0,0,0,0.28)",
                transition: "color .4s",
              }}
            >
              {p.period}
            </p>
          </div>
          <ProgressRing pct={p.progress} color={p.color} active={vis} />
        </div>

        {/* Overview */}
        <p
          style={{
            fontSize: 14,
            lineHeight: 1.72,
            color: hov ? "rgba(255,255,255,0.55)" : "rgba(0,0,0,0.5)",
            transition: "color .4s",
            marginBottom: 20,
          }}
        >
          {p.overview}
        </p>

        {/* Tags */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 6,
            marginBottom: 22,
          }}
        >
          {p.tags.map((tag) => (
            <span
              key={tag}
              style={{
                fontSize: 11,
                fontWeight: 700,
                padding: "4px 11px",
                borderRadius: 99,
                border: `1.5px solid ${hov ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.1)"}`,
                color: hov ? "rgba(255,255,255,0.55)" : "rgba(0,0,0,0.42)",
                transition: "all .4s",
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Points */}
        <ul
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 8,
            marginBottom: 14,
          }}
        >
          {(open ? p.points : p.points.slice(0, 3)).map((pt, i) => (
            <li
              key={i}
              style={{
                display: "flex",
                gap: 10,
                fontSize: 14,
                lineHeight: 1.65,
                color: hov ? "rgba(255,255,255,0.6)" : "rgba(0,0,0,0.55)",
                transition: "color .4s",
              }}
            >
              <span
                style={{
                  color: hov ? p.color : "#ccc",
                  flexShrink: 0,
                  fontWeight: 900,
                  fontSize: 12,
                  marginTop: 3,
                }}
              >
                ▸
              </span>
              {pt}
            </li>
          ))}
        </ul>
        {p.points.length > 3 && (
          <button
            onClick={() => setOpen(!open)}
            style={{
              fontSize: 12,
              fontWeight: 800,
              color: hov ? ACCENT : "#888",
              background: "none",
              border: "none",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 3,
              padding: 0,
              marginBottom: 18,
              transition: "color .4s",
            }}
          >
            {open
              ? lang === "zh"
                ? "收起"
                : "Collapse"
              : `+${p.points.length - 3} more`}
            <ChevronDown
              size={13}
              style={{
                transform: open ? "rotate(180deg)" : "none",
                transition: "transform .3s",
              }}
            />
          </button>
        )}

        {/* Result */}
        <div
          style={{
            padding: "13px 16px",
            borderRadius: 12,
            background: hov ? p.color + "15" : "rgba(0,0,0,0.035)",
            border: `1.5px solid ${hov ? p.color + "35" : "rgba(0,0,0,0.07)"}`,
            transition: "all .4s",
            display: "flex",
            gap: 10,
            alignItems: "flex-start",
          }}
        >
          <span
            style={{
              fontSize: 11,
              fontWeight: 900,
              color: hov ? p.color : "#aaa",
              flexShrink: 0,
              letterSpacing: "0.05em",
              transition: "color .4s",
              textTransform: "uppercase",
            }}
          >
            {t.resultLabel}
          </span>
          <span
            style={{
              fontSize: 13.5,
              color: hov ? "rgba(255,255,255,0.72)" : "rgba(0,0,0,0.52)",
              lineHeight: 1.6,
              transition: "color .4s",
            }}
          >
            {p.result}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [lang, setLang] = useState("zh");
  const [fade, setFade] = useState(true);
  const [cursor, setCursor] = useState({ x: -300, y: -300 });
  const [mounted, setMounted] = useState(false);
  const t = T[lang];

  useEffect(() => {
    setMounted(true);
    const mv = (e) => setCursor({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", mv);
    return () => window.removeEventListener("mousemove", mv);
  }, []);

  return (
    <div
      style={{
        background: BG,
        minHeight: "100vh",
        fontFamily: "'Inter',system-ui,sans-serif",
        WebkitFontSmoothing: "antialiased",
      }}
    >
      {mounted && (
        <div
          aria-hidden
          style={{
            position: "fixed",
            zIndex: 9999,
            pointerEvents: "none",
            left: cursor.x,
            top: cursor.y,
            width: 10,
            height: 10,
            borderRadius: "50%",
            background: DARK,
            transform: "translate(-50%,-50%)",
            mixBlendMode: "multiply",
          }}
        />
      )}
      <Nav t={t} lang={lang} setLang={setLang} fade={fade} setFade={setFade} />
      <div style={{ opacity: fade ? 1 : 0, transition: "opacity .22s ease" }}>
        {/* Hero */}
        <div
          style={{
            padding: "140px 48px 60px",
            maxWidth: 1200,
            margin: "0 auto",
          }}
        >
          <div
            className="ph1"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: DARK,
              borderRadius: 99,
              padding: "5px 14px",
              marginBottom: 28,
            }}
          >
            <span style={{ fontSize: 16 }}>🚀</span>
            <span
              style={{
                color: ACCENT,
                fontSize: 11,
                fontWeight: 800,
                letterSpacing: "0.06em",
              }}
            >
              PROJECTS
            </span>
          </div>
          <h1
            className="ph2"
            style={{
              fontSize: "clamp(44px,7vw,96px)",
              fontWeight: 900,
              letterSpacing: "-0.04em",
              color: DARK,
              lineHeight: 1.0,
              marginBottom: 20,
            }}
          >
            {t.projectsHero}
          </h1>
          <p
            className="ph3"
            style={{
              fontSize: 17,
              color: "rgba(0,0,0,0.44)",
              lineHeight: 1.75,
              maxWidth: 560,
              marginBottom: 12,
            }}
          >
            {t.projectsDesc}
          </p>

          {/* Project links row */}
          <div
            className="ph3"
            style={{
              display: "flex",
              gap: 10,
              flexWrap: "wrap",
              marginTop: 28,
            }}
          >
            {t.projects.map((p, i) => (
              <button
                key={i}
                onClick={() => {
                  const el = document.getElementById(`proj-${i}`);
                  el?.scrollIntoView({ behavior: "smooth", block: "center" });
                }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  background: "#fff",
                  border: "1.5px solid rgba(0,0,0,0.08)",
                  borderRadius: 99,
                  padding: "7px 16px",
                  fontSize: 13,
                  fontWeight: 700,
                  color: DARK,
                  cursor: "pointer",
                  transition: "all .25s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = DARK;
                  e.currentTarget.style.color = ACCENT;
                  e.currentTarget.style.borderColor = "transparent";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "#fff";
                  e.currentTarget.style.color = DARK;
                  e.currentTarget.style.borderColor = "rgba(0,0,0,0.08)";
                }}
              >
                <span style={{ fontWeight: 900, fontSize: 11, opacity: 0.5 }}>
                  {p.num}
                </span>{" "}
                {p.title.split(" ").slice(0, 3).join(" ")}…
              </button>
            ))}
          </div>
        </div>

        {/* Cards */}
        <div
          style={{ maxWidth: 1200, margin: "0 auto", padding: "0 48px 120px" }}
        >
          <div
            style={{
              height: 1,
              background: "rgba(0,0,0,0.08)",
              marginBottom: 60,
            }}
          />
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {t.projects.map((p, i) => (
              <div key={i} id={`proj-${i}`}>
                <ProjectCard p={p} t={t} idx={i} />
              </div>
            ))}
          </div>

          {/* Bottom nav */}
          <div
            style={{
              marginTop: 60,
              display: "flex",
              gap: 12,
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <a
              href="/skills"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                background: "#fff",
                border: "1.5px solid rgba(0,0,0,0.08)",
                borderRadius: 12,
                padding: "11px 20px",
                fontSize: 13,
                fontWeight: 800,
                color: DARK,
                textDecoration: "none",
                transition: "all .25s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = DARK;
                e.currentTarget.style.color = ACCENT;
                e.currentTarget.style.borderColor = "transparent";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "#fff";
                e.currentTarget.style.color = DARK;
                e.currentTarget.style.borderColor = "rgba(0,0,0,0.08)";
              }}
            >
              ← {lang === "zh" ? "技术技能" : "Skills"}
            </a>
            <a
              href="/experience"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                background: DARK,
                color: ACCENT,
                border: "none",
                borderRadius: 12,
                padding: "11px 20px",
                fontSize: 13,
                fontWeight: 800,
                textDecoration: "none",
                transition: "all .25s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = ACCENT;
                e.currentTarget.style.color = DARK;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = DARK;
                e.currentTarget.style.color = ACCENT;
              }}
            >
              {lang === "zh" ? "经历 →" : "Experience →"}{" "}
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>

        <footer
          style={{
            borderTop: "1px solid rgba(0,0,0,0.07)",
            padding: "24px 48px",
          }}
        >
          <div
            style={{
              maxWidth: 1200,
              margin: "0 auto",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 12,
            }}
          >
            <span style={{ fontWeight: 900, color: DARK, fontSize: 13 }}>
              {t.name}
            </span>
            <span
              style={{
                color: "rgba(0,0,0,0.28)",
                fontSize: 12,
                fontWeight: 600,
              }}
            >
              {t.footerNote}
            </span>
            <span style={{ color: "rgba(0,0,0,0.22)", fontSize: 12 }}>
              © 2026
            </span>
          </div>
        </footer>
      </div>
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}body{cursor:none;background:${BG}}a,button{cursor:none}
        ::selection{background:${ACCENT};color:${DARK}}
        @keyframes pu{from{opacity:0;transform:translateY(26px)}to{opacity:1;transform:none}}
        .ph1{animation:pu .7s cubic-bezier(.16,1,.3,1) .05s both}.ph2{animation:pu .7s cubic-bezier(.16,1,.3,1) .18s both}.ph3{animation:pu .7s cubic-bezier(.16,1,.3,1) .32s both}
        ::-webkit-scrollbar{width:5px}::-webkit-scrollbar-track{background:${BG}}::-webkit-scrollbar-thumb{background:rgba(0,0,0,0.14);border-radius:3px}
      `}</style>
    </div>
  );
}
