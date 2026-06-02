import Link from "next/link";

const signatures = [
  { name: "Mancino's Pride", desc: "Pepperoni, ham, sausage, mushrooms, green peppers, onions, black olives, mozzarella", price: "$8.25" },
  { name: "Chicken Bacon Ranch", desc: "Creamy ranch, marinated chicken, onions, green peppers, chopped bacon, mozzarella", price: "$8.25" },
  { name: "Meat Supreme", desc: "Pepperoni, sausage, ham, ground beef, chopped bacon, mozzarella", price: "$8.25" },
  { name: "Cheese Extreme", desc: "Signature sauce piled with mozzarella, provolone, feta, cheddar & parmesan", price: "$7.50" },
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "6rem 1.25rem 4rem", overflow: "hidden" }}>
        {/* Background */}
        <div style={{ position: "absolute", inset: 0, zIndex: 0, background: "linear-gradient(160deg, #0a0a0a 0%, #141414 50%, #1a0a08 100%)" }} />
        {/* Red glow */}
        <div style={{ position: "absolute", inset: 0, zIndex: 1, background: "radial-gradient(ellipse 80% 60% at 50% 65%, rgba(196,30,42,0.12) 0%, transparent 70%)" }} />
        {/* Italian flag accent lines */}
        <div style={{ position: "absolute", top: 0, left: 0, width: 4, height: "100%", background: "linear-gradient(to bottom, #009246, #fff, #ce2b37)", opacity: 0.15, zIndex: 2 }} />

        <div style={{ position: "relative", zIndex: 10, textAlign: "center", width: "100%", maxWidth: 800, margin: "0 auto" }}>
          {/* Est badge */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, marginBottom: "1.5rem" }}>
            <div style={{ height: 1, width: 40, background: "linear-gradient(to right, transparent, rgba(196,30,42,0.5))" }} />
            <span style={{ fontFamily: "'Lato', Arial, sans-serif", fontSize: "0.62rem", letterSpacing: "0.28em", textTransform: "uppercase", color: "#c41e2a" }}>Columbus, Indiana</span>
            <div style={{ height: 1, width: 40, background: "linear-gradient(to left, transparent, rgba(196,30,42,0.5))" }} />
          </div>

          {/* Main heading */}
          <h1 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 900, lineHeight: 1, marginBottom: "0.75rem" }}>
            <span style={{ display: "block", fontSize: "clamp(3rem, 12vw, 8rem)", color: "#fff", letterSpacing: "-0.02em" }}>Mancino's</span>
            <span style={{ display: "block", fontSize: "clamp(1.25rem, 5vw, 3rem)", color: "#c41e2a", fontStyle: "italic", letterSpacing: "0.06em", fontWeight: 400 }}>Pizza & Grinders</span>
          </h1>

          {/* Tagline */}
          <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontStyle: "italic", fontSize: "clamp(0.95rem, 2.5vw, 1.2rem)", color: "rgba(245,240,232,0.6)", marginBottom: "2rem", lineHeight: 1.6 }}>
            Family recipes. Real ingredients. Columbus proud since day one.
          </p>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, marginBottom: "2rem" }}>
            <div style={{ height: 1, width: 60, background: "rgba(196,30,42,0.3)" }} />
            <span style={{ color: "#c41e2a", fontSize: "0.85rem" }}>✦</span>
            <div style={{ height: 1, width: 60, background: "rgba(196,30,42,0.3)" }} />
          </div>

          <p style={{ fontFamily: "'Lato', Arial, sans-serif", color: "rgba(245,240,232,0.5)", fontSize: "clamp(0.9rem, 2vw, 1rem)", lineHeight: 1.8, marginBottom: "2.5rem", fontWeight: 300 }}>
            Hand-crafted pizza, loaded grinders, kal-zones, pasta and more.<br />
            Pickup or delivery — always fresh, always made to order.
          </p>

          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <a href="https://mancinospizzagrinderscolumbus.com/#build-your-own-pizza" target="_blank" rel="noopener noreferrer" className="btn-red">Order Online</a>
            <Link href="/menu" className="btn-outline">View Menu</Link>
          </div>

          {/* Trust bar */}
          <div style={{ display: "flex", justifyContent: "center", gap: "1.5rem", flexWrap: "wrap", marginTop: "3rem", paddingTop: "2rem", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
            {["🍕 Fresh Daily", "🥖 Baked In-House", "🚗 Pickup & Delivery", "📍 1301 N National Rd"].map(b => (
              <span key={b} style={{ fontFamily: "'Lato', Arial, sans-serif", fontSize: "0.68rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.3)" }}>{b}</span>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section style={{ padding: "5rem 1.25rem", background: "var(--dark)" }}>
        <div className="container-xl">
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <span className="eyebrow" style={{ marginBottom: "0.6rem" }}>What We Make</span>
            <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "clamp(1.75rem, 4vw, 2.75rem)", fontWeight: 700, color: "#fff", marginTop: "0.5rem" }}>
              Something for Everyone
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 220px), 1fr))", gap: "1.25rem" }}>
            {[
              { icon: "🍕", title: "Pizza",          desc: "Build your own or choose from our signature pies. Thin crust, loaded with real toppings." },
              { icon: "🥖", title: "Grinders",       desc: "Over 20 grinders on white or wheat. The Italian Grinder alone is worth the trip." },
              { icon: "🫓", title: "Kal-Zones",      desc: "Stuffed and baked, served with marinara. Veggie, meat, steak — or build your own." },
              { icon: "🥗", title: "Fresh Salads",   desc: "Chef's, Greek, taco, grilled chicken — crisp and made with your choice of dressing." },
              { icon: "🍝", title: "Pasta",          desc: "Oven-baked chicken alfredo and spaghetti, served with garlic cheese bread." },
              { icon: "🍟", title: "Sides & More",   desc: "Cheesy breadsticks, garlic bread, loaded fries, nachos, onion rings, and legendary cookies." },
            ].map(c => (
              <div key={c.title} className="card" style={{ padding: "2rem 1.5rem" }}>
                <div style={{ fontSize: "2rem", marginBottom: "0.875rem" }}>{c.icon}</div>
                <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "1.1rem", fontWeight: 700, color: "#fff", marginBottom: "0.6rem" }}>{c.title}</h3>
                <p style={{ fontFamily: "'Lato', Arial, sans-serif", color: "rgba(245,240,232,0.5)", lineHeight: 1.7, fontSize: "0.88rem", fontWeight: 300 }}>{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SIGNATURE PIZZAS */}
      <section style={{ padding: "5rem 1.25rem", background: "var(--dark-2)", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(196,30,42,0.06) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div className="container-xl" style={{ position: "relative" }}>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <span className="eyebrow" style={{ marginBottom: "0.6rem" }}>Signature Pies</span>
            <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "clamp(1.75rem, 4vw, 2.75rem)", fontWeight: 700, color: "#fff", marginTop: "0.5rem" }}>
              Our Most Loved Pizzas
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 260px), 1fr))", gap: "1.25rem", marginBottom: "2.5rem" }}>
            {signatures.map(p => (
              <div key={p.name} style={{ background: "var(--dark-3)", border: "1px solid rgba(255,255,255,0.06)", padding: "1.75rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "0.5rem", marginBottom: "0.6rem" }}>
                  <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "1.05rem", fontWeight: 700, color: "#fff" }}>{p.name}</h3>
                  <span style={{ color: "#c41e2a", fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 700, flexShrink: 0 }}>{p.price}</span>
                </div>
                <p style={{ fontFamily: "'Lato', Arial, sans-serif", color: "rgba(245,240,232,0.45)", fontSize: "0.82rem", lineHeight: 1.6, fontWeight: 300 }}>{p.desc}</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center" }}>
            <Link href="/menu" className="btn-red">See Full Menu</Link>
          </div>
        </div>
      </section>

      {/* SPECIALS BANNER */}
      <section style={{ padding: "5rem 1.25rem", background: "var(--red)", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(0,0,0,0.03) 10px, rgba(0,0,0,0.03) 20px)", pointerEvents: "none" }} />
        <div className="container-md" style={{ textAlign: "center", position: "relative" }}>
          <span style={{ fontFamily: "'Lato', Arial, sans-serif", fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.28em", textTransform: "uppercase", color: "rgba(255,255,255,0.7)", display: "block", marginBottom: "0.75rem" }}>Tonight's Deal</span>
          <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 900, color: "#fff", marginBottom: "0.75rem", lineHeight: 1.1 }}>
            Nightly Special
          </h2>
          <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontStyle: "italic", fontSize: "clamp(1.1rem, 3vw, 1.5rem)", color: "rgba(255,255,255,0.85)", marginBottom: "0.5rem" }}>
            Large 16" pizza with three toppings + garlic cheese bread
          </p>
          <p style={{ fontFamily: "'Lato', Arial, sans-serif", fontSize: "clamp(2rem, 6vw, 3rem)", fontWeight: 700, color: "#fff", marginBottom: "1.75rem" }}>$19.99</p>
          <a href="https://mancinospizzagrinderscolumbus.com/#build-your-own-pizza" target="_blank" rel="noopener noreferrer"
            style={{ display: "inline-block", background: "#fff", color: "#c41e2a", fontFamily: "'Lato', Arial, sans-serif", fontSize: "0.78rem", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", padding: "0.9rem 2.2rem", textDecoration: "none", transition: "transform 0.15s" }}>
            Order Now
          </a>
        </div>
      </section>

      {/* LUNCH SPECIALS */}
      <section style={{ padding: "5rem 1.25rem", background: "var(--dark)" }}>
        <div className="container-xl">
          <div className="grid-2" style={{ alignItems: "center" }}>
            <div>
              <span className="eyebrow" style={{ marginBottom: "0.75rem" }}>Mon – Fri · 11am – 3pm</span>
              <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "clamp(1.75rem, 4vw, 2.75rem)", fontWeight: 700, color: "#fff", margin: "0.5rem 0 1.25rem", lineHeight: 1.2 }}>
                Lunch Specials
              </h2>
              <p style={{ fontFamily: "'Lato', Arial, sans-serif", color: "rgba(245,240,232,0.5)", lineHeight: 1.8, marginBottom: "2rem", fontWeight: 300, fontSize: "clamp(0.9rem, 2vw, 1rem)" }}>
                Every weekday we offer lunch combo deals — any half grinder paired with chips or fries and a medium drink. Fast, fresh, and filling.
              </p>
              <Link href="/menu" className="btn-outline" style={{ borderColor: "rgba(255,255,255,0.3)", color: "#fff" }}>See Lunch Menu</Link>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              {[
                { icon: "🥖", label: "Half Grinder", sub: "+ chips or fries" },
                { icon: "🥤", label: "Medium Drink", sub: "included" },
                { icon: "⏰", label: "Mon – Fri", sub: "11am to 3pm" },
                { icon: "💰", label: "From $10.28", sub: "combo deal" },
              ].map(ev => (
                <div key={ev.label} className="card" style={{ padding: "1.5rem 1rem", textAlign: "center" }}>
                  <div style={{ fontSize: "1.75rem", marginBottom: "0.5rem" }}>{ev.icon}</div>
                  <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 700, color: "#fff", fontSize: "0.88rem", marginBottom: 3 }}>{ev.label}</div>
                  <div style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.67rem", color: "rgba(255,255,255,0.35)" }}>{ev.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* QUOTE */}
      <section style={{ padding: "5rem 1.25rem", background: "var(--dark-3)", textAlign: "center" }}>
        <div className="container-md">
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, marginBottom: "1.5rem" }}>
            <div style={{ height: 1, flex: 1, maxWidth: 80, background: "rgba(196,30,42,0.3)" }} />
            <span style={{ color: "#c41e2a", fontSize: "0.85rem" }}>✦</span>
            <div style={{ height: 1, flex: 1, maxWidth: 80, background: "rgba(196,30,42,0.3)" }} />
          </div>
          <blockquote style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "clamp(1.2rem, 3.5vw, 2rem)", fontStyle: "italic", color: "#fff", lineHeight: 1.55, marginBottom: "1.25rem" }}>
            "Real food, made fresh, every single day.<br />That's the Mancino's way."
          </blockquote>
          <p style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.7rem", letterSpacing: "0.16em", textTransform: "uppercase", color: "rgba(255,255,255,0.25)" }}>
            — Mancino's Family, Columbus Indiana
          </p>
        </div>
      </section>
    </>
  );
}
