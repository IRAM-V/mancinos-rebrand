import Link from "next/link";
import Image from "next/image";

const ORDER_URL = "https://mancinospizzagrinderscolumbus.com/#build-your-own-pizza";

const featured = [
  { img: "/images/pizza.svg",       name: "Mancino's Pride",       desc: "Pepperoni, ham, sausage, mushrooms, green peppers, onions, black olives, mozzarella.", price: "$8.25" },
  { img: "/images/grinder.svg",     name: "The Italian Grinder",   desc: "Ham, sausage, salami, mushrooms, onions, green peppers, lettuce, tomatoes, mayo, cheese.", price: "$7.89" },
  { img: "/images/calzone.svg",     name: "Steak Kal-Zone",        desc: "Thinly sliced steak, onions, green peppers, mushrooms and cheese. Served with marinara.", price: "$7.25" },
  { img: "/images/salad.svg",       name: "Chef's Salad",          desc: "Ham, turkey, salami, lettuce, tomatoes, onions, green peppers, mushrooms, cheddar.", price: "$7.35" },
  { img: "/images/pasta.svg",       name: "Chicken Alfredo",       desc: "Oven baked chicken alfredo pasta served with garlic cheese bread.", price: "$7.25" },
  { img: "/images/breadsticks.svg", name: "Cheesy Breadsticks",    desc: "Melted garlic butter, parmesan, mozzarella & provolone. The perfect starter.", price: "$4.75" },
];

const categories = [
  { icon: "🍕", title: "Pizza",         desc: "Classic, signature, or build your own. Thin crust loaded with real toppings." },
  { icon: "🥖", title: "Grinders",      desc: "20+ grinders on white or wheat. The Italian Grinder is worth the drive." },
  { icon: "🫓", title: "Kal-Zones",     desc: "Stuffed and baked, served with marinara. Veggie, meat, steak, or custom." },
  { icon: "🥗", title: "Fresh Salads",  desc: "Chef's, Greek, taco, buffalo chicken — crisp and made with your choice of dressing." },
  { icon: "🍝", title: "Pasta",         desc: "Oven baked chicken alfredo and spaghetti with garlic cheese bread." },
  { icon: "🍪", title: "Sides & More",  desc: "Cheesy breadsticks, garlic bread, loaded fries, nachos, and legendary cookies." },
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "6rem 1.25rem 4rem", background: "var(--off-white)", overflow: "hidden" }}>
        {/* Decorative red stripe */}
        <div style={{ position: "absolute", top: 0, right: 0, width: "40%", height: "100%", background: "var(--red)", clipPath: "polygon(30% 0, 100% 0, 100% 100%, 0% 100%)", opacity: 0.04, pointerEvents: "none" }} />
        {/* Subtle grid */}
        <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(0,0,0,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.03) 1px, transparent 1px)", backgroundSize: "40px 40px", pointerEvents: "none" }} />

        <div style={{ position: "relative", zIndex: 10, textAlign: "center", width: "100%", maxWidth: 800, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, marginBottom: "1.5rem" }}>
            <div style={{ height: 1, width: 40, background: "var(--red)", opacity: 0.4 }} />
            <span style={{ fontFamily: "'Lato', Arial, sans-serif", fontSize: "0.62rem", letterSpacing: "0.28em", textTransform: "uppercase", color: "var(--red)" }}>Columbus, Indiana · Since Day One</span>
            <div style={{ height: 1, width: 40, background: "var(--red)", opacity: 0.4 }} />
          </div>

          <h1 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 900, lineHeight: 1, marginBottom: "0.75rem" }}>
            <span style={{ display: "block", fontSize: "clamp(3rem, 12vw, 8rem)", color: "var(--dark)", letterSpacing: "-0.02em" }}>Mancino's</span>
            <span style={{ display: "block", fontSize: "clamp(1.25rem, 5vw, 3rem)", color: "var(--red)", fontStyle: "italic", letterSpacing: "0.06em", fontWeight: 400 }}>Pizza & Grinders</span>
          </h1>

          <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontStyle: "italic", fontSize: "clamp(1rem, 2.5vw, 1.25rem)", color: "var(--muted)", marginBottom: "2.5rem", lineHeight: 1.6 }}>
            Real ingredients. Made fresh. Columbus proud.
          </p>

          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <a href={ORDER_URL} target="_blank" rel="noopener noreferrer" className="btn-red">Order Online</a>
            <Link href="/menu" className="btn-outline">View Menu</Link>
          </div>

          {/* Trust bar */}
          <div style={{ display: "flex", justifyContent: "center", gap: "1.5rem", flexWrap: "wrap", marginTop: "3rem", paddingTop: "2rem", borderTop: "1px solid var(--border)" }}>
            {["🍕 Fresh Daily", "🥖 Baked In-House", "🚗 Pickup & Delivery", "📍 1301 N National Rd"].map(b => (
              <span key={b} style={{ fontFamily: "'Lato', Arial, sans-serif", fontSize: "0.68rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--muted-2)" }}>{b}</span>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED MENU */}
      <section style={{ padding: "5rem 1.25rem", background: "var(--white)" }}>
        <div className="container-xl">
          <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
            <span className="eyebrow" style={{ marginBottom: "0.6rem" }}>From Our Kitchen</span>
            <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "clamp(1.75rem, 4vw, 2.75rem)", fontWeight: 700, color: "var(--dark)", marginTop: "0.5rem" }}>
              House Favorites
            </h2>
            <p style={{ fontFamily: "'Lato', Arial, sans-serif", color: "var(--muted)", fontSize: "0.95rem", marginTop: "0.75rem", fontWeight: 300 }}>
              Made to order, every time.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 340px), 1fr))", gap: "1.5rem" }}>
            {featured.map(item => (
              <div key={item.name} className="card" style={{ overflow: "hidden" }}>
                <div style={{ height: 200, overflow: "hidden", background: "var(--light)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Image src={item.img} alt={item.name} width={400} height={200} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
                <div style={{ padding: "1.5rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "0.5rem", marginBottom: "0.5rem" }}>
                    <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "1.1rem", fontWeight: 700, color: "var(--dark)" }}>{item.name}</h3>
                    <span style={{ color: "var(--red)", fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 700, fontSize: "1.1rem", flexShrink: 0 }}>{item.price}</span>
                  </div>
                  <p style={{ fontFamily: "'Lato', Arial, sans-serif", color: "var(--muted)", fontSize: "0.85rem", lineHeight: 1.6, fontWeight: 300 }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: "3rem" }}>
            <Link href="/menu" className="btn-outline">View Full Menu</Link>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section style={{ padding: "5rem 1.25rem", background: "var(--light)" }}>
        <div className="container-xl">
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <span className="eyebrow" style={{ marginBottom: "0.6rem" }}>What We Make</span>
            <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "clamp(1.75rem, 4vw, 2.75rem)", fontWeight: 700, color: "var(--dark)", marginTop: "0.5rem" }}>
              Something for Everyone
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 220px), 1fr))", gap: "1.25rem" }}>
            {categories.map(c => (
              <Link key={c.title} href="/menu" style={{ textDecoration: "none" }}>
                <div className="card" style={{ padding: "2rem 1.5rem", background: "var(--white)" }}>
                  <div style={{ fontSize: "2rem", marginBottom: "0.875rem" }}>{c.icon}</div>
                  <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "1.1rem", fontWeight: 700, color: "var(--dark)", marginBottom: "0.6rem" }}>{c.title}</h3>
                  <p style={{ fontFamily: "'Lato', Arial, sans-serif", color: "var(--muted)", lineHeight: 1.7, fontSize: "0.85rem", fontWeight: 300 }}>{c.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* NIGHTLY SPECIAL */}
      <section style={{ padding: "5rem 1.25rem", background: "var(--red)" }}>
        <div className="container-md" style={{ textAlign: "center" }}>
          <span style={{ fontFamily: "'Lato', Arial, sans-serif", fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.28em", textTransform: "uppercase", color: "rgba(255,255,255,0.65)", display: "block", marginBottom: "0.75rem" }}>Tonight's Deal</span>
          <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 900, color: "#fff", marginBottom: "0.75rem", lineHeight: 1.1 }}>
            Nightly Special
          </h2>
          <p style={{ fontFamily: "'Playfair Display', Georgia, serif", fontStyle: "italic", fontSize: "clamp(1.1rem, 3vw, 1.4rem)", color: "rgba(255,255,255,0.85)", marginBottom: "0.5rem" }}>
            Large 16" pizza with three toppings + garlic cheese bread
          </p>
          <p style={{ fontFamily: "'Lato', Arial, sans-serif", fontSize: "clamp(2.5rem, 6vw, 3.5rem)", fontWeight: 700, color: "#fff", marginBottom: "2rem" }}>$19.99</p>
          <a href={ORDER_URL} target="_blank" rel="noopener noreferrer"
            style={{ display: "inline-block", background: "#fff", color: "var(--red)", fontFamily: "'Lato', Arial, sans-serif", fontSize: "0.78rem", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", padding: "0.9rem 2.2rem", textDecoration: "none" }}>
            Order Now
          </a>
        </div>
      </section>

      {/* LUNCH SPECIALS */}
      <section style={{ padding: "5rem 1.25rem", background: "var(--white)" }}>
        <div className="container-xl">
          <div className="grid-2" style={{ alignItems: "center" }}>
            <div>
              <span className="eyebrow" style={{ marginBottom: "0.75rem" }}>Mon – Fri · 11am – 3pm</span>
              <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "clamp(1.75rem, 4vw, 2.75rem)", fontWeight: 700, color: "var(--dark)", margin: "0.5rem 0 1.25rem", lineHeight: 1.2 }}>
                Lunch Specials
              </h2>
              <p style={{ fontFamily: "'Lato', Arial, sans-serif", color: "var(--muted)", lineHeight: 1.8, marginBottom: "2rem", fontWeight: 300, fontSize: "clamp(0.9rem, 2vw, 1rem)" }}>
                Every weekday we offer lunch combo deals — any half grinder paired with chips or fries and a medium drink. Fast, fresh, and filling.
              </p>
              <Link href="/menu" className="btn-red">See Lunch Menu</Link>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              {[
                { icon: "🥖", label: "Half Grinder",  sub: "+ chips or fries" },
                { icon: "🥤", label: "Medium Drink",  sub: "included" },
                { icon: "⏰", label: "Mon – Fri",     sub: "11am to 3pm" },
                { icon: "💰", label: "From $10.28",   sub: "combo deal" },
              ].map(ev => (
                <div key={ev.label} className="card" style={{ padding: "1.5rem 1rem", textAlign: "center", background: "var(--light)" }}>
                  <div style={{ fontSize: "1.75rem", marginBottom: "0.5rem" }}>{ev.icon}</div>
                  <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 700, color: "var(--dark)", fontSize: "0.88rem", marginBottom: 3 }}>{ev.label}</div>
                  <div style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.67rem", color: "var(--muted-2)" }}>{ev.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* QUOTE */}
      <section style={{ padding: "5rem 1.25rem", background: "var(--light-2)", textAlign: "center" }}>
        <div className="container-md">
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, marginBottom: "1.5rem" }}>
            <div style={{ height: 1, flex: 1, maxWidth: 80, background: "var(--red)", opacity: 0.3 }} />
            <span style={{ color: "var(--red)", fontSize: "0.85rem" }}>✦</span>
            <div style={{ height: 1, flex: 1, maxWidth: 80, background: "var(--red)", opacity: 0.3 }} />
          </div>
          <blockquote style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "clamp(1.2rem, 3.5vw, 2rem)", fontStyle: "italic", color: "var(--dark)", lineHeight: 1.55, marginBottom: "1.25rem" }}>
            "Real food, made fresh, every single day.<br />That's the Mancino's way."
          </blockquote>
          <p style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.7rem", letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--muted-2)" }}>
            — Mancino's Family, Columbus Indiana
          </p>
        </div>
      </section>
    </>
  );
}
