function About() {
  return (
    <section className="about" style={{ backgroundColor: "#1a0a00", color: "#f0e0c0", padding: "60px 40px", fontFamily: "Georgia, serif" }}>

      {/* Hero Banner */}
      <div className="glass-card" style={{ textAlign: "center", marginBottom: "60px" }}>
        <h2 style={{ color: "#c8860a", fontSize: "2.5rem", marginBottom: "16px" }}>Our Chocolate Legacy</h2>
        <p style={{ fontSize: "1.1rem", maxWidth: "700px", margin: "0 auto", lineHeight: "1.8" }}>
          Since 1998, Cacao Couture has blended traditional craftsmanship with
          modern innovation to create unforgettable chocolate experiences.
        </p>
      </div>

      {/* Our Story */}
      <div style={{ display: "flex", gap: "40px", flexWrap: "wrap", alignItems: "center", marginBottom: "60px" }}>
        <div style={{ flex: "1", minWidth: "280px" }}>
          <h3 style={{ color: "#c8860a", fontSize: "1.8rem", marginBottom: "16px" }}>🍫 How It All Began</h3>
          <p style={{ lineHeight: "1.9", fontSize: "1rem" }}>
            Cacao Couture was born in a small kitchen in Brussels, where our founder
            Elena Moreau spent years perfecting the art of tempering chocolate. Inspired
            by her grandmother's handwritten recipe book, Elena set out to bring
            old-world chocolate wisdom to a new generation of connoisseurs.
          </p>
          <p style={{ lineHeight: "1.9", fontSize: "1rem", marginTop: "12px" }}>
            What started as a humble weekend market stall quickly grew into an
            internationally recognized chocolate house, celebrated for its uncompromising
            quality and artistic flair.
          </p>
        </div>
        <div style={{
          flex: "1", minWidth: "280px", background: "#2a1200",
          border: "1px solid #c8860a", borderRadius: "12px", padding: "30px", textAlign: "center"
        }}>
          <p style={{ fontSize: "3rem" }}>🌍</p>
          <h4 style={{ color: "#c8860a", fontSize: "1.4rem" }}>From Brussels to the World</h4>
          <p style={{ lineHeight: "1.8" }}>
            Today, Cacao Couture ships to over 40 countries, bringing the magic of
            artisan chocolate to doorsteps around the globe.
          </p>
        </div>
      </div>

      {/* Our Values */}
      <div style={{ marginBottom: "60px" }}>
        <h3 style={{ color: "#c8860a", fontSize: "1.8rem", textAlign: "center", marginBottom: "32px" }}>🌱 What We Stand For</h3>
        <div style={{ display: "flex", gap: "24px", flexWrap: "wrap", justifyContent: "center" }}>

          {[
            { icon: "🌿", title: "Ethically Sourced", desc: "We partner directly with cacao farmers in Ghana, Ecuador, and Vietnam, ensuring fair wages and sustainable farming practices." },
            { icon: "✋", title: "Handcrafted Always", desc: "Every truffle, bar, and bonbon is crafted by hand. No shortcuts, no compromises — only pure passion in every piece." },
            { icon: "🔬", title: "Innovation Driven", desc: "Our in-house chocolatiers constantly experiment with new flavors, textures, and techniques to push the boundaries of chocolate art." },
            { icon: "💚", title: "Eco Conscious", desc: "All our packaging is 100% biodegradable. We offset our carbon footprint and actively support reforestation projects worldwide." },
          ].map((item, i) => (
            <div key={i} style={{
              background: "#2a1200", border: "1px solid #c8860a", borderRadius: "12px",
              padding: "28px", maxWidth: "240px", textAlign: "center"
            }}>
              <p style={{ fontSize: "2.5rem" }}>{item.icon}</p>
              <h4 style={{ color: "#c8860a", marginBottom: "10px" }}>{item.title}</h4>
              <p style={{ fontSize: "0.95rem", lineHeight: "1.7" }}>{item.desc}</p>
            </div>
          ))}

        </div>
      </div>

      {/* Milestones */}
      <div style={{ marginBottom: "60px" }}>
        <h3 style={{ color: "#c8860a", fontSize: "1.8rem", textAlign: "center", marginBottom: "32px" }}>🏆 Our Journey</h3>
        <div style={{ borderLeft: "3px solid #c8860a", paddingLeft: "28px", maxWidth: "600px", margin: "0 auto" }}>

          {[
            { year: "1998", event: "Founded in Brussels by Elena Moreau in a tiny home kitchen." },
            { year: "2003", event: "Won the Golden Cacao Award at the European Chocolate Festival." },
            { year: "2008", event: "Opened our first flagship boutique in Paris, France." },
            { year: "2013", event: "Launched our global online store, shipping to 20+ countries." },
            { year: "2019", event: "Certified as a Fair Trade and Carbon Neutral chocolate brand." },
            { year: "2024", event: "Expanded to 40+ countries with over 1 million happy customers." },
          ].map((m, i) => (
            <div key={i} style={{ marginBottom: "24px", position: "relative" }}>
              <div style={{
                position: "absolute", left: "-38px", top: "4px",
                width: "14px", height: "14px", borderRadius: "50%",
                backgroundColor: "#c8860a"
              }} />
              <h4 style={{ color: "#c8860a", marginBottom: "4px" }}>{m.year}</h4>
              <p style={{ fontSize: "0.95rem", lineHeight: "1.7" }}>{m.event}</p>
            </div>
          ))}

        </div>
      </div>

      {/* Team */}
      <div style={{ marginBottom: "60px" }}>
        <h3 style={{ color: "#c8860a", fontSize: "1.8rem", textAlign: "center", marginBottom: "32px" }}>👨‍🍳 Meet the Chocolatiers</h3>
        <div style={{ display: "flex", gap: "24px", flexWrap: "wrap", justifyContent: "center" }}>

          {[
            { name: "Elena Moreau", role: "Founder & Head Chocolatier", emoji: "👩‍🍳" },
            { name: "Marco Silva", role: "Flavor Innovation Lead", emoji: "🧑‍🔬" },
            { name: "Anika Patel", role: "Sustainability Director", emoji: "🌿" },
          ].map((member, i) => (
            <div key={i} style={{
              background: "#2a1200", border: "1px solid #c8860a", borderRadius: "12px",
              padding: "28px", width: "200px", textAlign: "center"
            }}>
              <p style={{ fontSize: "3rem" }}>{member.emoji}</p>
              <h4 style={{ color: "#c8860a", marginBottom: "6px" }}>{member.name}</h4>
              <span style={{ fontSize: "0.85rem", color: "#aaa" }}>{member.role}</span>
            </div>
          ))}

        </div>
      </div>

      {/* Call to Action */}
      <div style={{
        textAlign: "center", background: "#2a1200", border: "1px solid #c8860a",
        borderRadius: "16px", padding: "40px"
      }}>
        <h3 style={{ color: "#c8860a", fontSize: "1.8rem", marginBottom: "12px" }}>Ready to Taste the Difference?</h3>
        <p style={{ marginBottom: "24px", fontSize: "1rem", lineHeight: "1.8" }}>
          Explore our handcrafted collection and find your perfect chocolate moment.
        </p>
        <a href="/products" style={{
          backgroundColor: "#c8860a", color: "#1a0a00", padding: "12px 32px",
          borderRadius: "8px", fontWeight: "bold", textDecoration: "none", fontSize: "1rem"
        }}>
          Shop Now →
        </a>
      </div>

    </section>
  );
}

export default About;