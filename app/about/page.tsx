import Link from "next/link";

export default function AboutPage() {
  return (
    <>
      <div style={{ padding: "7rem 1.25rem 4rem", background: "linear-gradient(180deg, #0a0a0a 0%, var(--dark) 100%)", textAlign: "center", position: "relative" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 60% 50% at 50% 40%, rgba(196,30,42,0.06) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div className="container-md" style={{ position: "relative" }}>
          <span className="eyebrow" style={{ marginBottom: "0.75rem" }}>Our Story</span>
          <h1 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "clamp(2.5rem, 10vw, 5.5rem)", fontWeight: 900, color: "#fff", lineHeight: 1.05, margin: "0.5rem 0 1.25rem" }}>
            Family Owned.<br /><em style={{ color: "#c41e2a", fontStyle: "italic" }}>Columbus Proud.</em>
          </h1>
          <p style={{ fontFamily: "'Lato', Arial, sans-serif", color: "rgba(245,240,232,0.5)", fontSize: "clamp(0.95rem, 2.5vw, 1.05rem)", lineHeight: 1.8, fontWeight: 300 }}>
            Mancino's has been serving Columbus, Indiana with handcrafted pizza, grinders, and more — made fresh every single day.
          </p>
        </div>
      </div>

      <div style={{ padding: "5rem 1.25rem", background: "var(--dark)" }}>
        <div className="container-xl">
          <div className="grid-2" style={{ alignItems: "center" }}>
            <div>
              <span className="eyebrow" style={{ marginBottom: "0.75rem" }}>Who We Are</span>
              <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "clamp(1.75rem, 4vw, 2.75rem)", fontWeight: 700, color: "#fff", margin: "0.5rem 0 1.25rem", lineHeight: 1.2 }}>
                Real Food,<br /><em style={{ color: "#c41e2a" }}>Made Fresh Daily</em>
              </h2>
              <p style={{ fontFamily: "'Lato', Arial, sans-serif", color: "rgba(245,240,232,0.5)", lineHeight: 1.9, marginBottom: "1.25rem", fontWeight: 300, fontSize: "clamp(0.9rem, 2vw, 1rem)" }}>
                At Mancino's, we believe food should be made with real ingredients, prepared fresh, and served with pride. From our hand-stretched pizza dough to our signature grinders built on white or wheat bread — everything is made to order.
              </p>
              <p style={{ fontFamily: "'Lato', Arial, sans-serif", color: "rgba(245,240,232,0.5)", lineHeight: 1.9, marginBottom: "2rem", fontWeight: 300, fontSize: "clamp(0.9rem, 2vw, 1rem)" }}>
                We're proud to be part of the Columbus community. Whether you're picking up lunch during the week or ordering dinner for the family on a Friday night — Mancino's is your spot.
              </p>
              <div style={{ borderLeft: "2px solid #c41e2a", paddingLeft: "1.25rem" }}>
                <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontStyle: "italic", color: "#fff", fontSize: "1.05rem", lineHeight: 1.6 }}>
                  "Real food, made fresh, every single day. That's the Mancino's way."
                </p>
              </div>
            </div>

            <div style={{ background: "var(--dark-2)", border: "1px solid rgba(255,255,255,0.06)", padding: "3rem 2rem", textAlign: "center" }}>
              <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>🍕</div>
              <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "1.6rem", fontWeight: 700, color: "#fff", marginBottom: "0.4rem" }}>Mancino's</h3>
              <p style={{ fontFamily: "'Lato', Arial, sans-serif", color: "#c41e2a", fontSize: "0.8rem", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "1.25rem" }}>Columbus, Indiana</p>
              <div style={{ height: 1, background: "rgba(255,255,255,0.07)", marginBottom: "1.25rem" }} />
              <p style={{ fontFamily: "'Lato', Arial, sans-serif", color: "rgba(245,240,232,0.4)", fontSize: "0.88rem", lineHeight: 1.7, fontWeight: 300 }}>
                1301 N National Rd<br />Columbus, IN 47201<br /><br />
                Mon–Sat: 11am – 10pm<br />Sunday: 11am – 9pm
              </p>
            </div>
          </div>
        </div>
      </div>

      <div style={{ padding: "5rem 1.25rem", background: "var(--dark-2)" }}>
        <div className="container-xl">
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <span className="eyebrow" style={{ marginBottom: "0.6rem" }}>What Makes Us Different</span>
            <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "clamp(1.75rem, 4vw, 2.75rem)", fontWeight: 700, color: "#fff", marginTop: "0.5rem" }}>The Mancino's Difference</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 220px), 1fr))", gap: "1.1rem" }}>
            {[
              { icon: "👨‍🍳", title: "Made to Order",      desc: "Nothing sits under a heat lamp. Every order is made fresh when you place it." },
              { icon: "🌿", title: "Real Ingredients",    desc: "No shortcuts. Real cheese, real meats, real vegetables — every time." },
              { icon: "🏠", title: "Family Owned",        desc: "We're not a big chain. We're your neighbors, and we take that seriously." },
              { icon: "🚗", title: "Pickup & Delivery",   desc: "Order online for convenient pickup or delivery right to your door." },
            ].map(v => (
              <div key={v.title} className="card" style={{ padding: "2rem 1.5rem" }}>
                <div style={{ fontSize: "2rem", marginBottom: "0.875rem" }}>{v.icon}</div>
                <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "1.1rem", fontWeight: 700, color: "#fff", marginBottom: "0.6rem" }}>{v.title}</h3>
                <p style={{ fontFamily: "'Lato', Arial, sans-serif", color: "rgba(245,240,232,0.45)", lineHeight: 1.7, fontSize: "0.88rem", fontWeight: 300 }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ padding: "4.5rem 1.25rem", background: "var(--red)", textAlign: "center" }}>
        <div className="container-md">
          <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "clamp(1.75rem, 4vw, 2.75rem)", fontWeight: 700, color: "#fff", marginBottom: "1rem" }}>Come Hungry</h2>
          <p style={{ fontFamily: "'Lato', Arial, sans-serif", color: "rgba(255,255,255,0.8)", marginBottom: "2rem", fontWeight: 300 }}>1301 N National Rd, Columbus, Indiana</p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <a href="https://mancinospizzagrinderscolumbus.com" target="_blank" rel="noopener noreferrer"
              style={{ display: "inline-block", background: "#fff", color: "#c41e2a", fontFamily: "'Lato', Arial, sans-serif", fontSize: "0.78rem", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", padding: "0.9rem 2.2rem", textDecoration: "none" }}>
              Order Online
            </a>
            <Link href="/menu"
              style={{ display: "inline-block", background: "transparent", color: "#fff", fontFamily: "'Lato', Arial, sans-serif", fontSize: "0.78rem", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", padding: "0.9rem 2.2rem", textDecoration: "none", border: "2px solid rgba(255,255,255,0.5)" }}>
              View Menu
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
