"use client";
import { useState, useEffect, useRef } from "react";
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

function useCounter(to, active, ms = 1000) {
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

function SkillRow({ item, delay, groupColor }) {
  const [ref, v] = useInView(0.1);
  const val = useCounter(item.level, v);
  const [hov, setHov] = useState(false);
  return (
    <div
      ref={ref}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        opacity: v ? 1 : 0,
        transform: v ? "none" : "translateX(-20px)",
        padding: "16px 20px",
        borderRadius: 14,
        background: hov ? DARK : "#fff",
        border: `1.5px solid ${hov ? "transparent" : "rgba(0,0,0,0.08)"}`,
        transition: `opacity .6s cubic-bezier(.16,1,.3,1) ${delay}ms,transform .6s cubic-bezier(.16,1,.3,1) ${delay}ms,background .3s,border .3s,box-shadow .3s`,
        boxShadow: hov ? "0 12px 40px rgba(0,0,0,0.12)" : "none",
        cursor: "default",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 10,
        }}
      >
        <span
          style={{
            fontWeight: 800,
            fontSize: 14,
            color: hov ? "#fff" : DARK,
            transition: "color .3s",
          }}
        >
          {item.name}
        </span>
        <span
          style={{
            fontWeight: 900,
            fontSize: 13,
            color: hov ? ACCENT : "rgba(0,0,0,0.35)",
            transition: "color .3s",
            minWidth: 32,
            textAlign: "right",
          }}
        >
          {val}%
        </span>
      </div>
      <div
        style={{
          height: 4,
          background: hov ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.07)",
          borderRadius: 4,
          overflow: "hidden",
          marginBottom: 8,
        }}
      >
        <div
          style={{
            width: `${val}%`,
            height: "100%",
            background: hov ? ACCENT : DARK,
            borderRadius: 4,
            transition: "width .06s linear",
          }}
        />
      </div>
      <p
        style={{
          fontSize: 12,
          color: hov ? "rgba(255,255,255,0.45)" : "rgba(0,0,0,0.38)",
          fontWeight: 500,
          lineHeight: 1.5,
          transition: "color .3s",
        }}
      >
        {item.desc}
      </p>
    </div>
  );
}

function GroupCard({ group, gi }) {
  const [ref, v] = useInView(0.05);
  const [hov, setHov] = useState(false);
  return (
    <div
      ref={ref}
      style={{
        opacity: v ? 1 : 0,
        transform: v ? "none" : "translateY(40px)",
        transition: `opacity .7s cubic-bezier(.16,1,.3,1) ${gi * 100}ms,transform .7s cubic-bezier(.16,1,.3,1) ${gi * 100}ms`,
      }}
    >
      <div
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
        style={{
          background: hov ? DARK : "rgba(255,255,255,0.7)",
          border: `1.5px solid ${hov ? "transparent" : "rgba(0,0,0,0.07)"}`,
          borderRadius: 22,
          padding: "28px 26px",
          height: "100%",
          transition: "all .4s cubic-bezier(.16,1,.3,1)",
          boxShadow: hov
            ? "0 24px 60px rgba(0,0,0,0.15)"
            : "0 2px 12px rgba(0,0,0,0.04)",
          cursor: "default",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            marginBottom: 20,
          }}
        >
          <span style={{ fontSize: 26 }}>{group.emoji}</span>
          <div>
            <p
              style={{
                fontSize: 10,
                fontWeight: 800,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: hov ? "rgba(255,255,255,0.35)" : "rgba(0,0,0,0.28)",
                marginBottom: 2,
                transition: "color .3s",
              }}
            >
              {group.label}
            </p>
            <p
              style={{
                fontSize: 12,
                color: hov ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.35)",
                fontWeight: 600,
                transition: "color .3s",
              }}
            >
              {group.items.length} {group.items.length > 1 ? "skills" : "skill"}
            </p>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {group.items.map((item, ii) => (
            <div key={item.name}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 5,
                }}
              >
                <span
                  style={{
                    fontWeight: 700,
                    fontSize: 13,
                    color: hov ? "rgba(255,255,255,0.85)" : DARK,
                    transition: "color .3s",
                  }}
                >
                  {item.name}
                </span>
                <span
                  style={{
                    fontWeight: 900,
                    fontSize: 11,
                    color: hov ? ACCENT : "rgba(0,0,0,0.3)",
                    transition: "color .3s",
                  }}
                >
                  {item.level}%
                </span>
              </div>
              <div
                style={{
                  height: 3,
                  background: hov
                    ? "rgba(255,255,255,0.1)"
                    : "rgba(0,0,0,0.07)",
                  borderRadius: 3,
                  overflow: "hidden",
                }}
              >
                <div
                  className={`bar-${gi}-${ii}`}
                  style={{
                    width: 0,
                    height: "100%",
                    background: hov ? ACCENT : DARK,
                    borderRadius: 3,
                    transition: "background .35s",
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Skills() {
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
            className="sh1"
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
            <span style={{ fontSize: 16 }}>⚡</span>
            <span
              style={{
                color: ACCENT,
                fontSize: 11,
                fontWeight: 800,
                letterSpacing: "0.06em",
              }}
            >
              SKILLS
            </span>
          </div>
          <h1
            className="sh2"
            style={{
              fontSize: "clamp(44px,7vw,96px)",
              fontWeight: 900,
              letterSpacing: "-0.04em",
              color: DARK,
              lineHeight: 1.0,
              marginBottom: 20,
            }}
          >
            {t.skillsHero}
          </h1>
          <p
            className="sh3"
            style={{
              fontSize: 17,
              color: "rgba(0,0,0,0.45)",
              lineHeight: 1.75,
              maxWidth: 560,
              marginBottom: 16,
            }}
          >
            {t.skillsDesc}
          </p>
        </div>

        {/* Stats bar */}
        <div
          className="sh3"
          style={{ maxWidth: 1200, margin: "0 auto", padding: "0 48px 64px" }}
        >
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            {[
              { num: "6", label: lang === "zh" ? "技术方向" : "Skill Domains" },
              { num: "25+", label: lang === "zh" ? "技术栈" : "Tech Skills" },
              {
                num: "3",
                label: lang === "zh" ? "项目落地" : "Deployed Projects",
              },
              {
                num: "1y+",
                label: lang === "zh" ? "开发经验" : "Dev Experience",
              },
            ].map((s) => (
              <div
                key={s.label}
                style={{
                  background: "#fff",
                  border: "1.5px solid rgba(0,0,0,0.08)",
                  borderRadius: 14,
                  padding: "16px 24px",
                  flex: 1,
                  minWidth: 100,
                  transition: "all .3s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = DARK;
                  e.currentTarget.style.transform = "translateY(-3px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "#fff";
                  e.currentTarget.style.transform = "none";
                }}
              >
                <StatInner s={s} />
              </div>
            ))}
          </div>
        </div>

        {/* Grid of skill groups */}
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
              gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))",
              gap: 14,
            }}
          >
            {t.skillGroups.map((group, gi) => (
              <GroupCard key={gi} group={group} gi={gi} />
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <Reveal>
          <div
            style={{ maxWidth: 1200, margin: "0 auto", padding: "0 48px 80px" }}
          >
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
                    fontSize: 24,
                    fontWeight: 900,
                    color: "#fff",
                    letterSpacing: "-0.03em",
                    marginBottom: 6,
                  }}
                >
                  {lang === "zh"
                    ? "想了解我的项目？"
                    : "Want to see my projects?"}
                </h3>
                <p
                  style={{
                    fontSize: 14,
                    color: "rgba(255,255,255,0.4)",
                    fontWeight: 500,
                  }}
                >
                  {lang === "zh"
                    ? "看看这些技能如何在真实项目中落地。"
                    : "See how these skills translate into real-world projects."}
                </p>
              </div>
              <a
                href="/projects"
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
                  transition: "all .25s",
                  flexShrink: 0,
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
                {lang === "zh" ? "查看项目 →" : "View Projects →"}
              </a>
            </div>
          </div>
        </Reveal>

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
        @keyframes su{from{opacity:0;transform:translateY(26px)}to{opacity:1;transform:none}}
        .sh1{animation:su .7s cubic-bezier(.16,1,.3,1) .05s both}.sh2{animation:su .7s cubic-bezier(.16,1,.3,1) .18s both}.sh3{animation:su .7s cubic-bezier(.16,1,.3,1) .32s both}
        ::-webkit-scrollbar{width:5px}::-webkit-scrollbar-track{background:${BG}}::-webkit-scrollbar-thumb{background:rgba(0,0,0,0.14);border-radius:3px}
      `}</style>
    </div>
  );
}

function StatInner({ s }) {
  const [hov, setHov] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current?.parentElement;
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
          fontSize: 28,
          fontWeight: 900,
          color: hov ? ACCENT : DARK,
          letterSpacing: "-0.03em",
          transition: "color .3s",
        }}
      >
        {s.num}
      </div>
      <div
        style={{
          fontSize: 12,
          fontWeight: 600,
          color: hov ? "rgba(255,255,255,0.4)" : "rgba(0,0,0,0.38)",
          transition: "color .3s",
        }}
      >
        {s.label}
      </div>
    </div>
  );
}
