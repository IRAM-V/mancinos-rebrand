import Link from "next/link";

export default function Footer() {
  return (
    <footer style={{ background: "var(--dark)", borderTop: "1px solid rgba(255,255,255,0.05)", padding: "4rem 1.25rem 2rem", color: "#fff" }}>
      <div className="container-xl">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "3rem", marginBottom: "3rem" }}>
          <div>
            <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "1.4rem", fontWeight: 900, color: "#fff", marginBottom: 4 }}>MANCINO'S</div>
            <div style={{ fontFamily: "'Lato', Arial, sans-serif", fontSize: "0.6rem", color: "#c41e2a", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "1rem" }}>Pizza & Grinders</div>
            <p style={{ fontFamily: "'Lato', sans-serif", color: "rgba(255,255,255,0.35)", fontSize: "0.82rem", lineHeight: 1.7, fontWeight: 300 }}>
              Family-owned pizza, grinders & more.<br />Columbus, Indiana.
            </p>
          </div>
          <div>
            <h4 style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.62rem", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "#c41e2a", marginBottom: "1.25rem" }}>Menu</h4>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.6rem" }}>
              {["Pizza", "Grinders", "Kal-Zones", "Salads", "Pasta", "Sides"].map(i => (
                <li key={i}><Link href="/menu" className="footer-link" style={{ color: "rgba(255,255,255,0.4)" }}>{i}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.62rem", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "#c41e2a", marginBottom: "1.25rem" }}>Hours</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
              {[["Mon – Sat", "11am – 10pm"], ["Sunday", "11am – 9pm"], ["Lunch Special", "Mon–Fri 11am–3pm"]].map(([d, h]) => (
                <div key={d} style={{ display: "flex", justifyContent: "space-between", gap: "1rem" }}>
                  <span style={{ fontFamily: "'Lato', sans-serif", color: "rgba(255,255,255,0.3)", fontSize: "0.8rem", fontWeight: 300 }}>{d}</span>
                  <span style={{ fontFamily: "'Lato', sans-serif", color: "rgba(255,255,255,0.5)", fontSize: "0.8rem" }}>{h}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h4 style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.62rem", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "#c41e2a", marginBottom: "1.25rem" }}>Visit</h4>
            <p style={{ fontFamily: "'Lato', sans-serif", color: "rgba(255,255,255,0.3)", fontSize: "0.82rem", lineHeight: 1.8, fontWeight: 300, marginBottom: "1rem" }}>
              1301 N National Rd<br />Columbus, IN 47201
            </p>
            <a href="https://mancinospizzagrinderscolumbus.com" target="_blank" rel="noopener noreferrer" className="btn-red" style={{ fontSize: "0.7rem", padding: "0.6rem 1.25rem" }}>Order Online</a>
          </div>
        </div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "2rem", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "0.75rem" }}>
          <p style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.7rem", color: "rgba(255,255,255,0.2)" }}>© 2024 Mancino's Pizza & Grinders · Columbus, Indiana</p>
          <p style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.7rem", color: "rgba(255,255,255,0.2)" }}>Built by <span style={{ color: "rgba(255,255,255,0.35)" }}>Crossroads Canvas Co.</span></p>
        </div>
      </div>
    </footer>
  );
}
