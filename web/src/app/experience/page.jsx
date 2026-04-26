"use client";
import { useState, useEffect, useRef } from "react";
import {
  Briefcase,
  BookOpen,
  Trophy,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import Nav from "../../components/Nav";
import { T, ACCENT, BG, DARK } from "../../data/portfolio";

function useInView(t = 0.1) {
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

function Reveal({ children, delay = 0, style = {} }) {
  const [ref, v] = useInView();
  return (
    <div
      ref={ref}
      style={{
        opacity: v ? 1 : 0,
        transform: v ? "none" : "translateY(32px)",
        transition: `opacity .75s cubic-bezier(.16,1,.3,1) ${delay}ms,transform .75s cubic-bezier(.16,1,.3,1) ${delay}ms`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function ExpCard({ ex, idx }) {
  const [hov, setHov] = useState(false);
  const [ref, v] = useInView(0.08);
  const isWork = ex.type === "work";
  return (
    <div
      ref={ref}
      style={{
        opacity: v ? 1 : 0,
        transform: v ? "none" : "translateY(36px)",
        transition: `opacity .7s cubic-bezier(.16,1,.3,1) ${idx * 120}ms,transform .7s cubic-bezier(.16,1,.3,1) ${idx * 120}ms`,
      }}
    >
      <div
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
        style={{
          background: hov ? DARK : "#fff",
          border: `1.5px solid ${hov ? "transparent" : "rgba(0,0,0,0.08)"}`,
          borderRadius: 22,
          padding: "30px 30px 26px",
          transition: "all .4s cubic-bezier(.16,1,.3,1)",
          boxShadow: hov
            ? "0 24px 60px rgba(0,0,0,0.15)"
            : "0 2px 14px rgba(0,0,0,0.04)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: 16,
            marginBottom: 18,
          }}
        >
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 9,
                marginBottom: 8,
              }}
            >
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 11,
                  background: isWork
                    ? hov
                      ? ACCENT + "22"
                      : "#111"
                    : hov
                      ? "rgba(255,255,255,0.12)"
                      : "rgba(0,0,0,0.07)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "all .4s",
                }}
              >
                {isWork ? (
                  <Briefcase size={16} color={hov ? ACCENT : ACCENT} />
                ) : (
                  <BookOpen size={16} color={hov ? "#fff" : "#555"} />
                )}
              </div>
              <div>
                <h3
                  style={{
                    fontSize: 16,
                    fontWeight: 900,
                    color: hov ? "#fff" : DARK,
                    letterSpacing: "-0.02em",
                    transition: "color .4s",
                  }}
                >
                  {ex.role}
                </h3>
                <p
                  style={{
                    fontSize: 13,
                    fontWeight: 700,
                    color: hov
                      ? isWork
                        ? ACCENT
                        : "rgba(255,255,255,0.5)"
                      : isWork
                        ? "#555"
                        : "rgba(0,0,0,0.4)",
                    transition: "color .4s",
                    marginTop: 1,
                  }}
                >
                  {ex.company}
                </p>
              </div>
            </div>
          </div>
          <span
            style={{
              fontSize: 11,
              fontWeight: 700,
              background: hov ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.05)",
              padding: "5px 10px",
              borderRadius: 8,
              color: hov ? "rgba(255,255,255,0.4)" : "rgba(0,0,0,0.35)",
              whiteSpace: "nowrap",
              flexShrink: 0,
              transition: "all .4s",
            }}
          >
            {ex.period}
          </span>
        </div>
        <ul style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {ex.points.map((pt, i) => (
            <li
              key={i}
              style={{
                display: "flex",
                gap: 9,
                fontSize: 13.5,
                lineHeight: 1.65,
                color: hov ? "rgba(255,255,255,0.58)" : "rgba(0,0,0,0.52)",
                transition: "color .4s",
              }}
            >
              <span
                style={{
                  color: hov ? ACCENT : "#ccc",
                  flexShrink: 0,
                  fontWeight: 900,
                  fontSize: 12,
                  marginTop: 3,
                }}
              >
                —
              </span>
              {pt}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function Experience() {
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
            className="eh1"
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
            <span style={{ fontSize: 16 }}>🏆</span>
            <span
              style={{
                color: ACCENT,
                fontSize: 11,
                fontWeight: 800,
                letterSpacing: "0.06em",
              }}
            >
              EXPERIENCE
            </span>
          </div>
          <h1
            className="eh2"
            style={{
              fontSize: "clamp(44px,7vw,96px)",
              fontWeight: 900,
              letterSpacing: "-0.04em",
              color: DARK,
              lineHeight: 1.0,
              marginBottom: 20,
            }}
          >
            {t.expHero}
          </h1>
          <p
            className="eh3"
            style={{
              fontSize: 17,
              color: "rgba(0,0,0,0.44)",
              lineHeight: 1.75,
              maxWidth: 520,
            }}
          >
            {t.expDesc}
          </p>
        </div>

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

          {/* Work Experience */}
          <section style={{ marginBottom: 72 }}>
            <Reveal>
              <h2
                style={{
                  fontSize: "clamp(26px,3.5vw,40px)",
                  fontWeight: 900,
                  color: DARK,
                  letterSpacing: "-0.03em",
                  marginBottom: 32,
                }}
              >
                {t.expLabel}
              </h2>
            </Reveal>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill,minmax(320px,1fr))",
                gap: 14,
              }}
            >
              {t.experience.map((ex, i) => (
                <ExpCard key={i} ex={ex} idx={i} />
              ))}
            </div>
          </section>

          {/* Awards */}
          <section style={{ marginBottom: 72 }}>
            <Reveal>
              <h2
                style={{
                  fontSize: "clamp(26px,3.5vw,40px)",
                  fontWeight: 900,
                  color: DARK,
                  letterSpacing: "-0.03em",
                  marginBottom: 32,
                }}
              >
                {t.awardsLabel}
              </h2>
            </Reveal>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))",
                gap: 12,
              }}
            >
              {t.awards.map((a, i) => (
                <Reveal key={i} delay={i * 80}>
                  <div
                    style={{
                      background: a.type === "prize" ? DARK : "#fff",
                      border: `1.5px solid ${a.type === "prize" ? "transparent" : "rgba(0,0,0,0.08)"}`,
                      borderRadius: 18,
                      padding: "22px 22px 20px",
                      display: "flex",
                      gap: 12,
                      alignItems: "flex-start",
                      transition: "all .35s",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "translateY(-3px)";
                      e.currentTarget.style.boxShadow =
                        "0 16px 40px rgba(0,0,0,0.12)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "none";
                      e.currentTarget.style.boxShadow = "none";
                    }}
                  >
                    <span style={{ fontSize: 20, flexShrink: 0 }}>
                      {a.type === "prize" ? "★" : "📜"}
                    </span>
                    <span
                      style={{
                        fontSize: 14,
                        fontWeight: 700,
                        color: a.type === "prize" ? ACCENT : DARK,
                        lineHeight: 1.5,
                      }}
                    >
                      {a.text}
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>

          {/* About Me */}
          <section style={{ marginBottom: 72 }}>
            <Reveal>
              <h2
                style={{
                  fontSize: "clamp(26px,3.5vw,40px)",
                  fontWeight: 900,
                  color: DARK,
                  letterSpacing: "-0.03em",
                  marginBottom: 32,
                }}
              >
                {t.selfLabel}
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <div
                style={{
                  background: ACCENT + "22",
                  border: `1.5px solid ${ACCENT}50`,
                  borderRadius: 22,
                  padding: "36px 36px 30px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    marginBottom: 24,
                  }}
                >
                  <Sparkles size={18} color={DARK} />
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 800,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      color: "rgba(0,0,0,0.35)",
                    }}
                  >
                    {t.selfLabel}
                  </span>
                </div>
                <div
                  style={{ display: "flex", flexDirection: "column", gap: 16 }}
                >
                  {t.self.map((s, i) => (
                    <div
                      key={i}
                      style={{
                        display: "flex",
                        gap: 14,
                        alignItems: "flex-start",
                      }}
                    >
                      <div
                        style={{
                          width: 28,
                          height: 28,
                          borderRadius: 99,
                          background: DARK,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                          marginTop: 1,
                        }}
                      >
                        <span
                          style={{
                            color: ACCENT,
                            fontWeight: 900,
                            fontSize: 12,
                          }}
                        >
                          {i + 1}
                        </span>
                      </div>
                      <p
                        style={{
                          fontSize: 15,
                          lineHeight: 1.72,
                          color: "rgba(0,0,0,0.65)",
                          fontWeight: 500,
                          marginTop: 3,
                        }}
                      >
                        {s}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </section>

          {/* Bottom CTA */}
          <Reveal>
            <div
              style={{
                background: DARK,
                borderRadius: 22,
                padding: "40px 40px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: 20,
              }}
            >
              <div>
                <h3
                  style={{
                    fontSize: 22,
                    fontWeight: 900,
                    color: "#fff",
                    letterSpacing: "-0.03em",
                    marginBottom: 6,
                  }}
                >
                  {lang === "zh" ? "想进一步了解我？" : "Want to connect?"}
                </h3>
                <p style={{ fontSize: 14, color: "rgba(255,255,255,0.4)" }}>
                  {lang === "zh"
                    ? "发送消息，期待与你交流。"
                    : "Send a message, I'd love to chat."}
                </p>
              </div>
              <a
                href="/contact"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  background: ACCENT,
                  color: DARK,
                  borderRadius: 12,
                  padding: "12px 24px",
                  fontSize: 14,
                  fontWeight: 900,
                  textDecoration: "none",
                  flexShrink: 0,
                  transition: "all .25s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform =
                    "translateY(-2px) scale(1.04)";
                  e.currentTarget.style.boxShadow = `0 0 30px ${ACCENT}60`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "none";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                {lang === "zh" ? "联系我" : "Contact"} <ArrowRight size={15} />
              </a>
            </div>
          </Reveal>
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
        @keyframes eu{from{opacity:0;transform:translateY(26px)}to{opacity:1;transform:none}}
        .eh1{animation:eu .7s cubic-bezier(.16,1,.3,1) .05s both}.eh2{animation:eu .7s cubic-bezier(.16,1,.3,1) .18s both}.eh3{animation:eu .7s cubic-bezier(.16,1,.3,1) .32s both}
        ::-webkit-scrollbar{width:5px}::-webkit-scrollbar-track{background:${BG}}::-webkit-scrollbar-thumb{background:rgba(0,0,0,0.14);border-radius:3px}
      `}</style>
    </div>
  );
}
