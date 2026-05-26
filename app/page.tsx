"use client";
import { useState, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { useCart } from "../components/CartContext"

const products = [
  {
    id: 1,
    img: "/product-1.jpg",
    name: "Double Smash Classic",
    description: "Double crispy beef patties, American cheese, pickles & special sauce",
    price: 249,
    tag: "BESTSELLER",
    bgColor: "#2A1A0E",
  },
  {
    id: 2,
    img: "/product-1.jpg",
    name: "Spicy Smash Stack",
    description: "Double smash patties, ghost pepper mayo, jalapeños, cheddar melt",
    price: 279,
    tag: "FIRE",
    bgColor: "#3D1008",
  },
  {
    id: 3,
    img: "/product-1.jpg",
    name: "Cheese Overload",
    description: "Triple cheese blend, caramelized onions, secret smash sauce, brioche",
    price: 269,
    tag: "CROWD FAV",
    bgColor: "#2D1E00",
  },
]

const testimonials = [
  {
    quote: "I ordered at midnight and somehow this hit harder than anything I've eaten in months. The crispy edges are absolutely unreal.",
    name: "Arjun S.",
    location: "Delhi",
    initials: "AS",
  },
  {
    quote: "Finished my placement interview, ordered CrispBite. This is what victory tastes like. The sauce is dangerously good.",
    name: "Priya M.",
    location: "Bangalore",
    initials: "PM",
  },
  {
    quote: "My hostel floor now places group orders every Friday. We've tried everything — nothing comes close to the smash crust.",
    name: "Rahul K.",
    location: "Pune",
    initials: "RK",
  },
  {
    quote: "The pickles and sauce ratio is perfect. Someone in this kitchen knows what they're doing. Ordered 3 times this week.",
    name: "Sneha V.",
    location: "Mumbai",
    initials: "SV",
  },
]

const features = [
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M16 4 C16 4 8 10 8 18 C8 22.4 11.6 26 16 26 C20.4 26 24 22.4 24 18 C24 10 16 4 16 4Z" fill="#C4722D" />
        <path d="M16 14 C16 14 12 17 12 20 C12 22.2 13.8 24 16 24 C18.2 24 20 22.2 20 20 C20 17 16 14 16 14Z" fill="#FDF8F4" />
      </svg>
    ),
    heading: "The Smash Crust",
    desc: "Pressed hard on a screaming-hot flat top. That lacy, caramelized crust doesn't happen in ovens — it's pure contact heat.",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="16" r="10" stroke="#C4722D" strokeWidth="2" fill="none" />
        <path d="M10 16 Q13 12 16 16 Q19 20 22 16" stroke="#C4722D" strokeWidth="2" strokeLinecap="round" fill="none" />
        <circle cx="16" cy="16" r="3" fill="#C4722D" />
      </svg>
    ),
    heading: "The Secret Sauce",
    desc: "A recipe that's been through 47 iterations. Tangy, smoky, slightly sweet. We're not telling you what's in it.",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M6 22 Q16 8 26 22" stroke="#C4722D" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <path d="M8 24 L24 24" stroke="#C4722D" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="16" cy="14" r="3" fill="#C4722D" />
      </svg>
    ),
    heading: "Brioche Only",
    desc: "Toasted brioche bun, buttered edge. Soft enough to compress, strong enough to hold the double stack together.",
  },
]

export default function HomePage() {
  const router = useRouter()
  const { addItem } = useCart()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [addedId, setAddedId] = useState<number | null>(null)
  const [email, setEmail] = useState("")
  const [subscribed, setSubscribed] = useState(false)
  const [cartCount, setCartCount] = useState(0)
  const carouselRef = useRef<HTMLDivElement>(null)
  const isDragging = useRef(false)
  const dragStart = useRef(0)
  const scrollStart = useRef(0)

  useEffect(() => {
    const link = document.createElement("link")
    link.rel = "stylesheet"
    link.href =
      "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
    document.head.appendChild(link)
    const link2 = document.createElement("link")
    link2.rel = "stylesheet"
    link2.href =
      "https://api.fontshare.com/v2/css?f[]=clash-display@400,500,600,700&display=swap"
    document.head.appendChild(link2)
  }, [])

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed")
          }
        })
      },
      { threshold: 0.12 }
    )
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const handleAddItem = (p: typeof products[0]) => {
    addItem({ id: p.id, name: p.name, price: p.price, quantity: 1, image: p.img })
    setAddedId(p.id)
    setCartCount((c) => c + 1)
    setTimeout(() => setAddedId(null), 1500)
  }

  const handleSubscribe = async () => {
    if (!email) return
    try {
      await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      })
    } catch (_) {}
    setSubscribed(true)
    setEmail("")
  }

  const onMouseDown = (e: React.MouseEvent) => {
    isDragging.current = true
    dragStart.current = e.pageX
    scrollStart.current = carouselRef.current?.scrollLeft || 0
  }
  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current || !carouselRef.current) return
    carouselRef.current.scrollLeft = scrollStart.current - (e.pageX - dragStart.current)
  }
  const onMouseUp = () => { isDragging.current = false }

  const revealStyle = `
    .reveal { opacity: 0; transform: translateY(24px); transition: opacity 0.6s ease-out, transform 0.6s ease-out; }
    .reveal.revealed { opacity: 1; transform: translateY(0); }
    .reveal:nth-child(2) { transition-delay: 0.08s; }
    .reveal:nth-child(3) { transition-delay: 0.16s; }
    .reveal:nth-child(4) { transition-delay: 0.24s; }
    .stagger-1 { transition-delay: 0.08s !important; }
    .stagger-2 { transition-delay: 0.16s !important; }
    .stagger-3 { transition-delay: 0.24s !important; }
    @media (max-width: 768px) {
      .hero-grid { grid-template-columns: 1fr !important; }
      .split-grid { grid-template-columns: 1fr !important; }
      .feat-grid { grid-template-columns: 1fr !important; }
      .prod-grid { grid-template-columns: 1fr !important; }
      .foot-grid { grid-template-columns: 1fr !important; }
      .desktop-nav { display: none !important; }
      .mobile-ham { display: flex !important; }
    }
    @media (min-width: 769px) and (max-width: 1024px) {
      .prod-grid { grid-template-columns: repeat(2, 1fr) !important; }
      .feat-grid { grid-template-columns: repeat(2, 1fr) !important; }
      .foot-grid { grid-template-columns: repeat(2, 1fr) !important; }
    }
  `

  return (
    <>
      <div
        dangerouslySetInnerHTML={{
          __html: `<style>${revealStyle}</style>`,
        }}
      />

      {/* NAV */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          transition: "background-color 0.2s ease, border-color 0.2s ease",
          backgroundColor: scrolled ? "#1A1510" : "transparent",
          borderBottom: scrolled ? "1px solid #2A2018" : "1px solid transparent",
          padding: "0 40px",
          height: "72px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontFamily: "'Plus Jakarta Sans', sans-serif",
        }}
      >
        <button
          onClick={() => router.push("/")}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            padding: "4px 0",
          }}
        >
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <rect width="32" height="32" rx="8" fill="#C4722D" />
            <path d="M8 20 Q16 10 24 20" stroke="#FDF8F4" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            <rect x="6" y="21" width="20" height="4" rx="2" fill="#FDF8F4" />
            <rect x="10" y="8" width="12" height="3" rx="1.5" fill="#FDF8F4" opacity="0.6" />
          </svg>
          <span
            style={{
              fontFamily: "'Clash Display', sans-serif",
              fontWeight: 700,
              fontSize: "1.25rem",
              color: "#C4722D",
              letterSpacing: "-0.02em",
            }}
          >
            CrispBite
          </span>
        </button>

        <div
          className="desktop-nav"
          style={{ display: "flex", gap: "40px", alignItems: "center" }}
        >
          {[
            { label: "MENU", action: () => router.push("/shop") },
            { label: "BUILD YOUR OWN", action: () => router.push("/shop") },
            { label: "ABOUT US", action: () => document.getElementById("about-us")?.scrollIntoView({ behavior: "smooth" }) },
            { label: "HOT DEALS", action: () => router.push("/shop") },
          ].map((link) => (
            <button
              key={link.label}
              onClick={link.action}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "#FDF8F4",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 600,
                fontSize: "0.8125rem",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                padding: "4px 0",
                transition: "color 0.2s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#C4722D")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#FDF8F4")}
            >
              {link.label}
            </button>
          ))}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <button
            onClick={() => router.push("/checkout")}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              position: "relative",
              padding: "4px",
            }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" stroke="#FDF8F4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <line x1="3" y1="6" x2="21" y2="6" stroke="#FDF8F4" strokeWidth="2" strokeLinecap="round" />
              <path d="M16 10a4 4 0 01-8 0" stroke="#FDF8F4" strokeWidth="2" strokeLinecap="round" />
            </svg>
            {cartCount > 0 && (
              <span
                style={{
                  position: "absolute",
                  top: "-2px",
                  right: "-2px",
                  background: "#C4722D",
                  color: "#FDF8F4",
                  fontSize: "0.6875rem",
                  fontWeight: 700,
                  width: "18px",
                  height: "18px",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                }}
              >
                {cartCount}
              </span>
            )}
          </button>

          <button
            className="mobile-ham"
            style={{
              display: "none",
              background: "none",
              border: "none",
              cursor: "pointer",
              flexDirection: "column",
              gap: "5px",
              padding: "4px",
            }}
            onClick={() => setMobileOpen(true)}
          >
            <span style={{ display: "block", width: "24px", height: "2px", background: "#FDF8F4", borderRadius: "2px" }} />
            <span style={{ display: "block", width: "24px", height: "2px", background: "#FDF8F4", borderRadius: "2px" }} />
            <span style={{ display: "block", width: "18px", height: "2px", background: "#FDF8F4", borderRadius: "2px" }} />
          </button>
        </div>
      </nav>

      {/* MOBILE NAV OVERLAY */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 200,
          backgroundColor: "#1A1510",
          transform: mobileOpen ? "translateX(0)" : "translateX(-100%)",
          transition: "transform 280ms cubic-bezier(0.4,0,0.2,1)",
          display: "flex",
          flexDirection: "column",
          padding: "32px 40px",
        }}
      >
        <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "48px" }}>
          <button
            onClick={() => setMobileOpen(false)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "#FDF8F4",
              fontSize: "1.5rem",
              lineHeight: 1,
              padding: "8px",
            }}
          >
            ✕
          </button>
        </div>
        {[
          { label: "MENU", action: () => { setMobileOpen(false); router.push("/shop") } },
          { label: "BUILD YOUR OWN", action: () => { setMobileOpen(false); router.push("/shop") } },
          { label: "ABOUT US", action: () => { setMobileOpen(false); setTimeout(() => document.getElementById("about-us")?.scrollIntoView({ behavior: "smooth" }), 100) } },
          { label: "HOT DEALS", action: () => { setMobileOpen(false); router.push("/shop") } },
        ].map((link) => (
          <button
            key={link.label}
            onClick={link.action}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "#C4722D",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 600,
              fontSize: "1.375rem",
              letterSpacing: "0.02em",
              textTransform: "uppercase",
              textAlign: "left",
              padding: "0",
              height: "64px",
              display: "flex",
              alignItems: "center",
              borderBottom: "1px solid #2A2018",
            }}
          >
            {link.label}
          </button>
        ))}
      </div>

      {/* HERO SECTION */}
      <section
        style={{
          position: "relative",
          width: "100%",
          height: "80vh",
          minHeight: "540px",
          overflow: "hidden",
        }}
      >
        <img
          src="/product-1.jpg"
          alt="CrispBite double smash burger — crispy beef patties, American cheese, pickles and special sauce"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",
            filter: "brightness(0.85) contrast(1.15)",
            display: "block",
          }}
        />

        {/* DISTRESSED TEXTURE OVERLAY — Visual Fingerprint */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='400' height='400' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
            backgroundSize: "300px 300px",
            opacity: 0.18,
            mixBlendMode: "multiply",
            pointerEvents: "none",
            transition: "opacity 0.2s ease-out",
          }}
        />

        {/* Dark gradient scrim for text legibility */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to top, rgba(26,21,16,0.85) 0%, rgba(26,21,16,0.3) 50%, transparent 100%)",
            pointerEvents: "none",
          }}
        />

        {/* Hero text — bottom left */}
        <div
          style={{
            position: "absolute",
            bottom: "0",
            left: "0",
            right: "0",
            padding: "48px 48px 56px",
            maxWidth: "800px",
          }}
        >
          <span
            style={{
              display: "inline-block",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 600,
              fontSize: "0.75rem",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#C4722D",
              marginBottom: "16px",
            }}
          >
            Street Food. No Filter.
          </span>
          <h1
            style={{
              fontFamily: "'Clash Display', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(3rem, 8vw, 6rem)",
              letterSpacing: "-0.04em",
              lineHeight: 1.0,
              color: "#FDF8F4",
              margin: "0 0 16px",
            }}
          >
            Smash.
            <br />
            <span style={{ color: "#C4722D" }}>Crave.</span>
            <br />
            Repeat.
          </h1>
          <p
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 500,
              fontSize: "clamp(1rem, 2.5vw, 1.25rem)",
              letterSpacing: "0.01em",
              lineHeight: 1.5,
              color: "#E8DDD4",
              margin: "0 0 32px",
              maxWidth: "480px",
            }}
          >
            Double-stacked crispy beef, melted American cheese, pickles &amp; the sauce you'll dream about.
          </p>

          <div style={{ display: "flex", alignItems: "center", gap: "16px", flexWrap: "wrap" }}>
            <button
              onClick={() => router.push("/shop")}
              style={{
                height: "56px",
                padding: "0 40px",
                backgroundColor: "#C4722D",
                color: "#FDF8F4",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 700,
                fontSize: "1rem",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                transition: "transform 0.18s ease, box-shadow 0.18s ease",
                boxShadow: "0 8px 24px rgba(196,114,45,0.4)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.02)"
                e.currentTarget.style.boxShadow = "0 12px 32px rgba(196,114,45,0.5)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)"
                e.currentTarget.style.boxShadow = "0 8px 24px rgba(196,114,45,0.4)"
              }}
              onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.98)")}
              onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
            >
              ORDER NOW
            </button>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                color: "#E8DDD4",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: "0.875rem",
                fontWeight: 400,
              }}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M8 1l1.8 3.6L14 5.4l-3 2.9.7 4.1L8 10.5l-3.7 1.9.7-4.1-3-2.9 4.2-.8z" fill="#C4722D" />
              </svg>
              Delivering fresh in 25 mins
            </div>
          </div>

          {/* Trust signals */}
          <div
            style={{
              display: "flex",
              gap: "24px",
              marginTop: "24px",
              flexWrap: "wrap",
            }}
          >
            {[
              { icon: "★", text: "4.8 / 5 (2,400+ orders)" },
              { icon: "↑", text: "Made fresh daily" },
              { icon: "₹", text: "Free delivery above ₹499" },
            ].map((trust) => (
              <span
                key={trust.text}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: "0.8125rem",
                  fontWeight: 500,
                  color: "#A89080",
                }}
              >
                <span style={{ color: "#C4722D", fontSize: "0.75rem" }}>{trust.icon}</span>
                {trust.text}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* TAGLINE BAND */}
      <section
        style={{
          backgroundColor: "#1A1510",
          padding: "56px 48px",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          className="reveal"
          style={{
            position: "relative",
            zIndex: 1,
          }}
        >
          <h2
            style={{
              fontFamily: "'Clash Display', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(2rem, 5vw, 4rem)",
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
              color: "#FDF8F4",
              margin: 0,
            }}
          >
            Crave the Crunch.{" "}
            <span style={{ color: "#C4722D" }}>Taste the Heat.</span>
          </h2>
          <div
            style={{
              width: "80px",
              height: "2px",
              backgroundColor: "#C4722D",
              margin: "20px auto 0",
            }}
          />
          <p
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 400,
              fontSize: "1rem",
              color: "#A89080",
              marginTop: "20px",
              lineHeight: 1.7,
              maxWidth: "560px",
              marginLeft: "auto",
              marginRight: "auto",
            }}
          >
            No fluff. No fillers. Just a double-stacked smash burger that earns its ₹249 every single time.
          </p>
        </div>
      </section>

      {/* SCROLLING TICKER */}
      <div
        style={{
          backgroundColor: "#C4722D",
          overflow: "hidden",
          padding: "14px 0",
          whiteSpace: "nowrap",
        }}
      >
        <div
          style={{
            display: "inline-block",
            animation: "ticker 20s linear infinite",
            fontFamily: "'Clash Display', sans-serif",
            fontWeight: 600,
            fontSize: "0.875rem",
            letterSpacing: "0.12em",
            color: "#FDF8F4",
            textTransform: "uppercase",
          }}
        >
          {Array(6).fill("SMASH IT  ·  CRISPY EDGES  ·  SECRET SAUCE  ·  FRESH BRIOCHE  ·  ₹249 FLAT  ·  DOUBLE STACK  ·  ").join("")}
        </div>
        <div
          dangerouslySetInnerHTML={{
            __html: `<style>@keyframes ticker { from { transform: translateX(0); } to { transform: translateX(-50%); } }</style>`,
          }}
        />
      </div>

      {/* PRODUCT LINEUP */}
      <section
        style={{
          backgroundColor: "#FDF8F4",
          padding: "96px 48px",
        }}
      >
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div className="reveal" style={{ marginBottom: "64px" }}>
            <span
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 600,
                fontSize: "0.75rem",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "#C4722D",
                display: "block",
                marginBottom: "12px",
              }}
            >
              The Menu
            </span>
            <h2
              style={{
                fontFamily: "'Clash Display', sans-serif",
                fontWeight: 700,
                fontSize: "clamp(2rem, 5vw, 3.5rem)",
                letterSpacing: "-0.03em",
                lineHeight: 1.1,
                color: "#1A1510",
                margin: 0,
              }}
            >
              The Smash Burger Lineup
            </h2>
          </div>

          <div
            className="prod-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "32px",
            }}
          >
            {products.map((p, i) => (
              <article
                key={p.id}
                className={`reveal stagger-${i}`}
                style={{
                  backgroundColor: "#FFFFFF",
                  borderRadius: "16px",
                  overflow: "hidden",
                  boxShadow: "0 4px 20px rgba(26,21,16,0.08)",
                  cursor: "pointer",
                  transition: "transform 0.3s cubic-bezier(0.4,0,0.2,1), box-shadow 0.3s cubic-bezier(0.4,0,0.2,1)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-8px)"
                  e.currentTarget.style.boxShadow = "0 20px 40px rgba(26,21,16,0.16)"
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)"
                  e.currentTarget.style.boxShadow = "0 4px 20px rgba(26,21,16,0.08)"
                }}
              >
                <div
                  onClick={() =>
                    router.push(
                      `/product?name=${encodeURIComponent(p.name)}&price=${p.price}&img=${encodeURIComponent(p.img)}`
                    )
                  }
                  style={{
                    backgroundColor: p.bgColor,
                    overflow: "hidden",
                    position: "relative",
                  }}
                >
                  <img
                    src={p.img}
                    alt={p.name}
                    style={{
                      width: "100%",
                      aspectRatio: "1/1",
                      objectFit: "cover",
                      display: "block",
                      transition: "transform 0.6s ease",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                  />
                  {p.tag && (
                    <span
                      style={{
                        position: "absolute",
                        top: "16px",
                        left: "16px",
                        backgroundColor: "#C4722D",
                        color: "#FDF8F4",
                        fontFamily: "'Plus Jakarta Sans', sans-serif",
                        fontWeight: 700,
                        fontSize: "0.6875rem",
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                        padding: "4px 10px",
                        borderRadius: "4px",
                      }}
                    >
                      {p.tag}
                    </span>
                  )}
                </div>

                <div style={{ padding: "20px 20px 20px" }}>
                  <h3
                    onClick={() =>
                      router.push(
                        `/product?name=${encodeURIComponent(p.name)}&price=${p.price}&img=${encodeURIComponent(p.img)}`
                      )
                    }
                    style={{
                      fontFamily: "'Clash Display', sans-serif",
                      fontWeight: 600,
                      fontSize: "1.125rem",
                      letterSpacing: "-0.02em",
                      color: "#1A1510",
                      margin: "0 0 6px",
                      textTransform: "capitalize",
                    }}
                  >
                    {p.name}
                  </h3>
                  <p
                    style={{
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontWeight: 400,
                      fontSize: "0.875rem",
                      lineHeight: 1.5,
                      color: "#A89080",
                      margin: "0 0 16px",
                    }}
                  >
                    {p.description}
                  </p>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "'Clash Display', sans-serif",
                        fontWeight: 700,
                        fontSize: "1.375rem",
                        color: "#C4722D",
                      }}
                    >
                      ₹{p.price.toLocaleString("en-IN")}
                    </span>
                    <button
                      onClick={() => handleAddItem(p)}
                      style={{
                        height: "36px",
                        width: "80px",
                        backgroundColor: addedId === p.id ? "#1A1510" : "#C4722D",
                        color: "#FDF8F4",
                        fontFamily: "'Plus Jakarta Sans', sans-serif",
                        fontWeight: 600,
                        fontSize: "0.8125rem",
                        letterSpacing: "0.04em",
                        border: "none",
                        borderRadius: "8px",
                        cursor: "pointer",
                        transition: "background-color 0.15s ease, transform 0.18s ease",
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
                      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                      onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.98)")}
                      onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
                    >
                      {addedId === p.id ? "✓ Added" : "ADD"}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="reveal" style={{ textAlign: "center", marginTop: "56px" }}>
            <button
              onClick={() => router.push("/shop")}
              style={{
                height: "52px",
                padding: "0 48px",
                backgroundColor: "transparent",
                color: "#1A1510",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 600,
                fontSize: "0.9375rem",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                border: "2px solid #1A1510",
                borderRadius: "8px",
                cursor: "pointer",
                transition: "background-color 0.2s ease, color 0.2s ease, transform 0.18s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#1A1510"
                e.currentTarget.style.color = "#FDF8F4"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "transparent"
                e.currentTarget.style.color = "#1A1510"
              }}
            >
              VIEW ALL PRODUCTS
            </button>
          </div>
        </div>
      </section>

      {/* BUILD YOUR OWN — Editorial Split */}
      <section
        style={{
          backgroundColor: "#1A1510",
          overflow: "hidden",
        }}
      >
        <div
          className="split-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "60fr 40fr",
            minHeight: "540px",
          }}
        >
          <div
            style={{
              overflow: "hidden",
              position: "relative",
            }}
          >
            <img
              src="/product-1.jpg"
              alt="CrispBite ingredients — brioche buns, cheese slices, pickles and special sauce artfully arranged"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                aspectRatio: "4/3",
                display: "block",
                filter: "grayscale(0.2) brightness(0.8) contrast(1.1)",
                transition: "transform 0.6s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.04)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='400' height='400' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
                backgroundSize: "300px 300px",
                opacity: 0.15,
                pointerEvents: "none",
              }}
            />
          </div>

          <div
            className="reveal"
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              padding: "72px 56px",
              gap: "24px",
            }}
          >
            <span
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 600,
                fontSize: "0.75rem",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "#C4722D",
              }}
            >
              Customise
            </span>
            <h2
              style={{
                fontFamily: "'Clash Display', sans-serif",
                fontWeight: 700,
                fontSize: "clamp(2rem, 4vw, 3rem)",
                letterSpacing: "-0.03em",
                lineHeight: 1.1,
                color: "#FDF8F4",
                margin: 0,
              }}
            >
              Build Your
              <br />
              Own Smash
            </h2>
            <p
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 400,
                fontSize: "1rem",
                lineHeight: 1.7,
                color: "#A89080",
                margin: 0,
              }}
            >
              Pick your patty. Choose your heat. Stack it your way. Every combination is a new obsession waiting to happen.
            </p>
            <button
              onClick={() => router.push("/shop")}
              style={{
                alignSelf: "flex-start",
                height: "52px",
                padding: "0 32px",
                backgroundColor: "#C4722D",
                color: "#FDF8F4",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 600,
                fontSize: "0.9375rem",
                letterSpacing: "0.04em",
                border: "none",
                borderRadius: "9999px",
                cursor: "pointer",
                transition: "transform 0.18s ease, box-shadow 0.18s ease",
                boxShadow: "0 8px 24px rgba(196,114,45,0.3)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.02)"
                e.currentTarget.style.boxShadow = "0 12px 32px rgba(196,114,45,0.4)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)"
                e.currentTarget.style.boxShadow = "0 8px 24px rgba(196,114,45,0.3)"
              }}
            >
              CREATE YOUR SMASH
            </button>
          </div>
        </div>
      </section>

      {/* THE SMASH STORY */}
      <section
        id="about-us"
        style={{
          backgroundColor: "#1A1510",
          position: "relative",
          padding: "120px 48px",
          textAlign: "center",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='400'%3E%3Cfilter id='grill'%3E%3CfeTurbulence type='turbulence' baseFrequency='0.02' numOctaves='3' result='noise'/%3E%3CfeDisplacementMap in='SourceGraphic' in2='noise' scale='20' xChannelSelector='R' yChannelSelector='G'/%3E%3C/filter%3E%3Crect width='600' height='400' fill='%23333' filter='url(%23grill)'/%3E%3C/svg%3E")`,
            backgroundSize: "cover",
            opacity: 0.06,
            pointerEvents: "none",
          }}
        />
        <div className="reveal" style={{ position: "relative", zIndex: 1, maxWidth: "800px", margin: "0 auto" }}>
          <span
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 600,
              fontSize: "0.75rem",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#C4722D",
              display: "block",
              marginBottom: "16px",
            }}
          >
            Our Story
          </span>
          <h2
            style={{
              fontFamily: "'Clash Display', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)",
              letterSpacing: "-0.02em",
              lineHeight: 1.15,
              color: "#C4722D",
              margin: "0 0 32px",
            }}
          >
            The Smash Story
          </h2>
          <p
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 400,
              fontSize: "1.0625rem",
              lineHeight: 1.75,
              color: "#E8DDD4",
              margin: "0 0 24px",
            }}
          >
            CrispBite started in a 200 sq ft kitchen in Bangalore with one flat-top griddle and a stubborn idea: the only way to make a perfect patty is to smash it. Hard. Against scorching cast iron. That caramelized crust — the lacy, crackling edge — that's not an accident. That's the whole point.
          </p>
          <p
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 400,
              fontSize: "1.0625rem",
              lineHeight: 1.75,
              color: "#A89080",
              margin: 0,
            }}
          >
            Two years, 2,400+ orders, and one sauce recipe later — we're still pressing every patty by hand. Because some things shouldn't be automated.
          </p>
        </div>
      </section>

      {/* WHY OUR SMASH IS DIFFERENT */}
      <section
        style={{
          backgroundColor: "#1A1510",
          padding: "96px 48px",
          borderTop: "1px solid #2A2018",
        }}
      >
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div className="reveal" style={{ textAlign: "center", marginBottom: "72px" }}>
            <span
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 600,
                fontSize: "0.75rem",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "#C4722D",
                display: "block",
                marginBottom: "12px",
              }}
            >
              The Difference
            </span>
            <h2
              style={{
                fontFamily: "'Clash Display', sans-serif",
                fontWeight: 700,
                fontSize: "clamp(2rem, 4vw, 3rem)",
                letterSpacing: "-0.03em",
                color: "#FDF8F4",
                margin: 0,
              }}
            >
              Why Our Smash is Different
            </h2>
          </div>

          <div
            className="feat-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "48px",
            }}
          >
            {features.map((f, i) => (
              <div
                key={f.heading}
                className={`reveal stagger-${i}`}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    width: "80px",
                    height: "80px",
                    borderRadius: "50%",
                    backgroundColor: "#282018",
                    border: "2px solid #C4722D",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "24px",
                    flexShrink: 0,
                  }}
                >
                  {f.icon}
                </div>
                <h3
                  style={{
                    fontFamily: "'Clash Display', sans-serif",
                    fontWeight: 600,
                    fontSize: "1.125rem",
                    letterSpacing: "-0.01em",
                    color: "#FDF8F4",
                    margin: "0 0 12px",
                  }}
                >
                  {f.heading}
                </h3>
                <p
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontWeight: 400,
                    fontSize: "0.9375rem",
                    lineHeight: 1.65,
                    color: "#A89080",
                    margin: 0,
                    maxWidth: "300px",
                  }}
                >
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section
        style={{
          backgroundColor: "#FDF8F4",
          padding: "96px 0",
        }}
      >
        <div style={{ padding: "0 48px", maxWidth: "1280px", margin: "0 auto 48px" }}>
          <div className="reveal">
            <span
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 600,
                fontSize: "0.75rem",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "#C4722D",
                display: "block",
                marginBottom: "12px",
              }}
            >
              Real Reviews
            </span>
            <h2
              style={{
                fontFamily: "'Clash Display', sans-serif",
                fontWeight: 700,
                fontSize: "clamp(2rem, 4vw, 3rem)",
                letterSpacing: "-0.03em",
                color: "#1A1510",
                margin: 0,
              }}
            >
              Testimonials from the Street
            </h2>
          </div>
        </div>

        <div
          ref={carouselRef}
          onMouseDown={onMouseDown}
          onMouseMove={onMouseMove}
          onMouseUp={onMouseUp}
          onMouseLeave={onMouseUp}
          style={{
            display: "flex",
            gap: "24px",
            overflowX: "auto",
            padding: "16px 48px 32px",
            cursor: "grab",
            scrollbarWidth: "none",
            msOverflowStyle: "none",
            userSelect: "none",
          }}
        >
          {testimonials.map((t) => (
            <div
              key={t.name}
              style={{
                minWidth: "460px",
                backgroundColor: "#FFFFFF",
                borderRadius: "16px",
                padding: "32px",
                boxShadow: "0 6px 24px rgba(26,21,16,0.07)",
                flexShrink: 0,
              }}
            >
              <div style={{ display: "flex", gap: "4px", marginBottom: "20px" }}>
                {Array(5).fill(null).map((_, i) => (
                  <svg key={i} width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M7 1l1.5 3 3.3.5-2.4 2.3.6 3.3L7 8.7 4 10.1l.6-3.3-2.4-2.3 3.3-.5z" fill="#C4722D" />
                  </svg>
                ))}
              </div>
              <p
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 400,
                  fontStyle: "italic",
                  fontSize: "1.0625rem",
                  lineHeight: 1.6,
                  color: "#4A4A4A",
                  margin: "0 0 28px",
                }}
              >
                "{t.quote}"
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "50%",
                    backgroundColor: "#1A1510",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <span
                    style={{
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontWeight: 700,
                      fontSize: "0.75rem",
                      color: "#C4722D",
                    }}
                  >
                    {t.initials}
                  </span>
                </div>
                <div>
                  <p
                    style={{
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontWeight: 600,
                      fontSize: "0.9375rem",
                      color: "#1A1510",
                      margin: 0,
                    }}
                  >
                    {t.name}
                  </p>
                  <p
                    style={{
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontWeight: 400,
                      fontSize: "0.8125rem",
                      color: "#A89080",
                      margin: 0,
                    }}
                  >
                    {t.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer
        id="contact"
        style={{
          backgroundColor: "#0E0B08",
          padding: "80px 48px 40px",
        }}
      >
        <div
          className="foot-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "48px",
            maxWidth: "1280px",
            margin: "0 auto 64px",
          }}
        >
          {/* Col 1 */}
          <div>
            <button
              onClick={() => router.push("/")}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: 0,
                marginBottom: "16px",
              }}
            >
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                <rect width="48" height="48" rx="12" fill="#C4722D" />
                <path d="M12 30 Q24 15 36 30" stroke="#FDF8F4" strokeWidth="3" strokeLinecap="round" fill="none" />
                <rect x="9" y="31" width="30" height="6" rx="3" fill="#FDF8F4" />
                <rect x="15" y="11" width="18" height="5" rx="2.5" fill="#FDF8F4" opacity="0.6" />
              </svg>
              <span
                style={{
                  fontFamily: "'Clash Display', sans-serif",
                  fontWeight: 700,
                  fontSize: "1.5rem",
                  color: "#C4722D",
                  letterSpacing: "-0.02em",
                }}
              >
                CrispBite
              </span>
            </button>
            <p
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 400,
                fontSize: "0.8125rem",
                color: "#A89080",
                lineHeight: 1.6,
                marginBottom: "24px",
              }}
            >
              Smash. Crave. Repeat.
              <br />
              Bangalore's most obsessed-over smash burger.
            </p>
            <div style={{ display: "flex", gap: "16px" }}>
              <button
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: "4px",
                }}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="#FDF8F4">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </button>
              <button
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: "4px",
                }}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="#FDF8F4">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </button>
            </div>
          </div>

          {/* Col 2 */}
          <div>
            <h4
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 700,
                fontSize: "0.6875rem",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "#C4722D",
                margin: "0 0 20px",
              }}
            >
              SHOP
            </h4>
            {["Menu", "Custom Burger", "Deals", "Gift Cards"].map((link) => (
              <button
                key={link}
                onClick={() => router.push("/shop")}
                style={{
                  display: "block",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 400,
                  fontSize: "0.875rem",
                  color: "#A89080",
                  padding: "6px 0",
                  textAlign: "left",
                  transition: "color 0.2s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#FDF8F4")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#A89080")}
              >
                {link}
              </button>
            ))}
          </div>

          {/* Col 3 */}
          <div>
            <h4
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 700,
                fontSize: "0.6875rem",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "#C4722D",
                margin: "0 0 20px",
              }}
            >
              LEARN
            </h4>
            {[
              { label: "Our Story", action: () => document.getElementById("about-us")?.scrollIntoView({ behavior: "smooth" }) },
              { label: "FAQs", action: () => document.getElementById("about-us")?.scrollIntoView({ behavior: "smooth" }) },
              { label: "Contact Us", action: () => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }) },
            ].map((link) => (
              <button
                key={link.label}
                onClick={link.action}
                style={{
                  display: "block",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 400,
                  fontSize: "0.875rem",
                  color: "#A89080",
                  padding: "6px 0",
                  textAlign: "left",
                  transition: "color 0.2s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#FDF8F4")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#A89080")}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Col 4 - Newsletter */}
          <div>
            <h4
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 600,
                fontSize: "1rem",
                color: "#FDF8F4",
                margin: "0 0 16px",
              }}
            >
              Stay in the loop
            </h4>
            <p
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 400,
                fontSize: "0.8125rem",
                color: "#A89080",
                margin: "0 0 20px",
                lineHeight: 1.6,
              }}
            >
              New drops, deals and smash news. No spam — just cravings.
            </p>
            {subscribed ? (
              <p
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 600,
                  fontSize: "0.9375rem",
                  color: "#C4722D",
                }}
              >
                🎉 You're in. Expect cravings.
              </p>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <input
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSubscribe()}
                  style={{
                    height: "48px",
                    border: "1px solid #2A2018",
                    borderRadius: "8px",
                    backgroundColor: "#1A1510",
                    color: "#FDF8F4",
                    fontSize: "0.875rem",
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    padding: "0 16px",
                    outline: "none",
                    width: "100%",
                    boxSizing: "border-box",
                  }}
                />
                <button
                  onClick={handleSubscribe}
                  style={{
                    height: "48px",
                    backgroundColor: "#C4722D",
                    color: "#FDF8F4",
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontWeight: 600,
                    fontSize: "0.875rem",
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    border: "none",
                    borderRadius: "8px",
                    cursor: "pointer",
                    transition: "transform 0.18s ease",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                >
                  SUBSCRIBE
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Footer bottom strip */}
        <div
          style={{
            borderTop: "1px solid #2A2018",
            paddingTop: "24px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "16px",
            maxWidth: "1280px",
            margin: "0 auto",
          }}
        >
          <p
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 400,
              fontSize: "0.75rem",
              color: "#A89080",
              margin: 0,
            }}
          >
            © 2025 CrispBite. All rights reserved. &nbsp;
            <button
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "#A89080",
                textDecoration: "underline",
                fontSize: "0.75rem",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                padding: 0,
              }}
            >
              Privacy Policy
            </button>
            &nbsp;·&nbsp;
            <button
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "#A89080",
                textDecoration: "underline",
                fontSize: "0.75rem",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                padding: 0,
              }}
            >
              Terms
            </button>
          </p>

          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            {["Visa", "MC", "UPI", "GPay"].map((method) => (
              <span
                key={method}
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 600,
                  fontSize: "0.6875rem",
                  color: "#A89080",
                  backgroundColor: "#1A1510",
                  border: "1px solid #2A2018",
                  padding: "4px 8px",
                  borderRadius: "4px",
                  letterSpacing: "0.06em",
                }}
              >
                {method}
              </span>
            ))}
          </div>
        </div>
      </footer>
    </>
  )
}