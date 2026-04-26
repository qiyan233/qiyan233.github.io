import { useState, useEffect } from "react";
import { Globe, Menu, X } from "lucide-react";
import { ACCENT, DARK } from "../data/portfolio";

export default function Nav({ t, lang, setLang, fade, setFade }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const switchLang = () => {
    setFade(false);
    setTimeout(() => {
      setLang((l) => (l === "zh" ? "en" : "zh"));
      setFade(true);
    }, 200);
  };

  const current =
    typeof window !== "undefined" ? window.location.pathname : "/";

  return (
    <>
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 200,
          padding: "14px 32px",
          background: scrolled ? "rgba(240,237,231,0.88)" : "transparent",
          backdropFilter: scrolled ? "blur(18px)" : "none",
          borderBottom: scrolled
            ? "1px solid rgba(0,0,0,0.07)"
            : "1px solid transparent",
          transition: "all 0.4s cubic-bezier(.16,1,.3,1)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <a
          href="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            textDecoration: "none",
          }}
        >
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: 10,
              background: DARK,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "transform 0.3s",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "rotate(-8deg) scale(1.08)")
            }
            onMouseLeave={(e) => (e.currentTarget.style.transform = "none")}
          >
            <span
              style={{
                color: ACCENT,
                fontWeight: 900,
                fontSize: 13,
                letterSpacing: "-0.04em",
              }}
            >
              AI
            </span>
          </div>
          <div style={{ lineHeight: 1.2 }}>
            <div
              style={{
                fontWeight: 900,
                fontSize: 14,
                color: DARK,
                letterSpacing: "-0.02em",
              }}
            >
              {t.name}
            </div>
            <div
              style={{
                fontSize: 10,
                color: "rgba(0,0,0,0.35)",
                fontWeight: 600,
              }}
            >
              {t.role}
            </div>
          </div>
        </a>

        {/* Desktop nav */}
        <div
          className="hidden md:flex"
          style={{ alignItems: "center", gap: 2 }}
        >
          {t.navLinks.map((link) => {
            const active = current === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                style={{
                  padding: "7px 14px",
                  borderRadius: 99,
                  fontSize: 13,
                  fontWeight: 600,
                  color: active ? DARK : "rgba(0,0,0,0.45)",
                  background: active ? "rgba(0,0,0,0.07)" : "transparent",
                  textDecoration: "none",
                  transition: "all 0.22s",
                  position: "relative",
                }}
                onMouseEnter={(e) => {
                  if (!active) {
                    e.currentTarget.style.color = DARK;
                    e.currentTarget.style.background = "rgba(0,0,0,0.05)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!active) {
                    e.currentTarget.style.color = "rgba(0,0,0,0.45)";
                    e.currentTarget.style.background = "transparent";
                  }
                }}
              >
                {link.label}
              </a>
            );
          })}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          {/* Lang toggle */}
          <button
            onClick={switchLang}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 5,
              background: DARK,
              color: ACCENT,
              border: "none",
              borderRadius: 99,
              padding: "8px 16px",
              fontSize: 11,
              fontWeight: 800,
              cursor: "pointer",
              letterSpacing: "0.04em",
              transition: "all 0.25s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.05)";
              e.currentTarget.style.background = "#333";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "none";
              e.currentTarget.style.background = DARK;
            }}
          >
            <Globe size={11} />
            {t.langToggle}
          </button>

          {/* Mobile hamburger */}
          <button
            className="flex md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: 6,
              color: DARK,
            }}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 190,
          background: DARK,
          opacity: mobileOpen ? 1 : 0,
          pointerEvents: mobileOpen ? "all" : "none",
          transition: "opacity 0.3s ease",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          gap: 8,
        }}
      >
        {t.navLinks.map((link, i) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setMobileOpen(false)}
            style={{
              fontSize: 36,
              fontWeight: 900,
              color: "rgba(255,255,255,0.85)",
              textDecoration: "none",
              letterSpacing: "-0.03em",
              transform: mobileOpen ? "translateY(0)" : "translateY(20px)",
              transition: `transform 0.4s cubic-bezier(.16,1,.3,1) ${i * 60}ms, color 0.2s`,
              display: "block",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = ACCENT)}
            onMouseLeave={(e) =>
              (e.currentTarget.style.color = "rgba(255,255,255,0.85)")
            }
          >
            {link.label}
          </a>
        ))}
      </div>
    </>
  );
}
