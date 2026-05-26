"use client";
import React from "react";
import { useRouter } from "next/navigation";

export default function Footer() {
  const router = useRouter();
  const [email, setEmail] = React.useState("");
  const [status, setStatus] = React.useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  async function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    try {
      await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
    }
  }

  const quickLinks: { label: string; action: () => void }[] = [
    { label: "Home", action: () => router.push("/") },
    { label: "Shop", action: () => router.push("/shop") },
  ];

  return (
    <footer
      style={{
        backgroundColor: "#1A1510",
        borderTop: "1px solid rgba(196,114,45,0.2)",
        paddingTop: 80,
        paddingBottom: 48,
        fontFamily: "'Plus Jakarta Sans', sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 24px",
        }}
      >
        {/* Top Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 48,
            marginBottom: 64,
          }}
        >
          {/* Brand Column */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {/* Logo */}
            <button
              onClick={() => router.push("/")}
              aria-label="CrispBite home"
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: 0,
                display: "flex",
                alignItems: "center",
                width: "fit-content",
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

            {/* Tagline */}
            <p
              style={{
                fontFamily: "'Clash Display', sans-serif",
                fontWeight: 600,
                fontSize: 14,
                color: "#C4722D",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                margin: 0,
              }}
            >
              Smash. Crave. Repeat.
            </p>

            <p
              style={{
                color: "#A89080",
                fontSize: 14,
                lineHeight: 1.7,
                margin: 0,
                maxWidth: 280,
              }}
            >
              Bold street food. Double-stacked smash burgers with crispy
              caramelized beef, American cheese, pickles & special sauce.
              Made in India. Made to hit different.
            </p>

            {/* Trust Signals */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 8 }}>
              {["Made in India", "Fresh Daily", "UPI Accepted"].map((tag) => (
                <span
                  key={tag}
                  style={{
                    backgroundColor: "rgba(196,114,45,0.12)",
                    border: "1px solid rgba(196,114,45,0.3)",
                    borderRadius: 9999,
                    padding: "4px 12px",
                    fontSize: 11,
                    fontWeight: 600,
                    color: "#C4722D",
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    fontFamily: "'Montserrat', sans-serif",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Quick Links Column */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <h3
              style={{
                fontFamily: "'Clash Display', sans-serif",
                fontWeight: 700,
                fontSize: 13,
                color: "#A89080",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                margin: 0,
              }}
            >
              Quick Links
            </h3>
            <nav aria-label="Footer navigation">
              <ul
                style={{
                  listStyle: "none",
                  margin: 0,
                  padding: 0,
                  display: "flex",
                  flexDirection: "column",
                  gap: 4,
                }}
              >
                {quickLinks.map((link) => (
                  <li key={link.label}>
                    <button
                      onClick={link.action}
                      style={{
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        fontFamily: "'Plus Jakarta Sans', sans-serif",
                        fontWeight: 500,
                        fontSize: 15,
                        color: "#FDF8F4",
                        padding: "6px 0",
                        textAlign: "left",
                        letterSpacing: "0.01em",
                        transition:
                          "color 0.2s cubic-bezier(0.4,0,0.2,1)",
                      }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLButtonElement).style.color =
                          "#C4722D";
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLButtonElement).style.color =
                          "#FDF8F4";
                      }}
                      onFocus={(e) => {
                        (e.currentTarget as HTMLButtonElement).style.color =
                          "#C4722D";
                        (e.currentTarget as HTMLButtonElement).style.outline =
                          "2px solid #C4722D";
                        (e.currentTarget as HTMLButtonElement).style.outlineOffset =
                          "3px";
                      }}
                      onBlur={(e) => {
                        (e.currentTarget as HTMLButtonElement).style.color =
                          "#FDF8F4";
                        (e.currentTarget as HTMLButtonElement).style.outline =
                          "none";
                      }}
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Social Icons */}
            <div style={{ marginTop: 16 }}>
              <h3
                style={{
                  fontFamily: "'Clash Display', sans-serif",
                  fontWeight: 700,
                  fontSize: 13,
                  color: "#A89080",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  margin: "0 0 12px 0",
                }}
              >
                Follow Us
              </h3>
              <div style={{ display: "flex", gap: 16 }}>
                {/* Instagram */}
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="CrispBite on Instagram"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: 40,
                    height: 40,
                    borderRadius: 12,
                    backgroundColor: "rgba(196,114,45,0.1)",
                    border: "1px solid rgba(196,114,45,0.2)",
                    color: "#FDF8F4",
                    transition:
                      "background-color 0.2s cubic-bezier(0.4,0,0.2,1), border-color 0.2s cubic-bezier(0.4,0,0.2,1), color 0.2s cubic-bezier(0.4,0,0.2,1)",
                    textDecoration: "none",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLAnchorElement;
                    el.style.backgroundColor = "#C4722D";
                    el.style.borderColor = "#C4722D";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLAnchorElement;
                    el.style.backgroundColor = "rgba(196,114,45,0.1)";
                    el.style.borderColor = "rgba(196,114,45,0.2)";
                  }}
                  onFocus={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.outline =
                      "2px solid #C4722D";
                    (e.currentTarget as HTMLAnchorElement).style.outlineOffset =
                      "3px";
                  }}
                  onBlur={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.outline = "none";
                  }}
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </a>

                {/* Twitter / X */}
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="CrispBite on Twitter"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: 40,
                    height: 40,
                    borderRadius: 12,
                    backgroundColor: "rgba(196,114,45,0.1)",
                    border: "1px solid rgba(196,114,45,0.2)",
                    color: "#FDF8F4",
                    transition:
                      "background-color 0.2s cubic-bezier(0.4,0,0.2,1), border-color 0.2s cubic-bezier(0.4,0,0.2,1), color 0.2s cubic-bezier(0.4,0,0.2,1)",
                    textDecoration: "none",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLAnchorElement;
                    el.style.backgroundColor = "#C4722D";
                    el.style.borderColor = "#C4722D";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLAnchorElement;
                    el.style.backgroundColor = "rgba(196,114,45,0.1)";
                    el.style.borderColor = "rgba(196,114,45,0.2)";
                  }}
                  onFocus={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.outline =
                      "2px solid #C4722D";
                    (e.currentTarget as HTMLAnchorElement).style.outlineOffset =
                      "3px";
                  }}
                  onBlur={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.outline = "none";
                  }}
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M4 4l16 16M20 4L4 20" strokeWidth="0" />
                    <path d="M22 4L13.5 13 22 20H16L2 4h6l6.5 8.5L20 4h2z" />
                  </svg>
                </a>

                {/* WhatsApp */}
                <a
                  href="https://wa.me/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="CrispBite on WhatsApp"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: 40,
                    height: 40,
                    borderRadius: 12,
                    backgroundColor: "rgba(196,114,45,0.1)",
                    border: "1px solid rgba(196,114,45,0.2)",
                    color: "#FDF8F4",
                    transition:
                      "background-color 0.2s cubic-bezier(0.4,0,0.2,1), border-color 0.2s cubic-bezier(0.4,0,0.2,1), color 0.2s cubic-bezier(0.4,0,0.2,1)",
                    textDecoration: "none",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLAnchorElement;
                    el.style.backgroundColor = "#C4722D";
                    el.style.borderColor = "#C4722D";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLAnchorElement;
                    el.style.backgroundColor = "rgba(196,114,45,0.1)";
                    el.style.borderColor = "rgba(196,114,45,0.2)";
                  }}
                  onFocus={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.outline =
                      "2px solid #C4722D";
                    (e.currentTarget as HTMLAnchorElement).style.outlineOffset =
                      "3px";
                  }}
                  onBlur={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.outline = "none";
                  }}
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Newsletter Column */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <h3
              style={{
                fontFamily: "'Clash Display', sans-serif",
                fontWeight: 700,
                fontSize: 13,
                color: "#A89080",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                margin: 0,
              }}
            >
              Stay in the Loop
            </h3>
            <p
              style={{
                color: "#A89080",
                fontSize: 14,
                lineHeight: 1.6,
                margin: 0,
              }}
            >
              Hot deals, new drops, and secret menu items — straight to your
              inbox. No spam, only sauce.
            </p>

            <form
              onSubmit={handleSubscribe}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 12,
                marginTop: 8,
              }}
            >
              <label htmlFor="footer-email" style={{ display: "none" }}>
                Email address
              </label>
              <input
                id="footer-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                disabled={status === "loading" || status === "success"}
                style={{
                  backgroundColor: "rgba(253,248,244,0.06)",
                  border: "1.5px solid rgba(196,114,45,0.25)",
                  borderRadius: 12,
                  padding: "12px 16px",
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: 14,
                  color: "#FDF8F4",
                  outline: "none",
                  width: "100%",
                  boxSizing: "border-box",
                  transition:
                    "border-color 0.2s cubic-bezier(0.4,0,0.2,1)",
                }}
                onFocus={(e) => {
                  (e.currentTarget as HTMLInputElement).style.borderColor =
                    "#C4722D";
                }}
                onBlur={(e) => {
                  (e.currentTarget as HTMLInputElement).style.borderColor =
                    "rgba(196,114,45,0.25)";
                }}
              />

              <button
                type="submit"
                disabled={status === "loading" || status === "success"}
                style={{
                  backgroundColor:
                    status === "success" ? "#2d5016" : "#C4722D",
                  border: "none",
                  borderRadius: 12,
                  padding: "12px 24px",
                  fontFamily: "'Montserrat', sans-serif",
                  fontWeight: 700,
                  fontSize: 13,
                  letterSpacing: "0.07em",
                  textTransform: "uppercase",
                  color: "#FDF8F4",
                  cursor:
                    status === "loading" || status === "success"
                      ? "default"
                      : "pointer",
                  opacity: status === "loading" ? 0.7 : 1,
                  transition:
                    "background-color 0.2s cubic-bezier(0.4,0,0.2,1), transform 0.15s cubic-bezier(0.4,0,0.2,1), opacity 0.2s cubic-bezier(0.4,0,0.2,1)",
                }}
                onMouseEnter={(e) => {
                  if (status !== "loading" && status !== "success") {
                    (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                      "#b3611f";
                    (e.currentTarget as HTMLButtonElement).style.transform =
                      "scale(1.02)";
                  }
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                    status === "success" ? "#2d5016" : "#C4722D";
                  (e.currentTarget as HTMLButtonElement).style.transform =
                    "scale(1)";
                }}
                onMouseDown={(e) => {
                  if (status !== "loading" && status !== "success") {
                    (e.currentTarget as HTMLButtonElement).style.transform =
                      "scale(0.98)";
                  }
                }}
                onMouseUp={(e) => {
                  if (status !== "loading" && status !== "success") {
                    (e.currentTarget as HTMLButtonElement).style.transform =
                      "scale(1)";
                  }
                }}
                onFocus={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.outline =
                    "2px solid #C4722D";
                  (e.currentTarget as HTMLButtonElement).style.outlineOffset = "3px";
                }}
                onBlur={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.outline = "none";
                }}
              >
                {status === "loading"
                  ? "Subscribing..."
                  : status === "success"
                  ? "Subscribed!"
                  : "Subscribe"}
              </button>

              {status === "success" && (
                <p
                  role="status"
                  style={{
                    color: "#C4722D",
                    fontSize: 13,
                    fontWeight: 600,
                    margin: 0,
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                  }}
                >
                  Thanks! We'll be in touch.
                </p>
              )}
              {status === "error" && (
                <p
                  role="alert"
                  style={{
                    color: "#c0392b",
                    fontSize: 13,
                    fontWeight: 500,
                    margin: 0,
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                  }}
                >
                  Oops! Something went wrong. Try again.
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Divider */}
        <div
          style={{
            height: 1,
            backgroundColor: "rgba(196,114,45,0.15)",
            marginBottom: 32,
          }}
          aria-hidden="true"
        />

        {/* Bottom Row */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 16,
          }}
        >
          <p
            style={{
              color: "#A89080",
              fontSize: 13,
              margin: 0,
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              lineHeight: 1.6,
            }}
          >
            &copy; {new Date().getFullYear()} CrispBite. All rights reserved.
          </p>

          <p
            style={{
              color: "#A89080",
              fontSize: 13,
              margin: 0,
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              lineHeight: 1.6,
              display: "flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#C4722D"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
            Made with love in India
          </p>
        </div>
      </div>
    </footer>
  );
}