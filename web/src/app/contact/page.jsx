"use client";
import { useState, useEffect, useRef } from "react";
import {
  Mail,
  Github,
  MapPin,
  GraduationCap,
  ArrowRight,
  Send,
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
        transform: v ? "none" : "translateY(30px)",
        transition: `opacity .72s cubic-bezier(.16,1,.3,1) ${delay}ms,transform .72s cubic-bezier(.16,1,.3,1) ${delay}ms`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

const infoIcons = {
  Email: Mail,
  GitHub: Github,
  Location: MapPin,
  School: GraduationCap,
  邮箱: Mail,
  所在地: MapPin,
  学校: GraduationCap,
};

export default function Contact() {
  const [lang, setLang] = useState("zh");
  const [fade, setFade] = useState(true);
  const [cursor, setCursor] = useState({ x: -300, y: -300 });
  const [mounted, setMounted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", msg: "" });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [focusedField, setFocusedField] = useState(null);
  const t = T[lang];

  useEffect(() => {
    setMounted(true);
    const mv = (e) => setCursor({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", mv);
    return () => window.removeEventListener("mousemove", mv);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    await new Promise((r) => setTimeout(r, 1400));
    setSent(true);
    setSending(false);
  };

  const fieldStyle = (field) => ({
    width: "100%",
    padding: "14px 18px",
    background: focusedField === field ? "#fff" : "rgba(0,0,0,0.03)",
    border: `1.5px solid ${focusedField === field ? DARK : "rgba(0,0,0,0.1)"}`,
    borderRadius: 14,
    fontSize: 14,
    fontWeight: 500,
    color: DARK,
    outline: "none",
    transition: "all .25s",
    fontFamily: "inherit",
    boxShadow: focusedField === field ? "0 4px 20px rgba(0,0,0,0.07)" : "none",
  });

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
            className="ch1"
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
            <span style={{ fontSize: 16 }}>✉️</span>
            <span
              style={{
                color: ACCENT,
                fontSize: 11,
                fontWeight: 800,
                letterSpacing: "0.06em",
              }}
            >
              CONTACT
            </span>
          </div>
          <h1
            className="ch2"
            style={{
              fontSize: "clamp(44px,7vw,96px)",
              fontWeight: 900,
              letterSpacing: "-0.04em",
              color: DARK,
              lineHeight: 1.0,
              marginBottom: 20,
            }}
          >
            {t.contactHero}
          </h1>
          <p
            className="ch3"
            style={{
              fontSize: 17,
              color: "rgba(0,0,0,0.44)",
              lineHeight: 1.75,
              maxWidth: 520,
            }}
          >
            {t.contactDesc}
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

          <div
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48 }}
            className="contact-grid"
          >
            {/* Left: Info */}
            <div>
              <Reveal>
                <h2
                  style={{
                    fontSize: 28,
                    fontWeight: 900,
                    color: DARK,
                    letterSpacing: "-0.03em",
                    marginBottom: 8,
                  }}
                >
                  {lang === "zh" ? "联系方式" : "Get in Touch"}
                </h2>
                <p
                  style={{
                    fontSize: 14,
                    color: "rgba(0,0,0,0.4)",
                    marginBottom: 32,
                    lineHeight: 1.7,
                  }}
                >
                  {lang === "zh"
                    ? "通过以下任意方式联系我，我会尽快回复！"
                    : "Reach out through any of the channels below, I'll get back to you soon!"}
                </p>
              </Reveal>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                  marginBottom: 40,
                }}
              >
                {t.contactInfo.map((info, i) => {
                  const IconComp = infoIcons[info.label] || Mail;
                  return (
                    <Reveal key={i} delay={i * 80}>
                      <div
                        style={{
                          background: "#fff",
                          border: "1.5px solid rgba(0,0,0,0.08)",
                          borderRadius: 16,
                          padding: "16px 20px",
                          display: "flex",
                          alignItems: "center",
                          gap: 14,
                          transition: "all .3s",
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = DARK;
                          e.currentTarget.style.borderColor = "transparent";
                          e.currentTarget.style.transform = "translateX(4px)";
                          e.currentTarget.style.boxShadow =
                            "0 10px 30px rgba(0,0,0,0.1)";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = "#fff";
                          e.currentTarget.style.borderColor =
                            "rgba(0,0,0,0.08)";
                          e.currentTarget.style.transform = "none";
                          e.currentTarget.style.boxShadow = "none";
                        }}
                      >
                        <InfoIconInner Icon={IconComp} info={info} />
                      </div>
                    </Reveal>
                  );
                })}
              </div>

              {/* Social quick links */}
              <Reveal delay={300}>
                <div style={{ display: "flex", gap: 10 }}>
                  <a
                    href={`mailto:${t.email}`}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 7,
                      background: DARK,
                      color: ACCENT,
                      borderRadius: 11,
                      padding: "10px 18px",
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
                    <Mail size={14} />
                    {lang === "zh" ? "发邮件" : "Email Me"}
                  </a>
                  <a
                    href={t.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 7,
                      background: "#fff",
                      color: DARK,
                      border: "1.5px solid rgba(0,0,0,0.1)",
                      borderRadius: 11,
                      padding: "10px 18px",
                      fontSize: 13,
                      fontWeight: 800,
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
                      e.currentTarget.style.borderColor = "rgba(0,0,0,0.1)";
                    }}
                  >
                    <Github size={14} />
                    GitHub
                  </a>
                </div>
              </Reveal>
            </div>

            {/* Right: Form */}
            <Reveal delay={100}>
              <div
                style={{
                  background: "#fff",
                  border: "1.5px solid rgba(0,0,0,0.08)",
                  borderRadius: 24,
                  padding: "36px 36px 32px",
                  boxShadow: "0 4px 40px rgba(0,0,0,0.06)",
                }}
              >
                {sent ? (
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      height: 320,
                      textAlign: "center",
                      gap: 16,
                    }}
                  >
                    <div
                      style={{
                        width: 64,
                        height: 64,
                        borderRadius: "50%",
                        background: ACCENT,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 28,
                      }}
                    >
                      🎉
                    </div>
                    <h3
                      style={{
                        fontSize: 22,
                        fontWeight: 900,
                        color: DARK,
                        letterSpacing: "-0.02em",
                      }}
                    >
                      {t.formSuccess}
                    </h3>
                    <button
                      onClick={() => {
                        setSent(false);
                        setForm({ name: "", email: "", msg: "" });
                      }}
                      style={{
                        fontSize: 13,
                        fontWeight: 700,
                        color: "rgba(0,0,0,0.4)",
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        textDecoration: "underline",
                      }}
                    >
                      {lang === "zh" ? "再发一条" : "Send another"}
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 18,
                    }}
                  >
                    <div>
                      <label
                        style={{
                          fontSize: 12,
                          fontWeight: 800,
                          color: "rgba(0,0,0,0.45)",
                          letterSpacing: "0.06em",
                          textTransform: "uppercase",
                          display: "block",
                          marginBottom: 8,
                        }}
                      >
                        {t.formName}
                      </label>
                      <input
                        required
                        value={form.name}
                        onChange={(e) =>
                          setForm({ ...form, name: e.target.value })
                        }
                        placeholder={t.formPlaceholderName}
                        onFocus={() => setFocusedField("name")}
                        onBlur={() => setFocusedField(null)}
                        style={fieldStyle("name")}
                      />
                    </div>
                    <div>
                      <label
                        style={{
                          fontSize: 12,
                          fontWeight: 800,
                          color: "rgba(0,0,0,0.45)",
                          letterSpacing: "0.06em",
                          textTransform: "uppercase",
                          display: "block",
                          marginBottom: 8,
                        }}
                      >
                        {t.formEmail}
                      </label>
                      <input
                        required
                        type="email"
                        value={form.email}
                        onChange={(e) =>
                          setForm({ ...form, email: e.target.value })
                        }
                        placeholder={t.formPlaceholderEmail}
                        onFocus={() => setFocusedField("email")}
                        onBlur={() => setFocusedField(null)}
                        style={fieldStyle("email")}
                      />
                    </div>
                    <div>
                      <label
                        style={{
                          fontSize: 12,
                          fontWeight: 800,
                          color: "rgba(0,0,0,0.45)",
                          letterSpacing: "0.06em",
                          textTransform: "uppercase",
                          display: "block",
                          marginBottom: 8,
                        }}
                      >
                        {t.formMsg}
                      </label>
                      <textarea
                        required
                        value={form.msg}
                        onChange={(e) =>
                          setForm({ ...form, msg: e.target.value })
                        }
                        placeholder={t.formPlaceholderMsg}
                        rows={5}
                        onFocus={() => setFocusedField("msg")}
                        onBlur={() => setFocusedField(null)}
                        style={{
                          ...fieldStyle("msg"),
                          resize: "vertical",
                          minHeight: 120,
                        }}
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={sending}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 8,
                        background: sending ? "rgba(0,0,0,0.08)" : DARK,
                        color: sending ? "rgba(0,0,0,0.35)" : "#fff",
                        border: "none",
                        borderRadius: 12,
                        padding: "14px 24px",
                        fontSize: 14,
                        fontWeight: 900,
                        cursor: sending ? "not-allowed" : "pointer",
                        transition: "all .3s",
                      }}
                      onMouseEnter={(e) => {
                        if (!sending) {
                          e.currentTarget.style.background = ACCENT;
                          e.currentTarget.style.color = DARK;
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (!sending) {
                          e.currentTarget.style.background = DARK;
                          e.currentTarget.style.color = "#fff";
                        }
                      }}
                    >
                      {sending ? (
                        <>
                          <span className="spin-icon">⟳</span>{" "}
                          {lang === "zh" ? "发送中..." : "Sending..."}
                        </>
                      ) : (
                        <>
                          <Send size={15} />
                          {t.formSend} <ArrowRight size={15} />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>

        {/* Big CTA dark section */}
        <Reveal>
          <div
            style={{ maxWidth: 1200, margin: "0 auto", padding: "0 48px 80px" }}
          >
            <div
              style={{
                background: DARK,
                borderRadius: 26,
                padding: "64px 56px",
                position: "relative",
                overflow: "hidden",
                textAlign: "center",
              }}
            >
              <div
                aria-hidden
                style={{
                  position: "absolute",
                  top: -60,
                  right: -60,
                  width: 260,
                  height: 260,
                  borderRadius: "50%",
                  background: ACCENT,
                  opacity: 0.08,
                  filter: "blur(50px)",
                }}
              />
              <div
                aria-hidden
                style={{
                  position: "absolute",
                  bottom: -40,
                  left: -40,
                  width: 200,
                  height: 200,
                  borderRadius: "50%",
                  background: ACCENT,
                  opacity: 0.06,
                  filter: "blur(40px)",
                }}
              />
              <div style={{ position: "relative" }}>
                <p
                  style={{
                    fontSize: 12,
                    fontWeight: 800,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: ACCENT,
                    marginBottom: 16,
                    opacity: 0.8,
                  }}
                >
                  OPEN TO WORK
                </p>
                <h2
                  style={{
                    fontSize: "clamp(28px,4vw,56px)",
                    fontWeight: 900,
                    color: "#fff",
                    letterSpacing: "-0.03em",
                    marginBottom: 14,
                    lineHeight: 1.1,
                  }}
                >
                  {lang === "zh" ? "期待一起构建" : "Let's Build"}
                  <br />
                  <span style={{ color: ACCENT }}>
                    {lang === "zh" ? "智能未来。" : "Something Great."}
                  </span>
                </h2>
                <p
                  style={{
                    color: "rgba(255,255,255,0.38)",
                    fontSize: 15,
                    marginBottom: 32,
                  }}
                >
                  {t.contactDesc}
                </p>
                <a
                  href={`mailto:${t.email}`}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    background: ACCENT,
                    color: DARK,
                    borderRadius: 14,
                    padding: "14px 32px",
                    fontSize: 15,
                    fontWeight: 900,
                    textDecoration: "none",
                    transition: "all .3s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform =
                      "translateY(-2px) scale(1.04)";
                    e.currentTarget.style.boxShadow = `0 0 40px ${ACCENT}60`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "none";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  <Mail size={16} />
                  {t.email} <ArrowRight size={15} />
                </a>
              </div>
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
        @keyframes cu{from{opacity:0;transform:translateY(26px)}to{opacity:1;transform:none}}
        .ch1{animation:cu .7s cubic-bezier(.16,1,.3,1) .05s both}.ch2{animation:cu .7s cubic-bezier(.16,1,.3,1) .18s both}.ch3{animation:cu .7s cubic-bezier(.16,1,.3,1) .32s both}
        @keyframes spin{to{transform:rotate(360deg)}}.spin-icon{display:inline-block;animation:spin 1s linear infinite}
        ::-webkit-scrollbar{width:5px}::-webkit-scrollbar-track{background:${BG}}::-webkit-scrollbar-thumb{background:rgba(0,0,0,0.14);border-radius:3px}
        @media(max-width:700px){.contact-grid{grid-template-columns:1fr !important}}
      `}</style>
    </div>
  );
}

function InfoIconInner({ Icon, info }) {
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
  const content = (
    <div
      ref={ref}
      style={{ display: "flex", alignItems: "center", gap: 14, width: "100%" }}
    >
      <div
        style={{
          width: 36,
          height: 36,
          borderRadius: 10,
          background: hov ? ACCENT + "22" : "rgba(0,0,0,0.05)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          transition: "all .35s",
        }}
      >
        <Icon
          size={16}
          color={hov ? ACCENT : DARK}
          style={{ transition: "color .35s" }}
        />
      </div>
      <div>
        <p
          style={{
            fontSize: 11,
            fontWeight: 800,
            color: hov ? "rgba(255,255,255,0.3)" : "rgba(0,0,0,0.3)",
            letterSpacing: "0.07em",
            textTransform: "uppercase",
            marginBottom: 2,
            transition: "color .35s",
          }}
        >
          {info.label}
        </p>
        <p
          style={{
            fontSize: 14,
            fontWeight: 700,
            color: hov ? "#fff" : DARK,
            transition: "color .35s",
          }}
        >
          {info.value}
        </p>
      </div>
    </div>
  );
  return info.href ? (
    <a
      href={info.href}
      style={{ textDecoration: "none", display: "block", width: "100%" }}
    >
      {content}
    </a>
  ) : (
    content
  );
}
