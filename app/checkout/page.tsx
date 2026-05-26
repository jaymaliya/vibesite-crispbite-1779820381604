"use client";
export const dynamic = 'force-dynamic';

import { useState, useEffect, useRef } from "react";
import { useCart } from "../../components/CartContext";
import { useRouter } from "next/navigation";

export default function CheckoutPage() {
  const { items = [], clearCart } = useCart() ?? {};
  const router = useRouter();

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 500 ? 0 : (subtotal === 0 ? 0 : 99);
  const total = subtotal + shipping;

  // Form state
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [pin, setPin] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Payment state
  const [payData, setPayData] = useState<any>(null);
  const [paying, setPaying] = useState(false);
  const [paid, setPaid] = useState(false);
  const [upiTxnId, setUpiTxnId] = useState("");
  const [confirming, setConfirming] = useState(false);
  const [paymentLaunched, setPaymentLaunched] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [navScrolled, setNavScrolled] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    setIsMobile(/Android|iPhone|iPad/i.test(navigator.userAgent));
    setCartCount(items.reduce((s, i) => s + i.quantity, 0));
    const handleScroll = () => setNavScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [items]);

  // Scroll reveal
  const revealRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.1 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  function validate() {
    const e: Record<string, string> = {};
    if (!fullName.trim()) e.fullName = "Full name is required";
    if (!email.trim() || !/^\S+@\S+\.\S+$/.test(email)) e.email = "Valid email is required";
    if (!phone.trim() || !/^\d{10}$/.test(phone)) e.phone = "Enter a valid 10-digit phone number";
    if (!address.trim()) e.address = "Address is required";
    if (!city.trim()) e.city = "City is required";
    if (!state.trim()) e.state = "State is required";
    if (!pin.trim() || !/^\d{6}$/.test(pin)) e.pin = "Enter a valid 6-digit PIN code";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function payNow() {
    if (typeof (window as any).PaymentRequest !== "undefined") {
      try {
        const req = new (window as any).PaymentRequest(
          [{ supportedMethods: "https://tez.google.com/pay", data: { pa: payData.upiId, tr: payData.orderId, am: String(payData.amount), cu: "INR" } }],
          { total: { label: "Total", amount: { currency: "INR", value: String(payData.amount) } } }
        );
        const canPay = await req.canMakePayment();
        if (canPay) {
          const response = await req.show();
          await response.complete("success");
          setPaymentLaunched(true);
          return;
        }
      } catch (_e) {}
    }
    window.location.href = `upi://pay?pa=${encodeURIComponent(payData.upiId)}&am=${payData.amount}&cu=INR`;
    setTimeout(() => setPaymentLaunched(true), 4000);
  }

  async function handleSubmit() {
    if (!validate()) return;
    if (items.length === 0) return;
    setPaying(true);
    try {
      const res = await fetch("/api/payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: total,
          customerName: fullName,
          customerPhone: phone,
          customerAddress: address + " " + city + " " + state + " " + pin,
          items: JSON.stringify(items.map((i) => ({ name: i.name, qty: i.quantity, price: i.price }))),
        }),
      });
      const data = await res.json();
      setPayData(data);
    } catch (err) {
      setPaying(false);
    }
  }

  async function handleConfirm() {
    setConfirming(true);
    try {
      await fetch("/api/upi-confirm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderId: payData.orderId,
          customerName: fullName,
          customerPhone: phone,
          customerAddress: address + " " + city + " " + state + " " + pin,
          items: JSON.stringify(items.map((i) => ({ name: i.name, qty: i.quantity, price: i.price }))),
          brandName: "CrispBite",
          amount: payData.amount,
          upiTxnId,
        }),
      });
      setPaid(true);
      clearCart?.();
    } catch (err) {
      setConfirming(false);
    }
  }

  const inputStyle = (field: string): React.CSSProperties => ({
    width: "100%",
    height: "52px",
    padding: "0 16px",
    border: errors[field] ? "1.5px solid #E53935" : "1.5px solid #DDD5CC",
    borderRadius: "12px",
    background: "#FFFFFF",
    color: "var(--text)",
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    fontSize: "15px",
    outline: "none",
    transition: "border-color 200ms ease",
    boxSizing: "border-box",
  });

  const labelStyle: React.CSSProperties = {
    display: "block",
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    fontSize: "12px",
    fontWeight: 600,
    letterSpacing: "0.1em",
    textTransform: "uppercase",
    color: "var(--muted)",
    marginBottom: "8px",
  };

  const errorStyle: React.CSSProperties = {
    fontFamily: "'Plus Jakarta Sans', sans-serif",
    fontSize: "12px",
    color: "#E53935",
    marginTop: "4px",
  };

  // Empty cart
  if (items.length === 0 && !paid) {
    return (
      <div style={{ minHeight: "100vh", background: "var(--bg)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "24px", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');
          :root { --bg: #FDF8F4; --surface: #8B7355; --primary: #1A1510; --accent: #C4722D; --text: #1A1A1A; --muted: #A89080; }
        `}</style>
        <div style={{ textAlign: "center", maxWidth: "420px", padding: "48px 32px" }}>
          <div style={{ width: "80px", height: "80px", borderRadius: "50%", background: "#F0E8DF", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px" }}>
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--muted)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/>
            </svg>
          </div>
          <h2 style={{ fontFamily: "'Clash Display', 'Plus Jakarta Sans', sans-serif", fontSize: "2rem", fontWeight: 700, color: "var(--primary)", marginBottom: "12px", letterSpacing: "-0.02em" }}>Your bag is empty</h2>
          <p style={{ fontSize: "16px", color: "var(--muted)", lineHeight: "1.65", marginBottom: "32px" }}>Looks like you haven't smashed anything yet. Time to fix that.</p>
          <button
            onClick={() => router.push("/shop")}
            style={{ padding: "16px 40px", background: "var(--accent)", color: "#FFF", border: "none", borderRadius: "12px", fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "16px", cursor: "pointer", letterSpacing: "0.02em" }}
            onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.02)")}
            onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');
        @import url('https://api.fontshare.com/v2/css?f[]=clash-display@500,600,700&display=swap');
        :root { --bg: #FDF8F4; --surface: #8B7355; --primary: #1A1510; --accent: #C4722D; --text: #1A1A1A; --muted: #A89080; }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        .reveal { opacity: 0; transform: translateY(24px); transition: opacity 600ms ease, transform 600ms ease; }
        .reveal.visible { opacity: 1; transform: translateY(0); }
        input:focus { border-color: var(--accent) !important; box-shadow: 0 0 0 3px rgba(196,114,45,0.12); }
        ::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-thumb { background: var(--surface); border-radius: 4px; }
        @media (max-width: 768px) {
          .checkout-grid { flex-direction: column !important; }
          .checkout-form-col { width: 100% !important; }
          .checkout-summary-col { width: 100% !important; }
        }
        @media (max-width: 480px) {
          .checkout-hero-title { font-size: 1.75rem !important; }
        }
      `}</style>

      {/* NAV */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: navScrolled ? "var(--primary)" : "var(--primary)",
        borderBottom: `1px solid rgba(255,255,255,0.08)`,
        transition: "background 200ms ease",
      }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px", height: "64px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {/* Logo */}
          <button onClick={() => router.push("/")} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: "10px" }}>
            <div style={{ width: "36px", height: "36px", borderRadius: "8px", background: "var(--accent)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" fill="#FDF8F4" opacity="0.9"/>
                <path d="M7 12 Q12 7 17 12" stroke="var(--accent)" strokeWidth="2" fill="none" strokeLinecap="round"/>
                <rect x="6" y="12" width="12" height="2.5" rx="1" fill="var(--accent)"/>
                <rect x="6" y="15.5" width="12" height="2.5" rx="1" fill="var(--accent)"/>
              </svg>
            </div>
            <span style={{ fontFamily: "'Clash Display', sans-serif", fontSize: "1.25rem", fontWeight: 700, color: "#C4722D", letterSpacing: "-0.01em" }}>CrispBite</span>
          </button>

          {/* Desktop nav */}
          <div style={{ display: "flex", alignItems: "center", gap: "32px" }} className="desktop-nav">
            {[["MENU", "/shop"], ["ABOUT", "#"], ["HOT DEALS", "/shop"]].map(([label, path]) => (
              <button key={label} onClick={() => router.push(path)} style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "13px", fontWeight: 600, letterSpacing: "0.08em", color: "rgba(255,255,255,0.8)", textTransform: "uppercase" }}>{label}</button>
            ))}
          </div>

          {/* Cart */}
          <button onClick={() => router.push("/checkout")} style={{ position: "relative", background: "none", border: "none", cursor: "pointer", padding: "8px" }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FDF8F4" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/>
            </svg>
            {cartCount > 0 && (
              <span style={{ position: "absolute", top: "2px", right: "2px", minWidth: "18px", height: "18px", borderRadius: "9px", background: "var(--accent)", color: "#FFF", fontSize: "10px", fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", padding: "0 4px" }}>{cartCount}</span>
            )}
          </button>
        </div>
      </nav>

      {/* PAGE HEADER */}
      <div style={{ background: "var(--primary)", paddingTop: "64px" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "48px 24px 40px" }}>
          <span style={{ display: "block", fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "11px", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--accent)", marginBottom: "12px" }}>Checkout</span>
          <h1 className="checkout-hero-title" style={{ fontFamily: "'Clash Display', 'Plus Jakarta Sans', sans-serif", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, color: "#FDF8F4", letterSpacing: "-0.02em", lineHeight: 1.1 }}>
            Almost there —<br />complete your order
          </h1>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "48px 24px 96px" }}>
        <div className="checkout-grid" style={{ display: "flex", gap: "48px", alignItems: "flex-start" }}>

          {/* LEFT: FORM */}
          <div className="checkout-form-col reveal" style={{ flex: "1 1 55%", minWidth: 0 }}>
            <div style={{ background: "#FFFFFF", borderRadius: "20px", padding: "40px", boxShadow: "0 8px 40px -12px rgba(26,21,16,0.12)" }}>
              <h2 style={{ fontFamily: "'Clash Display', 'Plus Jakarta Sans', sans-serif", fontSize: "1.5rem", fontWeight: 700, color: "var(--primary)", letterSpacing: "-0.02em", marginBottom: "32px" }}>
                Delivery Details
              </h2>

              {/* Full Name */}
              <div style={{ marginBottom: "20px" }}>
                <label style={labelStyle}>Full Name</label>
                <input
                  type="text"
                  placeholder="Arjun Sharma"
                  value={fullName}
                  onChange={e => { setFullName(e.target.value); if (errors.fullName) setErrors(prev => ({ ...prev, fullName: "" })); }}
                  style={inputStyle("fullName")}
                />
                {errors.fullName && <p style={errorStyle}>{errors.fullName}</p>}
              </div>

              {/* Email + Phone */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "20px" }}>
                <div>
                  <label style={labelStyle}>Email</label>
                  <input
                    type="email"
                    placeholder="arjun@gmail.com"
                    value={email}
                    onChange={e => { setEmail(e.target.value); if (errors.email) setErrors(prev => ({ ...prev, email: "" })); }}
                    style={inputStyle("email")}
                  />
                  {errors.email && <p style={errorStyle}>{errors.email}</p>}
                </div>
                <div>
                  <label style={labelStyle}>Phone</label>
                  <input
                    type="tel"
                    placeholder="9876543210"
                    value={phone}
                    maxLength={10}
                    onChange={e => { setPhone(e.target.value.replace(/\D/g, "")); if (errors.phone) setErrors(prev => ({ ...prev, phone: "" })); }}
                    style={inputStyle("phone")}
                  />
                  {errors.phone && <p style={errorStyle}>{errors.phone}</p>}
                </div>
              </div>

              {/* Address */}
              <div style={{ marginBottom: "20px" }}>
                <label style={labelStyle}>Delivery Address</label>
                <input
                  type="text"
                  placeholder="House no., Street, Area"
                  value={address}
                  onChange={e => { setAddress(e.target.value); if (errors.address) setErrors(prev => ({ ...prev, address: "" })); }}
                  style={inputStyle("address")}
                />
                {errors.address && <p style={errorStyle}>{errors.address}</p>}
              </div>

              {/* City + State + PIN */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "16px", marginBottom: "20px" }}>
                <div>
                  <label style={labelStyle}>City</label>
                  <input
                    type="text"
                    placeholder="Mumbai"
                    value={city}
                    onChange={e => { setCity(e.target.value); if (errors.city) setErrors(prev => ({ ...prev, city: "" })); }}
                    style={inputStyle("city")}
                  />
                  {errors.city && <p style={errorStyle}>{errors.city}</p>}
                </div>
                <div>
                  <label style={labelStyle}>State</label>
                  <input
                    type="text"
                    placeholder="Maharashtra"
                    value={state}
                    onChange={e => { setState(e.target.value); if (errors.state) setErrors(prev => ({ ...prev, state: "" })); }}
                    style={inputStyle("state")}
                  />
                  {errors.state && <p style={errorStyle}>{errors.state}</p>}
                </div>
                <div>
                  <label style={labelStyle}>PIN Code</label>
                  <input
                    type="text"
                    placeholder="400001"
                    value={pin}
                    maxLength={6}
                    onChange={e => { setPin(e.target.value.replace(/\D/g, "")); if (errors.pin) setErrors(prev => ({ ...prev, pin: "" })); }}
                    style={inputStyle("pin")}
                  />
                  {errors.pin && <p style={errorStyle}>{errors.pin}</p>}
                </div>
              </div>

              {/* Delivery note */}
              <div style={{ background: "#FDF8F4", borderRadius: "12px", padding: "16px 20px", display: "flex", alignItems: "center", gap: "12px", marginTop: "8px" }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                </svg>
                <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "13px", color: "var(--muted)", fontWeight: 500 }}>
                  ⚡ Delivering fresh in 25 mins within delivery zones
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT: ORDER SUMMARY */}
          <div className="checkout-summary-col reveal" style={{ flex: "1 1 45%", minWidth: 0 }}>
            <div style={{ background: "#FFFFFF", borderRadius: "20px", padding: "40px", boxShadow: "0 8px 40px -12px rgba(26,21,16,0.12)", position: "sticky", top: "88px" }}>
              <h2 style={{ fontFamily: "'Clash Display', 'Plus Jakarta Sans', sans-serif", fontSize: "1.5rem", fontWeight: 700, color: "var(--primary)", letterSpacing: "-0.02em", marginBottom: "28px" }}>
                Your Order
              </h2>

              {/* Items */}
              <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "28px" }}>
                {items.map((item, idx) => (
                  <div key={idx} style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                    <div style={{ width: "72px", height: "72px", borderRadius: "12px", overflow: "hidden", flexShrink: 0, background: "#F0E8DF" }}>
                      <img
                        src={item.image || "/product-1.jpg"}
                        alt={item.name}
                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "14px", fontWeight: 600, color: "var(--text)", lineHeight: 1.3, textTransform: "capitalize", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{item.name}</p>
                      <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "13px", color: "var(--muted)", marginTop: "4px" }}>Qty: {item.quantity}</p>
                    </div>
                    <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "15px", fontWeight: 700, color: "var(--accent)", flexShrink: 0 }}>₹{(item.price * item.quantity).toLocaleString("en-IN")}</span>
                  </div>
                ))}
              </div>

              {/* Divider */}
              <div style={{ height: "1px", background: "#EDE7DF", marginBottom: "20px" }} />

              {/* Totals */}
              <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "24px" }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "14px", color: "var(--muted)" }}>Subtotal</span>
                  <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "14px", fontWeight: 600, color: "var(--text)" }}>₹{subtotal.toLocaleString("en-IN")}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "14px", color: "var(--muted)" }}>Delivery</span>
                  <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "14px", fontWeight: 600, color: shipping === 0 ? "#2E7D32" : "var(--text)" }}>
                    {shipping === 0 ? "FREE" : `₹${shipping}`}
                  </span>
                </div>
                {shipping > 0 && (
                  <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "12px", color: "var(--muted)", background: "#FDF8F4", borderRadius: "8px", padding: "8px 12px" }}>
                    Add ₹{(501 - subtotal).toLocaleString("en-IN")} more for FREE delivery
                  </p>
                )}
              </div>

              <div style={{ height: "1px", background: "#EDE7DF", marginBottom: "20px" }} />

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "28px" }}>
                <span style={{ fontFamily: "'Clash Display', 'Plus Jakarta Sans', sans-serif", fontSize: "1.25rem", fontWeight: 700, color: "var(--primary)", letterSpacing: "-0.02em" }}>Total</span>
                <span style={{ fontFamily: "'Clash Display', 'Plus Jakarta Sans', sans-serif", fontSize: "1.5rem", fontWeight: 700, color: "var(--accent)" }}>₹{total.toLocaleString("en-IN")}</span>
              </div>

              {/* UPI Badge */}
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "20px", background: "#F9F5F1", borderRadius: "10px", padding: "12px 16px" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/>
                </svg>
                <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "13px", color: "var(--muted)", fontWeight: 500 }}>Pay instantly via UPI — GPay, PhonePe, Paytm</span>
              </div>

              {/* CTA */}
              <button
                onClick={handleSubmit}
                disabled={paying}
                style={{
                  width: "100%", height: "56px", background: paying ? "var(--muted)" : "var(--accent)",
                  color: "#FFF", border: "none", borderRadius: "12px", fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: "16px", fontWeight: 700, letterSpacing: "0.02em", cursor: paying ? "not-allowed" : "pointer",
                  transition: "transform 180ms ease, box-shadow 180ms ease", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
                  boxShadow: "0 8px 24px -8px rgba(196,114,45,0.4)",
                }}
                onMouseEnter={e => !paying && (e.currentTarget.style.transform = "scale(1.02)")}
                onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
              >
                {paying ? (
                  <>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFF" strokeWidth="2.5" strokeLinecap="round">
                      <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
                    </svg>
                    Processing...
                  </>
                ) : (
                  <>
                    Pay via UPI
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
                    </svg>
                  </>
                )}
              </button>

              <button
                onClick={() => router.push("/shop")}
                style={{ width: "100%", marginTop: "12px", height: "44px", background: "transparent", color: "var(--muted)", border: "1.5px solid #DDD5CC", borderRadius: "12px", fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "14px", fontWeight: 600, cursor: "pointer", transition: "border-color 200ms ease, color 200ms ease" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--accent)"; e.currentTarget.style.color = "var(--accent)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "#DDD5CC"; e.currentTarget.style.color = "var(--muted)"; }}
              >
                Continue Shopping
              </button>

              {/* Trust */}
              <div style={{ display: "flex", justifyContent: "center", gap: "24px", marginTop: "20px" }}>
                {[
                  ["🔒", "Secure Payment"],
                  ["🛵", "Fast Delivery"],
                  ["⭐", "4.8 Rated"],
                ].map(([icon, label]) => (
                  <div key={label} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "4px" }}>
                    <span style={{ fontSize: "18px" }}>{icon}</span>
                    <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "10px", fontWeight: 600, color: "var(--muted)", letterSpacing: "0.08em", textTransform: "uppercase" }}>{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* PAYMENT OVERLAY */}
      {payData && !paid && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(26,21,16,0.85)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: "24px", backdropFilter: "blur(6px)" }}>
          <div style={{ background: "#FFFFFF", borderRadius: "20px", padding: "28px", width: "100%", maxWidth: "400px", boxShadow: "0 32px 80px -12px rgba(26,21,16,0.5)", position: "relative" }}>

            {/* Top row */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "24px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <div style={{ width: "28px", height: "28px", borderRadius: "6px", background: "var(--accent)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" fill="#FDF8F4" opacity="0.9"/>
                    <path d="M7 12 Q12 7 17 12" stroke="var(--accent)" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
                    <rect x="6" y="12" width="12" height="2" rx="1" fill="var(--accent)"/>
                    <rect x="6" y="15" width="12" height="2" rx="1" fill="var(--accent)"/>
                  </svg>
                </div>
                <span style={{ fontFamily: "'Clash Display', 'Plus Jakarta Sans', sans-serif", fontSize: "1rem", fontWeight: 700, color: "var(--primary)", letterSpacing: "-0.01em" }}>CrispBite</span>
              </div>
              <button
                onClick={() => { setPayData(null); setPaying(false); setPaymentLaunched(false); }}
                style={{ background: "#F0E8DF", border: "none", borderRadius: "8px", width: "32px", height: "32px", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text)" strokeWidth="2.5" strokeLinecap="round">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>

            {/* Amount */}
            <div style={{ textAlign: "center", marginBottom: "24px" }}>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "13px", color: "var(--muted)", fontWeight: 500, marginBottom: "4px", letterSpacing: "0.08em", textTransform: "uppercase" }}>Amount to Pay</p>
              <p style={{ fontFamily: "'Clash Display', 'Plus Jakarta Sans', sans-serif", fontSize: "2.5rem", fontWeight: 700, color: "var(--accent)", letterSpacing: "-0.03em" }}>₹{payData.amount?.toLocaleString("en-IN")}</p>
            </div>

            {/* Mobile: UPI button OR Desktop: QR */}
            {isMobile ? (
              <div style={{ marginBottom: "24px" }}>
                {!paymentLaunched ? (
                  <>
                    <button
                      onClick={payNow}
                      style={{ width: "100%", height: "52px", background: "var(--accent)", color: "#FFF", border: "none", borderRadius: "12px", fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "16px", fontWeight: 700, cursor: "pointer", boxShadow: "0 8px 24px -8px rgba(196,114,45,0.45)", transition: "transform 180ms ease" }}
                      onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.02)")}
                      onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
                    >
                      Pay ₹{payData.amount?.toLocaleString("en-IN")} Now
                    </button>
                    <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "12px", color: "var(--muted)", textAlign: "center", marginTop: "8px" }}>Opens Google Pay · PhonePe · Paytm</p>
                  </>
                ) : (
                  <div style={{ background: "#F0F9F0", borderRadius: "12px", padding: "16px", textAlign: "center" }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2E7D32" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginBottom: "8px" }}>
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "14px", fontWeight: 600, color: "#2E7D32" }}>Payment app opened — confirm below</p>
                  </div>
                )}
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: "24px", gap: "12px" }}>
                <div style={{ padding: "12px", background: "#FDF8F4", borderRadius: "12px", display: "inline-block" }}>
                  {payData.qrBase64 ? (
                    <img src={`data:image/png;base64,${payData.qrBase64}`} width={200} height={200} alt="UPI QR Code" style={{ display: "block", borderRadius: "4px" }} />
                  ) : (
                    <div style={{ width: "200px", height: "200px", background: "#EDE7DF", borderRadius: "4px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--muted)" strokeWidth="1.5">
                        <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
                        <rect x="14" y="14" width="3" height="3"/><rect x="18" y="18" width="3" height="3"/><rect x="18" y="14" width="3" height="3"/><rect x="14" y="18" width="3" height="3"/>
                      </svg>
                    </div>
                  )}
                </div>
                <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "13px", color: "var(--muted)", fontWeight: 500, textAlign: "center" }}>Scan with any UPI app</p>
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", justifyContent: "center" }}>
                  {["GPay", "PhonePe", "Paytm", "BHIM"].map(app => (
                    <span key={app} style={{ background: "#F0E8DF", borderRadius: "6px", padding: "4px 10px", fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "11px", fontWeight: 600, color: "var(--surface)", letterSpacing: "0.04em" }}>{app}</span>
                  ))}
                </div>
              </div>
            )}

            {/* Divider */}
            <div style={{ height: "1px", background: "#EDE7DF", marginBottom: "20px" }} />

            {/* Confirm section */}
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "13px", fontWeight: 600, color: "var(--text)", marginBottom: "10px", letterSpacing: "0.04em" }}>After paying, confirm your order:</p>
            <input
              type="text"
              placeholder="UPI Transaction ID (optional)"
              value={upiTxnId}
              onChange={e => setUpiTxnId(e.target.value)}
              style={{ width: "100%", height: "48px", padding: "0 14px", border: "1.5px solid #DDD5CC", borderRadius: "10px", background: "#FAFAFA", color: "var(--text)", fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "14px", marginBottom: "12px", outline: "none", boxSizing: "border-box" }}
            />
            <button
              onClick={handleConfirm}
              disabled={confirming}
              style={{
                width: "100%", height: "52px", background: confirming ? "var(--muted)" : "var(--primary)",
                color: "#FDF8F4", border: "none", borderRadius: "12px", fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: "15px", fontWeight: 700, cursor: confirming ? "not-allowed" : "pointer",
                transition: "transform 180ms ease", letterSpacing: "0.02em",
              }}
              onMouseEnter={e => !confirming && (e.currentTarget.style.transform = "scale(1.02)")}
              onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
            >
              {confirming ? "Confirming..." : "I've Paid — Confirm Order"}
            </button>
          </div>
        </div>
      )}

      {/* SUCCESS OVERLAY */}
      {paid && payData && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(26,21,16,0.9)", zIndex: 1001, display: "flex", alignItems: "center", justifyContent: "center", padding: "24px", backdropFilter: "blur(8px)" }}>
          <div style={{ background: "#FFFFFF", borderRadius: "24px", padding: "48px 36px", width: "100%", maxWidth: "440px", textAlign: "center", boxShadow: "0 40px 80px -16px rgba(26,21,16,0.6)" }}>
            <div style={{ width: "72px", height: "72px", borderRadius: "50%", background: "#F0FBF0", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px" }}>
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#2E7D32" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
            </div>
            <h2 style={{ fontFamily: "'Clash Display', 'Plus Jakarta Sans', sans-serif", fontSize: "2rem", fontWeight: 700, color: "var(--primary)", letterSpacing: "-0.02em", marginBottom: "8px" }}>Order Confirmed!</h2>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "15px", color: "var(--muted)", lineHeight: "1.65", marginBottom: "8px" }}>
              Order #{payData.orderId?.slice(-8).toUpperCase()}
            </p>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "15px", color: "var(--muted)", lineHeight: "1.65", marginBottom: "32px" }}>
              We'll ship soon! Your smash burger is on its way 🔥
            </p>
            <div style={{ background: "#FDF8F4", borderRadius: "12px", padding: "16px 20px", marginBottom: "28px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "14px", color: "var(--muted)" }}>Amount Paid</span>
              <span style={{ fontFamily: "'Clash Display', 'Plus Jakarta Sans', sans-serif", fontSize: "1.25rem", fontWeight: 700, color: "var(--accent)" }}>₹{payData.amount?.toLocaleString("en-IN")}</span>
            </div>
            <button
              onClick={() => router.push("/")}
              style={{ width: "100%", height: "52px", background: "var(--accent)", color: "#FFF", border: "none", borderRadius: "12px", fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "16px", fontWeight: 700, cursor: "pointer", boxShadow: "0 8px 24px -8px rgba(196,114,45,0.4)", transition: "transform 180ms ease" }}
              onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.02)")}
              onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
            >
              Back to Home
            </button>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer style={{ background: "var(--primary)", borderTop: "1px solid rgba(255,255,255,0.06)", padding: "40px 24px 24px" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "32px", justifyContent: "space-between", marginBottom: "32px" }}>
            <div>
              <button onClick={() => router.push("/")} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
                <span style={{ fontFamily: "'Clash Display', 'Plus Jakarta Sans', sans-serif", fontSize: "1.25rem", fontWeight: 700, color: "var(--accent)" }}>CrispBite</span>
              </button>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "13px", color: "rgba(168,144,128,0.8)", maxWidth: "220px", lineHeight: "1.5" }}>Smash. Crave. Repeat. Street-food energy in every bite.</p>
            </div>
            <div>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "11px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--accent)", marginBottom: "12px" }}>Shop</p>
              {[["Menu", "/shop"], ["Hot Deals", "/shop"]].map(([label, path]) => (
                <button key={label} onClick={() => router.push(path)} style={{ display: "block", background: "none", border: "none", cursor: "pointer", fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "13px", color: "rgba(168,144,128,0.8)", marginBottom: "8px", textAlign: "left" }}>{label}</button>
              ))}
            </div>
            <div>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "11px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--accent)", marginBottom: "12px" }}>Support</p>
              {[["FAQs", "#"], ["Contact Us", "#"]].map(([label, _]) => (
                <button key={label} onClick={() => {}} style={{ display: "block", background: "none", border: "none", cursor: "pointer", fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "13px", color: "rgba(168,144,128,0.8)", marginBottom: "8px", textAlign: "left" }}>{label}</button>
              ))}
            </div>
          </div>
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "20px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
            <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "12px", color: "rgba(168,144,128,0.6)" }}>© 2025 CrispBite. All rights reserved.</p>
            <div style={{ display: "flex", gap: "16px" }}>
              {["Visa", "MC", "UPI", "GPay"].map(m => (
                <span key={m} style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "10px", fontWeight: 700, color: "rgba(168,144,128,0.5)", letterSpacing: "0.06em" }}>{m}</span>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}