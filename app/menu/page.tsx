import Link from "next/link";
import Image from "next/image";

const ORDER_URL = "https://mancinospizzagrinderscolumbus.com";

const sections = [
  {
    id: "pizza", title: "Pizza", emoji: "🍕", img: "/images/pizza.svg", desc: "Classic cheese or create your own. All sizes available.",
    items: [
      { name: "Cheese Pizza", price: "$5.00", desc: "Classic cheese or create your own." },
      { name: "One Topping", price: "$5.75", desc: "" },
      { name: "Two Toppings", price: "$6.25", desc: "" },
      { name: "Three Toppings", price: "$6.75", desc: "" },
      { name: "Four Toppings", price: "$7.25", desc: "" },
      { name: "Five Toppings", price: "$7.65", desc: "" },
      { name: "Pizza By The Slice", price: "$3.25", desc: "Plain cheese slice." },
    ],
  },
  {
    id: "signature", title: "Signature Pizzas", emoji: "⭐", img: "/images/pizza.svg", desc: "Chef-crafted combinations we're famous for.",
    items: [
      { name: "Mancino's Pride", price: "$8.25", desc: "Pepperoni, ham, sausage, mushrooms, green peppers, onions, black olives, mozzarella." },
      { name: "Chicken Bacon Ranch", price: "$8.25", desc: "Creamy ranch, marinated chicken, onions, green peppers, chopped bacon, mozzarella." },
      { name: "Meat Supreme", price: "$8.25", desc: "Pepperoni, sausage, ham, ground beef, chopped bacon, mozzarella." },
      { name: "BBQ Chicken", price: "$8.25", desc: "Mildly sweet BBQ sauce, chicken, onions, green peppers, chopped bacon, mozzarella." },
      { name: "Taco Pizza", price: "$8.25", desc: "Salsa, taco meat, onions, black olives, cheddar & mozzarella, topped with lettuce and tomatoes." },
      { name: "Chicken Gourmet", price: "$8.25", desc: "Marinated chicken, diced onions, green peppers and tomatoes with mozzarella provolone." },
      { name: "Cheese Extreme", price: "$7.50", desc: "Signature sauce with mozzarella, provolone, feta, cheddar & parmesan." },
      { name: "Hawaiian", price: "$7.25", desc: "Ham, pineapple and mozzarella." },
      { name: "Vegetarian", price: "$7.25", desc: "Mushrooms, onions, green peppers, black olives, cheddar and mozzarella." },
      { name: "Davin City", price: "$7.25", desc: "Signature pizza sauce, pepperoni, bacon & a drizzle of hot sauce." },
    ],
  },
  {
    id: "grinders", title: "Grinders", emoji: "🥖", img: "/images/grinder.svg", desc: "All on white or wheat bread. Made fresh to order.",
    items: [
      { name: "The Italian", price: "$7.89", desc: "Ham, sausage, salami, mushrooms, onions, green peppers, lettuce, tomatoes, mayo, cheese." },
      { name: "Steak Grinder", price: "$8.35", desc: "Thinly sliced seasoned steak, mushrooms, onions, green peppers, lettuce, tomatoes, mayo, cheese." },
      { name: "Mancino's Club", price: "$7.89", desc: "Ham, turkey, bacon, lettuce, tomatoes, mayo and cheese." },
      { name: "Chicken Grinder", price: "$7.99", desc: "Marinated chicken, onions, green peppers, lettuce, tomatoes, mayo, cheese." },
      { name: "Chicken Bacon Ranch", price: "$7.99", desc: "Creamy ranch, chicken, chopped bacon, onions, green peppers, lettuce, tomatoes, cheese." },
      { name: "BBQ Chicken", price: "$7.99", desc: "BBQ sauce, marinated chicken, onions, green peppers, lettuce, tomatoes, cheese." },
      { name: "Meatball Grinder", price: "$7.89", desc: "Seasoned sliced meatballs, zesty tomato sauce, onions, green peppers, cheese." },
      { name: "Ham & Cheese", price: "$7.49", desc: "Sliced ham, lettuce, tomatoes, mayo, cheese." },
      { name: "Turkey Grinder", price: "$7.49", desc: "Sliced turkey breast, lettuce, tomatoes, mayo, cheese." },
      { name: "Tuna Grinder", price: "$7.25", desc: "Tuna, onions, lettuce, tomatoes, mayo, cheese." },
      { name: "Veggie Grinder", price: "$7.49", desc: "Mushrooms, onions, green peppers, black olives, lettuce, tomatoes, mayo, cheddar & mozzarella." },
      { name: "BBQ Pork", price: "$7.89", desc: "Shredded marinated BBQ pork, sweet BBQ sauce and cheese." },
      { name: "Rueben", price: "$7.49", desc: "Sliced lean corned beef, sauerkraut, 1000 island dressing and cheese." },
      { name: "Taco Grinder", price: "$7.49", desc: "Salsa, taco meat, onions, black olives, lettuce, tomatoes, cheese." },
      { name: "The BLT", price: "$7.50", desc: "Sliced bacon, lettuce, tomatoes, mayo and cheese." },
    ],
  },
  {
    id: "kalzones", title: "Kal-Zones & Strombolis", emoji: "🫓", img: "/images/calzone.svg", desc: "Served with marinara dipping sauce.",
    items: [
      { name: "Veggie Calzone", price: "$6.75", desc: "Mushrooms, onions, green peppers, black olives & cheese." },
      { name: "Meat Calzone", price: "$6.99", desc: "Pepperoni, ground beef, bacon, sausage, ham, and cheese." },
      { name: "Steak Calzone", price: "$7.25", desc: "Thinly sliced steak, onions, green peppers, mushrooms, and cheese." },
      { name: "Create Your Own", price: "$6.99", desc: "Up to four toppings." },
      { name: "Stromboli", price: "$7.99", desc: "Italian sausage, onions, green peppers, banana peppers, zesty tomato sauce & cheese." },
    ],
  },
  {
    id: "salads", title: "Fresh Salads", emoji: "🥗", img: "/images/salad.svg", desc: "Choice of deluxe dressings.",
    items: [
      { name: "Chef's Salad", price: "$7.35", desc: "Ham, turkey, salami, lettuce, tomatoes, onions, green peppers, mushrooms, cheddar." },
      { name: "Grilled Chicken Salad", price: "$7.35", desc: "Lettuce, tomatoes, onions, green peppers, mushrooms, marinated chicken, cheddar." },
      { name: "BBQ Chicken Salad", price: "$7.35", desc: "" },
      { name: "Buffalo Chicken Salad", price: "$7.35", desc: "" },
      { name: "Taco Salad", price: "$7.50", desc: "Nacho chips, lettuce, tomato, black olives, taco meat, onions, cheddar." },
      { name: "Greek Salad", price: "$7.25", desc: "Lettuce, onions, black olives, tomatoes, feta with Greek dressing." },
      { name: "Vegetarian Salad", price: "$7.25", desc: "Lettuce, tomatoes, onions, green peppers, black olives, mushrooms, cheddar." },
      { name: "Dinner Salad", price: "$4.50", desc: "" },
    ],
  },
  {
    id: "pasta", title: "Pasta Dishes", emoji: "🍝", img: "/images/pasta.svg", desc: "Served with garlic cheese bread.",
    items: [
      { name: "Chicken Alfredo", price: "$7.25", desc: "Oven baked chicken alfredo pasta." },
      { name: "Oven Baked Spaghetti", price: "$7.15", desc: "" },
    ],
  },
  {
    id: "sides", title: "Sides & Extras", emoji: "🍟", img: "/images/breadsticks.svg", desc: "Starters, sides, and something sweet.",
    items: [
      { name: "Cheesy Breadsticks", price: "$4.75", desc: "Melted garlic butter, parmesan, mozzarella & provolone." },
      { name: "Garlic Cheese Bread", price: "$3.50", desc: "Mancino's famous garlic cheese bread." },
      { name: "Garlic Butter Pizza Strips", price: "$6.99", desc: "Pizza with garlic butter loaded with mozzarella." },
      { name: "Breadsticks", price: "$4.25", desc: "Includes dipping sauce." },
      { name: "Nachos Supreme", price: "$4.99", desc: "Nacho chips, taco meat, onions, black olives, cheddar & mozzarella, tomatoes, lettuce." },
      { name: "Davis Loaded Fries", price: "$3.50", desc: "Topped with mozzarella & bacon." },
      { name: "Oven Baked Fries", price: "$2.50", desc: "" },
      { name: "Chicken Tenders", price: "$6.25", desc: "Oven baked chicken tenders." },
      { name: "Chocolate Chip Cookies", price: "$1.25", desc: "Made from scratch. Yes, really." },
    ],
  },
  {
    id: "kids", title: "Kid Champions", emoji: "👶", img: "/images/pizza.svg", desc: "All include a kids size drink.",
    items: [
      { name: "PB&J Pizza", price: "$4.25", desc: "Kid's peanut butter & jelly pizza." },
      { name: "Kids Pizza Slice", price: "$3.24", desc: "" },
      { name: "Kids Chicken Tenders", price: "$3.50", desc: "" },
    ],
  },
  {
    id: "specials", title: "Specials", emoji: "🔥", img: "/images/pizza.svg", desc: "Nightly deals worth knowing about.",
    items: [
      { name: "Nightly Special", price: "$19.99", desc: "Large 16\" pizza with three toppings and garlic cheese bread." },
    ],
  },
];

export default function MenuPage() {
  return (
    <>
      {/* Hero */}
      <div style={{ padding: "7rem 1.25rem 4rem", background: "var(--off-white)", position: "relative", borderBottom: "1px solid var(--border)" }}>
        <div className="container-md" style={{ textAlign: "center" }}>
          <span className="eyebrow" style={{ marginBottom: "0.6rem" }}>Mancino's Pizza & Grinders</span>
          <h1 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "clamp(2.5rem, 10vw, 5.5rem)", fontWeight: 900, color: "var(--dark)", lineHeight: 1, margin: "0.5rem 0 1rem" }}>
            The Menu
          </h1>
          <p style={{ fontFamily: "'Lato', Arial, sans-serif", color: "var(--muted)", fontSize: "clamp(0.9rem, 2.5vw, 1rem)", fontWeight: 300, lineHeight: 1.7, marginBottom: "1.75rem" }}>
            Made fresh daily. Order online for pickup or delivery.
          </p>
          <a href={ORDER_URL} target="_blank" rel="noopener noreferrer" className="btn-red">Order Online Now</a>
        </div>
      </div>

      {/* Menu sections */}
      <div style={{ background: "var(--white)", padding: "3rem 1.25rem 5rem" }}>
        <div className="container-xl">
          {sections.map((section, si) => (
            <div key={section.id} style={{ marginBottom: "5rem" }}>
              {/* Section header with image */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr auto", alignItems: "center", gap: "2rem", paddingBottom: "1.25rem", marginBottom: "1.75rem", borderBottom: "2px solid var(--border)" }}>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.3rem" }}>
                    <span style={{ fontSize: "1.75rem" }}>{section.emoji}</span>
                    <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "clamp(1.5rem, 3.5vw, 2rem)", fontWeight: 700, color: "var(--dark)", lineHeight: 1.1 }}>{section.title}</h2>
                  </div>
                  {section.desc && <p style={{ fontFamily: "'Lato', Arial, sans-serif", fontSize: "0.82rem", color: "var(--muted-2)", fontWeight: 300, paddingLeft: "2.6rem" }}>{section.desc}</p>}
                </div>
                {/* Section thumbnail */}
                <div style={{ width: 80, height: 80, overflow: "hidden", background: "var(--light)", border: "1px solid var(--border)", flexShrink: 0, display: si > 5 ? "none" : "block" }}>
                  <Image src={section.img} alt={section.title} width={80} height={80} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
              </div>

              {/* Items */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 280px), 1fr))", gap: "0.875rem" }}>
                {section.items.map(item => (
                  <div key={item.name} style={{ background: "var(--off-white)", border: "1px solid var(--border)", padding: "1.1rem 1.25rem" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "0.75rem", marginBottom: item.desc ? "0.35rem" : 0 }}>
                      <span style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "1rem", fontWeight: 700, color: "var(--dark)", lineHeight: 1.2 }}>{item.name}</span>
                      <span style={{ color: "var(--red)", fontFamily: "'Playfair Display', Georgia, serif", fontSize: "1rem", fontWeight: 700, flexShrink: 0 }}>{item.price}</span>
                    </div>
                    {item.desc && <p style={{ fontFamily: "'Lato', Arial, sans-serif", fontSize: "0.82rem", color: "var(--muted)", lineHeight: 1.55, fontWeight: 300 }}>{item.desc}</p>}
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Order CTA */}
          <div style={{ background: "var(--red)", padding: "3rem 2rem", textAlign: "center" }}>
            <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "clamp(1.5rem, 4vw, 2.25rem)", fontWeight: 700, color: "#fff", marginBottom: "0.75rem" }}>Ready to Order?</h3>
            <p style={{ fontFamily: "'Lato', sans-serif", color: "rgba(255,255,255,0.85)", marginBottom: "1.75rem", fontWeight: 300, fontSize: "0.95rem" }}>
              Order online for pickup or delivery.
            </p>
            <a href={ORDER_URL} target="_blank" rel="noopener noreferrer"
              style={{ display: "inline-block", background: "#fff", color: "var(--red)", fontFamily: "'Lato', Arial, sans-serif", fontSize: "0.78rem", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", padding: "0.9rem 2.2rem", textDecoration: "none" }}>
              Order Now →
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
