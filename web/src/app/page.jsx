"use client";
import { useState, useEffect, useRef } from "react";
import {
  Mail,
  Github,
  ArrowRight,
  ArrowUpRight,
  GraduationCap,
  MapPin,
  ChevronDown,
  Sparkles,
} from "lucide-react";
import Nav from "../components/Nav";
import { T, ACCENT, BG, DARK } from "../data/portfolio";

function useMouseParallax(s = 0.01) {
  const [p, setP] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const h = (e) =>
      setP({
        x: (e.clientX / window.innerWidth - 0.5) * s * 100,
        y: (e.clientY / window.innerHeight - 0.5) * s * 100,
      });
    window.addEventListener("mousemove", h);
    return () => window.removeEventListener("mousemove", h);
  }, [s]);
  return p;
}

function CardInner({ item }) {
  const [hov, setHov] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current?.parentElement?.parentElement;
    if (!el) return;
    const on = () => setHov(true),
      off = () => setHov(false);
    el.addEventListener("mouseenter", on);
    el.addEventListener("mouseleave", off);
    return () => {
      el.removeEventListener("mouseenter", on);
      el.removeEventListener("mouseleave", off);
    };
  }, []);
  return (
    <div ref={ref}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          marginBottom: 12,
        }}
      >
        <span style={{ fontSize: 30 }}>{item.emoji}</span>
        <ArrowUpRight
          size={16}
          color={hov ? ACCENT : "rgba(0,0,0,0.2)"}
          style={{ transition: "color .3s" }}
        />
      </div>
      <div
        style={{
          fontWeight: 900,
          fontSize: 19,
          color: hov ? "#fff" : DARK,
          letterSpacing: "-0.025em",
          marginBottom: 6,
          transition: "color .3s",
        }}
      >
        {item.label}
      </div>
      <div
        style={{
          fontSize: 13,
          color: hov ? "rgba(255,255,255,0.4)" : "rgba(0,0,0,0.38)",
          fontWeight: 600,
          transition: "color .3s",
        }}
      >
        {item.desc}
      </div>
    </div>
  );
}

export default function Home() {
  const [lang, setLang] = useState("zh");
  const [fade, setFade] = useState(true);
  const [cursor, setCursor] = useState({ x: -300, y: -300 });
  const [curHov, setCurHov] = useState(false);
  const [mounted, setMounted] = useState(false);
  const parallax = useMouseParallax();
  const t = T[lang];

  useEffect(() => {
    setMounted(true);
    const mv = (e) => setCursor({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", mv);
    return () => window.removeEventListener("mousemove", mv);
  }, []);

  const cards = [
    {
      href: "/skills",
      emoji: "⚡",
      label: t.navLinks[1].label,
      desc:
        lang === "zh"
          ? "6 大技术方向，覆盖 AI 到嵌入式"
          : "6 domains: AI to embedded systems",
    },
    {
      href: "/projects",
      emoji: "🚀",
      label: t.navLinks[2].label,
      desc:
        lang === "zh"
          ? "3 个独立落地的核心项目"
          : "3 independently deployed projects",
    },
    {
      href: "/experience",
      emoji: "🏆",
      label: t.navLinks[3].label,
      desc:
        lang === "zh" ? "实习 · 社团 · 荣誉证书" : "Internship · Club · Awards",
    },
    {
      href: "/contact",
      emoji: "✉️",
      label: t.navLinks[4].label,
      desc: lang === "zh" ? "期待一起构建智能产品" : "Let's build together",
    },
  ];

  return (
    <div
      style={{
        background: BG,
        minHeight: "100vh",
        fontFamily: "'Inter',system-ui,sans-serif",
        WebkitFontSmoothing: "antialiased",
        overflowX: "hidden",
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
            width: curHov ? 54 : 10,
            height: curHov ? 54 : 10,
            borderRadius: "50%",
            background: curHov ? "transparent" : DARK,
            border: curHov ? `1.5px solid ${DARK}` : "none",
            transform: "translate(-50%,-50%)",
            transition:
              "width .3s cubic-bezier(.16,1,.3,1),height .3s cubic-bezier(.16,1,.3,1),background .3s",
            mixBlendMode: "multiply",
          }}
        />
      )}

      <Nav t={t} lang={lang} setLang={setLang} fade={fade} setFade={setFade} />

      <div style={{ opacity: fade ? 1 : 0, transition: "opacity .22s ease" }}>
        {/* HERO */}
        <section
          style={{
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            padding: "120px 48px 80px",
            maxWidth: 1200,
            margin: "0 auto",
            position: "relative",
          }}
        >
          <div
            aria-hidden
            style={{
              position: "absolute",
              top: 100,
              right: 0,
              width: 400,
              height: 400,
              borderRadius: "50%",
              background: ACCENT,
              opacity: 0.13,
              filter: "blur(80px)",
              pointerEvents: "none",
              transform: `translate(${parallax.x}px,${parallax.y}px)`,
              transition: "transform .12s linear",
            }}
          />
          <div
            aria-hidden
            style={{
              position: "absolute",
              bottom: 100,
              right: 180,
              width: 180,
              height: 180,
              borderRadius: "50%",
              border: "50px solid rgba(0,0,0,0.04)",
              pointerEvents: "none",
            }}
          />

          <div style={{ flex: 1 }}>
            <div
              className="h1"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: DARK,
                borderRadius: 99,
                padding: "7px 16px",
                marginBottom: 38,
              }}
            >
              <span
                className="pgdot"
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  background: "#4ade80",
                  display: "block",
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  color: ACCENT,
                  fontSize: 12,
                  fontWeight: 800,
                  letterSpacing: "0.05em",
                }}
              >
                {t.status}
              </span>
              <span
                style={{
                  color: "rgba(255,255,255,0.28)",
                  fontSize: 11,
                  fontWeight: 500,
                }}
              >
                · {t.tagline}
              </span>
            </div>

            <h1
              className="h2"
              style={{
                fontWeight: 900,
                lineHeight: 1.0,
                letterSpacing: "-0.045em",
                marginBottom: 32,
                color: DARK,
              }}
            >
              <div style={{ fontSize: "clamp(54px,9vw,124px)" }}>
                {t.heroLine1}
              </div>
              <div
                style={{
                  fontSize: "clamp(54px,9vw,124px)",
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  flexWrap: "wrap",
                }}
              >
                {t.heroLine2}
                <span
                  style={{
                    width: "clamp(50px,7vw,90px)",
                    height: "clamp(50px,7vw,90px)",
                    borderRadius: "50%",
                    background: ACCENT,
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Sparkles size={26} color={DARK} />
                </span>
              </div>
              <div style={{ fontSize: "clamp(54px,9vw,124px)" }}>
                {t.heroLine3}
              </div>
            </h1>

            <div className="h3" style={{ maxWidth: 640 }}>
              <p
                style={{
                  fontSize: 17,
                  lineHeight: 1.8,
                  color: "rgba(0,0,0,0.46)",
                  marginBottom: 24,
                }}
              >
                {t.heroDesc}
              </p>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 8,
                  marginBottom: 24,
                }}
              >
                {[
                  { Icon: GraduationCap, text: t.school },
                  { Icon: MapPin, text: t.location },
                ].map(({ Icon, text }) => (
                  <span
                    key={text}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                      background: "rgba(0,0,0,0.06)",
                      padding: "6px 14px",
                      borderRadius: 99,
                      fontSize: 12,
                      color: "rgba(0,0,0,0.48)",
                      fontWeight: 600,
                    }}
                  >
                    <Icon size={12} color={DARK} />
                    {text}
                  </span>
                ))}
              </div>
              <div
                style={{
                  padding: "13px 18px",
                  background: DARK,
                  borderRadius: 14,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 12,
                  flexWrap: "wrap",
                  marginBottom: 30,
                }}
              >
                <span
                  style={{
                    color: "rgba(255,255,255,0.3)",
                    fontSize: 10,
                    fontWeight: 800,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                  }}
                >
                  {t.jobIntentLabel}
                </span>
                <span style={{ color: ACCENT, fontSize: 13, fontWeight: 800 }}>
                  {t.jobIntent}
                </span>
              </div>
              <div
                className="h4"
                style={{ display: "flex", gap: 12, flexWrap: "wrap" }}
              >
                <a
                  href="/contact"
                  onMouseEnter={() => setCurHov(true)}
                  onMouseLeave={() => setCurHov(false)}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    background: DARK,
                    color: "#fff",
                    borderRadius: 13,
                    padding: "13px 26px",
                    fontSize: 14,
                    fontWeight: 800,
                    textDecoration: "none",
                    transition: "all .28s",
                  }}
                  onMouseEnterCapture={(e) => {
                    e.currentTarget.style.background = ACCENT;
                    e.currentTarget.style.color = DARK;
                  }}
                  onMouseLeaveCapture={(e) => {
                    e.currentTarget.style.background = DARK;
                    e.currentTarget.style.color = "#fff";
                  }}
                >
                  <Mail size={15} />
                  {t.contactBtn} <ArrowRight size={15} />
                </a>
                <a
                  href="/projects"
                  onMouseEnter={() => setCurHov(true)}
                  onMouseLeave={() => setCurHov(false)}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    background: "rgba(0,0,0,0.07)",
                    color: DARK,
                    border: "1.5px solid rgba(0,0,0,0.1)",
                    borderRadius: 13,
                    padding: "13px 22px",
                    fontSize: 14,
                    fontWeight: 800,
                    textDecoration: "none",
                    transition: "all .28s",
                  }}
                  onMouseEnterCapture={(e) => {
                    e.currentTarget.style.background = "#fff";
                    e.currentTarget.style.boxShadow =
                      "0 8px 28px rgba(0,0,0,0.09)";
                  }}
                  onMouseLeaveCapture={(e) => {
                    e.currentTarget.style.background = "rgba(0,0,0,0.07)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  {t.viewProjects} <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </div>

          <div
            aria-hidden
            className="hidden lg:block"
            style={{
              position: "absolute",
              right: 48,
              top: "50%",
              transform: "translateY(-50%)",
              textAlign: "right",
              lineHeight: 2.4,
            }}
          >
            {[
              "Python",
              "FastAPI",
              "LangChain",
              "Agent",
              "RAG",
              "Docker",
              "MQTT",
            ].map((w, i) => (
              <div
                key={w}
                className="h1"
                style={{
                  animationDelay: `${i * 80 + 700}ms`,
                  fontSize: 11,
                  fontWeight: 700,
                  color: "rgba(0,0,0,0.1)",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                }}
              >
                {w}
              </div>
            ))}
          </div>

          <div
            className="h4"
            style={{
              position: "absolute",
              bottom: 36,
              left: 48,
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <span className="bnc">
              <ChevronDown size={17} color="rgba(0,0,0,0.22)" />
            </span>
            <span
              style={{
                fontSize: 10,
                color: "rgba(0,0,0,0.22)",
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
              }}
            >
              {t.scrollHint}
            </span>
          </div>
        </section>

        {/* Quick nav cards */}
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
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill,minmax(230px,1fr))",
              gap: 12,
            }}
          >
            {cards.map((item, i) => (
              <a
                key={item.href}
                href={item.href}
                style={{ textDecoration: "none" }}
              >
                <div
                  style={{
                    background: "#fff",
                    borderRadius: 20,
                    padding: "26px 24px",
                    border: "1.5px solid rgba(0,0,0,0.07)",
                    transition: "all .35s cubic-bezier(.16,1,.3,1)",
                    animation: `fu .65s cubic-bezier(.16,1,.3,1) ${i * 90 + 100}ms both`,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = DARK;
                    e.currentTarget.style.transform = "translateY(-5px)";
                    e.currentTarget.style.boxShadow =
                      "0 24px 60px rgba(0,0,0,0.15)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "#fff";
                    e.currentTarget.style.transform = "none";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  <CardInner item={item} />
                </div>
              </a>
            ))}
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
        ::-webkit-scrollbar{width:5px}::-webkit-scrollbar-track{background:${BG}}::-webkit-scrollbar-thumb{background:rgba(0,0,0,0.14);border-radius:3px}
        @keyframes hu{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:none}}
        .h1{animation:hu .72s cubic-bezier(.16,1,.3,1) .06s both}.h2{animation:hu .72s cubic-bezier(.16,1,.3,1) .2s both}
        .h3{animation:hu .72s cubic-bezier(.16,1,.3,1) .36s both}.h4{animation:hu .72s cubic-bezier(.16,1,.3,1) .52s both}
        @keyframes fu{from{opacity:0;transform:translateY(26px)}to{opacity:1;transform:none}}
        @keyframes bnc{0%,100%{transform:translateY(0)}50%{transform:translateY(7px)}}.bnc{display:inline-block;animation:bnc 1.7s ease-in-out infinite}
        @keyframes pg{0%,100%{box-shadow:0 0 0 0 rgba(74,222,128,.5)}70%{box-shadow:0 0 0 7px rgba(74,222,128,0)}}.pgdot{animation:pg 2s ease-in-out infinite}
      `}</style>
    </div>
  );
}
