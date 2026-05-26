"use client";
export const dynamic = 'force-dynamic';

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "../../components/CartContext";

export default function ShopPage() {
  const { addItem } = useCart() ?? { addItem: () => {} };
  const router = useRouter();

  const products = [
    {
      id: 1,
      img: "/product-1.jpg",
      name: "double-stacked smash burger",
      description: "A double-stacked smash burger with crispy caramelized beef patties, American cheese, pickles, and special sauce in a toasted brioche bun.",
      price: 249,
    },
  ];

  const [activeFilter, setActiveFilter] = useState("All Smashers");
  const [addedMap, setAddedMap] = useState<Record<number, boolean>>({});
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [navScrolled, setNavScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [subscribing, setSubscribing] = useState(false);

  const filters = ["All Smashers", "Chicken Smash", "Beef Blast", "Spicy Heat"];

  useEffect(() => {
    const handleScroll = () => setNavScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileMenuOpen]);

  // Scroll reveal
  useEffect(() => {
    const revealEls = document.querySelectorAll(".reveal");
    revealEls.forEach((el) => {
      (el as HTMLElement).style.opacity = "0";
      (el as HTMLElement).style.transform = "translateY(24px)";
    });
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).style.opacity = "1";
            (entry.target as HTMLElement).style.transform = "translateY(0)";
            (entry.target as HTMLElement).style.transition = "opacity 600ms ease-out, transform 600ms ease-out";
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  function handleAdd(p: typeof products[0]) {
    addItem({ id: p.id, name: p.name, price: p.price, quantity: 1, image: p.img });
    setAddedMap((prev) => ({ ...prev, [p.id]: true }));
    setCartCount((c) => c + 1);
    setTimeout(() => setAddedMap((prev) => ({ ...prev, [p.id]: false })), 1500);
  }

  async function handleSubscribe() {
    if (!email.trim()) return;
    setSubscribing(true);
    try {
      await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
    } catch (_) {}
    setSubscribing(false);
    setSubscribed(true);
    setEmail("");
  }

  return (
    <div style={{ backgroundColor: "var(--bg)", minHeight: "100vh", fontFamily: "'Plus Jakarta Sans', sans-serif", color: "var(--text)", overflowX: "hidden" }}>
      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');
        @import url('https://api.fontshare.com/v2/css?f[]=clash-display@500,600,700&display=swap');
        :root {
          --bg: #FDF8F4;
          --surface: #8B7355;
          --primary: #1A1510;
          --accent: #C4722D;
          --text: #1A1A1A;
          --muted: #A89080;
        }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        .reveal { opacity: 0; transform: translateY(24px); }
        .card-hover-btn { opacity: 0; transition: opacity 200ms ease; }
        @media (max-width: 768px) { .card-hover-btn { opacity: 1 !important; } }
      `}</style>

      {/* ── NAVIGATION ── */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        backgroundColor: navScrolled ? "#1A1510" : "transparent",
        borderBottom: navScrolled ? "1px solid #2E2820" : "none",
        transition: "background-color 200ms ease, border-bottom 200ms ease",
        padding: "0 32px",
        height: "72px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileMenuOpen(true)}
          aria-label="Open menu"
          style={{ display: "none", background: "none", border: "none", cursor: "pointer", padding: "8px", flexDirection: "column", gap: "5px" }}
          className="hamburger-btn"
        >
          {[0,1,2].map(i => (
            <span key={i} style={{ display: "block", width: "24px", height: "2px", backgroundColor: "#FDF8F4", borderRadius: "2px" }} />
          ))}
        </button>

        {/* Logo */}
        <button
          onClick={() => router.push("/")}
          style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: "8px" }}
        >
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="16" fill="#C4722D" />
            <path d="M8 20 Q16 10 24 20" stroke="#FDF8F4" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
            <rect x="8" y="20" width="16" height="3" rx="1.5" fill="#FDF8F4"/>
            <rect x="9" y="23" width="14" height="2" rx="1" fill="#FDF8F4"/>
          </svg>
          <span style={{ fontFamily: "'Clash Display', sans-serif", fontWeight: 700, fontSize: "1.375rem", color: "#FDF8F4", letterSpacing: "-0.02em" }}>CrispBite</span>
        </button>

        {/* Desktop nav links */}
        <div style={{ display: "flex", gap: "40px", alignItems: "center" }} className="desktop-nav">
          {[
            { label: "MENU", action: () => router.push("/shop") },
            { label: "BUILD YOUR OWN", action: () => router.push("/shop") },
            { label: "ABOUT US", action: () => router.push("/") },
            { label: "HOT DEALS", action: () => router.push("/shop") },
          ].map((link) => (
            <button
              key={link.label}
              onClick={link.action}
              style={{ background: "none", border: "none", cursor: "pointer", color: "#FDF8F4", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: "0.875rem", letterSpacing: "0.05em", textTransform: "uppercase", transition: "color 150ms ease", padding: "4px 0" }}
              onMouseEnter={e => (e.currentTarget.style.color = "#C4722D")}
              onMouseLeave={e => (e.currentTarget.style.color = "#FDF8F4")}
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Cart icon */}
        <button
          onClick={() => router.push("/checkout")}
          aria-label="View cart"
          style={{ background: "none", border: "none", cursor: "pointer", position: "relative", padding: "8px", display: "flex", alignItems: "center", justifyContent: "center" }}
          onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.08)")}
          onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#FDF8F4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/>
          </svg>
          {cartCount > 0 && (
            <span style={{ position: "absolute", top: "2px", right: "2px", width: "18px", height: "18px", borderRadius: "50%", backgroundColor: "#C4722D", color: "#FFF", fontSize: "11px", fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              {cartCount}
            </span>
          )}
        </button>

        <style>{`
          @media (max-width: 768px) {
            .desktop-nav { display: none !important; }
            .hamburger-btn { display: flex !important; }
          }
        `}</style>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div style={{ position: "fixed", inset: 0, zIndex: 200, backgroundColor: "#1A1510", display: "flex", flexDirection: "column", padding: "32px", transform: "translateX(0)", transition: "transform 280ms cubic-bezier(0.4,0,0.2,1)" }}>
          <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "48px" }}>
            <button onClick={() => setMobileMenuOpen(false)} aria-label="Close menu" style={{ background: "none", border: "none", cursor: "pointer", color: "#FDF8F4", fontSize: "24px", lineHeight: 1 }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FDF8F4" strokeWidth="2" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {[
              { label: "MENU", action: () => { router.push("/shop"); setMobileMenuOpen(false); } },
              { label: "BUILD YOUR OWN", action: () => { router.push("/shop"); setMobileMenuOpen(false); } },
              { label: "ABOUT US", action: () => { router.push("/"); setMobileMenuOpen(false); } },
              { label: "HOT DEALS", action: () => { router.push("/shop"); setMobileMenuOpen(false); } },
            ].map((link) => (
              <button
                key={link.label}
                onClick={link.action}
                style={{ background: "none", border: "none", cursor: "pointer", textAlign: "left", color: "#C4722D", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: "1.375rem", letterSpacing: "0.02em", padding: "14px 0", borderBottom: "1px solid #2E2820", minHeight: "48px" }}
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ── SHOP HERO BAND ── */}
      <section style={{ backgroundColor: "#1A1510", paddingTop: "120px", paddingBottom: "64px", paddingLeft: "clamp(24px, 5vw, 80px)", paddingRight: "clamp(24px, 5vw, 80px)" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.18em", color: "#C4722D", display: "block", marginBottom: "16px" }}>
            THE FULL LINEUP
          </span>
          <h1 style={{ fontFamily: "'Clash Display', sans-serif", fontWeight: 700, fontSize: "clamp(2.5rem, 7vw, 5.5rem)", letterSpacing: "-0.03em", lineHeight: 1.05, color: "#FDF8F4", marginBottom: "24px", maxWidth: "760px" }}>
            Every Smash.<br />Every Craving.
          </h1>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 400, fontSize: "1.125rem", lineHeight: 1.7, color: "#A89080", maxWidth: "540px" }}>
            Crispy edges. Melted cheese. Special sauce on every layer. Pick your smash and devour.
          </p>
          {/* Yellow accent bar */}
          <div style={{ width: "80px", height: "3px", backgroundColor: "#C4722D", marginTop: "32px", borderRadius: "2px" }} />
        </div>
      </section>

      {/* ── FILTER PILLS ── */}
      <section className="reveal" style={{ backgroundColor: "#FDF8F4", paddingTop: "40px", paddingBottom: "32px", paddingLeft: "clamp(24px, 5vw, 80px)", paddingRight: "clamp(24px, 5vw, 80px)", position: "sticky", top: "72px", zIndex: 50, borderBottom: "1px solid rgba(139,115,85,0.15)" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", display: "flex", gap: "12px", flexWrap: "wrap", alignItems: "center" }}>
          <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.15em", color: "#A89080", marginRight: "8px" }}>FILTER:</span>
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 600,
                fontSize: "0.8125rem",
                height: "36px",
                padding: "0 18px",
                borderRadius: "9999px",
                border: "none",
                cursor: "pointer",
                transition: "background-color 150ms ease, color 150ms ease, transform 150ms ease",
                backgroundColor: activeFilter === f ? "#C4722D" : "#E8E0D4",
                color: activeFilter === f ? "#FDF8F4" : "#1A1A1A",
                transform: activeFilter === f ? "scale(1.03)" : "scale(1)",
              }}
              onMouseEnter={e => { if (activeFilter !== f) { e.currentTarget.style.backgroundColor = "#D4C4B4"; } }}
              onMouseLeave={e => { if (activeFilter !== f) { e.currentTarget.style.backgroundColor = "#E8E0D4"; } }}
            >
              {f}
            </button>
          ))}
          <span style={{ marginLeft: "auto", fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "0.8125rem", color: "#A89080" }}>
            {products.length} item{products.length !== 1 ? "s" : ""}
          </span>
        </div>
      </section>

      {/* ── PRODUCT GRID ── */}
      <section style={{ paddingTop: "64px", paddingBottom: "96px", paddingLeft: "clamp(24px, 5vw, 80px)", paddingRight: "clamp(24px, 5vw, 80px)" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "32px" }}>
            {products.map((p, idx) => (
              <article
                key={p.id}
                className="reveal"
                style={{
                  backgroundColor: "#FFFFFF",
                  borderRadius: "16px",
                  overflow: "hidden",
                  boxShadow: hoveredCard === p.id ? "0 16px 48px rgba(26,21,16,0.18)" : "0 4px 16px rgba(26,21,16,0.08)",
                  transform: hoveredCard === p.id ? "translateY(-8px)" : "translateY(0)",
                  transition: "transform 300ms cubic-bezier(0.4,0,0.2,1), box-shadow 300ms cubic-bezier(0.4,0,0.2,1)",
                  cursor: "pointer",
                  opacity: 0,
                  animationDelay: `${idx * 80}ms`,
                  display: "flex",
                  flexDirection: "column",
                }}
                onMouseEnter={() => setHoveredCard(p.id)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                {/* Card image */}
                <div
                  onClick={() => router.push(`/product?id=${p.id}`)}
                  style={{ overflow: "hidden", backgroundColor: "#1A1510", position: "relative" }}
                >
                  {/* Distressed texture overlay */}
                  <div style={{
                    position: "absolute", inset: 0, zIndex: 1,
                    backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.4'/%3E%3C/svg%3E\")",
                    opacity: hoveredCard === p.id ? 0.06 : 0.14,
                    transition: "opacity 200ms ease-out",
                    mixBlendMode: "multiply",
                    pointerEvents: "none",
                  }} />
                  <img
                    src={p.img}
                    alt={`${p.name} - CrispBite smash burger`}
                    style={{
                      width: "100%",
                      aspectRatio: "1/1",
                      objectFit: "cover",
                      display: "block",
                      filter: "brightness(0.92) contrast(1.1)",
                      transform: hoveredCard === p.id ? "scale(1.05)" : "scale(1)",
                      transition: "transform 600ms ease",
                    }}
                  />
                  {/* New badge */}
                  <div style={{ position: "absolute", top: "16px", left: "16px", zIndex: 2, backgroundColor: "#C4722D", color: "#FDF8F4", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "0.6875rem", textTransform: "uppercase", letterSpacing: "0.12em", padding: "4px 10px", borderRadius: "9999px" }}>
                    Fan Fave
                  </div>
                </div>

                {/* Card body */}
                <div style={{ padding: "20px 20px 8px 20px", flex: 1, display: "flex", flexDirection: "column", gap: "6px" }}>
                  <button
                    onClick={() => router.push(`/product?id=${p.id}`)}
                    style={{ background: "none", border: "none", cursor: "pointer", textAlign: "left", padding: 0 }}
                  >
                    <h3 style={{ fontFamily: "'Clash Display', sans-serif", fontWeight: 600, fontSize: "1.125rem", letterSpacing: "-0.01em", color: "#1A1A1A", textTransform: "capitalize", lineHeight: 1.2 }}>
                      {p.name}
                    </h3>
                  </button>
                  <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 400, fontSize: "0.8125rem", lineHeight: 1.5, color: "#A89080", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                    {p.description}
                  </p>
                  {/* Tags row */}
                  <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginTop: "4px" }}>
                    {["Beef", "Double Patty", "Crispy"].map(tag => (
                      <span key={tag} style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: "0.625rem", textTransform: "uppercase", letterSpacing: "0.1em", color: "#8B7355", backgroundColor: "#F0EAE0", padding: "3px 8px", borderRadius: "9999px" }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card footer */}
                <div style={{ padding: "12px 20px 20px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "1px solid #F0EAE0", marginTop: "8px" }}>
                  <div>
                    <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "1.25rem", color: "#C4722D", letterSpacing: "-0.01em" }}>
                      ₹{p.price.toLocaleString("en-IN")}
                    </span>
                  </div>
                  <button
                    className="card-hover-btn"
                    onClick={(e) => { e.stopPropagation(); handleAdd(p); }}
                    style={{
                      opacity: hoveredCard === p.id ? 1 : 0,
                      height: "40px",
                      padding: "0 20px",
                      borderRadius: "8px",
                      border: "none",
                      cursor: "pointer",
                      backgroundColor: addedMap[p.id] ? "#1A1510" : "#C4722D",
                      color: "#FDF8F4",
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontWeight: 700,
                      fontSize: "0.8125rem",
                      textTransform: "uppercase",
                      letterSpacing: "0.06em",
                      transition: "opacity 200ms ease, background-color 200ms ease, transform 180ms ease",
                      transform: hoveredCard === p.id ? "scale(1.02)" : "scale(1)",
                      whiteSpace: "nowrap",
                    }}
                    onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.04)"; }}
                    onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; }}
                    onMouseDown={e => { e.currentTarget.style.transform = "scale(0.97)"; }}
                    onMouseUp={e => { e.currentTarget.style.transform = "scale(1.02)"; }}
                  >
                    {addedMap[p.id] ? "Added ✓" : "ADD"}
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Empty state for filtered views */}
          {activeFilter !== "All Smashers" && (
            <div className="reveal" style={{ textAlign: "center", padding: "80px 32px", color: "#A89080" }}>
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#C4722D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ margin: "0 auto 24px" }}>
                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
              <p style={{ fontFamily: "'Clash Display', sans-serif", fontWeight: 600, fontSize: "1.25rem", color: "#1A1A1A", marginBottom: "8px" }}>More {activeFilter} options dropping soon</p>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "0.9375rem", lineHeight: 1.6 }}>Stay tuned — our kitchen is working on it.</p>
              <button
                onClick={() => setActiveFilter("All Smashers")}
                style={{ marginTop: "24px", height: "44px", padding: "0 28px", borderRadius: "9999px", border: "2px solid #C4722D", cursor: "pointer", backgroundColor: "transparent", color: "#C4722D", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: "0.875rem", transition: "background-color 150ms ease, color 150ms ease" }}
                onMouseEnter={e => { e.currentTarget.style.backgroundColor = "#C4722D"; e.currentTarget.style.color = "#FDF8F4"; }}
                onMouseLeave={e => { e.currentTarget.style.backgroundColor = "transparent"; e.currentTarget.style.color = "#C4722D"; }}
              >
                View All Smashers
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ── BUILD YOUR OWN — PROMO BAND ── */}
      <section className="reveal" style={{ backgroundColor: "#1A1510", overflow: "hidden" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", display: "grid", gridTemplateColumns: "clamp(280px, 55%, 680px) 1fr", minHeight: "440px" }}>
          {/* Left: image */}
          <div style={{ overflow: "hidden", position: "relative" }}>
            <img
              src="/product-1.jpg"
              alt="CrispBite burger ingredients artfully arranged"
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", filter: "grayscale(0.2) brightness(0.78) contrast(1.1)", minHeight: "440px" }}
            />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, transparent 70%, #1A1510 100%)" }} />
          </div>
          {/* Right: text */}
          <div style={{ padding: "clamp(40px, 6vw, 80px) clamp(32px, 5vw, 64px)", display: "flex", flexDirection: "column", justifyContent: "center", gap: "24px" }}>
            <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.18em", color: "#C4722D" }}>CUSTOM BUILD</span>
            <h2 style={{ fontFamily: "'Clash Display', sans-serif", fontWeight: 700, fontSize: "clamp(2rem, 4vw, 3.5rem)", letterSpacing: "-0.03em", lineHeight: 1.1, color: "#FDF8F4" }}>
              Your Rules.<br />Your Stack.
            </h2>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 400, fontSize: "1rem", lineHeight: 1.7, color: "#A89080", maxWidth: "360px" }}>
              Pick your patty, stack your cheese, choose your heat. We smash it exactly how you want it.
            </p>
            <button
              onClick={() => router.push("/shop")}
              style={{ alignSelf: "flex-start", height: "52px", padding: "0 28px", borderRadius: "9999px", border: "none", cursor: "pointer", backgroundColor: "#C4722D", color: "#FDF8F4", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "0.9375rem", letterSpacing: "0.04em", transition: "transform 180ms ease, box-shadow 180ms ease" }}
              onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.03)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(196,114,45,0.4)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = "none"; }}
              onMouseDown={e => { e.currentTarget.style.transform = "scale(0.97)"; }}
              onMouseUp={e => { e.currentTarget.style.transform = "scale(1.02)"; }}
            >
              CREATE YOUR SMASH
            </button>
          </div>
        </div>
        <style>{`
          @media (max-width: 768px) {
            .build-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </section>

      {/* ── WHY OUR SMASH ── */}
      <section className="reveal" style={{ backgroundColor: "#1A1510", paddingTop: "96px", paddingBottom: "96px", paddingLeft: "clamp(24px, 5vw, 80px)", paddingRight: "clamp(24px, 5vw, 80px)" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "64px" }}>
            <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.18em", color: "#C4722D", display: "block", marginBottom: "16px" }}>THE DIFFERENCE</span>
            <h2 style={{ fontFamily: "'Clash Display', sans-serif", fontWeight: 700, fontSize: "clamp(2rem, 5vw, 3.5rem)", letterSpacing: "-0.03em", lineHeight: 1.1, color: "#FDF8F4" }}>
              Why Our Smash Hits Different
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "48px" }}>
            {[
              {
                title: "Crispy Edge",
                desc: "We smash the patty hard against a 400°C griddle. Those lacy, caramelized edges? Non-negotiable.",
                icon: (
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#C4722D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2c0 0-4 4-4 9a4 4 0 008 0c0-5-4-9-4-9z"/><path d="M12 11c0 0-2 2-2 4.5a2 2 0 004 0C14 13 12 11 12 11z"/>
                  </svg>
                ),
              },
              {
                title: "Secret Sauce",
                desc: "Three years in the making. A house-blend of umami, tang, and heat that we're not sharing. Ever.",
                icon: (
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#C4722D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                  </svg>
                ),
              },
              {
                title: "Fresh Brioche",
                desc: "Baked every morning. Toasted to order. Soft inside, golden outside — the only bun worthy of the smash.",
                icon: (
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#C4722D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 17h18"/><path d="M5 17V8a7 7 0 0114 0v9"/><rect x="7" y="13" width="10" height="4" rx="1"/>
                  </svg>
                ),
              },
            ].map((feat, i) => (
              <div key={feat.title} className="reveal" style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: "20px" }}>
                <div style={{ width: "80px", height: "80px", borderRadius: "50%", border: "2px solid #C4722D", backgroundColor: "#282828", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  {feat.icon}
                </div>
                <h3 style={{ fontFamily: "'Clash Display', sans-serif", fontWeight: 600, fontSize: "1.25rem", letterSpacing: "-0.01em", color: "#FDF8F4" }}>{feat.title}</h3>
                <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 400, fontSize: "0.9375rem", lineHeight: 1.7, color: "#A89080", maxWidth: "300px" }}>{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="reveal" style={{ backgroundColor: "#F5F0E8", paddingTop: "96px", paddingBottom: "96px" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", paddingLeft: "clamp(24px, 5vw, 80px)", paddingRight: "clamp(24px, 5vw, 80px)", marginBottom: "48px" }}>
          <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.18em", color: "#C4722D", display: "block", marginBottom: "12px" }}>STRAIGHT FROM THE STREET</span>
          <h2 style={{ fontFamily: "'Clash Display', sans-serif", fontWeight: 700, fontSize: "clamp(1.75rem, 4vw, 3rem)", letterSpacing: "-0.03em", color: "#1A1A1A" }}>Testimonials From The Street</h2>
        </div>
        <div style={{ display: "flex", gap: "24px", overflowX: "auto", paddingLeft: "clamp(24px, 5vw, 80px)", paddingRight: "clamp(24px, 5vw, 80px)", paddingBottom: "16px", scrollbarWidth: "none", WebkitOverflowScrolling: "touch", cursor: "grab" }}>
          {[
            { quote: "Bro this is genuinely the best burger I've had in the city. Those crispy edges got me hooked forever.", name: "Arjun S.", loc: "Mumbai", initials: "AS" },
            { quote: "Ordered at midnight, got it in 28 mins. Still hot. Still insane. The secret sauce is actually something else.", name: "Priya K.", loc: "Bangalore", initials: "PK" },
            { quote: "₹249 for this? Bruh that's robbery — they should charge more. The double stack is filthy good.", name: "Rohan M.", loc: "Delhi", initials: "RM" },
            { quote: "I've had smash burgers abroad but CrispBite just goes different. The brioche bun changes everything.", name: "Sneha R.", loc: "Pune", initials: "SR" },
          ].map((t, i) => (
            <div key={i} style={{ flexShrink: 0, width: "clamp(300px, 80vw, 480px)", backgroundColor: "#FFFFFF", borderRadius: "16px", padding: "32px", boxShadow: "0 6px 24px rgba(26,21,16,0.06)" }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="#C4722D" style={{ marginBottom: "16px", opacity: 0.6 }}>
                <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1zm12 0c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"/>
              </svg>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 400, fontStyle: "italic", fontSize: "1.0625rem", lineHeight: 1.6, color: "#4A4A4A", marginBottom: "24px" }}>"{t.quote}"</p>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div style={{ width: "40px", height: "40px", borderRadius: "50%", backgroundColor: "#C4722D", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "0.75rem", color: "#FDF8F4" }}>{t.initials}</span>
                </div>
                <div>
                  <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: "0.9375rem", color: "#1A1A1A" }}>{t.name}</p>
                  <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "0.8125rem", color: "#A89080" }}>{t.loc}</p>
                </div>
                <div style={{ marginLeft: "auto", display: "flex", gap: "2px" }}>
                  {[1,2,3,4,5].map(s => (
                    <svg key={s} width="14" height="14" viewBox="0 0 24 24" fill="#C4722D">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                    </svg>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ backgroundColor: "#121212", paddingTop: "64px", paddingBottom: "32px", paddingLeft: "clamp(24px, 5vw, 80px)", paddingRight: "clamp(24px, 5vw, 80px)" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          {/* 4-col grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "48px", marginBottom: "48px" }}>
            {/* Col 1: Brand */}
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <button onClick={() => router.push("/")} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: "8px", alignSelf: "flex-start" }}>
                <svg width="40" height="40" viewBox="0 0 32 32" fill="none">
                  <circle cx="16" cy="16" r="16" fill="#C4722D" />
                  <path d="M8 20 Q16 10 24 20" stroke="#FDF8F4" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
                  <rect x="8" y="20" width="16" height="3" rx="1.5" fill="#FDF8F4"/>
                  <rect x="9" y="23" width="14" height="2" rx="1" fill="#FDF8F4"/>
                </svg>
                <span style={{ fontFamily: "'Clash Display', sans-serif", fontWeight: 700, fontSize: "1.5rem", color: "#C4722D" }}>CrispBite</span>
              </button>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 400, fontSize: "0.8125rem", lineHeight: 1.6, color: "#888888", maxWidth: "220px" }}>Smash. Crave. Repeat. Street food energy, chef-level craft.</p>
              <div style={{ display: "flex", gap: "16px", marginTop: "8px" }}>
                <button onClick={() => {}} aria-label="Instagram" style={{ background: "none", border: "none", cursor: "pointer", padding: "4px" }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FDFDFD" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                  </svg>
                </button>
                <button onClick={() => {}} aria-label="Facebook" style={{ background: "none", border: "none", cursor: "pointer", padding: "4px" }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FDFDFD" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
                  </svg>
                </button>
              </div>
            </div>

            {/* Col 2: Shop */}
            <div>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "0.6875rem", textTransform: "uppercase", letterSpacing: "0.15em", color: "#C4722D", marginBottom: "20px" }}>SHOP</p>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {["Menu", "Custom Burger", "Deals", "Gift Cards"].map(l => (
                  <button key={l} onClick={() => router.push("/shop")} style={{ background: "none", border: "none", cursor: "pointer", textAlign: "left", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 400, fontSize: "0.875rem", color: "#B0B0B0", transition: "color 150ms ease", padding: 0 }}
                    onMouseEnter={e => (e.currentTarget.style.color = "#FDF8F4")}
                    onMouseLeave={e => (e.currentTarget.style.color = "#B0B0B0")}>
                    {l}
                  </button>
                ))}
              </div>
            </div>

            {/* Col 3: Learn */}
            <div>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "0.6875rem", textTransform: "uppercase", letterSpacing: "0.15em", color: "#C4722D", marginBottom: "20px" }}>LEARN</p>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {["Our Story", "FAQs", "Contact Us"].map(l => (
                  <button key={l} onClick={() => router.push("/")} style={{ background: "none", border: "none", cursor: "pointer", textAlign: "left", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 400, fontSize: "0.875rem", color: "#B0B0B0", transition: "color 150ms ease", padding: 0 }}
                    onMouseEnter={e => (e.currentTarget.style.color = "#FDF8F4")}
                    onMouseLeave={e => (e.currentTarget.style.color = "#B0B0B0")}>
                    {l}
                  </button>
                ))}
              </div>
            </div>

            {/* Col 4: Newsletter */}
            <div>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: "1rem", color: "#FFFFFF", marginBottom: "16px" }}>Stay in the loop</p>
              {subscribed ? (
                <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "0.875rem", color: "#C4722D", fontWeight: 600 }}>🎉 Thanks for subscribing!</p>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    style={{ height: "48px", border: "1px solid #444444", borderRadius: "8px", backgroundColor: "#222222", color: "#FDFDFD", fontSize: "0.875rem", padding: "0 16px", fontFamily: "'Plus Jakarta Sans', sans-serif", outline: "none", width: "100%" }}
                    onKeyDown={e => e.key === "Enter" && handleSubscribe()}
                  />
                  <button
                    onClick={handleSubscribe}
                    disabled={subscribing}
                    style={{ height: "48px", backgroundColor: "#C4722D", color: "#FFFFFF", border: "none", borderRadius: "8px", cursor: subscribing ? "not-allowed" : "pointer", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "0.875rem", letterSpacing: "0.06em", transition: "transform 180ms ease, opacity 150ms ease", opacity: subscribing ? 0.7 : 1, textTransform: "uppercase" }}
                    onMouseEnter={e => { if (!subscribing) e.currentTarget.style.transform = "scale(1.02)"; }}
                    onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; }}
                  >
                    {subscribing ? "Subscribing…" : "SUBSCRIBE"}
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Bottom strip */}
          <div style={{ borderTop: "1px solid #333333", paddingTop: "24px", display: "flex", flexWrap: "wrap", gap: "16px", alignItems: "center", justifyContent: "space-between" }}>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 400, fontSize: "0.75rem", color: "#888888" }}>
              © 2025 CrispBite. All rights reserved.{" "}
              <button onClick={() => {}} style={{ background: "none", border: "none", cursor: "pointer", color: "#888888", fontSize: "0.75rem", fontFamily: "'Plus Jakarta Sans', sans-serif", textDecoration: "underline", padding: 0 }}>Privacy Policy</button>
              {" · "}
              <button onClick={() => {}} style={{ background: "none", border: "none", cursor: "pointer", color: "#888888", fontSize: "0.75rem", fontFamily: "'Plus Jakarta Sans', sans-serif", textDecoration: "underline", padding: 0 }}>Terms</button>
            </p>
            <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
              {/* Payment icons */}
              {["VISA", "MC", "UPI", "GPay"].map(p => (
                <div key={p} style={{ height: "28px", padding: "0 8px", backgroundColor: "#222222", borderRadius: "4px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "0.625rem", color: "#B0B0B0", letterSpacing: "0.04em" }}>{p}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}