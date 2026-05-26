"use client";
import React from "react";
import { useRouter } from "next/navigation";
import { useCart } from "./CartContext";

export default function Navbar() {
  const router = useRouter();
  const { totalItems } = useCart();
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [badgePop, setBadgePop] = React.useState(false);
  const prevTotal = React.useRef(totalItems);

  React.useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 8);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    if (totalItems !== prevTotal.current) {
      setBadgePop(true);
      const t = setTimeout(() => setBadgePop(false), 350);
      prevTotal.current = totalItems;
      return () => clearTimeout(t);
    }
  }, [totalItems]);

  function scrollToSection(id: string) {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }

  function handleNav(path: string) {
    setMobileOpen(false);
    router.push(path);
  }

  const navLinks: { label: string; action: () => void }[] = [
    { label: "MENU", action: () => handleNav("/shop") },
    { label: "BUILD YOUR OWN", action: () => scrollToSection("build") },
    { label: "ABOUT US", action: () => scrollToSection("about") },
    { label: "HOT DEALS", action: () => scrollToSection("deals") },
  ];

  return (
    <>
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          backgroundColor: "#1A1510",
          boxShadow: scrolled
            ? "0 4px 24px rgba(26,21,16,0.45)"
            : "0 1px 0 rgba(196,114,45,0.18)",
          transition:
            "box-shadow 0.3s cubic-bezier(0.4,0,0.2,1)",
        }}
      >
        <nav
          aria-label="Main navigation"
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            padding: "0 24px",
            height: 64,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 16,
          }}
        >
          {/* Logo */}
          <button
            onClick={() => handleNav("/")}
            aria-label="CrispBite home"
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: 0,
              display: "flex",
              alignItems: "center",
              flexShrink: 0,
            }}
          >
            <svg
              height="36"
              viewBox="0 0 180 36"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <text
                x="0"
                y="28"
                fontFamily="'Clash Display', 'Montserrat', sans-serif"
                fontWeight="700"
                fontSize="26"
                fill="#FFD700"
                letterSpacing="-0.5"
              >
                CrispBite
              </text>
            </svg>
          </button>

          {/* Desktop Nav Links */}
          <div
            role="menubar"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 32,
              position: "absolute",
              left: "50%",
              transform: "translateX(-50%)",
            }}
            className="hidden-mobile"
          >
            {navLinks.map((link) => (
              <button
                key={link.label}
                role="menuitem"
                onClick={link.action}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontFamily: "'Montserrat', sans-serif",
                  fontWeight: 600,
                  fontSize: 13,
                  letterSpacing: "0.07em",
                  color: "#FFFFFF",
                  textTransform: "uppercase",
                  padding: "4px 0",
                  borderBottom: "2px solid transparent",
                  transition:
                    "color 0.2s cubic-bezier(0.4,0,0.2,1), border-color 0.2s cubic-bezier(0.4,0,0.2,1)",
                  whiteSpace: "nowrap",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.color = "#C4722D";
                  (e.currentTarget as HTMLButtonElement).style.borderBottomColor = "#C4722D";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.color = "#FFFFFF";
                  (e.currentTarget as HTMLButtonElement).style.borderBottomColor = "transparent";
                }}
                onFocus={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.color = "#C4722D";
                  (e.currentTarget as HTMLButtonElement).style.outline = "2px solid #C4722D";
                  (e.currentTarget as HTMLButtonElement).style.outlineOffset = "4px";
                }}
                onBlur={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.color = "#FFFFFF";
                  (e.currentTarget as HTMLButtonElement).style.outline = "none";
                }}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Right: Cart + Hamburger */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              flexShrink: 0,
            }}
          >
            {/* Cart Button */}
            <button
              onClick={() => router.push("/checkout")}
              aria-label={`Cart, ${totalItems} item${totalItems !== 1 ? "s" : ""}`}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                position: "relative",
                width: 40,
                height: 40,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 12,
                transition:
                  "background-color 0.2s cubic-bezier(0.4,0,0.2,1)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                  "rgba(196,114,45,0.15)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                  "transparent";
              }}
              onFocus={(e) => {
                (e.currentTarget as HTMLButtonElement).style.outline =
                  "2px solid #C4722D";
                (e.currentTarget as HTMLButtonElement).style.outlineOffset = "2px";
              }}
              onBlur={(e) => {
                (e.currentTarget as HTMLButtonElement).style.outline = "none";
              }}
            >
              {/* Cart SVG icon */}
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>

              {/* Badge */}
              {totalItems > 0 && (
                <span
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    top: 2,
                    right: 2,
                    width: 18,
                    height: 18,
                    borderRadius: 9999,
                    backgroundColor: "#FF2E00",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "'Montserrat', sans-serif",
                    fontWeight: 600,
                    fontSize: 11,
                    color: "#FFFFFF",
                    lineHeight: 1,
                    transform: badgePop ? "scale(1.3)" : "scale(1)",
                    transition:
                      "transform 0.3s cubic-bezier(0.4,0,0.2,1)",
                    pointerEvents: "none",
                  }}
                >
                  {totalItems > 99 ? "99+" : totalItems}
                </span>
              )}
            </button>

            {/* Hamburger — mobile only */}
            <button
              onClick={() => setMobileOpen((o) => !o)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              style={{
                display: "none",
                background: "none",
                border: "none",
                cursor: "pointer",
                width: 40,
                height: 40,
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 12,
                flexDirection: "column",
                gap: 5,
                transition:
                  "background-color 0.2s cubic-bezier(0.4,0,0.2,1)",
              }}
              className="hamburger-btn"
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                  "rgba(196,114,45,0.15)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                  "transparent";
              }}
              onFocus={(e) => {
                (e.currentTarget as HTMLButtonElement).style.outline =
                  "2px solid #C4722D";
                (e.currentTarget as HTMLButtonElement).style.outlineOffset = "2px";
              }}
              onBlur={(e) => {
                (e.currentTarget as HTMLButtonElement).style.outline = "none";
              }}
            >
              {mobileOpen ? (
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              ) : (
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </svg>
              )}
            </button>
          </div>
        </nav>

        {/* Mobile Overlay Menu */}
        <div
          aria-hidden={!mobileOpen}
          style={{
            position: "fixed",
            inset: 0,
            top: 64,
            backgroundColor: "#1A1510",
            zIndex: 49,
            display: "flex",
            flexDirection: "column",
            alignItems: "stretch",
            padding: "32px 24px",
            gap: 8,
            opacity: mobileOpen ? 1 : 0,
            pointerEvents: mobileOpen ? "auto" : "none",
            transform: mobileOpen ? "translateY(0)" : "translateY(-12px)",
            transition:
              "opacity 0.28s cubic-bezier(0.4,0,0.2,1), transform 0.28s cubic-bezier(0.4,0,0.2,1)",
          }}
          className="mobile-menu-overlay"
        >
          {navLinks.map((link, i) => (
            <button
              key={link.label}
              onClick={link.action}
              tabIndex={mobileOpen ? 0 : -1}
              style={{
                background: "none",
                border: "none",
                borderBottom: "1px solid rgba(196,114,45,0.18)",
                cursor: "pointer",
                fontFamily: "'Montserrat', sans-serif",
                fontWeight: 600,
                fontSize: 18,
                letterSpacing: "0.07em",
                color: "#FFFFFF",
                textTransform: "uppercase",
                padding: "20px 0",
                textAlign: "left",
                width: "100%",
                opacity: mobileOpen ? 1 : 0,
                transform: mobileOpen ? "translateX(0)" : "translateX(-16px)",
                transition: `opacity 0.3s cubic-bezier(0.4,0,0.2,1) ${i * 60}ms, transform 0.3s cubic-bezier(0.4,0,0.2,1) ${i * 60}ms, color 0.2s cubic-bezier(0.4,0,0.2,1)`,
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.color = "#C4722D";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.color = "#FFFFFF";
              }}
              onFocus={(e) => {
                (e.currentTarget as HTMLButtonElement).style.color = "#C4722D";
                (e.currentTarget as HTMLButtonElement).style.outline = "2px solid #C4722D";
                (e.currentTarget as HTMLButtonElement).style.outlineOffset = "2px";
              }}
              onBlur={(e) => {
                (e.currentTarget as HTMLButtonElement).style.color = "#FFFFFF";
                (e.currentTarget as HTMLButtonElement).style.outline = "none";
              }}
            >
              {link.label}
            </button>
          ))}

          {/* Mobile Cart CTA */}
          <button
            onClick={() => { setMobileOpen(false); router.push("/checkout"); }}
            tabIndex={mobileOpen ? 0 : -1}
            style={{
              marginTop: 24,
              backgroundColor: "#C4722D",
              border: "none",
              borderRadius: 12,
              cursor: "pointer",
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: 700,
              fontSize: 15,
              letterSpacing: "0.05em",
              color: "#FDF8F4",
              textTransform: "uppercase",
              padding: "16px 24px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
              opacity: mobileOpen ? 1 : 0,
              transform: mobileOpen ? "translateY(0)" : "translateY(8px)",
              transition:
                "opacity 0.35s cubic-bezier(0.4,0,0.2,1) 240ms, transform 0.35s cubic-bezier(0.4,0,0.2,1) 240ms, background-color 0.2s cubic-bezier(0.4,0,0.2,1)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.backgroundColor = "#b3611f";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.backgroundColor = "#C4722D";
            }}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            View Cart
            {totalItems > 0 && (
              <span
                style={{
                  backgroundColor: "#FF2E00",
                  borderRadius: 9999,
                  width: 22,
                  height: 22,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "'Montserrat', sans-serif",
                  fontWeight: 700,
                  fontSize: 11,
                  color: "#FFFFFF",
                }}
              >
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Responsive styles via a global className approach */}
      <ResponsiveNavStyles />
    </>
  );
}

/* Injects critical responsive rules into globals without inline <style> tag in component body */
function ResponsiveNavStyles() {
  React.useEffect(() => {
    const id = "crispbite-nav-responsive";
    if (document.getElementById(id)) return;
    const sheet = document.createElement("style");
    sheet.id = id;
    sheet.textContent = `
      @media (max-width: 768px) {
        .hidden-mobile { display: none !important; }
        .hamburger-btn { display: flex !important; }
        .mobile-menu-overlay { display: flex !important; }
      }
      @media (min-width: 769px) {
        .mobile-menu-overlay { display: none !important; }
        .hamburger-btn { display: none !important; }
        .hidden-mobile { display: flex !important; }
      }
    `;
    document.head.appendChild(sheet);
  }, []);
  return null;
}