"use client";
export const dynamic = 'force-dynamic';

import { Suspense, useState, useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";
import { useCart } from "../../components/CartContext";

const BRAND_COLORS = {
  bg: "#FDF8F4",
  surface: "#1A1A1A",
  primary: "#1A1510",
  accent: "#FF2E00",
  accentYellow: "#FFD700",
  text: "#1A1A1A",
  muted: "#A89080",
  lightGrey: "#F5F5F5",
  cardBg: "#FFFFFF",
  dark: "#121212",
  darkSurface: "#282828",
};

const FONT_URL = "https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,400;0,500;0,600;0,700;0,900;1,400&display=swap";

const reviews = [
  {
    id: 1,
    name: "Arjun Mehta",
    date: "Dec 2024",
    rating: 5,
    text: "Bro this smash burger SLAPS. The crispy edges on the patty, that sauce — absolutely destroyed it in 3 minutes flat.",
    avatar: "AM",
  },
  {
    id: 2,
    name: "Priya Nair",
    date: "Jan 2025",
    rating: 5,
    text: "Ordered at midnight after a long study session. It arrived HOT, perfectly smashed. Cheese pull was insane. 10/10 repeat order.",
    avatar: "PN",
  },
  {
    id: 3,
    name: "Rahul Singh",
    date: "Jan 2025",
    rating: 5,
    text: "Finally a smash burger in this city that actually gets the caramelized crust right. The brioche bun is elite. Do not sleep on this.",
    avatar: "RS",
  },
  {
    id: 4,
    name: "Sneha Desai",
    date: "Feb 2025",
    rating: 4,
    text: "The pickles + sauce combo is everything. Went with Hot spice level — felt alive again. Fast delivery, packaging was solid.",
    avatar: "SD",
  },
];

const thumbnails = [
  "/product-1.jpg",
  "/product-1.jpg",
  "/product-1.jpg",
  "/product-1.jpg",
];

function StarRating({ count }: { count: number }) {
  return (
    <span style={{ display: "inline-flex", gap: "2px" }}>
      {[1, 2, 3, 4, 5].map((s) => (
        <svg
          key={s}
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill={s <= count ? "#FFD700" : "#E0E0E0"}
          style={{ flexShrink: 0 }}
        >
          <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
        </svg>
      ))}
    </span>
  );
}

function NavBar() {
  const router = useRouter();
  const { items } = useCart() ?? { items: [] };
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const cartCount = items?.reduce((a: number, b: { quantity: number }) => a + b.quantity, 0) ?? 0;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <link rel="stylesheet" href={FONT_URL} />
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          backgroundColor: scrolled ? "#1A1A1A" : "transparent",
          borderBottom: scrolled ? "1px solid #333333" : "none",
          transition: "background-color 200ms ease, border-color 200ms ease",
          padding: "0 24px",
          height: "64px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontFamily: "'Montserrat', sans-serif",
        }}
      >
        {/* Logo */}
        <button
          onClick={() => router.push("/")}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            fontFamily: "'Montserrat', sans-serif",
            fontWeight: 900,
            fontSize: "22px",
            color: "#FFD700",
            letterSpacing: "-0.02em",
            padding: 0,
          }}
        >
          CrispBite
        </button>

        {/* Desktop Nav */}
        <div
          style={{
            display: "flex",
            gap: "32px",
            alignItems: "center",
          }}
          className="desktop-nav"
        >
          {["MENU", "BUILD YOUR OWN", "ABOUT US", "HOT DEALS"].map((link) => (
            <button
              key={link}
              onClick={() => {
                if (link === "MENU") router.push("/shop");
                else if (link === "BUILD YOUR OWN") router.push("/shop");
                else if (link === "ABOUT US") router.push("/");
                else if (link === "HOT DEALS") router.push("/shop");
              }}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                fontFamily: "'Montserrat', sans-serif",
                fontWeight: 600,
                fontSize: "13px",
                letterSpacing: "0.05em",
                color: "#FFFFFF",
                textTransform: "uppercase" as const,
                padding: 0,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#FFD700")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#FFFFFF")}
            >
              {link}
            </button>
          ))}
        </div>

        {/* Cart + Hamburger */}
        <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
          <button
            onClick={() => router.push("/checkout")}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              position: "relative",
              padding: "4px",
              color: "#FFFFFF",
            }}
            aria-label="View cart"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 01-8 0" />
            </svg>
            {cartCount > 0 && (
              <span
                style={{
                  position: "absolute",
                  top: "-4px",
                  right: "-4px",
                  width: "18px",
                  height: "18px",
                  borderRadius: "50%",
                  backgroundColor: "#FF2E00",
                  color: "#FFFFFF",
                  fontFamily: "'Montserrat', sans-serif",
                  fontWeight: 600,
                  fontSize: "11px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {cartCount}
              </span>
            )}
          </button>

          {/* Hamburger mobile */}
          <button
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              display: "flex",
              flexDirection: "column" as const,
              gap: "5px",
              padding: "4px",
            }}
            className="hamburger-btn"
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                style={{
                  display: "block",
                  width: "24px",
                  height: "2px",
                  backgroundColor: "#FFFFFF",
                  borderRadius: "2px",
                }}
              />
            ))}
          </button>
        </div>
      </nav>

      {/* Mobile overlay */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 200,
          backgroundColor: "#1A1A1A",
          transform: mobileOpen ? "translateX(0)" : "translateX(-100%)",
          transition: "transform 280ms cubic-bezier(0.4,0,0.2,1)",
          display: "flex",
          flexDirection: "column" as const,
          padding: "48px 32px",
        }}
      >
        <button
          onClick={() => setMobileOpen(false)}
          style={{
            position: "absolute",
            top: "24px",
            right: "24px",
            background: "none",
            border: "none",
            cursor: "pointer",
            color: "#FFFFFF",
            fontSize: "24px",
            fontFamily: "'Montserrat', sans-serif",
          }}
        >
          ✕
        </button>
        <div style={{ marginTop: "32px", display: "flex", flexDirection: "column" as const, gap: "8px" }}>
          {["MENU", "BUILD YOUR OWN", "ABOUT US", "HOT DEALS"].map((link) => (
            <button
              key={link}
              onClick={() => {
                setMobileOpen(false);
                if (link === "MENU") router.push("/shop");
                else router.push("/shop");
              }}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                fontFamily: "'Montserrat', sans-serif",
                fontWeight: 600,
                fontSize: "22px",
                letterSpacing: "0.02em",
                color: "#FFD700",
                textTransform: "uppercase" as const,
                textAlign: "left" as const,
                padding: "12px 0",
                height: "48px",
                display: "flex",
                alignItems: "center",
              }}
            >
              {link}
            </button>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
        }
        @media (min-width: 769px) {
          .hamburger-btn { display: none !important; }
        }
        input[type="range"] {
          -webkit-appearance: none;
          width: 100%;
          height: 8px;
          border-radius: 4px;
          background: linear-gradient(to right, #FFD700 0%, #FF2E00 100%);
          outline: none;
          cursor: pointer;
        }
        input[type="range"]::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 20px;
          height: 20px;
          background-color: #FFFFFF;
          border: 2px solid #FF2E00;
          border-radius: 50%;
          box-shadow: 0 2px 4px rgba(0,0,0,0.2);
          cursor: pointer;
        }
        input[type="range"]::-moz-range-thumb {
          width: 20px;
          height: 20px;
          background-color: #FFFFFF;
          border: 2px solid #FF2E00;
          border-radius: 50%;
          box-shadow: 0 2px 4px rgba(0,0,0,0.2);
          cursor: pointer;
        }
        .reveal { opacity: 0; transform: translateY(24px); transition: opacity 600ms ease-out, transform 600ms ease-out; }
        .reveal.visible { opacity: 1; transform: translateY(0); }
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </>
  );
}

function ProductContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const paramImg = searchParams.get("img") ? decodeURIComponent(searchParams.get("img")!) : null;
  const paramName = searchParams.get("name") ? decodeURIComponent(searchParams.get("name")!) : null;
  const paramPrice = searchParams.get("price") ? Number(searchParams.get("price")) : null;

  const displayImg = paramImg ?? "/product-1.jpg";
  const displayName = paramName ?? "Double-Stacked Smash Burger";
  const displayPrice = paramPrice ?? 249;

  const { addItem } = useCart() ?? { addItem: () => {} };

  const [activeThumb, setActiveThumb] = useState(0);
  const [pattyType, setPattyType] = useState("Beef");
  const [spiceLevel, setSpiceLevel] = useState(1);
  const [addons, setAddons] = useState<string[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [addedState, setAddedState] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [cartNotif, setCartNotif] = useState(false);

  const spiceLabels = ["Mild", "Medium", "Hot"];
  const addonOptions = [
    { id: "bacon", label: "Bacon", price: 49 },
    { id: "extra-cheese", label: "Extra Cheese", price: 29 },
    { id: "jalapenos", label: "Jalapeños", price: 19 },
  ];

  const addonTotal = addons.reduce((sum, id) => {
    const found = addonOptions.find((a) => a.id === id);
    return sum + (found ? found.price : 0);
  }, 0);

  const totalPrice = (displayPrice + addonTotal) * quantity;

  const toggleAddon = (id: string) => {
    setAddons((prev) =>
      prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]
    );
  };

  const handleAddToCart = () => {
    addItem({
      id: `product-1-${pattyType}-${spiceLabels[spiceLevel]}-${addons.join("-")}`,
      name: `${displayName} (${pattyType}, ${spiceLabels[spiceLevel]}${addons.length ? ", +" + addons.join("+") : ""})`,
      price: displayPrice + addonTotal,
      quantity,
      image: displayImg,
    });
    setAddedState(true);
    setCartNotif(true);
    setTimeout(() => setAddedState(false), 1000);
    setTimeout(() => setCartNotif(false), 2500);
  };

  const handleBuyNow = () => {
    addItem({
      id: `product-1-${pattyType}-${spiceLabels[spiceLevel]}-${addons.join("-")}`,
      name: `${displayName} (${pattyType}, ${spiceLabels[spiceLevel]}${addons.length ? ", +" + addons.join("+") : ""})`,
      price: displayPrice + addonTotal,
      quantity,
      image: displayImg,
    });
    router.push("/checkout");
  };

  // Reveal observer
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.15 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div
      style={{
        backgroundColor: "#FDF8F4",
        minHeight: "100vh",
        fontFamily: "'Montserrat', sans-serif",
        color: "#1A1A1A",
      }}
    >
      <NavBar />

      {/* Cart notification */}
      {cartNotif && (
        <div
          style={{
            position: "fixed",
            top: "80px",
            right: "24px",
            zIndex: 300,
            backgroundColor: "#1A1A1A",
            color: "#FFD700",
            fontFamily: "'Montserrat', sans-serif",
            fontWeight: 600,
            fontSize: "14px",
            padding: "12px 20px",
            borderRadius: "8px",
            boxShadow: "0 8px 24px rgba(0,0,0,0.3)",
            animation: "fadeSlideUp 300ms ease-out",
            display: "flex",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFD700" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
          Added to bag!
        </div>
      )}

      {/* Lightbox */}
      {lightboxOpen && (
        <div
          onClick={() => setLightboxOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 500,
            backgroundColor: "rgba(0,0,0,0.92)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "zoom-out",
          }}
        >
          <img
            src={thumbnails[activeThumb]}
            alt="Burger enlarged view"
            style={{
              maxWidth: "90vw",
              maxHeight: "90vh",
              objectFit: "contain",
              borderRadius: "8px",
            }}
          />
          <button
            onClick={() => setLightboxOpen(false)}
            style={{
              position: "absolute",
              top: "24px",
              right: "24px",
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "#FFFFFF",
              fontSize: "28px",
              fontFamily: "'Montserrat', sans-serif",
            }}
          >
            ✕
          </button>
        </div>
      )}

      {/* Main product section */}
      <div
        style={{
          paddingTop: "64px",
          maxWidth: "1280px",
          margin: "0 auto",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "55fr 45fr",
            gap: "0",
            minHeight: "calc(100vh - 64px)",
          }}
          className="product-grid"
        >
          {/* LEFT: Image Gallery — sticky */}
          <div
            style={{
              padding: "48px 48px 48px 32px",
              position: "sticky",
              top: "64px",
              height: "calc(100vh - 64px)",
              display: "flex",
              flexDirection: "column" as const,
              gap: "16px",
            }}
            className="image-col"
          >
            {/* Main image with distressed texture overlay */}
            <div
              style={{
                position: "relative",
                overflow: "hidden",
                borderRadius: "16px",
                flex: 1,
                cursor: "zoom-in",
                backgroundColor: "#1A1A1A",
              }}
              onClick={() => setLightboxOpen(true)}
            >
              <img
                src={thumbnails[activeThumb]}
                alt={`${displayName} — CrispBite Smash Burger`}
                style={{
                  width: "100%",
                  height: "100%",
                  aspectRatio: "4/5",
                  objectFit: "cover",
                  objectPosition: "center",
                  filter: "brightness(0.9) contrast(1.15)",
                  transition: "transform 700ms ease",
                  display: "block",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
              />
              {/* Distressed texture overlay — Visual Fingerprint */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
                  backgroundSize: "300px 300px",
                  mixBlendMode: "multiply" as const,
                  opacity: 0.18,
                  pointerEvents: "none",
                  borderRadius: "16px",
                  transition: "opacity 200ms ease-out",
                }}
                className="texture-overlay"
              />
              {/* Badge */}
              <div
                style={{
                  position: "absolute",
                  top: "16px",
                  left: "16px",
                  backgroundColor: "#FF2E00",
                  color: "#FFFFFF",
                  fontFamily: "'Montserrat', sans-serif",
                  fontWeight: 700,
                  fontSize: "11px",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase" as const,
                  padding: "6px 12px",
                  borderRadius: "4px",
                }}
              >
                ⚡ BESTSELLER
              </div>
              {/* Zoom hint */}
              <div
                style={{
                  position: "absolute",
                  bottom: "16px",
                  right: "16px",
                  backgroundColor: "rgba(0,0,0,0.6)",
                  color: "#FFFFFF",
                  fontFamily: "'Montserrat', sans-serif",
                  fontSize: "11px",
                  fontWeight: 500,
                  padding: "6px 10px",
                  borderRadius: "4px",
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                }}
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  <line x1="11" y1="8" x2="11" y2="14" />
                  <line x1="8" y1="11" x2="14" y2="11" />
                </svg>
                Click to zoom
              </div>
            </div>

            {/* Thumbnails */}
            <div
              style={{
                display: "flex",
                gap: "8px",
                overflowX: "auto" as const,
                paddingBottom: "4px",
              }}
            >
              {thumbnails.map((thumb, i) => (
                <button
                  key={i}
                  onClick={() => setActiveThumb(i)}
                  style={{
                    width: "80px",
                    height: "100px",
                    flexShrink: 0,
                    padding: 0,
                    border: activeThumb === i ? "2px solid #FFD700" : "2px solid transparent",
                    borderRadius: "8px",
                    overflow: "hidden",
                    cursor: "pointer",
                    background: "none",
                    transition: "border-color 150ms ease",
                  }}
                  aria-label={`View angle ${i + 1}`}
                >
                  <img
                    src={thumb}
                    alt={`CrispBite Smash Burger angle ${i + 1}`}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      filter: activeThumb === i ? "brightness(1)" : "brightness(0.75)",
                      transition: "filter 150ms ease",
                    }}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT: Product Info */}
          <div
            style={{
              padding: "48px 32px 96px 48px",
              display: "flex",
              flexDirection: "column" as const,
              gap: "0",
              borderLeft: "1px solid rgba(26,21,16,0.08)",
            }}
            className="info-col"
          >
            {/* Eyebrow */}
            <span
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontWeight: 600,
                fontSize: "12px",
                letterSpacing: "0.15em",
                textTransform: "uppercase" as const,
                color: "#C4722D",
                marginBottom: "12px",
              }}
            >
              Smash Burgers · Double Stack
            </span>

            {/* Product name */}
            <h1
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontWeight: 900,
                fontSize: "clamp(2rem, 3.5vw, 3rem)",
                letterSpacing: "-0.03em",
                lineHeight: 1.05,
                color: "#1A1A1A",
                textTransform: "uppercase" as const,
                marginBottom: "16px",
              }}
            >
              {displayName}
            </h1>

            {/* Rating row */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                marginBottom: "20px",
              }}
            >
              <StarRating count={5} />
              <span
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                  fontWeight: 600,
                  fontSize: "13px",
                  color: "#1A1A1A",
                }}
              >
                4.9
              </span>
              <span
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                  fontWeight: 400,
                  fontSize: "13px",
                  color: "#A89080",
                }}
              >
                (2,847 smashed)
              </span>
            </div>

            {/* Trust signals */}
            <div
              style={{
                display: "flex",
                gap: "16px",
                marginBottom: "24px",
                flexWrap: "wrap" as const,
              }}
            >
              {[
                { icon: "⚡", text: "25 min delivery" },
                { icon: "🔥", text: "Made fresh" },
                { icon: "✓", text: "100% beef" },
              ].map((t) => (
                <div
                  key={t.text}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    backgroundColor: "#F5F5F5",
                    padding: "6px 12px",
                    borderRadius: "999px",
                  }}
                >
                  <span style={{ fontSize: "12px" }}>{t.icon}</span>
                  <span
                    style={{
                      fontFamily: "'Montserrat', sans-serif",
                      fontWeight: 600,
                      fontSize: "12px",
                      color: "#1A1A1A",
                      letterSpacing: "0.02em",
                    }}
                  >
                    {t.text}
                  </span>
                </div>
              ))}
            </div>

            {/* Price */}
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                gap: "12px",
                marginBottom: "24px",
              }}
            >
              <span
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                  fontWeight: 700,
                  fontSize: "36px",
                  color: "#FF2E00",
                  letterSpacing: "-0.02em",
                  transition: "all 150ms ease",
                }}
              >
                ₹{totalPrice.toLocaleString("en-IN")}
              </span>
              {addonTotal > 0 && (
                <span
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontWeight: 400,
                    fontSize: "14px",
                    color: "#A89080",
                  }}
                >
                  incl. add-ons
                </span>
              )}
            </div>

            {/* Description */}
            <p
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontWeight: 400,
                fontSize: "15px",
                lineHeight: 1.7,
                color: "#4A4A4A",
                marginBottom: "32px",
                borderLeft: "3px solid #FFD700",
                paddingLeft: "16px",
              }}
            >
              Two crispy-edged beef patties smashed thin and hard on a ripping-hot griddle. Caramelized crust, molten American cheese, bread-and-butter pickles, and our secret comeback sauce — all in a toasted brioche bun that holds just long enough for you to destroy it.
            </p>

            {/* Divider */}
            <div style={{ height: "1px", backgroundColor: "rgba(26,21,16,0.08)", marginBottom: "28px" }} />

            {/* Patty Type */}
            <div style={{ marginBottom: "24px" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "12px",
                }}
              >
                <span
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontWeight: 600,
                    fontSize: "13px",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase" as const,
                    color: "#1A1A1A",
                  }}
                >
                  Patty Type
                </span>
                <span
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontWeight: 600,
                    fontSize: "12px",
                    color: "#FF2E00",
                    textTransform: "uppercase" as const,
                    letterSpacing: "0.05em",
                  }}
                >
                  {pattyType}
                </span>
              </div>
              <div style={{ display: "flex", gap: "10px" }}>
                {["Beef", "Chicken"].map((type) => (
                  <button
                    key={type}
                    onClick={() => setPattyType(type)}
                    style={{
                      fontFamily: "'Montserrat', sans-serif",
                      fontWeight: 600,
                      fontSize: "14px",
                      height: "40px",
                      padding: "0 20px",
                      borderRadius: "999px",
                      border: "none",
                      cursor: "pointer",
                      backgroundColor: pattyType === type ? "#FF2E00" : "#E0E0E0",
                      color: pattyType === type ? "#FFFFFF" : "#1A1A1A",
                      transition: "background-color 150ms ease, color 150ms ease",
                    }}
                    onMouseEnter={(e) => {
                      if (pattyType !== type) {
                        e.currentTarget.style.backgroundColor = "#D0D0D0";
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (pattyType !== type) {
                        e.currentTarget.style.backgroundColor = "#E0E0E0";
                      }
                    }}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Spice Level */}
            <div style={{ marginBottom: "28px" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "12px",
                }}
              >
                <span
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontWeight: 600,
                    fontSize: "13px",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase" as const,
                    color: "#1A1A1A",
                  }}
                >
                  Spice Level
                </span>
                <span
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontWeight: 600,
                    fontSize: "12px",
                    color: spiceLevel === 0 ? "#FFD700" : spiceLevel === 1 ? "#C4722D" : "#FF2E00",
                    textTransform: "uppercase" as const,
                    letterSpacing: "0.05em",
                  }}
                >
                  {spiceLabels[spiceLevel]}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={2}
                step={1}
                value={spiceLevel}
                onChange={(e) => setSpiceLevel(Number(e.target.value))}
                aria-label="Spice level selector"
              />
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginTop: "6px",
                }}
              >
                {spiceLabels.map((l) => (
                  <span
                    key={l}
                    style={{
                      fontFamily: "'Montserrat', sans-serif",
                      fontWeight: 500,
                      fontSize: "11px",
                      color: "#A89080",
                      letterSpacing: "0.05em",
                    }}
                  >
                    {l}
                  </span>
                ))}
              </div>
            </div>

            {/* Add-ons */}
            <div style={{ marginBottom: "32px" }}>
              <span
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                  fontWeight: 600,
                  fontSize: "13px",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase" as const,
                  color: "#1A1A1A",
                  display: "block",
                  marginBottom: "12px",
                }}
              >
                Add-ons
              </span>
              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" as const }}>
                {addonOptions.map((addon) => {
                  const selected = addons.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      onClick={() => toggleAddon(addon.id)}
                      style={{
                        fontFamily: "'Montserrat', sans-serif",
                        fontWeight: 600,
                        fontSize: "13px",
                        padding: "8px 16px",
                        border: selected ? "2px solid #FFD700" : "2px solid #E0E0E0",
                        borderRadius: "8px",
                        backgroundColor: selected ? "#1A1A1A" : "#FFFFFF",
                        color: selected ? "#FFD700" : "#1A1A1A",
                        cursor: "pointer",
                        transition: "all 150ms ease",
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                      }}
                    >
                      {selected && (
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#FFD700" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      )}
                      {addon.label}
                      <span style={{ color: selected ? "#C4722D" : "#A89080", fontSize: "12px" }}>
                        +₹{addon.price}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity selector */}
            <div style={{ marginBottom: "24px" }}>
              <span
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                  fontWeight: 600,
                  fontSize: "13px",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase" as const,
                  color: "#1A1A1A",
                  display: "block",
                  marginBottom: "12px",
                }}
              >
                Quantity
              </span>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  width: "120px",
                  height: "48px",
                  border: "1px solid #E0E0E0",
                  borderRadius: "4px",
                  overflow: "hidden",
                }}
              >
                <button
                  onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                  style={{
                    width: "40px",
                    height: "100%",
                    backgroundColor: "#F8F8F8",
                    border: "none",
                    borderRight: "1px solid #E0E0E0",
                    cursor: "pointer",
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: "20px",
                    color: "#1A1A1A",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                  aria-label="Decrease quantity"
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#EEEEEE")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#F8F8F8")}
                >
                  −
                </button>
                <div
                  style={{
                    flex: 1,
                    textAlign: "center" as const,
                    fontFamily: "'Montserrat', sans-serif",
                    fontWeight: 600,
                    fontSize: "16px",
                    color: "#1A1A1A",
                  }}
                >
                  {quantity}
                </div>
                <button
                  onClick={() => setQuantity((prev) => prev + 1)}
                  style={{
                    width: "40px",
                    height: "100%",
                    backgroundColor: "#F8F8F8",
                    border: "none",
                    borderLeft: "1px solid #E0E0E0",
                    cursor: "pointer",
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: "20px",
                    color: "#1A1A1A",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                  aria-label="Increase quantity"
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#EEEEEE")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#F8F8F8")}
                >
                  +
                </button>
              </div>
            </div>

            {/* CTA Buttons */}
            <div style={{ display: "flex", flexDirection: "column" as const, gap: "12px", marginBottom: "24px" }}>
              <button
                onClick={handleAddToCart}
                style={{
                  width: "100%",
                  height: "56px",
                  backgroundColor: addedState ? "#1A1A1A" : "#FFD700",
                  color: addedState ? "#FFD700" : "#1A1A1A",
                  border: "none",
                  borderRadius: "4px",
                  fontFamily: "'Montserrat', sans-serif",
                  fontWeight: 600,
                  fontSize: "18px",
                  letterSpacing: "0.03em",
                  cursor: "pointer",
                  transition: "background-color 150ms ease, color 150ms ease, transform 180ms ease-in-out, box-shadow 180ms ease-in-out",
                  textTransform: "uppercase" as const,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.02)";
                  e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.25)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.boxShadow = "none";
                }}
                onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.98)")}
                onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
              >
                {addedState ? "✓ ADDED TO BAG" : "ADD TO BAG"}
              </button>

              <button
                onClick={handleBuyNow}
                style={{
                  width: "100%",
                  height: "56px",
                  backgroundColor: "#FF2E00",
                  color: "#FFFFFF",
                  border: "none",
                  borderRadius: "4px",
                  fontFamily: "'Montserrat', sans-serif",
                  fontWeight: 600,
                  fontSize: "18px",
                  letterSpacing: "0.03em",
                  cursor: "pointer",
                  transition: "transform 180ms ease-in-out, box-shadow 180ms ease-in-out",
                  textTransform: "uppercase" as const,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.02)";
                  e.currentTarget.style.boxShadow = "0 4px 12px rgba(255,46,0,0.4)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.boxShadow = "none";
                }}
                onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.98)")}
                onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
              >
                ORDER NOW — ₹{totalPrice.toLocaleString("en-IN")}
              </button>
            </div>

            {/* Free delivery */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "12px 16px",
                backgroundColor: "#F5F5F5",
                borderRadius: "8px",
                marginBottom: "32px",
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C4722D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="1" y="3" width="15" height="13" />
                <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                <circle cx="5.5" cy="18.5" r="2.5" />
                <circle cx="18.5" cy="18.5" r="2.5" />
              </svg>
              <span
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                  fontWeight: 500,
                  fontSize: "13px",
                  color: "#4A4A4A",
                }}
              >
                Free delivery on orders above ₹499 · Delivering fresh in 25 mins
              </span>
            </div>

            {/* What's inside */}
            <div style={{ borderTop: "1px solid rgba(26,21,16,0.08)", paddingTop: "24px", marginBottom: "16px" }}>
              <span
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                  fontWeight: 600,
                  fontSize: "13px",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase" as const,
                  color: "#1A1A1A",
                  display: "block",
                  marginBottom: "16px",
                }}
              >
                What's Inside
              </span>
              <div style={{ display: "flex", flexDirection: "column" as const, gap: "10px" }}>
                {[
                  { icon: "🥩", item: "2× Hand-formed beef patties (90g each)", detail: "100% fresh beef, smashed thin" },
                  { icon: "🧀", item: "American cheese", detail: "Double layered, properly melted" },
                  { icon: "🍋", item: "Bread & butter pickles", detail: "House-brined, tangy crunch" },
                  { icon: "🫙", item: "Secret comeback sauce", detail: "Proprietary recipe, built for craving" },
                  { icon: "🍞", item: "Toasted brioche bun", detail: "Butter-toasted to order" },
                ].map((ing) => (
                  <div
                    key={ing.item}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "12px",
                    }}
                  >
                    <span style={{ fontSize: "16px", flexShrink: 0 }}>{ing.icon}</span>
                    <div>
                      <span
                        style={{
                          fontFamily: "'Montserrat', sans-serif",
                          fontWeight: 600,
                          fontSize: "13px",
                          color: "#1A1A1A",
                          display: "block",
                        }}
                      >
                        {ing.item}
                      </span>
                      <span
                        style={{
                          fontFamily: "'Montserrat', sans-serif",
                          fontWeight: 400,
                          fontSize: "12px",
                          color: "#A89080",
                        }}
                      >
                        {ing.detail}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Responsive styles */}
        <style>{`
          @media (max-width: 900px) {
            .product-grid {
              grid-template-columns: 1fr !important;
            }
            .image-col {
              position: relative !important;
              top: 0 !important;
              height: auto !important;
              padding: 88px 24px 24px !important;
            }
            .info-col {
              padding: 24px 24px 120px !important;
              border-left: none !important;
              border-top: 1px solid rgba(26,21,16,0.08) !important;
            }
          }
        `}</style>
      </div>

      {/* Reviews Section */}
      <section
        className="reveal"
        style={{
          backgroundColor: "#F5F5F5",
          padding: "96px 32px",
        }}
        id="reviews"
      >
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <span
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: 600,
              fontSize: "12px",
              letterSpacing: "0.15em",
              textTransform: "uppercase" as const,
              color: "#C4722D",
              display: "block",
              marginBottom: "12px",
            }}
          >
            Real talk
          </span>
          <h2
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(2rem, 4vw, 3rem)",
              letterSpacing: "-0.03em",
              color: "#1A1A1A",
              marginBottom: "48px",
              textTransform: "uppercase" as const,
            }}
          >
            TESTIMONIALS FROM THE STREET
          </h2>

          <div
            style={{
              display: "flex",
              gap: "24px",
              overflowX: "auto" as const,
              paddingBottom: "16px",
              scrollSnapType: "x mandatory" as const,
              WebkitOverflowScrolling: "touch",
            }}
          >
            {reviews.map((review, i) => (
              <div
                key={review.id}
                className="reveal"
                style={{
                  minWidth: "clamp(280px, 90vw, 480px)",
                  backgroundColor: "#FFFFFF",
                  borderRadius: "12px",
                  padding: "32px",
                  boxShadow: "0 6px 24px rgba(0,0,0,0.06)",
                  scrollSnapAlign: "start",
                  flexShrink: 0,
                  transitionDelay: `${i * 80}ms`,
                }}
              >
                <StarRating count={review.rating} />
                <p
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontWeight: 400,
                    fontStyle: "italic",
                    fontSize: "16px",
                    lineHeight: 1.6,
                    color: "#4A4A4A",
                    marginTop: "16px",
                    marginBottom: "24px",
                  }}
                >
                  "{review.text}"
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <div
                    style={{
                      width: "40px",
                      height: "40px",
                      borderRadius: "50%",
                      backgroundColor: "#1A1A1A",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#FFD700",
                      fontFamily: "'Montserrat', sans-serif",
                      fontWeight: 700,
                      fontSize: "13px",
                      flexShrink: 0,
                    }}
                  >
                    {review.avatar}
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: "'Montserrat', sans-serif",
                        fontWeight: 600,
                        fontSize: "15px",
                        color: "#1A1A1A",
                      }}
                    >
                      {review.name}
                    </div>
                    <div
                      style={{
                        fontFamily: "'Montserrat', sans-serif",
                        fontWeight: 400,
                        fontSize: "12px",
                        color: "#A89080",
                      }}
                    >
                      {review.date} · Verified order
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Our Smash is Different */}
      <section
        className="reveal"
        style={{
          backgroundColor: "#1A1A1A",
          padding: "96px 32px",
        }}
      >
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <span
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: 600,
              fontSize: "12px",
              letterSpacing: "0.15em",
              textTransform: "uppercase" as const,
              color: "#FFD700",
              display: "block",
              marginBottom: "12px",
              textAlign: "center" as const,
            }}
          >
            The CrispBite difference
          </span>
          <h2
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(1.8rem, 3.5vw, 3rem)",
              letterSpacing: "-0.03em",
              color: "#FFFFFF",
              marginBottom: "64px",
              textAlign: "center" as const,
              textTransform: "uppercase" as const,
            }}
          >
            WHY OUR SMASH IS DIFFERENT
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "48px",
            }}
          >
            {[
              {
                label: "Crispy Edge",
                desc: "Every patty smashed flat at 1000°F. The char isn't a mistake — it's the whole point. Maillard reaction at maximum.",
                icon: (
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#FFD700" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2c0 0-4 4-4 8 0 4 4 6 4 6s4-2 4-6c0-4-4-8-4-8z" />
                    <path d="M8 14c-2 2-2 5 0 6" />
                    <path d="M16 14c2 2 2 5 0 6" />
                  </svg>
                ),
              },
              {
                label: "Secret Sauce",
                desc: "Four years, 11 iterations, zero compromise. Tangy, smoky, slightly spicy. It's the glue that makes everything illegal.",
                icon: (
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#FFD700" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 2h6l1 7H8L9 2z" />
                    <path d="M8 9c0 5 2 8 4 11" />
                    <path d="M16 9c0 5-2 8-4 11" />
                    <path d="M7 9h10" />
                  </svg>
                ),
              },
              {
                label: "Fresh Buns",
                desc: "Brioche baked daily by our partner bakery 3km away. Toasted in 8g of salted butter. Never soggy, never stale.",
                icon: (
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#FFD700" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 11c0-4.4 3.6-8 8-8 2.2 0 4.2.9 5.7 2.3" />
                    <path d="M21 11H3" />
                    <rect x="3" y="11" width="18" height="4" rx="1" />
                    <path d="M4 15v2a1 1 0 001 1h14a1 1 0 001-1v-2" />
                  </svg>
                ),
              },
            ].map((feature, i) => (
              <div
                key={feature.label}
                className="reveal"
                style={{
                  display: "flex",
                  flexDirection: "column" as const,
                  alignItems: "center",
                  textAlign: "center" as const,
                  transitionDelay: `${i * 100}ms`,
                }}
              >
                <div
                  style={{
                    width: "80px",
                    height: "80px",
                    borderRadius: "50%",
                    border: "2px solid #FFD700",
                    backgroundColor: "#282828",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "24px",
                  }}
                >
                  {feature.icon}
                </div>
                <h3
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontWeight: 600,
                    fontSize: "18px",
                    letterSpacing: "-0.01em",
                    color: "#FFFFFF",
                    marginBottom: "12px",
                    textTransform: "uppercase" as const,
                  }}
                >
                  {feature.label}
                </h3>
                <p
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontWeight: 400,
                    fontSize: "14px",
                    lineHeight: 1.6,
                    color: "#B0B0B0",
                    maxWidth: "280px",
                  }}
                >
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* You might also smash */}
      <section
        className="reveal"
        style={{
          backgroundColor: "#FDF8F4",
          padding: "96px 32px",
        }}
      >
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              marginBottom: "48px",
              flexWrap: "wrap" as const,
              gap: "16px",
            }}
          >
            <div>
              <span
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                  fontWeight: 600,
                  fontSize: "12px",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase" as const,
                  color: "#C4722D",
                  display: "block",
                  marginBottom: "8px",
                }}
              >
                More smashers
              </span>
              <h2
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                  fontWeight: 700,
                  fontSize: "clamp(1.8rem, 3vw, 2.5rem)",
                  letterSpacing: "-0.03em",
                  color: "#1A1A1A",
                  textTransform: "uppercase" as const,
                }}
              >
                YOU MIGHT ALSO SMASH
              </h2>
            </div>
            <button
              onClick={() => router.push("/shop")}
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontWeight: 600,
                fontSize: "14px",
                letterSpacing: "0.05em",
                textTransform: "uppercase" as const,
                color: "#1A1A1A",
                backgroundColor: "transparent",
                border: "2px solid #1A1A1A",
                borderRadius: "4px",
                padding: "12px 24px",
                cursor: "pointer",
                transition: "transform 180ms ease, box-shadow 180ms ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#1A1A1A";
                e.currentTarget.style.color = "#FFD700";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "transparent";
                e.currentTarget.style.color = "#1A1A1A";
              }}
            >
              View All
            </button>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
              gap: "32px",
            }}
          >
            {[
              {
                name: "Classic Smash Single",
                desc: "Single patty, cheddar, mustard, onions",
                price: 179,
                bg: "#FF2E00",
              },
              {
                name: "Spicy Habanero Smash",
                desc: "Beef, habanero sauce, pepper jack, slaw",
                price: 269,
                bg: "#C4722D",
              },
              {
                name: "Cheesy Triple Stack",
                desc: "Three patties, triple cheese, pickle stack",
                price: 349,
                bg: "#FFD700",
              },
            ].map((p, i) => (
              <article
                key={p.name}
                className="reveal"
                onClick={() =>
                  router.push(
                    `/product?name=${encodeURIComponent(p.name)}&price=${p.price}&img=${encodeURIComponent("/product-1.jpg")}`
                  )
                }
                style={{
                  cursor: "pointer",
                  borderRadius: "8px",
                  boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
                  backgroundColor: "#FFFFFF",
                  overflow: "hidden",
                  transitionDelay: `${i * 80}ms`,
                  transition: "transform 300ms cubic-bezier(0.4,0,0.2,1), box-shadow 300ms cubic-bezier(0.4,0,0.2,1)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = "translateY(-8px)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 16px 40px rgba(0,0,0,0.16)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 16px rgba(0,0,0,0.08)";
                }}
              >
                <div
                  style={{
                    backgroundColor: p.bg,
                    overflow: "hidden",
                    aspectRatio: "1/1",
                  }}
                >
                  <img
                    src="/product-1.jpg"
                    alt={p.name}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      transition: "transform 600ms ease",
                      mixBlendMode: "multiply" as const,
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                  />
                </div>
                <div style={{ padding: "16px 20px 20px" }}>
                  <h3
                    style={{
                      fontFamily: "'Montserrat', sans-serif",
                      fontWeight: 600,
                      fontSize: "18px",
                      letterSpacing: "-0.02em",
                      color: "#1A1A1A",
                      marginBottom: "4px",
                    }}
                  >
                    {p.name}
                  </h3>
                  <p
                    style={{
                      fontFamily: "'Montserrat', sans-serif",
                      fontWeight: 400,
                      fontSize: "13px",
                      color: "#888888",
                      marginBottom: "12px",
                      lineHeight: 1.4,
                    }}
                  >
                    {p.desc}
                  </p>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "'Montserrat', sans-serif",
                        fontWeight: 700,
                        fontSize: "20px",
                        color: "#FF2E00",
                      }}
                    >
                      ₹{p.price}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        addItem({
                          id: `related-${i}`,
                          name: p.name,
                          price: p.price,
                          quantity: 1,
                          image: "/product-1.jpg",
                        });
                      }}
                      style={{
                        width: "80px",
                        height: "36px",
                        backgroundColor: "#FFD700",
                        color: "#1A1A1A",
                        border: "none",
                        borderRadius: "4px",
                        fontFamily: "'Montserrat', sans-serif",
                        fontWeight: 600,
                        fontSize: "13px",
                        cursor: "pointer",
                        letterSpacing: "0.02em",
                        transition: "transform 150ms ease",
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
                      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                    >
                      ADD
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        style={{
          backgroundColor: "#121212",
          padding: "64px 32px 0",
          fontFamily: "'Montserrat', sans-serif",
        }}
      >
        <div
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "48px",
            paddingBottom: "48px",
          }}
        >
          {/* Col1: Brand */}
          <div>
            <button
              onClick={() => router.push("/")}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                fontFamily: "'Montserrat', sans-serif",
                fontWeight: 900,
                fontSize: "28px",
                color: "#FFD700",
                letterSpacing: "-0.02em",
                padding: 0,
                display: "block",
                marginBottom: "12px",
              }}
            >
              CrispBite
            </button>
            <p
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontWeight: 400,
                fontSize: "13px",
                color: "#888888",
                lineHeight: 1.6,
                marginBottom: "20px",
              }}
            >
              Smash. Crave. Repeat.
              <br />
              Bold street food. Zero apologies.
            </p>
            <div style={{ display: "flex", gap: "16px" }}>
              <button
                style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}
                aria-label="Instagram"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="#FDFDFD">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </button>
              <button
                style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}
                aria-label="Facebook"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="#FDFDFD">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </button>
            </div>
          </div>

          {/* Col2: Shop */}
          <div>
            <h4
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontWeight: 700,
                fontSize: "11px",
                textTransform: "uppercase" as const,
                letterSpacing: "0.15em",
                color: "#FFD700",
                marginBottom: "20px",
              }}
            >
              SHOP
            </h4>
            <div style={{ display: "flex", flexDirection: "column" as const, gap: "12px" }}>
              {["Menu", "Custom Burger", "Deals", "Gift Cards"].map((link) => (
                <button
                  key={link}
                  onClick={() => router.push("/shop")}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    fontFamily: "'Montserrat', sans-serif",
                    fontWeight: 400,
                    fontSize: "14px",
                    color: "#B0B0B0",
                    textAlign: "left" as const,
                    padding: 0,
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#FFFFFF")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#B0B0B0")}
                >
                  {link}
                </button>
              ))}
            </div>
          </div>

          {/* Col3: Learn */}
          <div>
            <h4
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontWeight: 700,
                fontSize: "11px",
                textTransform: "uppercase" as const,
                letterSpacing: "0.15em",
                color: "#FFD700",
                marginBottom: "20px",
              }}
            >
              LEARN
            </h4>
            <div style={{ display: "flex", flexDirection: "column" as const, gap: "12px" }}>
              {["Our Story", "FAQs", "Contact Us"].map((link) => (
                <button
                  key={link}
                  onClick={() => router.push("/")}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    fontFamily: "'Montserrat', sans-serif",
                    fontWeight: 400,
                    fontSize: "14px",
                    color: "#B0B0B0",
                    textAlign: "left" as const,
                    padding: 0,
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#FFFFFF")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#B0B0B0")}
                >
                  {link}
                </button>
              ))}
            </div>
          </div>

          {/* Col4: Newsletter */}
          <div>
            <h4
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontWeight: 600,
                fontSize: "16px",
                color: "#FFFFFF",
                marginBottom: "16px",
              }}
            >
              Stay in the loop
            </h4>
            <NewsletterForm />
          </div>
        </div>

        {/* Bottom strip */}
        <div
          style={{
            borderTop: "1px solid #333333",
            padding: "20px 0",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap" as const,
            gap: "16px",
          }}
        >
          <span
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: 400,
              fontSize: "12px",
              color: "#888888",
            }}
          >
            © 2025 CrispBite. All rights reserved. · Privacy Policy · Terms
          </span>
          <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
            {["VISA", "MC", "UPI", "GPay"].map((p) => (
              <div
                key={p}
                style={{
                  height: "24px",
                  padding: "0 8px",
                  backgroundColor: "#222222",
                  borderRadius: "4px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "'Montserrat', sans-serif",
                  fontWeight: 700,
                  fontSize: "10px",
                  color: "#888888",
                  letterSpacing: "0.05em",
                }}
              >
                {p}
              </div>
            ))}
          </div>
        </div>
      </footer>

      {/* Mobile sticky bottom bar */}
      <div
        style={{
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          backgroundColor: "#FDF8F4",
          borderTop: "1px solid rgba(26,21,16,0.12)",
          padding: "12px 16px",
          display: "flex",
          gap: "12px",
          alignItems: "center",
          boxShadow: "0 -4px 24px rgba(26,21,16,0.1)",
        }}
        className="mobile-bar"
      >
        <div>
          <div
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: 700,
              fontSize: "20px",
              color: "#FF2E00",
              letterSpacing: "-0.01em",
            }}
          >
            ₹{totalPrice.toLocaleString("en-IN")}
          </div>
          <div
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: 400,
              fontSize: "11px",
              color: "#A89080",
            }}
          >
            {quantity} × Double Stack
          </div>
        </div>
        <button
          onClick={handleAddToCart}
          style={{
            flex: 1,
            height: "48px",
            backgroundColor: addedState ? "#1A1A1A" : "#FFD700",
            color: addedState ? "#FFD700" : "#1A1A1A",
            border: "none",
            borderRadius: "4px",
            fontFamily: "'Montserrat', sans-serif",
            fontWeight: 600,
            fontSize: "15px",
            letterSpacing: "0.03em",
            cursor: "pointer",
            textTransform: "uppercase" as const,
            transition: "background-color 150ms ease, color 150ms ease",
          }}
        >
          {addedState ? "✓ ADDED" : "ADD TO BAG"}
        </button>
        <button
          onClick={handleBuyNow}
          style={{
            flex: 1,
            height: "48px",
            backgroundColor: "#FF2E00",
            color: "#FFFFFF",
            border: "none",
            borderRadius: "4px",
            fontFamily: "'Montserrat', sans-serif",
            fontWeight: 600,
            fontSize: "15px",
            letterSpacing: "0.03em",
            cursor: "pointer",
            textTransform: "uppercase" as const,
          }}
        >
          ORDER NOW
        </button>
      </div>

      <style>{`
        @media (min-width: 901px) {
          .mobile-bar { display: none !important; }
        }
        @media (max-width: 900px) {
          .mobile-bar { display: flex !important; }
        }
      `}</style>
    </div>
  );
}

function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "loading">("idle");

  const handleSubscribe = async () => {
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
      setStatus("success");
      setEmail("");
    }
  };

  if (status === "success") {
    return (
      <div
        style={{
          fontFamily: "'Montserrat', sans-serif",
          fontWeight: 600,
          fontSize: "14px",
          color: "#FFD700",
          padding: "12px 0",
        }}
      >
        ✓ You're in! Deals dropping soon.
      </div>
    );
  }

  return (
    <div style={{ display: "flex", gap: "8px", flexDirection: "column" as const }}>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="your@email.com"
        style={{
          height: "48px",
          border: "1px solid #444444",
          borderRadius: "4px",
          backgroundColor: "#222222",
          color: "#FDFDFD",
          fontFamily: "'Montserrat', sans-serif",
          fontSize: "14px",
          padding: "0 14px",
          outline: "none",
          width: "100%",
          boxSizing: "border-box" as const,
        }}
      />
      <button
        onClick={handleSubscribe}
        disabled={status === "loading"}
        style={{
          height: "48px",
          backgroundColor: "#FF2E00",
          color: "#FFFFFF",
          border: "none",
          borderRadius: "4px",
          fontFamily: "'Montserrat', sans-serif",
          fontWeight: 600,
          fontSize: "14px",
          letterSpacing: "0.05em",
          cursor: "pointer",
          textTransform: "uppercase" as const,
          transition: "transform 150ms ease",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
        onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
      >
        {status === "loading" ? "..." : "SUBSCRIBE"}
      </button>
    </div>
  );
}

export default function ProductPage() {
  return (
    <Suspense
      fallback={
        <div
          style={{
            minHeight: "100vh",
            background: "#FDF8F4",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: "'Montserrat', sans-serif",
            fontWeight: 700,
            fontSize: "18px",
            color: "#1A1A1A",
          }}
        />
      }
    >
      <ProductContent />
    </Suspense>
  );
}